// INDEX
import express from "express";
import 'dotenv/config.js';
import usuariosRouter from "./routes/usuarios.routes.js";
import { errorHandler } from "./middlewares/errorHandler.js";


const app = express();

// Middlewares globales
app.use(express.json());

// Middleware de logging
app.use((req, res, next) => {
  const ahora = new Date().toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires' });
  console.log(`[${ahora}] ${req.method} ${req.originalUrl}`);
  next();
});


// Rutas simples
app.get("/ping", (req, res) => {
  res.json({ ok: true });
});

app.get("/", (req, res) => {
  res.send("Hola mundo");
});

// Montar recursos
app.use("/usuarios", usuariosRouter);

// Middleware de manejo de errores
app.use(errorHandler);

// Levantar servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});