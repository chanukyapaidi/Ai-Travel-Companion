import jwt from 'jsonwebtoken';

const JWT_EXPIRE = process.env.JWT_EXPIRE || '7d';

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    console.error('ERROR: JWT_SECRET is required for token generation and verification.');
    throw new Error('JWT_SECRET is not defined. Add JWT_SECRET to backend/.env before starting the server.');
  }
  return secret;
};

export const generateToken = (userId) => {
  const payload = {
    id: userId,
    iat: Math.floor(Date.now() / 1000),
  };

  return jwt.sign(payload, getJwtSecret(), {
    expiresIn: JWT_EXPIRE,
  });
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, getJwtSecret());
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new Error('Token expired');
    }
    if (error.name === 'JsonWebTokenError') {
      throw new Error('Invalid token');
    }
    throw error;
  }
};

export const decodeToken = (token) => jwt.decode(token);
