import './config/env.js'
import app from './app.js'
import { connectDB } from './config/mongodb.js'

const port = process.env.PORT || 5000

const startServer = async () => {
  await connectDB()

  app.listen(port, () => {
    console.info(`ApplyTrack API is running at http://localhost:${port}`)
  })
}

startServer().catch((error) => {
  console.error('Failed to start the server:', error)
  process.exitCode = 1
})
