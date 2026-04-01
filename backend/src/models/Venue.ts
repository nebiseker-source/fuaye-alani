import mongoose, { Schema, Document } from 'mongoose';

export interface IVenue extends Document {
  name: string;
  city: string;
  address: string;
  capacity: number;
  layoutPreviewUrl: string; // Salon şeması resmi
  layout: {
    rows: number;
    cols: number;
    categories: {
      name: string; // VIP, Parter, Balkon
      priceMultiplier: number;
      seats: string[]; // "A-1", "A-2" gibi koltuk koordinatları
    }[];
  };
  amenities: string[]; // Cafe, Park, Erişilebilirlik
}

const VenueSchema: Schema = new Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  address: { type: String, required: true },
  capacity: { type: Number, required: true },
  layoutPreviewUrl: { type: String, required: true },
  layout: {
    rows: { type: Number, required: true },
    cols: { type: Number, required: true },
    categories: [{
      name: { type: String, required: true },
      priceMultiplier: { type: Number, default: 1.0 },
      seats: [{ type: String }] // "1-1", "1-2" (row-col)
    }]
  },
  amenities: [{ type: String }]
}, { timestamps: true });

export default mongoose.model<IVenue>('Venue', VenueSchema);
