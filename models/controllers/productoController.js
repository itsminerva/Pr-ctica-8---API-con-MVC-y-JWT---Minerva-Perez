// controllers/productoController.js: lógica de cada operación de productos
const Producto = require('../models/Producto')

// Verifica si el error es de formato de id inválido o de validación del schema
const esErrorDeCliente = (error) =>
  error.name === 'CastError' || error.name === 'ValidationError'

// GET /productos: lista todos los productos (público)
const listarProductos = async (req, res) => {
  try {
    const productos = await Producto.find()
    res.json(productos)
  } catch (error) {
    console.error(error)
    res.status(500).json({ mensaje: 'Error del servidor' })
  }
}

// GET /productos/:id: obtiene un producto por id (público)
const obtenerProducto = async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id)
    if (!producto) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }
    res.json(producto)
  } catch (error) {
    res.status(400).json({ mensaje: 'Id no valido' })
  }
}

// POST /productos: crea un producto (requiere token)
const crearProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio } = req.body
    const producto = await Producto.create({ nombre, descripcion, precio })
    res.status(201).json(producto)
  } catch (error) {
    if (esErrorDeCliente(error)) {
      return res.status(400).json({
        mensaje: 'Datos invalidos: nombre, descripcion y precio son obligatorios'
      })
    }
    console.error(error)
    res.status(500).json({ mensaje: 'Error del servidor' })
  }
}

// PUT /productos/:id: actualiza un producto existente (requiere token)
const actualizarProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio } = req.body

    // En un PUT se esperan todos los campos; si falta alguno, responde 400
    if (nombre === undefined || descripcion === undefined || precio === undefined) {
      return res.status(400).json({
        mensaje: 'Faltan campos: nombre, descripcion y precio son obligatorios'
      })
    }

    const producto = await Producto.findByIdAndUpdate(
      req.params.id,
      { nombre, descripcion, precio },
      { new: true, runValidators: true }
    )

    if (!producto) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }
    res.status(200).json(producto)
  } catch (error) {
    if (esErrorDeCliente(error)) {
      return res.status(400).json({ mensaje: 'Id o datos no validos' })
    }
    console.error(error)
    res.status(500).json({ mensaje: 'Error del servidor' })
  }
}

// DELETE /productos/:id: elimina un producto (requiere token)
const eliminarProducto = async (req, res) => {
  try {
    const producto = await Producto.findByIdAndDelete(req.params.id)
    if (!producto) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }
    res.json({ mensaje: 'Producto eliminado correctamente', producto })
  } catch (error) {
    if (esErrorDeCliente(error)) {
      return res.status(400).json({ mensaje: 'Id no valido' })
    }
    console.error(error)
    res.status(500).json({ mensaje: 'Error del servidor' })
  }
}

module.exports = {
  listarProductos,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto
}