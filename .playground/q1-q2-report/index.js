import getApi from './src/api.js'

const api = await getApi()
const response = await api.get('/orders/?status=open')

console.log(response.data)