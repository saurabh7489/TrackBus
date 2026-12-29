import 'dotenv/config';
import http from 'node:http';
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Server } from 'socket.io';
import { connectDB } from './config/db.js';
import { User, Bus, Trip, Activity } from './models/index.js';
import { auth, allow } from './middleware/auth.js';

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: process.env.CLIENT_URL?.split(',') || 'http://localhost:5173' } });
app.set('io', io);
app.use(cors({ origin: process.env.CLIENT_URL?.split(',') || 'http://localhost:5173' }));
app.use(express.json({ limit: '1.2mb' }));
const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const safeUser = u => ({ id: u._id, name: u.name, email: u.email, phone: u.phone, enrollment: u.enrollment, role: u.role, bus: u.bus, imageUrl: u.imageUrl, createdAt: u.createdAt });
const log = (type, description, user, bus) => Activity.create({ type, description, user: user?._id || user, bus });
const emitBus = (busId, event, data) => io.to(`bus:${busId}`).emit(event, data);

io.use(async (socket, next) => {
  try { const p = jwt.verify(socket.handshake.auth?.token, process.env.JWT_SECRET); socket.user = await User.findById(p.sub).select('-passwordHash'); if (!socket.user?.active || (p.ver ?? 0) !== socket.user.tokenVersion) throw Error(); next(); }
  catch { next(new Error('unauthorized')); }
});
io.on('connection', socket => {
  socket.join(`user:${socket.user._id}`);
  socket.on('bus:join', async id => {
    if (!id) return;
    if (socket.user.role === 'admin' || socket.user.role === 'student' || String(socket.user.bus) === String(id)) socket.join(`bus:${id}`);
  });
  if (socket.user.role === 'admin') socket.join('role:admin');
});

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.post('/api/auth/register', wrap(async (req, res) => {
  const { name, email, password, phone = '', enrollment = '' } = req.body;
  if (!name?.trim() || !/^\S+@\S+\.\S+$/.test(email || '') || String(password || '').length < 8) return res.status(400).json({ message: 'Enter a name, valid email, and password with at least 8 characters.' });
  const user = await User.create({ name, email, phone, enrollment, role: 'student', passwordHash: await bcrypt.hash(password, 12) });
  res.status(201).json({ user: safeUser(user) });
}));
app.post('/api/auth/login', wrap(async (req, res) => {
  const user = await User.findOne({ email: String(req.body.email || '').trim().toLowerCase(), active: true }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(req.body.password || '', user.passwordHash))) return res.status(401).json({ message: 'Email or password is incorrect.' });
  const token = jwt.sign({ sub: user._id, ver: user.tokenVersion }, process.env.JWT_SECRET, { expiresIn: '12h' });
  res.json({ token, user: safeUser(user) });
}));
app.get('/api/auth/me', auth, (req, res) => res.json({ user: safeUser(req.user) }));
app.post('/api/auth/logout', auth, wrap(async (req, res) => { await User.updateOne({ _id: req.user._id }, { $inc: { tokenVersion: 1 } }); io.in(`user:${req.user._id}`).disconnectSockets(true); res.json({ message: 'Signed out.' }); }));
app.patch('/api/auth/password', auth, wrap(async (req, res) => {
  if (String(req.body.password || '').length < 8) return res.status(400).json({ message: 'Password must contain at least 8 characters.' });
  await User.findByIdAndUpdate(req.user._id, { passwordHash: await bcrypt.hash(req.body.password, 12), $inc: { tokenVersion: 1 } }); io.in(`user:${req.user._id}`).disconnectSockets(true); res.json({ message: 'Password updated. Sign in again to refresh your session.' });
}));

app.get('/api/users/profile', auth, async (req, res) => res.json({ user: safeUser(req.user) }));
app.patch('/api/users/profile', auth, wrap(async (req, res) => {
  const update = {}; for (const key of ['name', 'phone', 'enrollment', 'imageUrl']) if (req.body[key] !== undefined) update[key] = String(req.body[key]).trim();
  if (update.name !== undefined && !update.name) return res.status(400).json({ message: 'Name is required.' });
  const user = await User.findByIdAndUpdate(req.user._id, update, { new: true, runValidators: true }); res.json({ user: safeUser(user) });
}));

