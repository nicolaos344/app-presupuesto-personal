const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { db, initDatabase } = require('./config/initDb');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Inicializar base de datos
initDatabase();

const PORT = process.env.PORT || 5000;

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'API running', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    database: 'SQLite'
  });
});

// Test Database Connection
app.get('/api/db-test', (req, res) => {
  db.get("SELECT 1 as test", (err, row) => {
    if (err) {
      res.status(500).json({ error: 'Database connection failed', details: err.message });
    } else {
      res.json({ status: 'Database connected', data: row });
    }
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor', message: err.message });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 API ready for App Presupuesto Personal`);
  console.log(`📱 Test endpoints:`);
  console.log(`   - GET http://localhost:${PORT}/api/health`);
  console.log(`   - GET http://localhost:${PORT}/api/db-test`);
});

module.exports = app;

