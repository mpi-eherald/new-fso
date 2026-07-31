import mongoose from 'mongoose'

const OrderSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  orderNumber: { type: String, required: true, index: true },
  customerName: { type: String, required: true },
  customerDescription: { type: String, required: true },
  dateEntered: { type: Date, required: true },
  status: { type: String, default: 'Open' },
  orderTotal: { type: Number, default: -1 },
  syncedAt: { type: Date, default: Date.now },
  scheduledStart: { type: Date, default: Date.now },
  totalShipments: { type: Number, default: -1 },
  shipmentsLeftToShip: { type: Number, default: 0 },
  shipmentsScheduled: { type: Number, default: 0 },
})

export const Order = mongoose.model('Order', OrderSchema)