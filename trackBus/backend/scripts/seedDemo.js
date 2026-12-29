import 'dotenv/config';
import { connectDB } from '../config/db.js';
import { Bus } from '../models/index.js';
await connectDB();
const demos = [
  { number: 'MP20CA1999', from: 'Deendayal', to: 'College', stops: ['Deendayal', 'Angle Stop', 'Chungi', 'Mother Teresa', 'College'] },
  { number: 'MP20CA2283', from: 'College', to: 'Deendayal', stops: ['College', 'Mother Teresa', 'Chungi', 'Angle Stop', 'Deendayal'] },
];
for (const bus of demos) await Bus.updateOne({ number: bus.number }, { $setOnInsert: bus }, { upsert: true });
console.log('Demo buses available. Assign a driver in Manage Drivers to activate trip controls.'); process.exit(0);
