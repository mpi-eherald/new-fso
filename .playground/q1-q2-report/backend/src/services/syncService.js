import jobBossClient from '../config/axios.js'
import { Order } from '../models/Order.js'
import { LineItem } from '../models/LineItem.js'
import { Routing } from '../models/Routing.js'

async function syncOpenOrderData() {
  try {
    const [
      { data: { Data: orders } },
      { data: { Data: orderLineItems } },
      { data: { Data: orderLineItemRoutings } }
    ] = await Promise.all([
      jobBossClient.get('/orders?status=open'),
      jobBossClient.get('/order-line-items?status=open'),
      jobBossClient.get('order-routings?jobStatus=open')
    ])

    const activeOrderIds = orders.map(order => order.orderNumber)
    const activeLineItemIds = orderLineItems.map(lineItem => lineItem.jobNumber)

    const bulkOrderOps = orders.map(order => ({
      updateOne: {
        filter: { _id: order.orderNumber },
        update: { 
          $set: {
            _id: order.orderNumber,
            orderNumber: order.orderNumber,
            customerName: order.customerName,
            customerDesciption: order.customerDesciption,
            dateEntered: order.dateEntered,
            status: order.state || 'Open',
            orderTotal: order.orderTotal ?? -1,
            syncedAt: new Date()
          }
        },
        upsert: true
      }
    }))

    const bulkLineItemOps = orderLineItems.map(lineItem => ({
      updateOne: {
        filter: { _id: lineItem.jobNumber },
        update: {
          $set: {
            _id: lineItem.jobNumber,
            order: lineItem.orderNumber,
            orderNumber: lineItem.orderNumber,
            itemNumber: lineItem.itemNumber,
            partDescription: lineItem.partDescription,
            status: lineItem.status || 'Open',
            unitPrice: lineItem.unitPrice,
            masterJobNumber: lineItem.masterJobNumber,
            quantityOrdered: lineItem.quantityOrdered,
            quantityToMake: lineItem.quantityToMake,
            quantityToStock: lineItem.quantityToStock,
            quantityCanceled: lineItem.quantityCanceled,
            quantityShippedToCustomer: lineItem.quantityShippedToCustomer,
            quantityShippedToStock: lineItem.quantityShippedToStock,
            estimatedHours: lineItem.estimatedHours,
            dueDate: lineItem.dueDate
          }
        },
        upsert: true
      }
    }))

    const bulkRoutingOps = orderLineItemRoutings.map(routing => ({
      updateOne: {
        filter: {
          jobNumber: routing.jobNumber,
          stepNumber: routing.stepNumber
        },
        update: {
          $set: {
            order: routing.orderNumber,
            job: routing.jobNumber,
            jobNumber: routing.jobNumber,
            stepNumber: routing.stepNumber,
            itemNumber: routing.itemNumber,
            operationCode: routing.operationCode,
            partNumber: routing.partNumber,
            workCenter: routing.workCenter,
            workCenterOrVendor: routing.workCenterOrVendor,
            departmentName: routing.departmentNumber,
            description: routing.description,
            status: routing.jobStatus || 'Open',
            actualPiecesGood: routing.actualPiecesGood ?? 0,
            actualPiecesScrap: routing.actualPiecesScrap ?? 0,
            totalActualHours: routing.totalActualHours ?? 0,
            totalHoursLeft: routing.totalHoursLeft ?? 0
          }
        },
        upsert: true
      }
    }))

    const bulkOpsTotal = bulkOrderOps.length + bulkLineItemOps.length + bulkRoutingOps.length

    await Promise.all([
      Order.bulkWrite(bulkOrderOps),
      LineItem.bulkWrite(bulkLineItemOps),
      Routing.bulkWrite(bulkRoutingOps)
    ])

    const orderCloseResult = await Order.updateMany(
      {
        status: 'Open',
        _id: { $nin: activeOrderIds }
      },
      {
        $set: {
          status: 'Closed',
          syncedAt: new Date()
        }
      }
    )

    const lineItemCloseResult = await LineItem.updateMany(
      {
        status: 'Open',
        _id: { $nin: activeLineItemIds }
      },
      {
        $set: {
          status: 'Closed',
          syncedAt: new Date()
        }
      }
    )

    const routingCloseResult = await Routing.updateMany(
      {
        status: 'Open',
        jobNumber: { $nin: activeLineItemIds }
      },
      {
        $set: {
          status: 'Closed',
          syncedAt: new Date()
        }
      }
    )
    console.log(`Synced ${bulkOpsTotal} items; marked ${orderCloseResult.modifiedCount} orders, ${lineItemCloseResult.modifiedCount} line items, and ${routingCloseResult.modifiedCount} routings as Closed`)
  } catch (error) {
    console.log(`Sync Open Order Data Error: ${error}`)
  }
}

export { syncOpenOrderData }