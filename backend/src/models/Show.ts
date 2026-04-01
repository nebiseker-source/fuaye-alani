import mongoose, { Schema, Document } from 'mongoose';

export interface IShow extends Document {
  play: mongoose.Types.ObjectId;
  venue: mongoose.Types.ObjectId;
  dateTime: Date;
  basePrice: number;
  status: 'Draft' | 'Scheduled' | 'Live' | 'SoldOut' | 'Cancelled';
  isPremiere: boolean;
  specialGuests?: mongoose.Types.ObjectId[];
  bookingLink?: string; // Harici bilet linki (varsa)
}

const ShowSchema: Schema = new Schema({
  play: { type: Schema.Types.ObjectId, ref: 'Play', required: true },
  venue: { type: Schema.Types.ObjectId, ref: 'Venue', required: true },
  dateTime: { type: Date, required: true },
  basePrice: { type: Number, required: true },
  status: { type: String, enum: ['Draft', 'Scheduled', 'Live', 'SoldOut', 'Cancelled'], default: 'Scheduled' },
  isPremiere: { type: Boolean, default: false },
  specialGuests: [{ type: Schema.Types.ObjectId, ref: 'Artist' }],
  bookingLink: { type: String }
}, { timestamps: true });

export default mongoose.model<IShow>('Show', ShowSchema);
