// models/Usuario.js: schema de usuario
const mongoose = require('mongoose')

const usuarioSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true, // no se permiten dos usuarios con el mismo email
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true // aquí se guarda la contraseña ya encriptada con bcrypt
  }
})

module.exports = mongoose.model('Usuario', usuarioSchema)