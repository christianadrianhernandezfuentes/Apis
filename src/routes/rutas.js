const express = require('express');
const router = express.Router();
const userController = require('./crud');
const prodController = require('./crud_productos');

// Rutas Usuarios
router.get('/usuarios', userController.todosLosUsuarios);
router.get('/usuarios/:id', userController.usuarios);
router.post('/insertar', userController.insertar);
router.put('/actualizar/:id', userController.actualizar);
router.patch('/actualizarpass/:id', userController.actualizarpass);
router.delete('/eliminar/:id', userController.eliminar);

// para la segunda tabla
router.get('/productos', prodController.obtenerProductos);
router.post('/productos', prodController.crearProducto);

module.exports = router;