
import dotenv from 'dotenv';

dotenv.config();


const requiredEnvVars = ['JWT_SECRET', 'DATABASE_URL'];

for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    console.warn(`⚠️  Advertencia: ${envVar} no está definido en .env`);
  }
}

export const config = {
  
  port: parseInt(process.env.PORT || '4000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  
  
  jwtSecret: process.env.JWT_SECRET as string,
  jwtExpiresIn: "7d" as const,
  
  
  databaseUrl: process.env.DATABASE_URL as string,
  
  
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
};