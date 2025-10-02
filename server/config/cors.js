// server/config/cors.js
const WHITELIST = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  process.env.ORIGIN_CORS,
  process.env.ORIGIN_CORS_TEST,
].filter(Boolean);

// normaliza: sin trailing slash
const norm = (s) => (s ? s.replace(/\/$/, "") : s);

const corsOptions = {
  origin(origin, cb) {
    // curl / SSR / mismo origen (sin header Origin)
    if (!origin) return cb(null, true);

    const o = norm(origin);
    const allowed = WHITELIST.map(norm);

    if (allowed.includes(o)) return cb(null, true);

    // extra tolerante en dev: cualquier 127.0.0.1/localhost en 517x
    if (/^http:\/\/(localhost|127\.0\.0\.1):517\d$/.test(o))
      return cb(null, true);

    console.warn("CORS bloqueado para origin:", origin); // <-- debug
    return cb(new Error("Not allowed by CORS"));
  },
  credentials: true,
  methods: ["GET", "POST", "PATCH", "OPTIONS"], // <-  PATCH/OPTIONS
  allowedHeaders: ["Content-Type", "Authorization"],
  exposedHeaders: ["ETag"],
  maxAge: 86400,
  optionsSuccessStatus: 204,
};

export default corsOptions;
