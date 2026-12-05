import { renderToString } from "react-dom/server";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "@/auth";
import { StoreProvider } from "@/Components/Common/Store";
import { AdminDataProvider } from "@/Components/Admin/AdminStore";
import NonAuthLayout from "@/Layouts/NonAuthLayout";
import VerticalLayout from "@/Layouts/VerticalLayout";
import AdminLayout from "@/Layouts/AdminLayout";
import {
  publicRoutes,
  authRoutes,
  portalRoutes,
  adminRoutes,
  type RouteConfig,
} from "@/Routes/allRoutes";

export function checkRoutes() {
  let count = 0;
  for (const [routes, layout] of [
    [publicRoutes, <NonAuthLayout />],
    [authRoutes, null],
    [portalRoutes, <VerticalLayout />],
    [adminRoutes, <AdminLayout />],
  ] as const) {
    for (const route of routes) {
      let path = route.path.replace(":policy", "shipping");
      path = path.replace(":id", path.includes("products") ? "little-explorer-blocks" : "PN-1042");
      const markup = renderToString(
        <AuthProvider initialUser={{ name: "Ananya Rao", email: "ananya@example.com" }}>
          <StoreProvider>
            <AdminDataProvider>
              <MemoryRouter initialEntries={[path]}>
                <Routes>
                  {layout ? (
                    <Route element={layout}>
                      <Route path={route.path} element={route.component} />
                    </Route>
                  ) : (
                    <Route path={route.path} element={route.component} />
                  )}
                </Routes>
              </MemoryRouter>
            </AdminDataProvider>
          </StoreProvider>
        </AuthProvider>,
      );
      if (!markup.includes("<h1")) throw new Error(`Missing primary heading in ${path}`);
      if (!markup.includes("PlayNest") && !markup.includes("play"))
        throw new Error(`Unexpected empty page in ${path}`);
      if (markup.includes("NaN") || markup.includes("undefined"))
        throw new Error(`Invalid rendered content in ${path}`);
      count++;
    }
  }
  return count;
}
