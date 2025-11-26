import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  id: string;
  email: string;
  name: string;
  role: "user" | "admin";
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (email: string, password: string, name: string) => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Simulasi login - dalam aplikasi real gunakan API
      if (!email || !password) {
        throw new Error("Email dan password harus diisi");
      }
      if (password.length < 6) {
        throw new Error("Password minimal 6 karakter");
      }

      // Demo: email dengan "admin" akan menjadi admin
      const isAdminUser = email.includes("admin");

      const newUser: User = {
        id: Math.random().toString(36).substring(7),
        email,
        name: email.split("@")[0],
        role: isAdminUser ? "admin" : "user",
      };

      setUser(newUser);
      localStorage.setItem("user", JSON.stringify(newUser));
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string) => {
    setIsLoading(true);
    try {
      if (!email || !password || !name) {
        throw new Error("Semua field harus diisi");
      }
      if (password.length < 6) {
        throw new Error("Password minimal 6 karakter");
      }

      // Demo: email dengan "admin" akan menjadi admin
      const isAdminUser = email.includes("admin");

      const newUser: User = {
        id: Math.random().toString(36).substring(7),
        email,
        name,
        role: isAdminUser ? "admin" : "user",
      };

      setUser(newUser);
      localStorage.setItem("user", JSON.stringify(newUser));
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdmin: user?.role === "admin" || false,
        login,
        logout,
        register,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth harus digunakan dalam AuthProvider");
  }
  return context;
};
