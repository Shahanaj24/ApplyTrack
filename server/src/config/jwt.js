import jwt from 'jsonwebtoken'

const getJwtSecret = () => {
  const { JWT_SECRET } = process.env

  if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is not configured.')
  }

  return JWT_SECRET
}

export const createAuthToken = (userId) =>
  jwt.sign({ sub: userId }, getJwtSecret(), {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  })

export const verifyAuthToken = (token) => jwt.verify(token, getJwtSecret())
