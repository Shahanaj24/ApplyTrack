import { verifyAuthToken } from '../config/jwt.js'

export const requireAuth = (request, response, next) => {
  const authorization = request.get('authorization')
  const match = authorization?.match(/^Bearer\s+(.+)$/i)
  const token = request.cookies?.['applytrack-token'] || match?.[1]

  if (!token) {
    return response
      .status(401)
      .json({ message: 'Authentication is required.' })
  }

  try {
    const payload = verifyAuthToken(token)

    if (!payload || typeof payload === 'string' || typeof payload.sub !== 'string') {
      return response.status(401).json({ message: 'Invalid or expired token.' })
    }

    request.user = { id: payload.sub }
    return next()
  } catch (error) {
    if (
      error.name === 'JsonWebTokenError' ||
      error.name === 'TokenExpiredError' ||
      error.name === 'NotBeforeError'
    ) {
      return response.status(401).json({ message: 'Invalid or expired token.' })
    }

    return next(error)
  }
}
