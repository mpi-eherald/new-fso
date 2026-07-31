import 'dotenv/config'

const port = process.env.PORT
const client_id = process.env.CLIENT_ID
const client_secret = process.env.CLIENT_SECRET
const auth_url = process.env.AUTH_URL
const baseURL = process.env.BASE_URL
const mongoURI = process.env.MONGO_URI

const params = new URLSearchParams()
params.append('client_id', client_id)
params.append('client_secret', client_secret)
params.append('scope', 'openid')
params.append('grant_type', 'client_credentials')

export {
  port,
  params,
  auth_url,
  baseURL,
  mongoURI
}

