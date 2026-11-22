import process from 'node:process'
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './db.js'
import Service from './models/Service.js'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

// Temporary services array
// const services = [
//   { id: 1, title: 'Electrician', icon: 'fa-bolt' },
//   { id: 2, title: 'Plumber', icon: 'fa-faucet' },
//   { id: 3, title: 'AC Repair', icon: 'fa-snowflake' },
//   { id: 4, title: 'Cleaning', icon: 'fa-broom' },
// ]

// Health check API
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Get services API
app.get('/api/services', async (req, res) => {
  try {
    const services = await Service.find()
    res.json(services)
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
})

// Start server after database connection
const startServer = async () => {
  await connectDB()

  app.listen(process.env.PORT || 5000, () => {
    console.log('Server running on port 5000')
  })
}

startServer()
