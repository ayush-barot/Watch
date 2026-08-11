import { WatchProduct } from '../types';

export const INITIAL_PRODUCTS: WatchProduct[] = [
  {
    id: 'w1',
    name: 'AURELIS X1',
    slug: 'aurelis-x1',
    brand: 'AURELIS',
    price: 1899,
    description: 'The pinnacle of executive minimalism. Precision milled from 316L surgical stainless steel with an anti-reflective sapphire glass and exhibition caseback displaying our in-house Caliber A-9000 movement.',
    category: 'Executive',
    colors: ['Silver', 'Onyx Black', 'Midnight Blue'],
    materials: ['Stainless Steel', 'Sapphire Glass', 'Leather'],
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1200&q=80'
    ],
    model3D: '/models/watches/aurelis-x1.glb',
    specifications: {
      caseDiameter: '41mm',
      caseThickness: '10.5mm',
      waterResistance: '100m / 10 ATM',
      movement: 'Caliber A-9000 Automatic',
      powerReserve: '72 Hours',
      crystal: 'Double Anti-Reflective Sapphire',
      strapWidth: '20mm'
    },
    features: [
      '316L Surgical Stainless Steel Casing',
      'Anti-Magnetic Shielding up to 15,000 Gauss',
      'Super-LumiNova® C3 Luminous Indices',
      'Transparent Exhibition Sapphire Case Back'
    ],
    stock: 12,
    featured: true,
    bestseller: true
  },
  {
    id: 'w2',
    name: 'AURELIS X2 Stealth',
    slug: 'aurelis-x2',
    brand: 'AURELIS',
    price: 2450,
    description: 'Forged in matte black DLC Grade-5 titanium with tactical subterranean aesthetics. Engineered to withstand deep pressure and extreme operational environments.',
    category: 'Sport',
    colors: ['Onyx Black', 'Titanium Grey'],
    materials: ['Titanium', 'Rubber', 'Black DLC'],
    images: [
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80'
    ],
    model3D: '/models/watches/aurelis-x2.glb',
    specifications: {
      caseDiameter: '43mm',
      caseThickness: '12.0mm',
      waterResistance: '300m / 30 ATM',
      movement: 'Caliber A-9200 Tactical Automatic',
      powerReserve: '80 Hours',
      crystal: 'Scratch-Proof Sapphire',
      strapWidth: '22mm'
    },
    features: [
      'Grade 5 Diamond-Like Carbon Titanium',
      'Helium Escape Valve for Sub-Surface Diving',
      'Unidirectional 120-Click Ceramic Bezel',
      'High-Density Vulcanized Rubber Tactical Strap'
    ],
    stock: 8,
    featured: true,
    bestseller: false
  },
  {
    id: 'w3',
    name: 'AURELIS Chronograph Grand',
    slug: 'aurelis-chronograph',
    brand: 'AURELIS',
    price: 3200,
    description: 'A masterpiece of timing precision featuring dual-register chronograph sub-dials, polished rose gold bezel accents, and a handcrafted Italian alligator leather strap.',
    category: 'Chronograph',
    colors: ['Rose Gold', 'Cognac Brown', 'Champagne'],
    materials: ['Rose Gold', 'Alligator Leather', 'Sapphire Glass'],
    images: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=80'
    ],
    model3D: '/models/watches/aurelis-chronograph.glb',
    specifications: {
      caseDiameter: '42mm',
      caseThickness: '13.2mm',
      waterResistance: '50m / 5 ATM',
      movement: 'Caliber A-8500 High-Beat Chronograph',
      powerReserve: '60 Hours',
      crystal: 'Domed Sapphire Crystal',
      strapWidth: '20mm'
    },
    features: [
      '18k Rose Gold Plated Bezel Architecture',
      'Column-Wheel Precision Chronograph Mechanism',
      'Internal Tachymeter Scale Ring',
      'Hand-Stitched Italian Alligator Grain Leather'
    ],
    stock: 5,
    featured: true,
    bestseller: true
  },
  {
    id: 'w4',
    name: 'AURELIS Eclipse Moonphase',
    slug: 'aurelis-eclipse',
    brand: 'AURELIS',
    price: 2950,
    description: 'Inspired by celestial phenomena, featuring a deep sunburst midnight blue dial, hand-painted aventurine glass moonphase wheel, and an obsidian black ceramic bezel.',
    category: 'Executive',
    colors: ['Midnight Blue', 'Onyx Black', 'Silver'],
    materials: ['Ceramic', 'Stainless Steel', 'Leather'],
    images: [
      'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80'
    ],
    model3D: '/models/watches/aurelis-eclipse.glb',
    specifications: {
      caseDiameter: '40mm',
      caseThickness: '11.0mm',
      waterResistance: '100m / 10 ATM',
      movement: 'Caliber A-7700 Astronomical Automatic',
      powerReserve: '68 Hours',
      crystal: 'Sapphire Crystal with Anti-Reflective Coating',
      strapWidth: '20mm'
    },
    features: [
      'Aventurine Glass Moonphase Disk',
      'Sunray Guilloché Engraved Dial',
      'Black Mirror-Polished Ceramic Bezel',
      'Butterfly Deployant Clasp Strap'
    ],
    stock: 10,
    featured: false,
    bestseller: false
  },
  {
    id: 'w5',
    name: 'AURELIS Titan Skeleton Tourbillon',
    slug: 'aurelis-titan',
    brand: 'AURELIS',
    price: 4850,
    description: 'An architectural triumph of modern horology. Fully skeletonized openwork dial displaying a floating single-axis Tourbillon cage suspended inside ultralight Grade 5 titanium.',
    category: 'Tourbillon',
    colors: ['Titanium Grey', 'Electric Blue', 'Onyx Black'],
    materials: ['Titanium', 'Sapphire Glass', 'Carbon Fiber'],
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80'
    ],
    model3D: '/models/watches/aurelis-titan.glb',
    specifications: {
      caseDiameter: '44mm',
      caseThickness: '11.8mm',
      waterResistance: '100m / 10 ATM',
      movement: 'Caliber A-1000 Tourbillon Hand-Wound',
      powerReserve: '96 Hours',
      crystal: 'Full Sapphire Front & Rear Box Crystal',
      strapWidth: '22mm'
    },
    features: [
      'Fully Skeletonized Openwork Movement',
      'Single-Axis 60-Second Rotating Tourbillon Cage',
      'Titanium Bridge & Plate Architecture',
      'Integrated Mesh Titanium Bracelet'
    ],
    stock: 3,
    featured: true,
    bestseller: true
  },
  {
    id: 'w6',
    name: 'AURELIS Heritage 1968',
    slug: 'aurelis-heritage',
    brand: 'AURELIS',
    price: 2100,
    description: 'A tribute to vintage luxury. Featuring a fluted 18k yellow gold bezel, champagne sunburst dial with vintage baton indexes, and hand-stitched cognac calfskin leather.',
    category: 'Heritage',
    colors: ['Champagne Gold', 'Cognac Brown', 'Cream'],
    materials: ['Rose Gold', 'Leather', 'Sapphire Glass'],
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80'
    ],
    model3D: '/models/watches/aurelis-heritage.glb',
    specifications: {
      caseDiameter: '38mm',
      caseThickness: '10.0mm',
      waterResistance: '50m / 5 ATM',
      movement: 'Caliber A-6800 Heritage Automatic',
      powerReserve: '50 Hours',
      crystal: 'Vintage Box-Curved Sapphire',
      strapWidth: '19mm'
    },
    features: [
      'Fluted 18k Yellow Gold Bezel Ring',
      'Champagne Sunburst Dial with Applied Markers',
      'Cognac Italian Hand-Stitched Calfskin Strap',
      'Vintage Curved Box Sapphire Crystal'
    ],
    stock: 14,
    featured: false,
    bestseller: true
  }
];
