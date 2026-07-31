import dayjs from 'dayjs'
import isoWeek from 'dayjs/plugin/isoWeek'
dayjs.extend(isoWeek)

function totalShipments(shipmentsArray, shipmentsField) { 
  let totalShipments = 0

  shipmentsArray.map(shipment => totalShipments += shipment[shipmentsField] / 2000)

  return Math.round(totalShipments).toLocaleString()
} 

function addShipmentDateInfo(shipmentsArray) {
  const shipmentsPerWeek = shipmentsArray.reduce((shipmentsPerWeek, currentShipment) => {
    const weekKey = currentShipment.shipWeek

    if (!shipmentsPerWeek[weekKey]) {
      shipmentsPerWeek[weekKey] = { shipments: 0, totalWeight: 0 }
    }

    shipmentsPerWeek[weekKey] = {
      shipments: (shipmentsPerWeek[weekKey].shipments || 0) + 1,
      totalWeight: shipmentsPerWeek[weekKey].totalWeight + currentShipment.weightOfParts
    }

    return shipmentsPerWeek
  }, {})

  const sortedShipments = Object.entries(shipmentsPerWeek).sort(
    ([weekA], [weekB]) => weekA - weekB
  )

  return sortedShipments
}

function shipmentTotalData(shipmentsArray) {
  const shipmentTotals = shipmentsArray.reduce(
    (shipmentTotals, shipment) => {
      const { shipQuarter, shipMonth, shipWeek, weightOfParts = 0 } = shipment

      const updateGroup = (groupKey, key) => {
        if (key === null || key === undefined) return
        if (!shipmentTotals[groupKey][key]) {
          shipmentTotals[groupKey][key] = { totalShipments: 0, totalWeight: 0 }
        }
        shipmentTotals[groupKey][key].totalShipments += 1
        shipmentTotals[groupKey][key].totalWeight += weightOfParts / 2000
      }

      updateGroup('byQuarter', shipQuarter)
      updateGroup('byMonth', shipMonth)
      updateGroup('byWeek', shipWeek)

      return shipmentTotals
    }, 
    { byQuarter: {}, byMonth: {}, byWeek: {} }
  )

  return shipmentTotals
}

function getMonthForWeek(weekNumber) {
  const thursdayOfWeek = dayjs()
    .year(2026)
    .isoWeek(weekNumber)
    .isoWeekday(4) // Thursday

  return thursdayOfWeek.month()
}

export {
  totalShipments,
  addShipmentDateInfo,
  shipmentTotalData,
  getMonthForWeek
}