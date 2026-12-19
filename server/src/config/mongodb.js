import mongoose from 'mongoose'

export const connectDB = async () => {
  const { MONGODB_URI } = process.env

  if (!MONGODB_URI) {
    console.info('MONGODB_URI is not set; skipping MongoDB connection.')
    return
  }

  await mongoose.connect(MONGODB_URI)
  console.info(`MongoDB connected: ${mongoose.connection.host}`)
}
