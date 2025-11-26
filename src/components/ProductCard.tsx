import { Product } from "@/types/product";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useEffect } from "react";
interface ProductCardProps {
  product: Product;
}
export const ProductCard = ({
  product
}: ProductCardProps) => {
  const {
    addItem
  } = useCart();
  useEffect(() => {
    // Debug log to help identify image path issues in the browser console
    // eslint-disable-next-line no-console
    console.log("Product image:", product.image);
  }, [product.image]);
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0
    }).format(price);
  };
  return (
    <Card className="group overflow-hidden shadow-elegant hover:shadow-hover transition-all duration-300">
      <div className="relative overflow-hidden aspect-square hover:scale-105 transition-transform duration-300">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover"
        />

        {product.stock < 10 && (
          <span className="absolute top-2 right-2 bg-accent text-accent-foreground px-2 py-1 rounded-md text-xs font-medium">
            Stok Terbatas
          </span>
        )}
      </div>

      <CardContent className="p-4 space-y-2">
        <p className="text-xs text-muted-foreground font-body uppercase tracking-wide">
          {product.category}
        </p>
        <h3 className="font-display text-lg font-semibold text-foreground line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground font-body line-clamp-2">
          {product.description}
        </p>
        <p className="font-display text-xl font-bold text-primary">
          {formatPrice(product.price)}
        </p>
        {/* DEBUG: show image URL for troubleshooting */}
        <div className="text-xs text-muted-foreground truncate mt-2">{String(product.image)}</div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button onClick={() => addItem(product)} disabled={product.stock === 0} className="w-full font-body" size="lg">
          <ShoppingCart className="mr-2 h-4 w-4" />
          {product.stock === 0 ? "Stok Habis" : "Tambah ke Keranjang"}
        </Button>
      </CardFooter>
    </Card>
  );
};