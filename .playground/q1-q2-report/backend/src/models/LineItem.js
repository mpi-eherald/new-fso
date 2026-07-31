import mongoose from 'mongoose'

const LineItemSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  order: { type: String, ref: 'Order', required: true },
  orderNumber: { type: String, required: true, index: true },
  partDescription: String,
  status: { type: String, default: 'Open' },
  unitPrice: { type: Number, required: true },
  masterJobNumber: String,
  quantityOrdered: { type: Number, required: true },
  quantityToMake: { type: Number, required: true },
  quantityToStock: { type: Number, required: true },
  quantityCanceled: { type: Number, required: true },
  quantityShippedToCustomer: { type: Number, required: true },
  quantityShippedToStock: { type: Number, required: true },
  estimatedHours: { type: Number, required: true },
  dueDate: { type: Date, default: Date.now },
  itemNumber: { type: Number, required: true }
})

export const LineItem = mongoose.model('LineItem', LineItemSchema)