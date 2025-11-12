// db.js
// ========================================
// Conexión central a SQLite
// ========================================
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// Crear carpeta /data si no existe
const dbDir = path.join(__dirname, 'data');
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir);

// Crear archivo de base de datos
const dbPath = path.join(dbDir, 'database.sqlite');

// Crear conexión a la base de datos
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error(' Error conectando a SQLite:', err.message);
  } else {
    console.log(' Conectado a SQLite en', dbPath);
  }
});

// Crear tabla users si no existe
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`, (err) => {
  if (err) console.error('Error creando tabla users:', err.message);
  else console.log('Tabla users lista');
});

module.exports = db;
