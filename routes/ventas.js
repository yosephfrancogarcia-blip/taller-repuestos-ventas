const express = require('express');
const router = express.Router();

const ventasController = require('../controllers/ventasController');

// Mostrar página
router.get('/', ventasController.mostrarVentas);

// Listar ventas
router.get('/listar', ventasController.obtenerVentas);

// Guardar venta
router.post('/guardar', ventasController.guardarVenta);

// Editar venta
router.post('/editar/:id', ventasController.editarVenta);

// Eliminar venta
router.get('/eliminar/:id', ventasController.eliminarVenta);

module.exports = router;