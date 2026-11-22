import process from 'node:process'
import dotenv from 'dotenv'
import connectDB from './db.js'
import Service from './models/Service.js'

dotenv.config()

const services = [
  { title: 'Electrician', icon: 'fa-bolt' },
  { title: 'Plumber', icon: 'fa-faucet' },
  { title: 'AC Repair', icon: 'fa-snowflake' },
  { title: 'Cleaning', icon: 'fa-broom' },
]

const seedServices = async () => {
  try {
    await connectDB()

    for (const service of services) {
      await Service.updateOne(
        { title: service.title },
        { $set: service },
        { upsert: true }
      )
    }

    console.log('Services added successfully!')
    process.exit(0)
  } catch (error) {
    console.log(error.message)
    process.exit(1)
  }
}

seedServices()
