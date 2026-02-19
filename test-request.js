const http = require('http')
const data = JSON.stringify({interests: 'data,ai', skills: ['python','ml'], marks: '88', location: 'Bangalore'})
const opts = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/recommend',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
}

const req = http.request(opts, res => {
  let body = ''
  res.on('data', c => body += c)
  res.on('end', () => {
    console.log('STATUS', res.statusCode)
    try { console.log(JSON.stringify(JSON.parse(body), null, 2)) } catch(e) { console.log(body) }
  })
})

req.on('error', e => {
  console.error('ERROR', e.message)
  process.exit(1)
})

req.write(data)
req.end()
