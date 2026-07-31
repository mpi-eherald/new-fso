import { writeFileSync } from 'node:fs'

const data = {
  name: 'Elijah',
  score: 100
}

writeFileSync('./data.json', JSON.stringify(data, null, 2))