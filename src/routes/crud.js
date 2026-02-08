const  express = require('express');
const router = express.Router();
const funciones = require('../controller/crud')

router.get("/api/usuarios", funciones.obtenerTodos);

router.get("/api/usuarios/:id", funciones.usuariosid);

router.post("/api/insertar",  funciones.insertar);

router.put("/api/actualizar/:id", funciones.actualizar);

router.patch("/api/actualizarpass/:id", funciones.actualizarpass);

router.delete("/api/eliminar/:id", funciones.eliminar);

module.exports = router;


