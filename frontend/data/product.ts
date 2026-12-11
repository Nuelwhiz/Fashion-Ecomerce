export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  images?: string[];
  description?: string;
  discountPrice?: number;
  sizes?: string[];
  colors?: string[];
  stock?: number;
  sku?: string;
  featured?: boolean;
  active?: boolean;
  published?: boolean;
  createdAt?: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Luxury Senator Wear",
    category: "Senator Wears",
    price: 45000,
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
    featured: true,
    stock: 8,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Ivory"],
  },
  {
    id: 2,
    name: "Classic Agbada",
    category: "Native Wears",
    price: 80000,
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
    featured: true,
    stock: 5,
    sizes: ["M", "L", "XL"],
    colors: ["Cream", "Gold"],
  },
  {
    id: 3,
    name: "Premium Native",
    category: "premium native wears",
    price: 55000,
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",
    featured: true,
    stock: 6,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Navy", "White"],
  },
  {
    id: 4,
    name: "Corporate Suit",
    category: "corporate wears",
    price: 95000,
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49",
    stock: 4,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Charcoal", "Navy"],
  },
  {
    id: 5,
    name: "Executive Senator",
    category: "Senator Wears",
    price: 120000,
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85",
    featured: true,
    stock: 7,
    sizes: ["M", "L", "XL"],
    colors: ["Black", "Navy"],
  },
  {
    id: 6,
    name: "Heritage Native",
    category: "Native Wears",
    price: 95000,
    image:
      "https://images.unsplash.com/photo-1610652492500-ded49ceeb378?auto=format&fit=crop&w=1200&q=85",
    stock: 3,
    sizes: ["M", "L", "XL"],
    colors: ["Cream", "Brown"],
  },
  {
    id: 7,
    name: "Modern Classic",
    category: "Casual",
    price: 75000,
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85",
    stock: 10,
    sizes: ["S", "M", "L"],
    colors: ["Blue", "White"],
  },
  {
    id: 8,
    name: "The Signature Set",
    category: "Senator Wears",
    price: 110000,
    image:
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1200&q=85",
    stock: 2,
    sizes: ["M", "L", "XL"],
    colors: ["Black", "Gold"],
  },
  {
    id: 9,
    name: "Classic Heritage",
    category: "Native Wears",
    price: 90000,
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85",
    stock: 1,
    sizes: ["S", "M", "L"],
    colors: ["Ivory", "Green"],
  },
  {
    id: 10,
    name: "Emifex Essential",
    category: "Casual",
    price: 65000,
    image:
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1200&q=85",
    stock: 0,
    sizes: ["S", "M", "L"],
    colors: ["White", "Blue"],
  },
];