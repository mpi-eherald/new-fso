import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios'
import TotalShipments from './components/TotalShipments'
import ShipmentsPerWeek from './components/ShipmentsPerWeek'
import cleanShipments from './api'
import { shipmentTotalData } from './utils'

const App = () => {
  const [ shipments, setShipments ] = useState([])
  const [ shipmentTotals, setShipmentTotals ] = useState([])
  
  useEffect(() => {
    cleanShipments
      .then(shipments => {
        setShipments(shipments)
        setShipmentTotals(shipmentTotalData(shipments))
      })
  }, [])

  console.log(shipmentTotals)

  return (
    <>
      <h1>Q1 & Q2 Shipment Reports</h1>
      <TotalShipments shipments={ shipments } />
      <ShipmentsPerWeek shipments={ shipments } />
    </>
  )
}

export default App
