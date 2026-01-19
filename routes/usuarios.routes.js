// ROUTES
import e, { Router } from "express";
import * as usuariosService from "../services/usuarios.service.js"; // Importamos todo como un 'namespace'
import { validarUsuario, validarEmail } from "../validators/usuarios.validator.js"; // Importamos solo la función específica
import { ensureFound } from "../errors/ensureFound.js";

const router = Router();

// listar paginado y ordenado de forma ascendente y descendente
router.get("/", async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const sort = req.query.sort || "id";
    const order = (req.query.order || "asc").toLowerCase();

    if(page < 1 || limit < 1) {
        const err = new Error("page y limit deben ser números positivos mayores que 0");
        err.statusCode = 400;
        throw err;
    }

    const allowedSort = ["id", "nombre", "email"];
    if(!allowedSort.includes(sort)) {
        const err = new Error("Campo de orden invalido");
        err.statusCode = 400;
        throw err;
    }

    if(!["asc", "desc"].includes(order)) { 
        const err = new Error("orden debe ser asc o desc");
        err.statusCode = 400;
        throw err;
    }

    const offset = (page - 1) * limit; 

    const usuarios = await usuariosService.listarPaginadoOrdenado(limit, offset, sort, order);
    res.json({
        page, 
        limit,
        sort,
        order,
        count: usuarios.length,
        data: usuarios
    });
});

// Crear usuario
router.post("/", async (req, res) => {
    validarUsuario(req.body); 
    const { nombre, email } = req.body;
    const nuevo = await usuariosService.crear(nombre, email);
    res.status(201).json(nuevo);
});

// Read por ID
router.get("/:id", async (req, res) => {
    const { id } = req.params;
    const usuario = await usuariosService.obtenerPorId(id);

    ensureFound(usuario, "Usuario no encontrado");

    res.json(usuario);

});

// nuevo UPDATE aprovechando el validador y express 5 try-catch automático
router.put("/:id", async (req, res) => {
    const { id } = req.params;
    const {email, nombre} = req.body;

    validarUsuario({nombre, email}); // si no pasa, lanza error y va al errorHandler
    const usuario = await usuariosService.actualizar(id, nombre, email);
    ensureFound(usuario, "Usuario no encontrado");
    res.json(usuario);


});

// Delete
// nuevo delete con manejo de errores vía errorHandler
router.delete("/:id", async (req, res) => {
    const { id } = req.params;
    const usuario = await usuariosService.eliminar(id);
    ensureFound(usuario, "Usuario no encontrado");
    return res.json({ message: "Usuario eliminado correctamente"});
});

// endpoint para actualizar solo el email
router.patch("/:id/email", async (req, res) => {
    const { id } = req.params;
    const { email } = req.body;

    // Validar solo el email
    validarEmail(email); // si no pasa, lanza error y va al errorHandler
    const usuario = await usuariosService.actualizarEmail(id, email);
    ensureFound(usuario, "Usuario no encontrado");
    res.json(usuario);
});

export default router;