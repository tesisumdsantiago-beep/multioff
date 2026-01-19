import { z } from "zod";

export const createAccountSchema = z
  .object({
    title: z.string().min(3, "Título requerido"),

    platform: z.enum(["PlayStation", "Xbox", "Steam"]),

    console: z.string().min(1, "Consola requerida"),

    
    games: z.array(z.any()).min(1, "Debe seleccionar al menos un juego"),

    subscriptionPlan: z.enum(["WEEK", "MONTH", "TRIMESTER"]),

    
    credentials: z
      .object({
        login: z.string().min(1),
        password: z.string().min(1),
        loginType: z.enum(["EMAIL", "PHONE"]),
      })
      .optional(),
  })
  .passthrough();
