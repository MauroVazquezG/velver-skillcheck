/*
index.js
*/

import express from "express"; // Framework HTTP
import morgan from "morgan"; // Logs de peticiones
import cors from "cors"; // Habilita CORS
import compression from "compression"; // Comprime respuestas

import corsOptions from "./config/cors.js"; // Config de CORS (orígenes, credenciales)
import router from "./routes.js"; // Rutas de la API
import errorHandler from "./middlewares/errorHandler.js"; // Middleware de errores
import path from "node:path"; // Utilidades de rutas
import { fileURLToPath } from "node:url"; // Convierte import.meta.url a ruta de archivo

// Crea la app de Express
const app = express();

// Middlewares globales
app.use(compression()); // GZIP/deflate para reducir tamaño de respuesta
app.use(cors(corsOptions)); // CORS según configuración (p.ej. http://localhost:5173 con credenciales)
app.use(
  express.urlencoded({ limit: "50mb", extended: true, parameterLimit: 50000 })
); // Parseo de x-www-form-urlencoded
app.use(express.json({ limit: "50mb" })); // Parseo de JSON
app.use(morgan("dev")); // Logs de desarrollo

// Monta el router bajo /api
app.use("/api", router);

// --- Servir el build del cliente (SPA) ---
const __filename = fileURLToPath(import.meta.url); // Ruta actual del archivo
const __dirname = path.dirname(__filename); // Carpeta actual
const clientDist = path.resolve(__dirname, "../client/dist"); // Carpeta del build del cliente

app.use(express.static(clientDist)); // Sirve archivos estáticos del cliente

// Fallback SPA: rutas no-API devuelven index.html
app.get(/^(?!\/api).*/, (_req, res) => {
  res.sendFile(path.join(clientDist, "index.html"));
});

// Middleware final de manejo de errores
app.use(errorHandler);

// Puerto (env o 4000 por defecto)
const PORT = process.env.PORT || 4000;

// Inicia el servidor y loggea el puerto
const server = app.listen(PORT, () => {
  console.log(`listening on port ${PORT}`);
});

// Manejo de errores del servidor (puerto en uso, permisos, etc.)
server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(` El puerto ${PORT} ya está en uso`);
  } else if (err.code === "EACCES") {
    console.error(` Permisos insuficientes para usar el puerto ${PORT}`);
  } else {
    console.error(" Error del servidor:", err);
  }
  process.exit(1);
});

// (Repetido) Middleware de errores — normalmente basta con uno al final
app.use(errorHandler);
