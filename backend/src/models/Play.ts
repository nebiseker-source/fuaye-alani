import mongoose, { Schema, Document } from 'mongoose';

export interface IPlay extends Document {
  title: string;
  originalTitle?: string;
  description: string;
  posterUrl: string;
  trailerUrl?: string;
  duration: number; // Dakika cinsinden
  genres: string[];
  rating: number; // IMDb tarzı 0-10
  releaseDate: Date;
  cast: {
    artist: mongoose.Types.ObjectId;
    roleName: string; // Karakter ismi
  }[];
  director: mongoose.Types.ObjectId;
  images: string[];
}

const PlaySchema: Schema = new Schema({
  title: { type: String, required: true },
  originalTitle: { type: String },
  description: { type: String, required: true },
  posterUrl: { type: String, required: true },
  trailerUrl: { type: String },
  duration: { type: Number, required: true },
  genres: [{ type: String }],
  rating: { type: Number, default: 0 },
  releaseDate: { type: Date, required: true },
  cast: [{
    artist: { type: Schema.Types.ObjectId, ref: 'Artist' },
    roleName: { type: String }
  }],
  director: { type: Schema.Types.ObjectId, ref: 'Artist' },
  images: [{ type: String }]
}, { timestamps: true });

export default mongoose.model<IPlay>('Play', PlaySchema);
