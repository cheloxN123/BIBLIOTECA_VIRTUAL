const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'biblioteca_virtual',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

let dbAvailable = false;
async function verifyDatabase(){
  try {
    const conn = await pool.getConnection();
    await conn.ping();
    conn.release();
    dbAvailable = true;
    console.log('✅ MySQL conectado');
  } catch (error) {
    dbAvailable = false;
    console.warn('⚠️ MySQL no disponible. La demo seguirá funcionando con almacenamiento temporal.');
  }
  return dbAvailable;
}
function isDatabaseAvailable(){ return dbAvailable; }
module.exports = { pool, verifyDatabase, isDatabaseAvailable };
