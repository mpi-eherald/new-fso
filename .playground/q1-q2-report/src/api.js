
// import dayjs from 'dayjs'
// import weekOfYear from 'dayjs/plugin/weekOfYear'
// import quarterOfYear from 'dayjs/plugin/quarterOfYear'
// import qs from 'qs'
// dayjs.extend(weekOfYear)
// dayjs.extend(quarterOfYear)

// const cleanShipments = axios
//   .get('http://localhost:3001/Data')
//   .then(response => {
//     const shipments = response.data
//     const filteredShipments = shipments.filter(shipment => shipment.customerCode !== 'STOCK')

//     let filteredShipmentsWithWeeks = []

//     filteredShipments.map(shipment => {
//       const shipWeek = dayjs(shipment.dateEntered).week()
//       const shipMonth = dayjs(shipment.dateEntered).month()
//       const shipQuarter = dayjs(shipment.dateEntered).quarter()

//       filteredShipmentsWithWeeks = filteredShipmentsWithWeeks.concat({
//         ...shipment,
//         shipWeek,
//         shipMonth,
//         shipQuarter
//       })
//     })

//     const sortedFilteredShipments = filteredShipmentsWithWeeks.sort(
//       (a, b) => a.shipWeek - b.shipWeek
//     )

//     return sortedFilteredShipments
//   })

import axios from 'axios'
import { client_id, client_secret } from './config.js'
import { writeFileSync, readFileSync } from 'node:fs'

let instance

const getApi = () => {
  if (!instance) {
    instance = axios.create({ baseURL: 'https://api-jb2.integrations.ecimanufacturing.com:443/api/v1' })

    instance.interceptors.request.use(
    (config) => {     
      const rawToken = readFileSync('./data.json', 'utf8')
      const tokenObject = JSON.parse(rawToken)
      const token = tokenObject.access_token

      if (token) {
        config.headers.set('Authorization', `Bearer ${token}`)
      }

      return config
    }
  )

  instance.interceptors.response.use(
    (response) => {
      async (error) => {
        const originalRequest = error.config

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true

          try {
            const params = new URLSearchParams
            params.append('client_id', client_id)
            params.append('client_secret', client_secret)
            params.append('grant_type', 'client_credentials')
            params.append('scope', 'openid')
            
            const authResponse = await axios
              .post('https://api-user.integrations.ecimanufacturing.com:443/oauth2/api-user/token', params, {
                headers: {
                  'Content-Type': 'application/x-www-form-urlencoded'
                }
              })

            const newToken = authResponse.data.access_token
            writeFileSync('./data.json', JSON.stringify(newToken, null, 2))

            originalRequest.headers.Authorization = `Bearer ${newToken}`
            return jb2Api(originalRequest)
          } finally {
            console.log('hi')
          }
        }
      }
    }
  )

  return instance
  }
}

export default getApi