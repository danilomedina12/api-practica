import pg from "pg"; 
const { Pool } = pg; // Desestructuramos Pool del objeto por defecto

// usando configuración dada por .env
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT
});

// import pool from "../db.js";
export default pool;