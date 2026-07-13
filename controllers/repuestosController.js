const repuestos = require('../models/repuestosModel');
const path = require('path');

// Mostrar página
exports.mostrarRepuestos = (req, res) => {
    res.sendFile(path.join(__dirname, '../views/repuestos.html'));
};

// Listar
exports.obtenerRepuestos = (req, res) => {
    res.json(repuestos);
};

// Guardar
exports.guardarRepuesto = (req, res) => {

    const nuevoRepuesto = {
        id: repuestos.length + 1,
        codigo: req.body.codigo,
        nombre: req.body.nombre,
        marca: req.body.marca,
        precio: req.body.precio,
        cantidad: req.body.cantidad
    };

    repuestos.push(nuevoRepuesto);

    res.json({
        mensaje: "Repuesto guardado correctamente"
    });

};

// Editar
exports.editarRepuesto = (req, res) => {

    const id = parseInt(req.params.id);

    const repuesto = repuestos.find(r => r.id === id);

    if (repuesto) {

        repuesto.codigo = req.body.codigo;
        repuesto.nombre = req.body.nombre;
        repuesto.marca = req.body.marca;
        repuesto.precio = req.body.precio;
        repuesto.cantidad = req.body.cantidad;

    }

    res.json({
        mensaje: "Repuesto actualizado"
    });

};

// Eliminar
exports.eliminarRepuesto = (req, res) => {

    const id = parseInt(req.params.id);

    const indice = repuestos.findIndex(r => r.id === id);

    if (indice !== -1) {

        repuestos.splice(indice, 1);

    }

    res.json({
        mensaje: "Repuesto eliminado"
    });

};