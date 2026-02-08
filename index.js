const express = require('express');
const app = express();
//const db = require('./src/models/connection'); 
//const funciones = require('./src/controller/crud')
app.use(express.json());
require('dotenv').config();

const crudRoutes = require('./src/routes/crud');
app.use('/', crudRoutes);


app.use("/api/usuarios", crudRoutes);
app.use("/api/usuarios/:id", crudRoutes);
app.use("/api/insertar", crudRoutes);
app.use("/api/actualizar", crudRoutes);
app.use("/api/actualizarpass/:id", crudRoutes);
app.use("/api/eliminar/:id", crudRoutes);

const prodFunciones = require('./src/controller/crud_productos');

app.get("/api/productos", prodFunciones.obtenerProductos);       // Todos
app.get("/api/productos/:id", prodFunciones.obtenerProductoId);  // Por ID
app.post("/api/productosinsertar", prodFunciones.crearProducto);
app.put("/api/productosactuali/:id", prodFunciones.actualizarProducto);
app.delete("/api/productoselimin/:id", prodFunciones.eliminarProducto);
/*
app.get("/api/usuarios", funciones.obtenerTodos);

app.get("api/usuarios/:id", funciones.usuariosid);

app.post("/api/insertar",  funciones.insertar);

app.put("/api/actualizar/:id", funciones.actualizar);

app.patch("/api/actualizarpass/:id", funciones.actualizarpass);

app.delete("/api/eliminar/:id", funciones.eliminar);
*/
app.listen(3000, () => {
    console.log("Servidor corriendo en el puerto 3000");
});


/*// 1. GET: Obtener todos los datos
app.get("/api/usuarios", async (req, res) => {
    try {
        const resultado = await db.query("SELECT * FROM usuarios");
        res.json(resultado.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al obtener usuarios");
    }
});
*/
/*
// 2. GET: Obtener por ID
app.get("/api/usuarios/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const resultado = await db.query("SELECT * FROM usuarios WHERE id = $1", [id]);
        
        if (resultado.rows.length === 0) {
            return res.status(404).send("Usuario no encontrado");
        }
        res.json(resultado.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al buscar usuario");
    }
});
*/

/*
// 3. POST
app.post("/api/insertar", async (req, res) => {
    try {
        const { usuario, password } = req.body;
        const query = "INSERT INTO usuarios (usuario, password) VALUES ($1, $2) RETURNING *";
        const nuevoUsuario = await db.query(query, [usuario, password]);
        
        res.status(201).json(nuevoUsuario.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al insertar");
    }
});
*/
/*
// 4. PUT
app.put("/api/actualizar/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { usuario, password } = req.body;
        
    
        const query = "UPDATE usuarios SET usuario = $1, password = $2 WHERE id = $3 RETURNING *";
        const resultado = await db.query(query, [usuario, password, id]);

        if (resultado.rowCount === 0) return res.status(404).send("Usuario no encontrado");
        
        res.json({ mensaje: "Usuario actualizado completo", usuario: resultado.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al actualizar");
    }
});
*/

/*
// 5. PATCH: 
app.patch("/api/actualizarpass/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { password } = req.body;

        const query = "UPDATE usuarios SET password = $1 WHERE id = $2 RETURNING *";
        const resultado = await db.query(query, [password, id]);

        if (resultado.rowCount === 0) return res.status(404).send("Usuario no encontrado");

        res.json({ mensaje: "Contraseña actualizada", usuario: resultado.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al actualizar por el momento");
    }
});
*/
/*
// 6. DELETE
app.delete("/api/eliminar/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const query = "DELETE FROM usuarios WHERE id = $1";
        const resultado = await db.query(query, [id]);

        if (resultado.rowCount === 0) return res.status(404).send("Usuario no encontrado");

        res.send("Usuario eliminado correctamente");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error al eliminar");
    }
});

app.listen(3000, () => {
    console.log("Servidor corriendo en el puerto 3000");
});*/