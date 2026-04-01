import mongoose, { Schema, Document } from 'mongoose';

// USER MODEL (IMDb + Passo)
export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  role: 'User' | 'Admin' | 'TheaterOwner';
  wishlist: mongoose.Types.ObjectId[]; // İzlemek istediğim oyunlar
  watchedList: mongoose.Types.ObjectId[]; // İzlediğim oyunlar
  reviews: { play: mongoose.Types.ObjectId; rating: number; text: string }[];
  avatarUrl?: string;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  role: { type: String, enum: ['User', 'Admin', 'TheaterOwner'], default: 'User' },
  wishlist: [{ type: Schema.Types.ObjectId, ref: 'Play' }],
  watchedList: [{ type: Schema.Types.ObjectId, ref: 'Play' }],
  reviews: [{
    play: { type: Schema.Types.ObjectId, ref: 'Play' },
    rating: { type: Number, min: 1, max: 10 },
    text: { type: String }
  }],
  avatarUrl: { type: String }
}, { timestamps: true });

export const User = mongoose.model<IUser>('User', UserSchema);

// TICKET MODEL
export interface ITicket extends Document {
  user: mongoose.Types.ObjectId;
  show: mongoose.Types.ObjectId;
  seats: string[]; // ["A-1", "A-2"]
  totalPrice: number;
  qrCode: string; // "QR-123456789" (Passo tarzı dijital bilet)
  isScanned: boolean;
}

const TicketSchema: Schema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  show: { type: Schema.Types.ObjectId, ref: 'Show', required: true },
  seats: [{ type: String, required: true }],
  totalPrice: { type: Number, required: true },
  qrCode: { type: String, required: true, unique: true },
  isScanned: { type: Boolean, default: false }
}, { timestamps: true });

export const Ticket = mongoose.model<ITicket>('Ticket', TicketSchema);
