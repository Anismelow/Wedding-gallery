import type { NextConfig } from "next";

// Dirección del backend (Spring Boot). En desarrollo es localhost:8080;
// en otra máquina se cambia con la variable de entorno BACKEND_URL.
const backendUrl = process.env.BACKEND_URL ?? "http://localhost:8080";

const nextConfig: NextConfig = {
  // Deja en .next/standalone solo lo necesario para ejecutar la web: la imagen
  // de Docker no tiene que llevar todo node_modules.
  output: "standalone",
  experimental: {
    // Next corta en 10 MB lo que reenvía al backend, y hay fotos de móvil que
    // pesan más. El límite real (50 MB) lo pone Spring; aquí dejamos margen.
    proxyClientMaxBodySize: "60mb",
    // Por defecto se rinde si pasan 30 s sin datos. Con mala cobertura eso es
    // normal: esperamos hasta 5 minutos.
    proxyTimeout: 300_000,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Todo lo que empiece por /api se reenvía al backend. Así el navegador
  // solo habla con UN origen: la cookie de acceso viaja sola y no hace
  // falta configurar CORS.
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
