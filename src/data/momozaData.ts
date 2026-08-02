export interface MenuItem {
  id: string;
  name: string;
  category: 'momos' | 'teas' | 'coffees' | 'combos' | 'sides';
  description: string;
  priceHalf: number; // 6 pcs or regular size
  priceFull: number; // 10 pcs or large size
  isVeg: boolean; // Always true for Momoza, but kept for badge display
  isJainAvailable?: boolean;
  isBestseller?: boolean;
  spiceLevel: 0 | 1 | 2 | 3; // 0=mild, 1=medium, 2=spicy, 3=super spicy
  rating: number;
  reviewCount: number;
  image: string;
  tags: string[];
}

export interface CustomizationOptions {
  portion: 'half' | 'full';
  cookingStyle: 'steamed' | 'fried' | 'pan_fried_chilli' | 'tandoori_malai' | 'kurkure_crispy';
  spiceLevel: 'mild' | 'medium' | 'spicy';
  extraDips: string[];
  specialInstructions: string;
}

export interface CartItem {
  id: string; // unique ID including customization
  menuItem: MenuItem;
  customization: CustomizationOptions;
  unitPrice: number;
  quantity: number;
}

export interface StoreLocation {
  name: string;
  address: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email: string;
  openingHours: string;
  isOpen: boolean;
  coordinates: {
    lat: number;
    lng: number;
  };
  deliveryRadiusKm: number;
  popularAreas: string[];
}

export interface LoyaltyTier {
  name: string;
  minPoints: number;
  badge: string;
  color: string;
  perks: string[];
}

export interface Coupon {
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
}

export interface Order {
  orderId: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  orderType: 'delivery' | 'pickup' | 'dine_in';
  deliveryAddress?: {
    area: string;
    street: string;
    landmark: string;
    phone: string;
    name: string;
  };
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'cod';
  paymentStatus: 'paid' | 'pending';
  orderStatus: 'received' | 'preparing' | 'ready_out' | 'delivered';
  pointsEarned: number;
  estimatedTimeMinutes: number;
}

export const STORE_DETAILS: StoreLocation = {
  name: "Momoza - 100% Pure Veg Momo & Tea Hub",
  address: "KB Road, Malpani Chariali",
  landmark: "Near Malpani Complex, Opposite SBI ATM",
  city: "North Lakhimpur",
  state: "Assam",
  pincode: "787001",
  phone: "+91 98540 12345",
  email: "hello@momoza.in",
  openingHours: "10:00 AM - 10:00 PM (Mon - Sun)",
  isOpen: true,
  coordinates: {
    lat: 27.2361,
    lng: 94.1039
  },
  deliveryRadiusKm: 7,
  popularAreas: [
    "Malpani Chariali",
    "KB Road",
    "CD Road",
    "Ward No. 8",
    "Circuit House Road",
    "North Lakhimpur College Road",
    "Bypass Chariali",
    "Saboti",
    "Nakari"
  ]
};

export const LOYALTY_TIERS: LoyaltyTier[] = [
  {
    name: "Veggie Starter",
    minPoints: 0,
    badge: "🌱",
    color: "bg-emerald-100 text-emerald-800 border-emerald-300",
    perks: ["Earn 10 pts per ₹100", "Welcome 50 bonus points", "Birthday surprise treat"]
  },
  {
    name: "Momo Enthusiast",
    minPoints: 300,
    badge: "🥟",
    color: "bg-amber-100 text-amber-800 border-amber-300",
    perks: ["Earn 12 pts per ₹100", "Free Kullad Chai on orders above ₹299", "10% off on birthday week"]
  },
  {
    name: "Momoza Master",
    minPoints: 800,
    badge: "👑",
    color: "bg-purple-100 text-purple-800 border-purple-300",
    perks: ["Earn 15 pts per ₹100", "Priority kitchen preparation", "Free delivery forever", "Exclusive new item tasting invites"]
  }
];

