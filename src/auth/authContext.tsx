import { createContext, useContext, useState, type ReactNode } from "react";
interface DemoUser {
  name: string;
  email: string;
}
const AuthContext = createContext<{
  user: DemoUser | null;
  isAuthenticated: boolean;
  signIn: (user: DemoUser) => void;
  signOut: () => void;
} | null>(null);
export function AuthProvider({
  children,
  initialUser = null,
}: {
  children: ReactNode;
  initialUser?: DemoUser | null;
}) {
  const [user, setUser] = useState<DemoUser | null>(initialUser);
  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, signIn: setUser, signOut: () => setUser(null) }}
    >
      {children}
    </AuthContext.Provider>
  );
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth requires AuthProvider");
  return context;
}
