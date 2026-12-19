import bcrypt from 'bcryptjs'
import User from '../models/User.js'
import { createAuthToken } from '../config/jwt.js'

const authCookieName = 'applytrack-token'
const authCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
}

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

export const register = async (request, response, next) => {
  const { name, email, password } = request.body ?? {}

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof password !== 'string' ||
    !name.trim() ||
    !email.trim() ||
    !password.trim()
  ) {
    return response.status(400).json({
      message: 'Name, email, and password are required.',
    })
  }

  const normalizedEmail = email.trim().toLowerCase()

  if (!isValidEmail(normalizedEmail)) {
    return response.status(400).json({ message: 'Enter a valid email address.' })
  }

  try {
    const existingUser = await User.findOne({ email: normalizedEmail })

    if (existingUser) {
      return response
        .status(409)
        .json({ message: 'An account with this email already exists.' })
    }

    const hashedPassword = await bcrypt.hash(password, 12)
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    })
    const token = createAuthToken(user.id)

    response.cookie(authCookieName, token, authCookieOptions)
    return response.status(201).json({
      user,
      token,
    })
  } catch (error) {
    if (error.code === 11000) {
      return response
        .status(409)
        .json({ message: 'An account with this email already exists.' })
    }

    return next(error)
  }
}

export const login = async (request, response, next) => {
  const { email, password } = request.body ?? {}

  if (
    typeof email !== 'string' ||
    typeof password !== 'string' ||
    !email.trim() ||
    !password
  ) {
    return response.status(400).json({
      message: 'Email and password are required.',
    })
  }

  try {
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select(
      '+password',
    )

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return response
        .status(401)
        .json({ message: 'Invalid email or password.' })
    }

    const token = createAuthToken(user.id)
    response.cookie(authCookieName, token, authCookieOptions)
    return response.status(200).json({
      user,
      token,
    })
  } catch (error) {
    return next(error)
  }
}

export const logout = (_request, response) => {
  response.clearCookie(authCookieName, authCookieOptions)
  return response.status(200).json({ message: 'Signed out successfully.' })
}

export const getCurrentUser = async (request, response, next) => {
  try {
    const user = await User.findById(request.user.id)

    if (!user) {
      return response.status(404).json({ message: 'User account not found.' })
    }

    return response.status(200).json({ user })
  } catch (error) {
    return next(error)
  }
}
