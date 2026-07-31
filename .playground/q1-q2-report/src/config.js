import dotenv from 'dotenv'
dotenv.config()

const port = process.env.PORT
const client_id=process.env.CLIENT_ID
const client_secret=process.env.CLIENT_SECRET

export {
  port,
  client_id,
  client_secret
}