const express = require('express');
const router = express.Router();

const repuestosController = require('../controllers/repuestosController');

// Mostrar la página
router.get('/', repuestosController.mostrarRepuestos);

// Listar repuestos
router.get('/listar', repuestosController.obtenerRepuestos);

// Guardar repuesto
router.post('/guardar', repuestosController.guardarRepuesto);

// Editar repuesto
router.post('/editar/:id', repuestosController.editarRepuesto);

// Eliminar repuesto
router.get('/eliminar/:id', repuestosController.eliminarRepuesto);

module.exports = router;