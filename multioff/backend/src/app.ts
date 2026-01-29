import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes";
import protectedRoutes from "./routes/protected.routes";
import accountRoutes from "./routes/account.routes";
import rawgRoutes from "./routes/rawg.routes";
import newsRoutes from "./modules/news/news.routes";
import walletRoutes from "./routes/wallet.routes";
import escrowRoutes from "./routes/escrow.routes";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

/* =====================
   LOG DE PETICIONES
===================== */
app.use((req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    console.log(
      `[${req.method}] ${req.originalUrl} - ${Date.now() - start} ms`
    );
  });

  next();
});

// =====================
// RUTAS PÚBLICAS
// =====================
app.use("/api/auth", authRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/rawg", rawgRoutes);

// 👇 CUENTAS (PÚBLICO / MIXTO)
app.use("/api/accounts", accountRoutes);

// =====================
// RUTAS PROTEGIDAS (AISLADAS)
// =====================
app.use("/api/protected", protectedRoutes);
app.use("/api/protected", walletRoutes);
app.use("/api/protected", escrowRoutes);

// =====================
// ERROR HANDLER
// =====================
app.use(errorHandler);

export default app;
