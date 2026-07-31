import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [ orders, setOrders ] = useState([])
  const [ loading, setLoading ] = useState(true)
  const [ error, setError ] = useState(null)

  useEffect(() => {
    async function fetchOpenOrders() {
      try {
        setLoading(true)
        // Fetches open orders served by your Express backend API endpoint
        const response = await axios.get('/api/orders')
        setOrders(response.data)
        setError(null)
      } catch (err) {
        console.error('Error fetching orders:', err)
        setError('Failed to load open orders. Check Express backend status.')
      } finally {
        setLoading(false)
      }
    }

    fetchOpenOrders()
  }, [])

  if (loading) return <div>Loading orders...</div>

  return (
    <ul>
      { 
        orders.map(order => (
          <li key={ order._id }>{ order.orderNumber } - { order.customerCode }</li>
        ))
      }
    </ul>
  )
}

export default App
