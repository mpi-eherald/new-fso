import { useState } from 'react'
import QuarterlyShipments from './QuarterlyShipments'
import MonthlyShipments from './MonthlyShipments'
import WeeklyShipments from './WeeklyShipments'

const ShipmentTotals = ({ shipmentTotals }) => {
  const [ view, setView ] = useState(0)
  const [ quarter, setQuarter ] = useState(0)
  const [ month, setMonth ] = useState(-1)

  const handleUpdateQuarter = (quarter) => {
    setQuarter(quarter)
    setView(1)
  }

  const handleUpdateMonth = (month) => {
    setMonth(month)
    setView(2)
  }

  const handleSetAll = () => {
    setView(0)
    setQuarter(0)
    setMonth(-1)
  }

  const quarterlyShipments = Object.entries(shipmentTotals.byQuarter)
  const monthlyShipments = Object.entries(shipmentTotals.byMonth)
  const weeklyShipments = Object.entries(shipmentTotals.byWeek)

  if (view === 0) {
    return (
    <div className="main-container">
      <button onClick={handleSetAll} className='reset-button'>Reset</button>
      <QuarterlyShipments quarterlyShipments={ quarterlyShipments } onClick={ handleUpdateQuarter } />
    </div>
  )
  } else if (view === 1) {
    return (
      <div className="main-container">
        <button onClick={() => setView(0)} className='reset-button'>Return home</button>
        <MonthlyShipments monthlyShipments={ monthlyShipments } onClick={ handleUpdateMonth } quarter={ quarter } />
      </div>
    )
  } else if (view === 2) {
    return (
      <div className="main-container">
        <div>
        <button onClick={() => setView(0)} className='reset-button'>Return home</button>
        <button onClick={() => setView(1)} className='reset-button'>Return to months</button>
        </div>
        <WeeklyShipments weeklyShipments={ weeklyShipments } month={ month } />
      </div>
    )
  }
}

export default ShipmentTotals