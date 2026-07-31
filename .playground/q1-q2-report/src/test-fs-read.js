import { readFileSync } from 'node:fs'

const rawData = readFileSync('./data.json', 'utf8')
const user = JSON.parse(rawData)

console.log(rawData)
console.log(user.name)