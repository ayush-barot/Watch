import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    brand: { type: String, default: 'AURELIS' },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ['Executive', 'Chronograph', 'Tourbillon', 'Heritage', 'Sport'],
      required: true
    },
    colors: [{ type: String }],
    materials: [{ type: String }],
    images: [{ type: String }],
    model3D: { type: String, default: '/models/watches/aurelis-x1.glb' },
    specifications: {
      caseDiameter: { type: String, default: '41mm' },
      caseThickness: { type: String, default: '10.5mm' },
      waterResistance: { type: String, default: '100m / 10 ATM' },
      movement: { type: String, default: 'In-House Caliber A-9000 Automatic' },
      powerReserve: { type: String, default: '72 Hours' },
      crystal: { type: String, default: 'Anti-Reflective Sapphire' },
      strapWidth: { type: String, default: '20mm' }
    },
    features: [{ type: String }],
    stock: { type: Number, default: 15 },
    featured: { type: Boolean, default: false },
    bestseller: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
