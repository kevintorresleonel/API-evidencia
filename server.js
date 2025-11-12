// server.js
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');
const authRoutes = require('./routes/authRoutes'); 

const app = express();
app.use(express.json());

// === Conexión a la base de datos SQLite ===
const dbDir = path.join(__dirname, 'data');
const dbPath = path.join(dbDir, 'database.sqlite');
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir);

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error conectando a SQLite:', err.message);
  } else {
    console.log('Conectado a SQLite en', dbPath);
  }
});

// Crear tabla users si no existe
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT
  )
`, (err) => {
  if (err) console.error('Error creando tabla users:', err.message);
  else console.log('Tabla users lista');
});

// === Montar las rutas de autenticación ===
app.use('/api', authRoutes); // Esto hace que /register sea /api/register

// === Ruta raíz de prueba ===
app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente ✅');
});

// === Iniciar servidor ===
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
