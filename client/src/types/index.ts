export interface WatchSpecifications {
  caseDiameter: string;
  caseThickness: string;
  waterResistance: string;
  movement: string;
  powerReserve: string;
  crystal: string;
  strapWidth: string;
}

export interface WatchProduct {
  id: string;
  _id?: string;
  name: string;
  slug: string;
  brand: string;
  price: number;
  description: string;
  category: 'Executive' | 'Chronograph' | 'Tourbillon' | 'Heritage' | 'Sport';
  colors: string[];
  materials: string[];
  images: string[];
  model3D: string;
  specifications: WatchSpecifications;
  features: string[];
  stock: number;
  featured: boolean;
  bestseller: boolean;
}

export interface CustomizationOptions {
  caseMaterial: 'Stainless Steel' | 'Titanium' | 'Rose Gold' | 'Black DLC';
  strap: 'Black Leather' | 'Brown Leather' | 'Metal Bracelet' | 'Rubber';
  dialColor: 'Onyx Black' | 'Sunburst Silver' | 'Midnight Blue' | 'Emerald Green';
}

export interface CartItem {
  product: WatchProduct;
  quantity: number;
  customization?: CustomizationOptions;
  unitPrice: number;
}

export interface FilterState {
  searchQuery: string;
  category: string;
  material: string;
  color: string;
  priceRange: [number, number];
  sortBy: 'featured' | 'price-low' | 'price-high' | 'newest' | 'bestseller';
}

export interface CustomerDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface OrderPayload {
  customer: CustomerDetails;
  items: {
    product: string;
    name: string;
    price: number;
    quantity: number;
    customizations?: CustomizationOptions;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
  paymentMethod?: string;
}