app.get('/api/buses', auth, wrap(async (req, res) => {
  const filter = { active: true };
  if (req.user.role === 'driver') filter._id = req.user.bus || null;
  if (req.query.number) filter.number = { $regex: String(req.query.number), $options: 'i' };
  let buses = await Bus.find(filter).populate('driver', 'name phone').lean();
  const start = String(req.query.from || '').trim().toLowerCase(); const end = String(req.query.to || '').trim().toLowerCase();
  if (start || end) buses = buses.filter(b => { const route = b.stops.map(s => s.toLowerCase()); const i = start ? route.indexOf(start) : 0; const j = end ? route.indexOf(end) : route.length - 1; return i >= 0 && j >= 0 && i < j; });
  const rows = await Promise.all(buses.map(async b => ({ ...b, trip: await Trip.findOne({ bus: b._id }).sort({ startedAt: -1 }).lean() })));
  res.json({ buses: rows });
}));
app.get('/api/buses/:id', auth, wrap(async (req, res) => {
  if (req.user.role === 'driver' && String(req.user.bus) !== req.params.id) return res.status(403).json({ message: 'You can only view your assigned bus.' });
  const bus = await Bus.findOne({ _id: req.params.id, active: true }).populate('driver', 'name phone'); if (!bus) return res.status(404).json({ message: 'Bus not found.' });
  const trip = await Trip.findOne({ bus: bus._id }).sort({ startedAt: -1 }); res.json({ bus, trip });
}));
app.post('/api/buses', auth, allow('admin'), wrap(async (req, res) => {
  const { number, from, to, stops, driver } = req.body;
  const route = Array.isArray(stops) ? stops.map(s => String(s).trim()).filter(Boolean) : [];
  if (!number?.trim() || !from?.trim() || !to?.trim() || route.length < 2) return res.status(400).json({ message: 'Provide bus number, route endpoints, and at least two ordered stops.' });
  let assigned = null;
  if (driver) { assigned = await User.findOne({ _id: driver, role: 'driver', active: true }); if (!assigned || (assigned.bus && String(assigned.bus) !== String(req.body.id || ''))) return res.status(409).json({ message: 'Driver is unavailable or already assigned.' }); }
  const bus = await Bus.create({ number, from, to, stops: route, driver: assigned?._id || null });
  if (assigned) { assigned.bus = bus._id; await assigned.save(); }
  await log('bus_created', `Bus ${bus.number} was added.`, req.user, bus._id); io.emit('buses:changed'); io.to('role:admin').emit('admin:activity'); res.status(201).json({ bus: await bus.populate('driver', 'name phone') });
}));
app.patch('/api/buses/:id', auth, allow('admin'), wrap(async (req, res) => {
  const bus = await Bus.findById(req.params.id); if (!bus || !bus.active) return res.status(404).json({ message: 'Bus not found.' });
  if (await Trip.exists({ bus: bus._id, status: 'in_progress' }) && ['from', 'to', 'stops', 'driver'].some(k => req.body[k] !== undefined)) return res.status(409).json({ message: 'Finish the active trip before changing its route or driver assignment.' });
  const previousDriver = bus.driver;
  for (const k of ['number', 'from', 'to']) if (req.body[k] !== undefined) bus[k] = String(req.body[k]).trim();
  if (req.body.stops !== undefined) { if (!Array.isArray(req.body.stops) || req.body.stops.length < 2) return res.status(400).json({ message: 'Route needs at least two stops.' }); bus.stops = req.body.stops.map(String); }
  if (req.body.driver !== undefined) {
    const d = req.body.driver ? await User.findOne({ _id: req.body.driver, role: 'driver', active: true }) : null;
    if (req.body.driver && (!d || (d.bus && String(d.bus) !== String(bus._id)))) return res.status(409).json({ message: 'Driver is unavailable or assigned to another bus.' });
    bus.driver = d?._id || null; if (previousDriver && String(previousDriver) !== String(bus.driver)) await User.findByIdAndUpdate(previousDriver, { bus: null }); if (d) { d.bus = bus._id; await d.save(); }
  }
  await bus.save(); await log('bus_updated', `Bus ${bus.number} was updated.`, req.user, bus._id); io.emit('buses:changed'); io.to('role:admin').emit('admin:activity'); res.json({ bus: await bus.populate('driver', 'name phone') });
}));
app.delete('/api/buses/:id', auth, allow('admin'), wrap(async (req, res) => {
  if (await Trip.exists({ bus: req.params.id, status: 'in_progress' })) return res.status(409).json({ message: 'End the active trip before deactivating this bus.' });
  const bus = await Bus.findByIdAndUpdate(req.params.id, { active: false }); if (!bus) return res.status(404).json({ message: 'Bus not found.' });
  await User.updateMany({ bus: bus._id }, { bus: null }); await log('bus_removed', `Bus ${bus.number} was deactivated.`, req.user, bus._id); io.emit('buses:changed'); io.to('role:admin').emit('admin:activity'); res.json({ message: 'Bus deactivated.' });
}));

