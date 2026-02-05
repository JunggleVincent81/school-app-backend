require('dotenv').config()
const express = require('express')

const app = express()
app.use(express.json())

// HARD DEBUG
app.use((req, res, next) => {
  console.log('➡️', req.method, req.url)
  next()
})

const authRoutes = require('./routes/auth.routes')

// 🔴 INI KRUSIAL
app.use('/api/auth', authRoutes)

app.get('/', (req, res) => {
  res.send('OK ROOT')
})

const PORT = 3000
app.listen(PORT, () => {
  console.log('✅ SERVER RUNNING', PORT)
})
