import axios from 'axios'
import dayjs from 'dayjs'
import weekOfYear from 'dayjs/plugin/weekOfYear'
import quarterOfYear from 'dayjs/plugin/quarterOfYear'
dayjs.extend(weekOfYear)
dayjs.extend(quarterOfYear)

const cleanShipments = axios
  .get('http://localhost:3001/Data')
  .then(response => {
    const shipments = response.data
    const filteredShipments = shipments.filter(shipment => shipment.customerCode !== 'STOCK')

    let filteredShipmentsWithWeeks = []

    filteredShipments.map(shipment => {
      const shipWeek = dayjs(shipment.dateEntered).week()
      const shipMonth = dayjs(shipment.dateEntered).month()
      const shipQuarter = dayjs(shipment.dateEntered).quarter()

      filteredShipmentsWithWeeks = filteredShipmentsWithWeeks.concat({
        ...shipment,
        shipWeek,
        shipMonth,
        shipQuarter
      })
    })

    const sortedFilteredShipments = filteredShipmentsWithWeeks.sort(
      (a, b) => a.shipWeek - b.shipWeek
    )

    return sortedFilteredShipments
  })

export default cleanShipments