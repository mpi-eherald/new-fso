import mongoose from 'mongoose'
import { mongoURI } from './config.js'

export async function connectDB() {
  try {
    await mongoose.connect(mongoURI)
    console.log('Connected to MongoDB successfully.')
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`)
    process.exit(1)
  }
}