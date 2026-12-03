// app.js: solo configura el servidor, conecta la base de datos y monta las rutas
require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')

const app = express()

// Permite leer el cuerpo de las peticiones en formato JSON
app.use(express.json())

// Montaje de las rutas
app.use('/productos', require('./routes/productoRoutes'))
app.use('/auth', require('./routes/authRoutes'))

// Conexión a MongoDB y arranque del servidor
const PORT = process.env.PORT || 3000

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Conectado a MongoDB')
    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`)
    })
  })
  .catch((error) => {
    console.log('No se pudo conectar a MongoDB:', error.message)
  })