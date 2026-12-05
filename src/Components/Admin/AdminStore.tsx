import { createContext, useContext, useState, type ReactNode } from "react";
import { categories as initialCategories } from "@/helpers/demo-data";
import { customers, initialOffers } from "@/helpers/admin-data";
import type { Category } from "@/helpers/types";
interface AdminStore {
  categories: Category[];
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
  offers: typeof initialOffers;
  setOffers: React.Dispatch<React.SetStateAction<typeof initialOffers>>;
  customers: typeof customers;
  setCustomers: React.Dispatch<React.SetStateAction<typeof customers>>;
  settings: Record<string, string>;
  saveSettings: (value: Record<string, string>) => void;
}
const Context = createContext<AdminStore | null>(null);
export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState(initialCategories),
    [offers, setOffers] = useState(initialOffers),
    [people, setCustomers] = useState(customers),
    [settings, saveSettings] = useState<Record<string, string>>({
      name: "PlayNest",
      email: "hello@playnest.example",
      phone: "",
      gst: "",
      memberDiscount: "10",
      freeDelivery: "0",
      codLimit: "5000",
      codFee: "0",
      pincodes: "560001, 400001, 110001, 411001",
      announcement: "A little more play. A lot more joy.",
      about: "Thoughtful toys for curious little minds.",
      shipping: "Shipping policy awaiting owner review.",
      returns: "Return policy awaiting owner review.",
      privacy: "Privacy policy awaiting owner review.",
      terms: "Terms awaiting owner review.",
    });
  return (
    <Context.Provider
      value={{
        categories,
        setCategories,
        offers,
        setOffers,
        customers: people,
        setCustomers,
        settings,
        saveSettings,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useAdminData() {
  const value = useContext(Context);
  if (!value) throw new Error("useAdminData requires AdminDataProvider");
  return value;
}
