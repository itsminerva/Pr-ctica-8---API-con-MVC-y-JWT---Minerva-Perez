// middlewares/auth.js: verifica el token JWT del encabezado Authorization
const jwt = require('jsonwebtoken')

const verificarToken = (req, res, next) => {
  const encabezado = req.headers.authorization

  // Debe existir y tener el formato "Bearer TOKEN"
  if (!encabezado || !encabezado.startsWith('Bearer ')) {
    return res.status(401).json({ mensaje: 'Falta el token de autenticacion' })
  }

  // Extraer el token (lo que va después de "Bearer ")
  const token = encabezado.split(' ')[1]

  try {
    // Si el token es inválido, está alterado o expiró, jwt.verify lanza un error
    const datos = jwt.verify(token, process.env.JWT_SECRET)
    req.usuario = datos // queda disponible para el controlador
    next()
  } catch (error) {
    return res.status(401).json({ mensaje: 'Token invalido o expirado' })
  }
}

module.exports = verificarToken