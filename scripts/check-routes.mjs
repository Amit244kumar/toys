import { createServer } from "vite";
const server = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: "custom",
});
try {
  const { checkRoutes } = await server.ssrLoadModule("/tests/render-routes.tsx");
  const count = checkRoutes();
  console.log(
    `${count} route templates rendered successfully. This checks React rendering, not browser layout or interaction.`,
  );
} finally {
  await server.close();
}
