// routes/authRoutes.js
// Rutas para registro y login: POST /api/register y POST /api/login

const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');

const { createUser, findUserByEmail } = require('../models/userModel');

// Validaciones básicas
const isValidEmail = (email) => typeof email === 'string' && email.includes('@') && email.includes('.');
const isValidPassword = (pw) => typeof pw === 'string' && pw.length >= 6;

// POST /api/register
// Body: { email, password }
// Respuestas:
//  201 -> Registro exitoso
//  400 -> Datos faltantes / invalidos
//  409 -> Usuario ya existe
//  500 -> Error servidor
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validaciones
    if (!email || !password) return res.status(400).json({ error: 'Falta email o password' });
    if (!isValidEmail(email)) return res.status(400).json({ error: 'Email inválido' });
    if (!isValidPassword(password)) return res.status(400).json({ error: 'Password mínimo 6 caracteres' });

    // Verificar existencia
    const existing = await findUserByEmail(email);
    if (existing) return res.status(409).json({ error: 'El usuario ya existe' });

    // Hashear la contraseña
    const salt = bcrypt.genSaltSync(10); // 10 rondas
    const hashed = bcrypt.hashSync(password, salt);

    // Guardar usuario
    const user = await createUser(email, hashed);

    // Devolver mensaje de éxito (según la consigna)
    return res.status(201).json({ message: 'Registro exitoso', user: { id: user.id, email: user.email } });
  } catch (err) {
    console.error('Error en /register:', err.message);
    return res.status(500).json({ error: 'Error en el servidor' });
  }
});

// POST /api/login
// Body: { email, password }
// Respuestas:
//  200 -> Autenticación satisfactoria
//  400 -> Datos faltantes
//  401 -> Error en la autenticación
//  500 -> Error servidor
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Falta email o password' });

    // Buscar usuario por email
    const user = await findUserByEmail(email);
    if (!user) {
      // No revelar si el email no existe; devolver mensaje genérico
      return res.status(401).json({ error: 'Error en la autenticación' });
    }

    // Comparar contraseña (bcrypt comparará el hash)
    const match = bcrypt.compareSync(password, user.password);
    if (!match) return res.status(401).json({ error: 'Error en la autenticación' });

    // Autenticación correcta
    return res.status(200).json({ message: 'Autenticación satisfactoria', user: { id: user.id, email: user.email } });
  } catch (err) {
    console.error('Error en /login:', err.message);
    return res.status(500).json({ error: 'Error en el servidor' });
  }
});

module.exports = router;
