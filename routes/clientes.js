const express = require('express');
const router = express.Router();

const clientesController = require('../controllers/clientesController');

router.get('/', clientesController.mostrarClientes);

router.get('/listar', clientesController.obtenerClientes);

router.post('/guardar', clientesController.guardarCliente);

router.post('/editar/:id', clientesController.editarCliente);

router.get('/eliminar/:id', clientesController.eliminarCliente);

module.exports = router;