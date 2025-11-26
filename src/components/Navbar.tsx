import { ShoppingCart, Menu, User, LogOut, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/hooks/useAuth";
import { NavLink } from "@/components/NavLink";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export const Navbar = () => {
  const { totalItems } = useCart();
  const { user, isAdmin, signOut } = useAuth();

  const navLinks = [
    { to: "/", label: "Beranda" },
    { to: "/products", label: "Produk" },
    { to: "/about", label: "Tentang" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <NavLink to="/" className="flex items-center space-x-2">
            <h1 className="font-display text-2xl font-bold text-primary">
              Talietnik
            </h1>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="font-body text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                activeClassName="text-primary"
              >
                {link.label}
              </NavLink>
            ))}
            {isAdmin && (
              <NavLink
                to="/admin"
                className="font-body text-sm font-medium text-foreground/80 hover:text-primary transition-colors flex items-center gap-1"
                activeClassName="text-primary"
              >
                <Shield className="h-4 w-4" />
                Admin
              </NavLink>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <NavLink to="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center font-medium">
                    {totalItems}
                  </span>
                )}
              </Button>
            </NavLink>

            {user ? (
              <Button variant="ghost" size="sm" onClick={signOut} className="hidden md:flex">
                <LogOut className="h-4 w-4 mr-2" />
                Keluar
              </Button>
            ) : (
              <NavLink to="/auth" className="hidden md:block">
                <Button variant="ghost" size="sm">
                  <User className="h-4 w-4 mr-2" />
                  Masuk
                </Button>
              </NavLink>
            )}

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col space-y-4 mt-8">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      className="font-body text-lg font-medium text-foreground/80 hover:text-primary transition-colors"
                      activeClassName="text-primary"
                    >
                      {link.label}
                    </NavLink>
                  ))}
                  {isAdmin && (
                    <NavLink
                      to="/admin"
                      className="font-body text-lg font-medium text-foreground/80 hover:text-primary transition-colors flex items-center gap-2"
                      activeClassName="text-primary"
                    >
                      <Shield className="h-5 w-5" />
                      Admin
                    </NavLink>
                  )}
                  {user ? (
                    <Button variant="ghost" onClick={signOut} className="justify-start">
                      <LogOut className="h-5 w-5 mr-2" />
                      Keluar
                    </Button>
                  ) : (
                    <NavLink to="/auth">
                      <Button variant="ghost" className="justify-start">
                        <User className="h-5 w-5 mr-2" />
                        Masuk
                      </Button>
                    </NavLink>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};
