import { useState, useEffect } from 'react'
import './App.css'
import TotalShipments from './components/TotalShipments'
import cleanShipments from './api'
import { shipmentTotalData } from './utils'
import ShipmentTotals from './components/ShipmentTotals'

const App = () => {
  const [ shipments, setShipments ] = useState([])
  const [ shipmentTotals, setShipmentTotals ] = useState([])
  const [ loading, setLoading ] = useState(true)
  
  useEffect(() => {
    cleanShipments
      .then(shipments => {
        setShipments(shipments)
        setShipmentTotals(shipmentTotalData(shipments))
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading || !shipments || !shipmentTotals) {
    return <div>Loading shipment data...</div>
  }
  
  return (
    <>
      <h1>Q1 & Q2 Shipment Report</h1>
      <TotalShipments shipments={ shipments } />  
      <ShipmentTotals shipmentTotals={ shipmentTotals } /> 
    </>
  )
}

export default App
