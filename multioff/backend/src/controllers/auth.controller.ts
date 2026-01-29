import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { config } from "../config/config";
import { registerSchema, loginSchema } from "../schemas/auth.schema";
import { changePasswordSchema } from "../schemas/auth.schema";
import { authMiddleware } from "../middleware/auth.middleware"; 

const prisma = new PrismaClient();

// ======================
// REGISTER
// ======================
export const registerController = async (req: Request, res: Response) => {
  try {
    const { username, email, password, termsAccepted } =
      registerSchema.parse(req.body);

    const existingUsername = await prisma.user.findUnique({
      where: { username },
    });

    if (existingUsername) {
      return res.status(409).json({
        message: "El nombre de usuario ya está en uso",
      });
    }

    const existingEmail = await prisma.user.findUnique({
      where: { email },
    });

    if (existingEmail) {
      return res.status(409).json({
        message: "El correo electrónico ya está registrado",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.create({
  data: {
    username,
    email,
    password: hashedPassword,
    termsAccepted: true,
    termsAcceptedAt: new Date(),
    wallet: {
      create: {},
    },
  },
});

    return res.status(201).json({
      message: "Usuario registrado correctamente",
    });
  } catch (error: any) {
    return res.status(400).json({
      message: error.message || "Error al registrar usuario",
    });
  }
};

// ======================
// LOGIN
// ======================
export const loginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(404).json({
        message: "El correo electrónico no está registrado",
      });
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({
        message: "La contraseña es incorrecta",
      });
    }

    const token = jwt.sign(
      { id: user.id },
      config.jwtSecret as string,
      { expiresIn: config.jwtExpiresIn }
    );

    return res.json({ token });
  } catch (error: any) {
    return res.status(400).json({
      message: error.message || "Error al iniciar sesión",
    });
  }
};

// ======================
// CAMBIAR CONTRASEÑA
// ======================
export const changePasswordController = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { currentPassword, newPassword } =
      changePasswordSchema.parse(req.body);

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    const valid = await bcrypt.compare(currentPassword, user.password);

    if (!valid) {
      return res.status(401).json({
        message: "La contraseña actual es incorrecta",
      });
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
      where: { id: userId },
      data: {
        password: hashedNewPassword,
      },
    });

    return res.json({
      message: "Contraseña actualizada correctamente",
    });
  } catch (error: any) {
    return res.status(400).json({
      message: error.message || "Error al cambiar contraseña",
    });
  }
};