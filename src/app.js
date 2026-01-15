// app.js (o index.js) - Versión mejorada y recomendada

import 'dotenv/config';                  // Carga variables de .env automáticamente
import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';

import usersRouter from './routes/users.router.js';
import petsRouter from './routes/pets.router.js';
import adoptionsRouter from './routes/adoption.router.js';   // corregí "adoptions" si es el nombre real
import sessionsRouter from './routes/sessions.router.js';

const app = express();

// Puerto desde .env con fallback
const PORT = process.env.PORT || 8080;

// ────────────────────────────────────────────────
//          CONEXIÓN A MONGODB (mejor práctica)
// ────────────────────────────────────────────────
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('❌ Error crítico: No se encontró MONGODB_URI en el archivo .env');
  process.exit(1);  // Detiene la app si falta la URI
}

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log('✅ Conectado exitosamente a MongoDB Atlas'))
  .catch((error) => {
    console.error('❌ Falló la conexión a MongoDB:');
    console.error(error.message || error);
    // process.exit(1);  // Descomenta si quieres que la app muera en fallo
  });

// Opcional: escuchar eventos de conexión (útil para debug)
mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});

mongoose.connection.once('open', () => {
  console.log('MongoDB connection opened');
});

// ────────────────────────────────────────────────
//               MIDDLEWARES
// ────────────────────────────────────────────────
app.use(express.json());           // Para parsear JSON en body
app.use(cookieParser());           // Para manejar cookies fácilmente

// ────────────────────────────────────────────────
//               RUTAS (API)
app.use('/api/users', usersRouter);
app.use('/api/pets', petsRouter);
app.use('/api/adoptions', adoptionsRouter);
app.use('/api/sessions', sessionsRouter);

// ────────────────────────────────────────────────
//               INICIO DEL SERVIDOR
app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
  console.log(`   Entorno: ${process.env.NODE_ENV || 'development'}`);
});