import dotenv from 'dotenv';
dotenv.config();

export const ENV = {
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  PORT: Number(process.env.PORT ?? 7000),
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
  JWT_SECRET: process.env.JWT_SECRET || 'change_this',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN ?? '1d',
};
