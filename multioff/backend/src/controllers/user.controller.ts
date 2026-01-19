import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

/* ===============================
   ELIMINAR CUENTA
=============================== */
export const deleteMyAccount = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ message: "La contraseña es requerida" });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ message: "La contraseña es incorrecta" });
    }

    await prisma.$transaction([
      prisma.subscription.deleteMany({ where: { userId } }),
      prisma.account.deleteMany({ where: { ownerId: userId } }),
      prisma.user.delete({ where: { id: userId } }),
    ]);

    return res.json({ message: "Cuenta eliminada correctamente" });
  } catch (error: any) {
    return res.status(500).json({
      message: error.message || "Error al eliminar la cuenta",
    });
  }
};

/* ===============================
   ACTUALIZAR EMAIL
=============================== */
export const updateEmail = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "El correo es requerido" });
    }

    const exists = await prisma.user.findUnique({
      where: { email },
    });

    if (exists && exists.id !== userId) {
      return res.status(400).json({
        message: "Este correo ya está en uso",
      });
    }

    const updated = await prisma.user.update({
      where: { id: userId },
      data: { email },
      select: {
        id: true,
        username: true,
        email: true,
      },
    });

    return res.json(updated);
  } catch (error) {
    return res.status(500).json({
      message: "Error al actualizar el correo",
    });
  }
};
