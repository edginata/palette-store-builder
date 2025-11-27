import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  featured?: boolean;
}

export default function DebugProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const { data, error: err } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (err) throw err;
      setProducts(data || []);
      setError(null);
    } catch (err: any) {
      setError(err.message || "Gagal memuat produk");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto">
        <div className="mb-6">
          <h1 className="font-display text-4xl font-bold text-foreground mb-2">
            🔍 Debug: Produk dari Supabase
          </h1>
          <p className="text-muted-foreground">
            Halaman ini hanya untuk development. Tampilkan raw JSON produk untuk memeriksa field `image` dan `description`.
          </p>
        </div>

        <div className="mb-4 flex gap-2">
          <Button onClick={loadProducts} disabled={loading}>
            {loading ? "Memuat..." : "Refresh Data"}
          </Button>
        </div>

        {error && (
          <Card className="border-destructive mb-4">
            <CardContent className="p-4">
              <p className="text-destructive font-medium">❌ Error: {error}</p>
            </CardContent>
          </Card>
        )}

        {loading && <p className="text-muted-foreground">Memuat produk...</p>}

        {!loading && products.length === 0 && !error && (
          <p className="text-muted-foreground">Tidak ada produk ditemukan.</p>
        )}

        {!loading && products.length > 0 && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Total: <strong>{products.length}</strong> produk
            </p>
            {products.map((product) => (
              <Card key={product.id}>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {product.name} <span className="text-xs text-muted-foreground">({product.id})</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="bg-muted p-3 rounded-md overflow-auto max-h-96">
                    <pre className="text-xs whitespace-pre-wrap break-words">
                      {JSON.stringify(
                        {
                          id: product.id,
                          name: product.name,
                          description: product.description,
                          price: product.price,
                          image: product.image,
                          category: product.category,
                          stock: product.stock,
                          featured: product.featured,
                        },
                        null,
                        2
                      )}
                    </pre>
                  </div>

                  {/* Preview image if URL is valid */}
                  {product.image && (
                    <div className="border border-border rounded-md p-2">
                      <p className="text-xs font-medium text-muted-foreground mb-2">
                        Preview Gambar:
                      </p>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full max-w-xs h-auto object-cover rounded"
                        onError={(e) => {
                          (e.target as HTMLImageElement).alt = "❌ Gambar tidak bisa dimuat";
                          (e.target as HTMLImageElement).style.background = "#f5f5f5";
                          (e.target as HTMLImageElement).style.padding = "20px";
                          (e.target as HTMLImageElement).style.textAlign = "center";
                        }}
                      />
                    </div>
                  )}

                  {/* Show description if exists */}
                  {product.description && (
                    <div className="border border-border rounded-md p-2">
                      <p className="text-xs font-medium text-muted-foreground mb-1">
                        Description (teks yang tampil di UI):
                      </p>
                      <p className="text-sm text-foreground">{product.description}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <div className="mt-8 p-4 bg-muted rounded-md border border-border">
          <p className="text-xs text-muted-foreground">
            <strong>💡 Tips:</strong> Jika kolom `image` berisi path bukan URL lengkap (mis. `public/batik.jpg`), 
            itu mungkin storage path — perlu di-map ke public URL. Jika `description` berisi teks URL, 
            itu yang tampil di bawah nama produk di card.
          </p>
        </div>
      </div>
    </div>
  );
}