app.get('/api/drivers', auth, allow('admin'), wrap(async (_req, res) => res.json({ drivers: await User.find({ role: 'driver', active: true }).populate('bus', 'number from to').select('-passwordHash') })));
app.post('/api/drivers', auth, allow('admin'), wrap(async (req, res) => {
  const { name, email, phone = '', password, bus: busId } = req.body;
  if (!name?.trim() || !/^\S+@\S+\.\S+$/.test(email || '') || String(password || '').length < 8) return res.status(400).json({ message: 'Provide name, valid email, and password of at least 8 characters.' });
  const bus = busId ? await Bus.findOne({ _id: busId, active: true }) : null; if (busId && (!bus || bus.driver)) return res.status(409).json({ message: 'Bus is unavailable or already assigned.' });
  const driver = await User.create({ name, email, phone, role: 'driver', bus: bus?._id || null, passwordHash: await bcrypt.hash(password, 12) });
  if (bus) { bus.driver = driver._id; await bus.save(); }
  await log('driver_created', `Driver ${driver.name} was created.`, req.user, bus?._id); io.emit('buses:changed'); io.to('role:admin').emit('admin:activity'); res.status(201).json({ driver: safeUser(driver) });
}));
app.patch('/api/drivers/:id', auth, allow('admin'), wrap(async (req, res) => {
  const driver = await User.findOne({ _id: req.params.id, role: 'driver', active: true }); if (!driver) return res.status(404).json({ message: 'Driver not found.' });
  const prior = driver.bus; for (const k of ['name', 'phone', 'email']) if (req.body[k] !== undefined) driver[k] = String(req.body[k]).trim();
  if (req.body.bus !== undefined && String(req.body.bus || '') !== String(prior || '')) {
    const bus = req.body.bus ? await Bus.findOne({ _id: req.body.bus, active: true }) : null; if (req.body.bus && (!bus || bus.driver)) return res.status(409).json({ message: 'Bus is unavailable or already assigned.' });
    if (prior) await Bus.findByIdAndUpdate(prior, { driver: null }); driver.bus = bus?._id || null; if (bus) { bus.driver = driver._id; await bus.save(); }
  }
  await driver.save(); await log('driver_updated', `Driver ${driver.name} was updated.`, req.user, driver.bus); io.emit('buses:changed'); io.to('role:admin').emit('admin:activity'); res.json({ driver: safeUser(driver) });
}));
app.delete('/api/drivers/:id', auth, allow('admin'), wrap(async (req, res) => {
  const d = await User.findOneAndUpdate({ _id: req.params.id, role: 'driver', active: true }, { active: false, bus: null }); if (!d) return res.status(404).json({ message: 'Driver not found.' });
  if (d.bus) await Bus.findByIdAndUpdate(d.bus, { driver: null }); await log('driver_deactivated', `Driver ${d.name} was deactivated.`, req.user, d.bus); io.emit('buses:changed'); io.to('role:admin').emit('admin:activity'); res.json({ message: 'Driver deactivated.' });
}));

