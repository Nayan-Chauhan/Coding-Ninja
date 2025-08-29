import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/config.js';

export const generateToken = (id, name) => {
  return jwt.sign({ id, name }, JWT_SECRET, {
    expiresIn: '1h', // Token expires in 1 hour
  });
};