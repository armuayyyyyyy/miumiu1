export type CakeCategory = 'all' | 'cream' | 'fruit' | 'tea';

export interface CakeSizeOption {
  label: string;
  servings: string;
  price: number;
}

export interface CakeProduct {
  id: string;
  name: string;
  englishName: string;
  category: Exclude<CakeCategory, 'all'>;
  categoryLabel: string;
  image: string;
  shortDescription: string;
  fullDescription: string;
  flavorNotes: string[];
  ingredients: string;
  sizes: CakeSizeOption[];
  featuredTag?: string;
}

export interface CustomCakeConfig {
  sizeId: string;
  spongeId: string;
  fillingId: string;
  frostingId: string;
  blessingText: string;
  candleCount: string;
}

export interface CartItem {
  cartItemId: string;
  type: 'standard' | 'custom';
  productId?: string;
  name: string;
  englishName?: string;
  image?: string;
  sizeLabel: string;
  unitPrice: number;
  quantity: number;
  note?: string;
  customDetails?: {
    spongeLabel: string;
    fillingLabel: string;
    frostingLabel: string;
    frostingHex: string;
    blessingText: string;
  };
}

export type DeliveryMethod = 'pickup' | 'delivery';
export type PaymentMethod = 'credit_card' | 'line_pay' | 'store_pay';

export interface PickupDetails {
  deliveryMethod: DeliveryMethod;
  pickupDate: string;
  pickupTime: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  address: string;
  orderNote: string;
  paymentMethod: PaymentMethod;
}

export interface OrderConfirmation {
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  pickup: PickupDetails;
}