app.get('/api/trips/active', auth, allow('driver'), wrap(async (req, res) => res.json({ trip: await Trip.findOne({ bus: req.user.bus, status: 'in_progress' }).sort({ startedAt: -1 }) })));
app.get('/api/trips/history/:busId', auth, wrap(async (req, res) => { if (req.user.role === 'driver' && String(req.user.bus) !== req.params.busId) return res.status(403).json({ message: 'Not your bus.' }); res.json({ trips: await Trip.find({ bus: req.params.busId }).sort({ startedAt: -1 }).limit(50) }); }));
app.post('/api/trips/start', auth, allow('driver'), wrap(async (req, res) => {
  const bus = req.user.bus && await Bus.findOne({ _id: req.user.bus, active: true }); if (!bus) return res.status(409).json({ message: 'No active bus is assigned to this driver.' });
  if (await Trip.exists({ bus: bus._id, status: 'in_progress' })) return res.status(409).json({ message: 'This bus already has an active trip.' });
  const trip = await Trip.create({ bus: bus._id, driver: req.user._id, currentStopIndex: 0, stopHistory: [{ stopIndex: 0, at: new Date() }], audit: [{ action: 'trip_started', by: req.user._id }] });
  await log('trip_started', `Trip started for bus ${bus.number}.`, req.user, bus._id); const data = { trip, bus }; emitBus(bus._id, 'trip:updated', data); io.to('role:admin').emit('trip:updated', data); res.status(201).json({ trip });
}));
app.post('/api/trips/stop', auth, allow('driver'), wrap(async (req, res) => {
  const trip = await Trip.findOne({ bus: req.user.bus, status: 'in_progress' }); const bus = req.user.bus && await Bus.findById(req.user.bus); if (!trip || !bus) return res.status(409).json({ message: 'There is no active trip.' });
  if (trip.currentStopIndex >= bus.stops.length - 1) return res.status(409).json({ message: 'The final stop has already been reached.' });
  trip.currentStopIndex++; trip.stopHistory.push({ stopIndex: trip.currentStopIndex, at: new Date() }); trip.audit.push({ action: 'stop_updated', by: req.user._id }); await trip.save(); await log('stop_updated', `Bus ${bus.number} reached ${bus.stops[trip.currentStopIndex]}.`, req.user, bus._id);
  const data = { trip, bus }; emitBus(bus._id, 'trip:updated', data); io.to('role:admin').emit('trip:updated', data); res.json({ trip });
}));
app.post('/api/trips/undo', auth, allow('driver'), wrap(async (req, res) => {
  const trip = await Trip.findOne({ bus: req.user.bus }).sort({ startedAt: -1 }); const bus = req.user.bus && await Bus.findById(req.user.bus); if (!trip || !bus) return res.status(409).json({ message: 'There is no trip to undo.' });
  if (trip.status === 'completed' && trip.audit.at(-1)?.action === 'trip_completed') {
    trip.status = 'in_progress'; trip.completedAt = null; trip.audit.push({ action: 'trip_end_undone', by: req.user._id }); await trip.save();
    await log('trip_end_undone', `Trip end for bus ${bus.number} was undone.`, req.user, bus._id); const data = { trip, bus }; emitBus(bus._id, 'trip:updated', data); io.to('role:admin').emit('trip:updated', data); return res.json({ trip });
  }
  if (trip.status !== 'in_progress') return res.status(409).json({ message: 'The latest trip action cannot be undone.' });
  if (trip.audit.at(-1)?.action !== 'stop_updated') return res.status(409).json({ message: 'Only the most recent stop update can be undone.' });
  if (trip.currentStopIndex === 0) return res.status(409).json({ message: 'The bus is already at the first stop.' });
  trip.currentStopIndex--; trip.stopHistory.pop(); trip.audit.push({ action: 'stop_undone', by: req.user._id }); await trip.save(); await log('stop_undone', `A stop update for bus ${bus.number} was undone.`, req.user, bus._id);
  const data = { trip, bus }; emitBus(bus._id, 'trip:updated', data); io.to('role:admin').emit('trip:updated', data); res.json({ trip });
}));
app.post('/api/trips/end', auth, allow('driver'), wrap(async (req, res) => {
  const trip = await Trip.findOne({ bus: req.user.bus, status: 'in_progress' }); const bus = req.user.bus && await Bus.findById(req.user.bus); if (!trip || !bus) return res.status(409).json({ message: 'There is no active trip.' });
  if (trip.currentStopIndex !== bus.stops.length - 1) return res.status(409).json({ message: 'Reach the destination before ending the trip.' });
  trip.status = 'completed'; trip.completedAt = new Date(); trip.audit.push({ action: 'trip_completed', by: req.user._id }); await trip.save(); await log('trip_completed', `Trip completed for bus ${bus.number}.`, req.user, bus._id);
  const data = { trip, bus }; emitBus(bus._id, 'trip:updated', data); io.to('role:admin').emit('trip:updated', data); res.json({ trip });
}));

app.get('/api/admin/summary', auth, allow('admin'), wrap(async (_req, res) => {
  const [buses, drivers, activeTrips, completedTrips, activities] = await Promise.all([Bus.countDocuments({ active: true }), User.countDocuments({ role: 'driver', active: true }), Trip.countDocuments({ status: 'in_progress' }), Trip.countDocuments({ status: 'completed' }), Activity.find().sort({ createdAt: -1 }).limit(20).populate('user', 'name').populate('bus', 'number')]);
  res.json({ buses, drivers, activeTrips, completedTrips, activities });
}));
app.use((err, _req, res, _next) => { console.error(err); if (err.code === 11000) return res.status(409).json({ message: 'That email or bus number is already in use.' }); res.status(500).json({ message: err.message || 'Server error.' }); });

const port = Number(process.env.PORT || 5000);
connectDB().then(() => server.listen(port, () => console.log(`TrackBus API listening on ${port}`))).catch(err => { console.error(`Database startup failed: ${err.message}`); process.exitCode = 1; });
