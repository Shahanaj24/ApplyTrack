import './config/env.js'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import healthRoutes from './routes/healthRoutes.js'
import authRoutes from './routes/authRoutes.js'
import applicationRoutes from './routes/applicationRoutes.js'
import { errorHandler, notFound } from './middleware/errorMiddleware.js'

const app = express()

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  }),
)
app.use(cookieParser())
app.use(express.json())
app.use('/api/health', healthRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/applications', applicationRoutes)
app.use(notFound)
app.use(errorHandler)

export default app
