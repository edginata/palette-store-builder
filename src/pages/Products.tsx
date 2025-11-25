import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { sampleProducts } from "@/data/products";
import { Button } from "@/components/ui/button";

const Products = () => {
  const [filter, setFilter] = useState<string>("all");

  const categories = ["all", "Batik Tulis", "Batik Cap", "Batik Printing"];
  
  const filteredProducts = filter === "all" 
    ? sampleProducts 
    : sampleProducts.filter(p => p.category === filter);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Koleksi Batik Kami
          </h1>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Temukan batik pilihan dengan berbagai motif dan kategori
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <Button
              key={cat}
              onClick={() => setFilter(cat)}
              variant={filter === cat ? "default" : "outline"}
              className="font-body"
            >
              {cat === "all" ? "Semua Produk" : cat}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
