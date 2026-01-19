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

// =====================
// RUTAS PÚBLICAS
// =====================
app.use("/api/auth", authRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/rawg", rawgRoutes);

// =====================
// RUTAS PROTEGIDAS
// =====================
app.use("/api", protectedRoutes);
app.use("/api", accountRoutes);
app.use("/api", walletRoutes);
app.use("/api", escrowRoutes);

// =====================
// ERROR HANDLER
// =====================
app.use(errorHandler);

export default app;
