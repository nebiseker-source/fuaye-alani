import mongoose, { Schema, Document } from 'mongoose';

export interface IArtist extends Document {
  name: string;
  bio: string;
  birthDate?: Date;
  photoUrl: string;
  awards?: string[];
  roles: string[]; // Oyuncu, Yönetmen, Senarist vb.
}

const ArtistSchema: Schema = new Schema({
  name: { type: String, required: true },
  bio: { type: String, required: true },
  birthDate: { type: Date },
  photoUrl: { type: String, required: true },
  awards: [{ type: String }],
  roles: [{ type: String, enum: ['Actor', 'Director', 'Writer', 'Designer'] }]
}, { timestamps: true });

export default mongoose.model<IArtist>('Artist', ArtistSchema);
