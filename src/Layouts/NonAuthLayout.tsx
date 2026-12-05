import { Outlet } from "react-router-dom";
import { Navbar } from "@/Components/Common/Navbar";
import { Footer } from "@/Components/Common/Footer";
import { BackgroundStickers } from "@/Components/Common/ToyIllustration";
export default function NonAuthLayout() {
  return (
    <div className="storefront">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <div className="storefront-body">
        <BackgroundStickers />
        <main id="main-content">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