export const AVAILABLE_COUPONS: Coupon[] = [
  {
    code: "MOMOZA100",
    description: "Flat ₹100 OFF on orders above ₹399",
    discountType: "fixed",
    discountValue: 100,
    minOrderValue: 399
  },
  {
    code: "PUREVEG20",
    description: "20% OFF up to ₹120 for Veggie Lovers",
    discountType: "percentage",
    discountValue: 20,
    minOrderValue: 249,
    maxDiscount: 120
  },
  {
    code: "LAKHIMPURFIRST",
    description: "Flat ₹50 OFF on your first online order",
    discountType: "fixed",
    discountValue: 50,
    minOrderValue: 199
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // MOMOS
  {
    id: "m1",
    name: "Classic Steamed Paneer & Veg Momo",
    category: "momos",
    description: "Handcrafted soft thin dough filled with grated fresh paneer, cabbage, carrots, spring onions & aromatic Himalayan spices. Served with hot red chili garlic chutney & sesame dip.",
    priceHalf: 90,
    priceFull: 140,
    isVeg: true,
    isJainAvailable: true,
    isBestseller: true,
    spiceLevel: 1,
    rating: 4.9,
    reviewCount: 342,
    image: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=800&q=80",
    tags: ["Steamed", "Fresh Paneer", "Top Pick"]
  },
  {
    id: "m2",
    name: "Crispy Fried Schezwan Veg Momo",
    category: "momos",
    description: "Golden fried crunchy dumplings packed with seasoned crunchy vegetables and tossed lightly in authentic house Schezwan chili glaze.",
    priceHalf: 110,
    priceFull: 170,
    isVeg: true,
    isBestseller: true,
    spiceLevel: 2,
    rating: 4.8,
    reviewCount: 289,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80",
    tags: ["Fried", "Crispy", "Spicy"]
  },
  {
    id: "m3",
    name: "Pan-Fried Chilli Cheese Momo",
    category: "momos",
    description: "Pan-seared momos with molten mozzarella cheese, sweet corn, bell peppers, garlic butter, and scallions in a sizzling wok sauce.",
    priceHalf: 130,
    priceFull: 190,
    isVeg: true,
    isBestseller: true,
    spiceLevel: 2,
    rating: 4.9,
    reviewCount: 410,
    image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=800&q=80",
    tags: ["Cheesy", "Pan-Fried", "Chef Special"]
  },
  {
    id: "m4",
    name: "Assamese Jhol Momo (Spiced Broth)",
    category: "momos",
    description: "Steamed pure veg momos immersed in a bowl of hot, tangy sesame, peanut & roasted tomato spicy jhol (broth) crafted with Lakhimpur herbs.",
    priceHalf: 120,
    priceFull: 180,
    isVeg: true,
    spiceLevel: 2,
    rating: 4.9,
    reviewCount: 215,
    image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=800&q=80",
    tags: ["Authentic Jhol", "Himalayan Broth", "Must Try"]
  },
  {
    id: "m5",
    name: "Tandoori Malai Veg Momo",
    category: "momos",
    description: "Marinated in thick spiced cashew yogurt and grilled over clay tandoor flames, finished with fresh cream, chaat masala, and coriander.",
    priceHalf: 140,
    priceFull: 210,
    isVeg: true,
    spiceLevel: 1,
    rating: 4.8,
    reviewCount: 198,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
    tags: ["Tandoori", "Creamy Malai", "Smoky"]
  },
  {
    id: "m6",
    name: "Kurkure Crunchy Corn & Cheese Momo",
    category: "momos",
    description: "Double coated with crushed cornflakes for extra loud crunch, stuffed with sweet corn, jalapenos & melted cheese blend.",
    priceHalf: 130,
    priceFull: 195,
    isVeg: true,
    spiceLevel: 1,
    rating: 4.7,
    reviewCount: 176,
    image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=800&q=80",
    tags: ["Super Crunchy", "Kids Favorite", "Cheese"]
  },
  {
    id: "m7",
    name: "Whole Wheat Healthy Steamed Veg Momo",
    category: "momos",
    description: "Zero refined flour! Crafted with 100% whole wheat outer skin and stuffed with organic veggies, broccoli, and light herbs.",
    priceHalf: 100,
    priceFull: 155,
    isVeg: true,
    isJainAvailable: true,
    spiceLevel: 0,
    rating: 4.6,
    reviewCount: 142,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    tags: ["Healthy", "Whole Wheat", "Low Calorie"]
  },

  // TEAS & ASSAM BREWS
  {
    id: "t1",
    name: "Special Kullad Masala Chai",
    category: "teas",
    description: "Authentic Assam CTC tea leaf brewed with freshly crushed ginger, cardamom, clove & cinnamon, served piping hot in eco-friendly clay Kullad.",
    priceHalf: 30,
    priceFull: 50, // Large Kullad
    isVeg: true,
    isBestseller: true,
    spiceLevel: 0,
    rating: 4.95,
    reviewCount: 520,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80",
    tags: ["Clay Kullad", "Assam CTC", "Hot Bestseller"]
  },
  {
    id: "t2",
    name: "Desi Elaichi Ginger Milk Tea",
    category: "teas",
    description: "Classic Assam tea infused with green cardamom pods and freshly grated ginger root for an aromatic, refreshing brew.",
    priceHalf: 25,
    priceFull: 45,
    isVeg: true,
    spiceLevel: 0,
    rating: 4.8,
    reviewCount: 230,
    image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=800&q=80",
    tags: ["Fresh Ginger", "Cardamom", "Comforting"]
  },
  {
    id: "t3",
    name: "Kashmiri Saffron Kahwa Tea",
    category: "teas",
    description: "Exquisite green tea brewed with original Kashmiri saffron strands, crushed almonds, cardamom, and cinnamon.",
    priceHalf: 60,
    priceFull: 90,
    isVeg: true,
    spiceLevel: 0,
    rating: 4.9,
    reviewCount: 110,
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80",
    tags: ["Premium Saffron", "Almond Crunch", "Herbal"]
  },
  {
    id: "t4",
    name: "Fresh Mint & Lemon Assam Green Tea",
    category: "teas",
    description: "Organic whole leaf Assam green tea steeped with fresh spearmint leaves and wild Assam lemon squeeze.",
    priceHalf: 40,
    priceFull: 70,
    isVeg: true,
    spiceLevel: 0,
    rating: 4.7,
    reviewCount: 145,
    image: "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80",
    tags: ["Detox", "Organic", "Zero Sugar Available"]
  },

  // COFFEES & COLD DRINKS
  {
    id: "c1",
    name: "Malpani Special Thick Cold Coffee with Vanilla Ice Cream",
    category: "coffees",
    description: "Rich espresso blended with creamy chilled milk, dark chocolate drizzle, and topped with a generous scoop of vanilla ice cream.",
    priceHalf: 80,
    priceFull: 120,
    isVeg: true,
    isBestseller: true,
    spiceLevel: 0,
    rating: 4.9,
    reviewCount: 480,
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
    tags: ["Chilled", "Ice Cream Top", "Choco Fudge"]
  },
  {
    id: "c2",
    name: "Hazelnut Iced Frappe",
    category: "coffees",
    description: "Smooth double-shot Arabica blend shaken with roasted hazelnut syrup, crushed ice, and whipped topping.",
    priceHalf: 90,
    priceFull: 135,
    isVeg: true,
    spiceLevel: 0,
    rating: 4.8,
    reviewCount: 205,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",
    tags: ["Hazelnut", "Iced", "Arabica Blend"]
  },
  {
    id: "c3",
    name: "Hot Cappuccino with Cinnamon Dust",
    category: "coffees",
    description: "Freshly pulled espresso topped with dense microfoam milk and dusted with roasted Ceylon cinnamon.",
    priceHalf: 70,
    priceFull: 100,
    isVeg: true,
    spiceLevel: 0,
    rating: 4.7,
    reviewCount: 160,
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80",
    tags: ["Espresso", "Hot Foam", "Classic"]
  },
  {
    id: "c4",
    name: "Spiced Assam Lemon Mint Mojito",
    category: "coffees",
    description: "Refreshing cooler made with Lakhimpur Kaji Nemu (Assam lemon), crushed mint, black salt, cumin, and sparkling soda.",
    priceHalf: 60,
    priceFull: 90,
    isVeg: true,
    spiceLevel: 0,
    rating: 4.8,
    reviewCount: 220,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    tags: ["Cooler", "Assam Lemon", "Fizzy"]
  },

  // COMBOS
  {
    id: "cb1",
    name: "Momoza Duo Combo (1 Plate Momo + 2 Kullad Chais)",
    category: "combos",
    description: "1 Full Plate Classic Steamed Veg Momo (10 Pcs) + 2 Piping Hot Special Kullad Masala Chais + Extra Spicy Garlic & Mayo Dips.",
    priceHalf: 170, // Regular size
    priceFull: 220, // Large size
    isVeg: true,
    isBestseller: true,
    spiceLevel: 1,
    rating: 4.95,
    reviewCount: 610,
    image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=800&q=80",
    tags: ["Combo Deal", "Save ₹40", "Perfect Pair"]
  },
  {
    id: "cb2",
    name: "Momoza Family Feast Box",
    category: "combos",
    description: "1 Full Steamed Veg Momo (10 pcs) + 1 Full Pan-Fried Chilli Cheese Momo (10 pcs) + 1 Full Kurkure Momo (10 pcs) + 4 Cold Coffees/Chais + 3 Gourmet Dips.",
    priceHalf: 499,
    priceFull: 699,
    isVeg: true,
    spiceLevel: 2,
    rating: 4.9,
    reviewCount: 180,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
    tags: ["Family Size", "3 Variety Momos", "Mega Savings"]
  },

  // SIDES & DIPS
  {
    id: "sd1",
    name: "Extra Fiery Schezwan Garlic Sauce (100ml)",
    category: "sides",
    description: "Signature house-made roasted red chili and crushed garlic sauce.",
    priceHalf: 20,
    priceFull: 35,
    isVeg: true,
    spiceLevel: 3,
    rating: 4.9,
    reviewCount: 310,
    image: "https://images.unsplash.com/photo-1582169296194-e4d644c48063?auto=format&fit=crop&w=800&q=80",
    tags: ["Extra Dip", "Super Spicy"]
  },
  {
    id: "sd2",
    name: "Creamy Garlic Mayonnaise Dip (100ml)",
    category: "sides",
    description: "100% Eggless rich garlic mayonnaise dip.",
    priceHalf: 20,
    priceFull: 35,
    isVeg: true,
    spiceLevel: 0,
    rating: 4.8,
    reviewCount: 260,
    image: "https://images.unsplash.com/photo-1528751014936-863e6e7a319c?auto=format&fit=crop&w=800&q=80",
    tags: ["100% Eggless", "Creamy"]
  }
];

export const MOCK_REVIEWS = [
  {
    id: "r1",
    name: "Anupam Borah",
    location: "KB Road, North Lakhimpur",
    rating: 5,
    date: "Yesterday",
    comment: "The best pure veg momos in North Lakhimpur! Their Jhol momo with authentic Assam spices and hot Kullad tea is an unbeatable combination. Hygiene is 10/10!"
  },
  {
    id: "r2",
    name: "Priya Sharma",
    location: "Near Malpani Chariali",
    rating: 5,
    date: "3 days ago",
    comment: "Finally a 100% veg restaurant near Malpani Chariali where my family can eat without worry. The Pan-Fried Chilli Cheese Momo and Hazelnut Cold Coffee are heavenly!"
  },
  {
    id: "r3",
    name: "Rupam Gogoi",
    location: "CD Road, Lakhimpur",
    rating: 5,
    date: "1 week ago",
    comment: "Ordered via their online delivery to CD Road. Reached in 20 minutes piping hot! Earned 30 Momo Points on my loyalty account too."
  }
];
