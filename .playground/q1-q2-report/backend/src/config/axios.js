import axios from 'axios'
import { auth_url, params, baseURL } from './config.js'

let cachedToken = null
let tokenExpiry = null

async function getJobBOSS2Token() {
  if (cachedToken && tokenExpiry && Date.now() < tokenExpiry) {
    return cachedToken
  }

  try {
    const response = await axios.post(auth_url, params)
  
    cachedToken = response.data.access_token
    tokenExpiry = Date.now() + (response.data.expires_in * 1000) - 60000

    return cachedToken
  } catch (error) {
    throw new Error(`Failed to fetch JobBOSS2 Token: ${error.message}`)
  }
}

const jobBossClient = axios.create({ baseURL, headers: { 'Content-Type': 'application/json' } })

jobBossClient.interceptors.request.use(async (config) => {
  const token = await getJobBOSS2Token()
  config.headers.Authorization = `Bearer ${token}`
  return config
}, (error) => {
  return Promise.reject(error)
})

export default jobBossClient