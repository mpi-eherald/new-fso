import express from 'express'
import cron from 'node-cron'
import { connectDB } from './src/config/db.js'
import { port } from './src/config/config.js'
import orderRoutes from './src/routes/orderRoutes.js'
import { syncOpenOrderData } from './src/services/syncService.js'

const app = express()

app.use(express.json())
app.use('/api/orders', orderRoutes)

async function startServer() {
  await connectDB()

  app.listen(port, () => console.log(`Express server running on port ${port}`))

  console.log('Running initial JobBOSS2 sync...')
  await syncOpenOrderData()

  cron.schedule('0 * * * *', async () => {
    console.log('Scheduled cron triggered: Syncing JobBOSS2 data...')
    await syncOpenOrderData()
  })
}

startServer()