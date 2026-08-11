import Product from '../models/Product.js';

// Seed data fallback array in memory for server standalone mode
export const initialWatchesData = [
  {
    name: 'AURELIS X1 Executive',
    slug: 'aurelis-x1',
    brand: 'AURELIS',
    price: 1899,
    description: 'The pinnacle of executive minimalism. Precision milled from 316L stainless steel with a sapphire crystal caseback displaying our in-house Caliber A-9000 movement.',
    category: 'Executive',
    colors: ['Silver', 'Black', 'Blue'],
    materials: ['Stainless Steel', 'Leather', 'Sapphire Glass'],
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1200&q=80',
    ],
    model3D: '/models/watches/aurelis-x1.glb',
    specifications: {
      caseDiameter: '41mm',
      caseThickness: '10.5mm',
      waterResistance: '100m / 10 ATM',
      movement: 'Caliber A-9000 Automatic',
      powerReserve: '72 Hours',
      crystal: 'Double Anti-Reflective Sapphire',
      strapWidth: '20mm',
    },
    features: [
      '316L Surgical Stainless Steel Casing',
      'Anti-Magnetic Shielding',
      'Super-LumiNova® C3 Hands',
      'Transparent Exhibition Case Back',
    ],
    stock: 12,
    featured: true,
    bestseller: true,
  },
  {
    name: 'AURELIS X2 Stealth DLC',
    slug: 'aurelis-x2',
    brand: 'AURELIS',
    price: 2450,
    description: 'Forged in matte black DLC titanium with tactical subterranean aesthetics. Engineered to withstand intense pressure and extreme environments.',
    category: 'Sport',
    colors: ['Black', 'Dark Grey'],
    materials: ['Titanium', 'Rubber', 'DLC Coating'],
    images: [
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
    ],
    model3D: '/models/watches/aurelis-x2.glb',
    specifications: {
      caseDiameter: '43mm',
      caseThickness: '12.0mm',
      waterResistance: '300m / 30 ATM',
      movement: 'Caliber A-9200 Tactical Automatic',
      powerReserve: '80 Hours',
      crystal: 'Scratch-Proof Sapphire',
      strapWidth: '22mm',
    },
    features: [
      'Grade 5 Diamond-Like Carbon Titanium',
      'Helium Escape Valve',
      'Unidirectional Ceramic Bezel',
      'High-Density Vulcanized Rubber Strap',
    ],
    stock: 8,
    featured: true,
    bestseller: false,
  },
  {
    name: 'AURELIS Chronograph Grand',
    slug: 'aurelis-chronograph',
    brand: 'AURELIS',
    price: 3200,
    description: 'A masterpiece of timing precision featuring dual-register chronograph sub-dials, polished rose gold accents, and a handcrafted alligator leather strap.',
    category: 'Chronograph',
    colors: ['Rose Gold', 'Cognac', 'Champagne'],
    materials: ['Rose Gold', 'Alligator Leather', 'Sapphire Glass'],
    images: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=80',
    ],
    model3D: '/models/watches/aurelis-chronograph.glb',
    specifications: {
      caseDiameter: '42mm',
      caseThickness: '13.2mm',
      waterResistance: '50m / 5 ATM',
      movement: 'Caliber A-8500 High-Beat Chronograph',
      powerReserve: '60 Hours',
      crystal: 'Domed Sapphire Crystal',
      strapWidth: '20mm',
    },
    features: [
      '18k Rose Gold Plated Bezel',
      'Column-Wheel Chronograph Mechanism',
      'Tachymeter Scale Ring',
      'Italian Alligator Grain Strap',
    ],
    stock: 5,
    featured: true,
    bestseller: true,
  },
  {
    name: 'AURELIS Eclipse Moonphase',
    slug: 'aurelis-eclipse',
    brand: 'AURELIS',
    price: 2950,
    description: 'Inspired by lunar phenomena, featuring a deep sunburst midnight blue dial, hand-painted aventurine moonphase wheel, and an obsidian black ceramic bezel.',
    category: 'Executive',
    colors: ['Midnight Blue', 'Black', 'Silver'],
    materials: ['Ceramic', 'Steel', 'Leather'],
    images: [
      'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
    ],
    model3D: '/models/watches/aurelis-eclipse.glb',
    specifications: {
      caseDiameter: '40mm',
      caseThickness: '11.0mm',
      waterResistance: '100m / 10 ATM',
      movement: 'Caliber A-7700 Astronomical Automatic',
      powerReserve: '68 Hours',
      crystal: 'Sapphire Crystal with Anti-Reflective Coating',
      strapWidth: '20mm',
    },
    features: [
      'Aventurine Glass Moonphase Indicator',
      'Sunray Guilloché Dial',
      'Black Ceramic Bezel',
      'Deployant Clasp Strap',
    ],
    stock: 10,
    featured: false,
    bestseller: false,
  },
  {
    name: 'AURELIS Titan Skeleton Tourbillon',
    slug: 'aurelis-titan',
    brand: 'AURELIS',
    price: 4850,
    description: 'An architectural triumph of modern horology. Fully skeletonized dial revealing a floating single-axis Tourbillon cage suspended inside ultra-light titanium.',
    category: 'Tourbillon',
    colors: ['Titanium Grey', 'Electric Blue', 'Black'],
    materials: ['Grade 5 Titanium', 'Sapphire', 'Carbon Fiber'],
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    ],
    model3D: '/models/watches/aurelis-titan.glb',
    specifications: {
      caseDiameter: '44mm',
      caseThickness: '11.8mm',
      waterResistance: '100m / 10 ATM',
      movement: 'Caliber A-1000 Tourbillon Hand-Wound',
      powerReserve: '96 Hours',
      crystal: 'Full Sapphire Front & Rear Box Crystal',
      strapWidth: '22mm',
    },
    features: [
      'Fully Skeletonized Openwork Movement',
      'Single-Axis 60-Second Rotating Tourbillon',
      'Titanium Bridge & Plate Architecture',
      'Integrated Metallic Mesh Bracelet',
    ],
    stock: 3,
    featured: true,
    bestseller: true,
  },
  {
    name: 'AURELIS Heritage 1968',
    slug: 'aurelis-heritage',
    brand: 'AURELIS',
    price: 2100,
    description: 'A tribute to classical luxury. Featuring a fluted gold bezel, champagne sunburst dial with vintage baton indexes, and hand-stitched cognac calfskin.',
    category: 'Heritage',
    colors: ['Champagne Gold', 'Cognac', 'Cream'],
    materials: ['Yellow Gold', 'Calfskin Leather', 'Hesalite Sapphire'],
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    ],
    model3D: '/models/watches/aurelis-heritage.glb',
    specifications: {
      caseDiameter: '38mm',
      caseThickness: '10.0mm',
      waterResistance: '50m / 5 ATM',
      movement: 'Caliber A-6800 Heritage Automatic',
      powerReserve: '50 Hours',
      crystal: 'Vintage Box-Curved Sapphire',
      strapWidth: '19mm',
    },
    features: [
      'Fluted 18k Gold Bezel',
      'Champagne Sunburst Dial',
      'Cognac Italian Calfskin Strap',
      'Vintage Hand-Polished Markers',
    ],
    stock: 14,
    featured: false,
    bestseller: true,
  },
  {
    name: 'AURELIS Abyss Diver Gold Edition',
    slug: 'aurelis-abyss-diver',
    brand: 'AURELIS',
    price: 3600,
    description: 'Professional 300m deep diver forged in 18k yellow gold casing with a deep ocean blue dial and luminescent ceramic rotating bezel.',
    category: 'Sport',
    colors: ['Ocean Blue', 'Yellow Gold'],
    materials: ['Rose Gold', 'Ceramic', 'Rubber'],
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=1200&q=80',
    ],
    model3D: '/models/watches/aurelis-abyss-diver.glb',
    specifications: {
      caseDiameter: '42mm',
      caseThickness: '12.5mm',
      waterResistance: '300m / 30 ATM',
      movement: 'Caliber A-9300 Ocean Master Automatic',
      powerReserve: '75 Hours',
      crystal: 'Scratch-Proof Sapphire',
      strapWidth: '22mm',
    },
    features: [
      '18k Yellow Gold Case & Bezel Accents',
      'Ceramic Unidirectional Rotating Bezel',
      'Super-LumiNova BGW9 Deep Blue Glow',
      'Integrated High-Flex Blue Rubber Strap',
    ],
    stock: 6,
    featured: true,
    bestseller: false,
  },
  {
    name: 'AURELIS Royal Perpetual Complication',
    slug: 'aurelis-royal-perpetual',
    brand: 'AURELIS',
    price: 5900,
    description: 'High-complication automatic featuring perpetual calendar indicators (day, date, month, leap year) crafted in mirror-polished 18k Rose Gold.',
    category: 'Executive',
    colors: ['Rose Gold', 'Ivory White'],
    materials: ['Rose Gold', 'Alligator Leather', 'Sapphire Glass'],
    images: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80',
    ],
    model3D: '/models/watches/aurelis-royal-perpetual.glb',
    specifications: {
      caseDiameter: '41.5mm',
      caseThickness: '11.2mm',
      waterResistance: '50m / 5 ATM',
      movement: 'Caliber A-9900 Perpetual Calendar Automatic',
      powerReserve: '100 Hours',
      crystal: 'Double Sapphire Glass Front & Back',
      strapWidth: '20mm',
    },
    features: [
      'Full Perpetual Calendar Mechanism (Day, Date, Month, Leap Year)',
      '18k Solid Rose Gold Polished Case',
      'Guilloché Clous de Paris Dial Pattern',
      'Hand-Stitched Matte Black Alligator Strap',
    ],
    stock: 2,
    featured: true,
    bestseller: true,
  },
];

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    if (products && products.length > 0) {
      return res.json(products);
    }
    return res.json(initialWatchesData);
  } catch (error) {
    res.json(initialWatchesData);
  }
};

export const getProductBySlug = async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (product) {
      return res.json(product);
    }
    const fallback = initialWatchesData.find((p) => p.slug === req.params.slug || p.id === req.params.slug);
    if (fallback) return res.json(fallback);
    res.status(404).json({ message: 'Watch not found' });
  } catch (error) {
    const fallback = initialWatchesData.find((p) => p.slug === req.params.slug || p.id === req.params.slug);
    if (fallback) return res.json(fallback);
    res.status(404).json({ message: 'Watch not found' });
  }
};

export const createProduct = async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const saved = await newProduct.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message, fallback: req.body });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product removed' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
