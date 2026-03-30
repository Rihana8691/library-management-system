import jwt from 'jsonwebtoken';
import { jwt as jwtConfig } from '../config/auth.js';

export const generateToken = (userId, role) => {
  return jwt.sign(
    { userId, role },
    jwtConfig.secret,
    { expiresIn: jwtConfig.expiresIn }
  );
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, jwtConfig.secret);
  } catch (error) {
    return null;
  }
};

export const setTokenCookie = (res, token) => {
  const cookieOptions = {
    expires: new Date(Date.now() + jwtConfig.cookieExpiresIn),
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  };
  
  res.cookie('token', token, cookieOptions);
};

export const clearTokenCookie = (res) => {
  res.clearCookie('token');
};