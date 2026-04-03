# 💰 App Presupuesto Personal

Aplicación móvil interactiva para gestión de gastos con análisis avanzado, presupuestos multi-temporales y sistema de alertas.

## 📱 Características

- ✅ Registro de gastos con categorías
- ✅ Presupuestos anuales e interanuales
- ✅ Proyecciones temporales y tendencias
- ✅ Sistema de alertas automáticas
- ✅ Gráficos y análisis de gastos
- ✅ Multi-usuario con autenticación

## 🛠️ Stack Tecnológico

**Frontend:**
- React Native (Expo)
- Navigation & State Management
- Gráficos interactivos

**Backend:**
- Node.js + Express
- PostgreSQL
- JWT Authentication
- Validación con express-validator

## 📂 Estructura del Proyecto

```
app-presupuesto-personal/
├── frontend/          # Aplicación React Native (Expo)
│   ├── app/
│   ├── assets/
│   ├── app.json
│   └── package.json
├── backend/           # API REST con Express
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── middleware/
│   │   ├── config/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── database/          # Schema PostgreSQL
│   └── schema.sql
└── README.md
```

## 🚀 Inicio Rápido

### Requisitos
- Node.js 16+
- PostgreSQL 12+
- Expo CLI (para frontend)

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Editar .env con tus credenciales
npm run dev
# API disponible en http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm start
# Abre en Expo Go o navegador
```

### Base de Datos

```bash
# Crear base de datos
psql -U postgres -c "CREATE DATABASE presupuesto_db;"

# Ejecutar schema
psql -U postgres -d presupuesto_db -f database/schema.sql
```

## 📋 API Endpoints (Planeados)

**Autenticación:**
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión

**Transacciones:**
- `GET /api/transactions` - Listar gastos
- `POST /api/transactions` - Crear gasto
- `PUT /api/transactions/:id` - Editar gasto
- `DELETE /api/transactions/:id` - Eliminar gasto

**Categorías:**
- `GET /api/categories` - Listar categorías
- `POST /api/categories` - Crear categoría
- `PUT /api/categories/:id` - Editar categoría

**Presupuestos:**
- `GET /api/budgets` - Listar presupuestos
- `POST /api/budgets` - Crear presupuesto
- `GET /api/budgets/:id/progress` - Ver progreso

**Alertas:**
- `GET /api/alerts` - Listar alertas
- `POST /api/alerts` - Configurar alerta

## 📝 Licencia

MIT

## 👨‍💻 Autor

Equipo de Desarrollo
