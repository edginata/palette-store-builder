import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { supabase } from "@/integrations/supabase/client";
import { Product } from "@/types/product";
import { NavLink } from "@/components/NavLink";
import { ArrowRight } from "lucide-react";
import heroBatik from "@/assets/hero-batik.jpg";

const Index = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("featured", true)
      .limit(3);
    
    if (data) setFeaturedProducts(data);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroBatik}
            alt="Batik Collection"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/30" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-6 animate-fade-in">
              Talietnik
            </h1>
            <p className="font-body text-xl md:text-2xl text-foreground/90 mb-8 leading-relaxed">
              Koleksi Batik Tradisional & Modern Berkualitas Tinggi
            </p>
            <div className="flex flex-wrap gap-4 animate-slide-in-left" style={{ animationDelay: '0.2s' }}>
              <NavLink to="/products">
                <Button size="lg" className="font-body text-lg group">
                  Lihat Koleksi
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </NavLink>
              <NavLink to="/about">
                <Button variant="outline" size="lg" className="font-body text-lg">
                  Tentang Kami
                </Button>
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Produk Unggulan
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Pilihan terbaik dari koleksi batik kami yang paling diminati
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 animate-stagger">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <NavLink to="/products">
            <Button size="lg" variant="outline" className="font-body">
              Lihat Semua Produk
            </Button>
          </NavLink>
        </div>
      </section>

      {/* Features */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center animate-scale-up" style={{ animationDelay: '0s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">✨</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                Kualitas Premium
              </h3>
              <p className="font-body text-muted-foreground">
                Batik berkualitas tinggi dengan bahan pilihan dan pewarna alami
              </p>
            </div>

            <div className="text-center animate-scale-up" style={{ animationDelay: '0.1s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎨</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                Desain Eksklusif
              </h3>
              <p className="font-body text-muted-foreground">
                Motif tradisional dan modern dari pengrajin berpengalaman
              </p>
            </div>

            <div className="text-center animate-scale-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🚚</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                Pengiriman Gratis
              </h3>
              <p className="font-body text-muted-foreground">
                Gratis ongkir ke seluruh Indonesia untuk pembelian tertentu
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
