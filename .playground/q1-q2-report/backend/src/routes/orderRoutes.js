import express from 'express'
import { Order } from '../models/Order.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const orders = await Order.find({ status: 'Open' }).sort({ orderNumber: 1 })
    res.json(orders)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders from database' })
  }
})

export default router