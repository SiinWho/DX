// src/lib/jwt.js
import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.JWT_SECRET_KEY; // Set your secret key in the .env file

export const generateToken = (user) => {
  return jwt.sign({ email: user.email }, SECRET_KEY, { expiresIn: '1h' });
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, SECRET_KEY);
  } catch (err) {
    console.error('Invalid token:', err);
    return null;
  }
};
