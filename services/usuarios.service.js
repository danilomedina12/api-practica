// SERVICE
import pool from "../db.js"; 

// Exportamos cada función individualmente con 'export const'
export const listar = async () => {
  const result = await pool.query("SELECT * FROM usuarios");
  return result.rows;
};

// listar paginado
export const listarPaginado = async (limit, offset) => {
  const query = (
    `SELECT * FROM usuarios
    ORDER BY id
    LIMIT $1 OFFSET $2`
  )
  const { rows } = await pool.query(query, [limit, offset]);
  return rows;
};

// listar paginado ordenado
export const listarPaginadoOrdenado = async (limit, offset, sort, order) => {
  const query = (
    `SELECT * FROM usuarios
    ORDER BY ${sort} ${order}
    LIMIT $1 OFFSET $2`
  );
  const { rows } = await pool.query(query, [limit, offset]);
  return rows;
};

export const crear = async (nombre, email) => {
  const result = await pool.query(
    "INSERT INTO usuarios (nombre, email) VALUES ($1, $2) RETURNING *",
    [nombre, email]
  );
  return result.rows[0];
};

export const obtenerPorId = async (id) => {
  const result = await pool.query(
    "SELECT * FROM usuarios WHERE id = $1",
    [id]
  );
  return result.rows[0];
};

export const actualizar = async (id, nombre, email) => {
  const result = await pool.query(
    "UPDATE usuarios SET nombre = $1, email = $2 WHERE id = $3 RETURNING *",
    [nombre, email, id]
  );
  return result.rows[0];
};

export const eliminar = async (id) => {
  const result = await pool.query(
    "DELETE FROM usuarios WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
};

// actualizar solo el email
export const actualizarEmail = async (id, email) => {
  const result = await pool.query(
    "UPDATE usuarios SET email = $1 WHERE id = $2 RETURNING *",
    [email, id]
  );
  return result.rows[0];
};