// models/userModel.js
// Funciones para interactuar con la tabla users

const db = require('../db');

/**
 * Inserta un usuario nuevo (email y password hashed)
 * @returns Promise<{id, email}>
 */
function createUser(email, hashedPassword) {
  return new Promise((resolve, reject) => {
    const sql = `INSERT INTO users (email, password) VALUES (?, ?)`;
    db.run(sql, [email, hashedPassword], function (err) {
      if (err) return reject(err);
      resolve({ id: this.lastID, email });
    });
  });
}

/**
 * Busca un usuario por email. Devuelve row {id, email, password, created_at} o undefined
 */
function findUserByEmail(email) {
  return new Promise((resolve, reject) => {
    const sql = `SELECT id, email, password, created_at FROM users WHERE email = ?`;
    db.get(sql, [email], (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });
}

module.exports = { createUser, findUserByEmail };
