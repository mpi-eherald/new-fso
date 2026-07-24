import dayjs from 'dayjs'
import weekOfYear from 'dayjs/plugin/weekOfYear'
import { useLayoutEffect } from 'react'
import { addShipmentDateInfo } from '../utils'

dayjs.extend(weekOfYear)

const ShipmentsPerWeek = ({ shipments }) => {
  const sortedShipments = addShipmentDateInfo(shipments)

  return (
    <ul className='list-container'>
      {
        sortedShipments.map(([week, data]) => (
          <li key={week} className='list-item'>
            <strong>Week {week}:</strong> {data.shipments} shipment{data.shipments > 1 ? 's' : ''} | Total Weight: {Math.round(data.totalWeight).toLocaleString()} lbs
          </li>
        ))
      }
    </ul>
  )
}

export default ShipmentsPerWeek