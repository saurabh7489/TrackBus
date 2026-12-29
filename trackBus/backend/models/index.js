import mongoose from 'mongoose';
const { Schema, model } = mongoose;

const userSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, default: '', trim: true },
  enrollment: { type: String, default: '' },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ['student', 'driver', 'admin'], required: true },
  bus: { type: Schema.Types.ObjectId, ref: 'Bus', default: null },
  imageUrl: { type: String, default: '' },
  tokenVersion: { type: Number, default: 0 },
  active: { type: Boolean, default: true },
}, { timestamps: true });

const busSchema = new Schema({
  number: { type: String, required: true, unique: true, trim: true },
  from: { type: String, required: true, trim: true },
  to: { type: String, required: true, trim: true },
  stops: { type: [String], validate: v => v.length >= 2 },
  driver: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  active: { type: Boolean, default: true },
}, { timestamps: true });

const tripSchema = new Schema({
  bus: { type: Schema.Types.ObjectId, ref: 'Bus', required: true, index: true },
  driver: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['in_progress', 'completed'], default: 'in_progress' },
  currentStopIndex: { type: Number, default: 0 },
  stopHistory: [{ stopIndex: Number, at: Date }],
  audit: [{ action: String, at: Date, by: Schema.Types.ObjectId }],
  startedAt: { type: Date, default: Date.now },
  completedAt: { type: Date, default: null },
}, { timestamps: true });
tripSchema.index({ bus: 1, status: 1 }, { unique: true, partialFilterExpression: { status: 'in_progress' } });

const activitySchema = new Schema({
  type: { type: String, required: true }, description: { type: String, required: true },
  user: { type: Schema.Types.ObjectId, ref: 'User' }, bus: { type: Schema.Types.ObjectId, ref: 'Bus' },
}, { timestamps: true });

export const User = mongoose.models.User || model('User', userSchema);
export const Bus = mongoose.models.Bus || model('Bus', busSchema);
export const Trip = mongoose.models.Trip || model('Trip', tripSchema);
export const Activity = mongoose.models.Activity || model('Activity', activitySchema);
