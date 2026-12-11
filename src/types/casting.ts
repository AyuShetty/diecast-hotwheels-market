export type SeriesType =
  | "RLC Exclusive"
  | "Super Treasure Hunt"
  | "Car Culture"
  | "Mainline";

export type RarityType =
  | "Grail"
  | "Ultra Rare"
  | "Rare"
  | "Uncommon"
  | "Common";

export type WheelType = "Real Riders" | "5-Spoke";

export type SilhouetteType =
  | "gt3rs"
  | "skyline-r34"
  | "mclaren-f1"
  | "ferrari-f40"
  | "rx7-fd"
  | "countach"
  | "supra-mk4"
  | "gt40"
  | "bmw-e30"
  | "gullwing"
  | "nsx-r"
  | "datsun-510"
  | "ae86"
  | "porsche-935"
  | "silvia-s15"
  | "pagani-zonda";

export type LiveryStyle =
  | "solid-spectraflame"
  | "racing-stripes"
  | "gulf-heritage"
  | "dtm-tri-stripe"
  | "jdm-tuner"
  | "carbon-hood"
  | "twin-stripe";

export interface DiecastCasting {
  id: string;
  name: string;
  brand: string;
  series: SeriesType;
  rarity: RarityType;
  year: number;
  condition: string;
  wheelType: WheelType;
  priceInr: number;
  collectorScore: number;
  cardNumber: string;
  paintFinish: string;
  chassisMaterial: string;
  silhouette: SilhouetteType;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  livery: LiveryStyle;
  description: string;
  isUserListing?: boolean;
  sellerName?: string;
}

export interface CartItem {
  casting: DiecastCasting;
  quantity: number;
}

export interface OrderReceipt {
  orderId: string;
  buyerName: string;
  city: string;
  paymentMethod: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  timestamp: string;
}

export type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "year-desc"
  | "score-desc";
