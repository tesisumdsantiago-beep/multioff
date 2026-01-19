import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "La contraseña es obligatoria"),
});

export const registerSchema = z
  .object({
    username: z.string().min(3, "El usuario debe tener al menos 3 caracteres"),

    email: z.string().email("Email inválido"),

    password: z
      .string()
      .min(6, "La contraseña debe tener mínimo 6 caracteres")
      .regex(/[A-Z]/, "Debe contener al menos una mayúscula")
      .regex(/[a-z]/, "Debe contener al menos una minúscula")
      .regex(/\d/, "Debe contener al menos un número"),

    confirmPassword: z.string(),

    termsAccepted: z.boolean(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Las contraseñas no coinciden",
  })
  .refine((data) => data.termsAccepted === true, {
    path: ["termsAccepted"],
    message:
      "Debes aceptar los Términos y Condiciones y la Política de Privacidad",
  });

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
