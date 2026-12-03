// controllers/authController.js: lógica de registro y login
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// POST /auth/registro
const registro = async (req, res) => {
  try {
    const { nombre, email, password } = req.body

    // Validar que lleguen los tres campos
    if (!nombre || !email || !password) {
      return res
        .status(400)
        .json({ mensaje: 'Nombre, email y password son obligatorios' })
    }

    // Revisar que el email no esté registrado
    const existente = await Usuario.findOne({ email: email.toLowerCase().trim() })
    if (existente) {
      return res.status(409).json({ mensaje: 'El email ya está registrado' })
    }

    // Encriptar la contraseña antes de guardarla (nunca en texto plano)
    const passwordEncriptada = await bcrypt.hash(password, 10)

    const usuario = await Usuario.create({
      nombre,
      email,
      password: passwordEncriptada
    })

    // Responder SIN la contraseña (ni siquiera encriptada)
    res.status(201).json({
      mensaje: 'Usuario registrado',
      usuario: {
        _id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email
      }
    })
  } catch (error) {
    // 11000 = error de índice único (por si dos registros llegan a la vez)
    if (error.code === 11000) {
      return res.status(409).json({ mensaje: 'El email ya está registrado' })
    }
    res.status(400).json({ mensaje: 'No se pudo registrar el usuario' })
  }
}

// POST /auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ mensaje: 'Email y password son obligatorios' })
    }

    // Buscar al usuario por su email
    const usuario = await Usuario.findOne({ email: email.toLowerCase().trim() })

    // Mismo mensaje si el email no existe o la contraseña es incorrecta,
    // así no se revela si el correo está registrado
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Credenciales invalidas' })
    }

    const passwordCorrecta = await bcrypt.compare(password, usuario.password)
    if (!passwordCorrecta) {
      return res.status(401).json({ mensaje: 'Credenciales invalidas' })
    }

    // Generar el token con el id del usuario, válido por 1 hora
    const token = jwt.sign({ id: usuario._id }, process.env.JWT_SECRET, {
      expiresIn: '1h'
    })

    res.status(200).json({
      mensaje: 'Login exitoso',
      token,
      usuario: {
        _id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email
      }
    })
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al iniciar sesión' })
  }
}

module.exports = { registro, login }