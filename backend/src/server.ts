import express from "express";
import cors from "cors";
import path from "path";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes.js";
import publicRoutes from "./routes/public.routes.js";
import adminRoutes from "./routes/admin.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: "*", // Allows requests from frontend dev server
    credentials: true,
  })
);

app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));

// Serve uploaded media statically
const uploadsPath = path.join(process.cwd(), "public", "uploads");
app.use("/uploads", express.static(uploadsPath));

// Health Check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Portfolio CMS API is running smoothly", timestamp: new Date() });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/public", publicRoutes);
app.use("/api/admin", adminRoutes);

// Error Handling Fallback
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error("Unhandled Error:", err);
  res.status(500).json({ error: err.message || "An unexpected internal server error occurred" });
});

app.listen(PORT, () => {
  console.log(`🚀 Portfolio CMS Server running on http://localhost:${PORT}`);
  console.log(`📡 Public API: http://localhost:${PORT}/api/public/portfolio`);
  console.log(`🔐 Admin API: http://localhost:${PORT}/api/admin/stats`);
});
