import dotenv from "dotenv";
import app from "./app";


import { startSubscriptionExpirationJob } from "./jobs/subscription-expiration.job";
import { startEscrowAutoReleaseCron } from "./cron/escrow.cron";

dotenv.config();

const PORT = Number(process.env.PORT ?? 3000);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);

  startSubscriptionExpirationJob();
  startEscrowAutoReleaseCron();
});