import jwt from 'jsonwebtoken';
import { ENV } from '../config/env.js';

export const signJwt = (payload, options = {}) =>
  jwt.sign(payload, ENV.JWT_SECRET, { expiresIn: ENV.JWT_EXPIRES_IN, ...options });

export const verifyJwt = (token) => jwt.verify(token, ENV.JWT_SECRET);
