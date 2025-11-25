import { Product } from "@/types/product";
import batikPattern1 from "@/assets/batik-pattern-1.jpg";
import batikPattern2 from "@/assets/batik-pattern-2.jpg";
import batikPattern3 from "@/assets/batik-pattern-3.jpg";

export const sampleProducts: Product[] = [
  {
    id: "1",
    name: "Batik Parang Klasik",
    description: "Batik tulis dengan motif parang tradisional, cocok untuk acara formal dan resmi.",
    price: 450000,
    image: batikPattern1,
    category: "Batik Tulis",
    stock: 15,
    featured: true,
  },
  {
    id: "2",
    name: "Batik Kawung Elegan",
    description: "Batik cap dengan motif kawung yang timeless, sempurna untuk berbagai acara.",
    price: 350000,
    image: batikPattern2,
    category: "Batik Cap",
    stock: 20,
    featured: true,
  },
  {
    id: "3",
    name: "Batik Modern Geometris",
    description: "Batik printing dengan desain geometris modern, cocok untuk acara casual.",
    price: 250000,
    image: batikPattern3,
    category: "Batik Printing",
    stock: 30,
    featured: true,
  },
  {
    id: "4",
    name: "Batik Mega Mendung",
    description: "Batik tulis dengan motif mega mendung khas Cirebon, warna-warni cerah.",
    price: 500000,
    image: batikPattern1,
    category: "Batik Tulis",
    stock: 10,
  },
  {
    id: "5",
    name: "Batik Truntum Wedding",
    description: "Batik cap dengan motif truntum, pilihan sempurna untuk acara pernikahan.",
    price: 400000,
    image: batikPattern2,
    category: "Batik Cap",
    stock: 12,
  },
  {
    id: "6",
    name: "Batik Sekar Jagad",
    description: "Batik printing dengan motif sekar jagad yang beragam dan menarik.",
    price: 280000,
    image: batikPattern3,
    category: "Batik Printing",
    stock: 25,
  },
];
