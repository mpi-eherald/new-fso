import mongoose from 'mongoose'

const RoutingSchema = new mongoose.Schema({
  status: { type: String, default: 'Open' },
  actualPiecesGood: { type: Number, default: 0 },
  actualPiecesScrap: { type: Number, default: 0 },
  departmentName: { type: String, required: true },
  description: String,
  order: { type: String, ref: 'Order', required: true },
  job: { type: String, ref: 'LineItem', required: true },
  jobNumber: { type: String, required: true },
  itemNumber: { type: Number, required: true },
  operationCode: { type: String, required: true },
  partNumber: { type: String, required: true },
  stepNumber: { type: Number, required: true },
  totalActualHours: { type: Number, default: 0 },
  totalHoursLeft: { type: Number, default: 0 },
  workCenter: { type: String, required: true },
  workCenterOrVenter: { type: String, required: true }
})

RoutingSchema.index({ workCenter: 1, status: 1 })
RoutingSchema.index({ job: 1, stepNumber: 1 })
RoutingSchema.index({ workCenter: 1, status: 1, stepNumber: 1 })

export const Routing = mongoose.model('Routing', RoutingSchema)