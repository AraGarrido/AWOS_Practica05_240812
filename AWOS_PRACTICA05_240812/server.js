// server.js
const express = require('express');
const session = require('express-session');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Importar rutas
const nasaRoutes = require('./routes/nasa');
const fifaRoutes = require('./routes/fifa');
const inegiRoutes = require('./routes/inegi');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración del motor de vistas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

// Configuración de sesión
app.use(session({
   secret: 'mi_secreto_personal_123',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Cambiar a true en producción con HTTPS
}));

// Middleware para pasar datos a todas las vistas
app.use((req, res, next) => {
    res.locals.currentYear = new Date().getFullYear();
    next();
});

// Rutas principales
app.use('/nasa', nasaRoutes);
app.use('/fifa', fifaRoutes);
app.use('/inegi', inegiRoutes);

// Ruta de inicio (Landing Page)
app.get('/', (req, res) => {
    res.render('index', {
        title: 'API Trio Explorer - Inicio'
    });
});

// Manejo de errores 404
app.use((req, res) => {
    res.status(404).render('error', {
        title: 'Página no encontrada',
        message: 'La página que buscas no existe'
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📊 NASA API: http://localhost:${PORT}/nasa`);
    console.log(`⚽ FIFA API: http://localhost:${PORT}/fifa`);
    console.log(`📈 INEGI API: http://localhost:${PORT}/inegi`);
});