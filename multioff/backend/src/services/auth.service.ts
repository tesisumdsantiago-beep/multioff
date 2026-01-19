import { prisma } from "../prisma/client";
import { hashPassword, comparePassword } from "../utils/password";
import { generateToken } from "../utils/jwt";

/* ===============================
   REGISTER
================================ */
export const register = async (
  username: string,
  email: string,
  password: string
) => {
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error("El correo ya está registrado");
  }

  const hashedPassword = await hashPassword(password);

  const user = await prisma.user.create({
  data: {
    username,
    email,
    password: hashedPassword,
    wallet: {
      create: {},
    },
  },
});

  return {
    id: user.id,
    username: user.username,
    email: user.email,
  };
};

/* ===============================
   LOGIN
================================ */
export const login = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("Usuario no encontrado");
  }

  const isValid = await comparePassword(password, user.password);

  if (!isValid) {
    throw new Error("Credenciales inválidas");
  }

  const token = generateToken(user.id.toString());

  return {
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
    },
  };
};
