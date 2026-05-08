// Shared types & mock data for Anand Jewels
export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  metalType: string;
  purity: string;
  weightGm: number;
  retailPrice: number;
  image: string;
  badge?: string;
  isNew?: boolean;
}

export interface Category {
  name: string;
  slug: string;
  image: string;
  count: number;
}

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: "1",
    slug: "22k-gold-kundan-necklace",
    name: "Kundan Bridal Necklace",
    category: "Necklaces",
    metalType: "Gold",
    purity: "22K",
    weightGm: 28.5,
    retailPrice: 195000,
    image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=80",
    badge: "BIS Hallmarked",
    isNew: true,
  },
  {
    id: "2",
    slug: "custom-gold-cocktail-ring",
    name: "Cocktail Gold Ring",
    category: "Rings",
    metalType: "Gold",
    purity: "18K",
    weightGm: 6.2,
    retailPrice: 45000,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80",
    badge: "Bespoke Design",
  },
  {
    id: "3",
    slug: "gold-jhumka-earrings",
    name: "Temple Jhumka Earrings",
    category: "Earrings",
    metalType: "Gold",
    purity: "22K",
    weightGm: 8.9,
    retailPrice: 62000,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80",
    badge: "BIS Hallmarked",
    isNew: true,
  },
  {
    id: "4",
    slug: "gold-mangalsutra-pendant",
    name: "Heritage Mangalsutra",
    category: "Necklaces",
    metalType: "Gold",
    purity: "22K",
    weightGm: 12.1,
    retailPrice: 85000,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80",
    badge: "Handcrafted",
  },
  {
    id: "5",
    slug: "gold-bangle-set",
    name: "Kadha Bangle Set (4pc)",
    category: "Bangles",
    metalType: "Gold",
    purity: "22K",
    weightGm: 42.0,
    retailPrice: 285000,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80",
    badge: "BIS Hallmarked",
  },
  {
    id: "6",
    slug: "minimalist-gold-studs",
    name: "Minimalist Gold Studs",
    category: "Daily Wear",
    metalType: "Gold",
    purity: "18K",
    weightGm: 2.5,
    retailPrice: 18000,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80",
    isNew: true,
  },
  {
    id: "7",
    slug: "gold-stacking-ring",
    name: "Anand Stacking Ring",
    category: "Daily Wear",
    metalType: "Gold",
    purity: "18K",
    weightGm: 3.2,
    retailPrice: 22000,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80",
    badge: "Minimalist",
  },
  {
    id: "8",
    slug: "antique-gold-haaram",
    name: "Antique Gold Haaram",
    category: "Necklaces",
    metalType: "Gold",
    purity: "22K",
    weightGm: 55.0,
    retailPrice: 380000,
    image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&q=80",
    badge: "BIS Hallmarked",
  },
];

export const CATEGORIES: Category[] = [
  { name: "Bridal Vault",    slug: "gold",          image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400&q=80", count: 38 },
  { name: "Gold Rings",      slug: "gold",          image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80", count: 148 },
  { name: "Necklaces",       slug: "gold",          image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&q=80", count: 94 },
  { name: "Kadha Bangles",   slug: "gold",          image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80", count: 67 },
  { name: "Daily Wear",      slug: "daily-wear",    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80", count: 185 },
];

export function formatPrice(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}
