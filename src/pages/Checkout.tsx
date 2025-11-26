import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { NavLink } from "@/components/NavLink";

const Checkout = () => {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCart();
  const { user, loading: authLoading } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState("midtrans");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  // Redirect ke auth jika belum login
  if (!authLoading && !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 p-4">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <CardTitle className="text-2xl">Login Diperlukan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-600">
              Anda harus login terlebih dahulu untuk melakukan checkout.
            </p>
            <Button
              onClick={() => navigate("/auth")}
              className="w-full"
              size="lg"
            >
              Ke Halaman Login
            </Button>
            <NavLink to="/cart">
              <Button variant="outline" className="w-full">
                Kembali ke Keranjang
              </Button>
            </NavLink>
          </CardContent>
        </Card>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  // WhatsApp number
  const WHATSAPP_NUMBER = "6281939705360";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      toast.error("Mohon lengkapi semua data");
      return;
    }

    setLoading(true);
    
    try {
      // Generate WhatsApp message with order details
      let message = "*Pesanan Baru dari Talietnik*%0A%0A";
      message += `*Nama:* ${formData.name}%0A`;
      message += `*Email:* ${formData.email}%0A`;
      message += `*Telepon:* ${formData.phone}%0A`;
      message += `*Alamat:* ${formData.address}%0A%0A`;
      message += `*Metode Pembayaran:* ${paymentMethod === "midtrans" ? "Midtrans (E-wallet, Transfer, dll)" : "Transfer Bank Manual"}%0A%0A`;
      message += "*Detail Produk:*%0A";
      
      items.forEach((item) => {
        const itemTotal = formatPrice(item.price * item.quantity);
        message += `• ${item.name} x${item.quantity} = ${itemTotal}%0A`;
      });
      
      const totalFormatted = formatPrice(totalPrice);
      message += `%0A*Total: ${totalFormatted}*`;

      // Redirect to WhatsApp with pre-filled message
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
      window.open(whatsappUrl, "_blank");
      
      toast.success("Membuka WhatsApp untuk konfirmasi pesanan...");
      
      // Clear cart after opening WhatsApp
      clearCart();
    } catch (error: any) {
      toast.error(error.message || "Terjadi kesalahan saat memproses pesanan.");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold text-foreground mb-2">
            Keranjang Kosong
          </h2>
          <p className="text-muted-foreground font-body mb-6">
            Tidak ada produk untuk checkout
          </p>
          <NavLink to="/products">
            <Button size="lg">Belanja Sekarang</Button>
          </NavLink>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <h1 className="font-display text-4xl font-bold text-foreground mb-8">
          Checkout
        </h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-display">Data Penerima</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Masukkan nama lengkap"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Nomor Telepon</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="08xx-xxxx-xxxx"
                  />
                </div>
                <div>
                  <Label htmlFor="address">Alamat Lengkap</Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Masukkan alamat pengiriman lengkap"
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-display">Metode Pembayaran</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="flex items-center space-x-2 p-4 border border-border rounded-lg mb-3">
                    <RadioGroupItem value="midtrans" id="midtrans" />
                    <Label htmlFor="midtrans" className="flex-1 cursor-pointer font-body">
                      <div className="font-semibold">Midtrans</div>
                      <div className="text-sm text-muted-foreground">
                        Kartu Kredit, Transfer Bank, E-Wallet
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border border-border rounded-lg">
                    <RadioGroupItem value="transfer" id="transfer" />
                    <Label htmlFor="transfer" className="flex-1 cursor-pointer font-body">
                      <div className="font-semibold">Transfer Bank Manual</div>
                      <div className="text-sm text-muted-foreground">
                        BCA, Mandiri, BNI, BRI
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle className="font-display">Ringkasan Pesanan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm font-body">
                      <span className="text-muted-foreground">
                        {item.name} x {item.quantity}
                      </span>
                      <span className="font-medium">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between font-body">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between font-body">
                    <span className="text-muted-foreground">Ongkos Kirim</span>
                    <span>Gratis</span>
                  </div>
                  <div className="border-t border-border pt-2">
                    <div className="flex justify-between font-display font-bold text-lg">
                      <span>Total</span>
                      <span className="text-primary">{formatPrice(totalPrice)}</span>
                    </div>
                  </div>
                </div>
                <Button type="submit" className="w-full" size="lg" disabled={loading}>
                  {loading ? "Memproses..." : "Bayar Sekarang via WhatsApp"}
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  Klik tombol untuk mengirim pesanan ke WhatsApp
                </p>
              </CardContent>
            </Card>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
