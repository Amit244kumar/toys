import { BrowserRouter } from "react-router-dom";
import { Toaster } from "sonner";
import AppRoutes from "./Routes";
import { AuthProvider } from "./auth";
import { StoreProvider } from "@/Components/Common/Store";
import { AdminDataProvider } from "@/Components/Admin/AdminStore";
import { ScrollToTop } from "@/Components/Common/ScrollToTop";
export default function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <AdminDataProvider>
          <BrowserRouter>
            <ScrollToTop />
            <AppRoutes />
            <Toaster richColors position="bottom-right" />
          </BrowserRouter>
        </AdminDataProvider>
      </StoreProvider>
    </AuthProvider>
  );
}
