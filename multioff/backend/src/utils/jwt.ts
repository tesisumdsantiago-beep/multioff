import jwt from "jsonwebtoken";
import { config } from "../config/config";

if (!config.jwtSecret) {
  throw new Error("JWT_SECRET no está definido en las variables de entorno");
}

export const generateToken = (userId: string): string => {
  const expiresIn = config.jwtExpiresIn || "7d";

  return jwt.sign(
    { id: userId },
    config.jwtSecret as jwt.Secret,
    {
      expiresIn: expiresIn as jwt.SignOptions["expiresIn"],
    }
  );
};

export const verifyToken = (token: string): string | jwt.JwtPayload => {
  return jwt.verify(token, config.jwtSecret as jwt.Secret);
};
