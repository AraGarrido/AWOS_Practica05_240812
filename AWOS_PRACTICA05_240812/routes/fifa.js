// routes/fifa.js
const express = require('express');
const router = express.Router();
const fifaController = require('../controllers/fifaController');

// Ruta principal de FIFA
router.get('/', (req, res) => {
    res.render('pages/fifa/index', {
        title: 'FIFA API Explorer'
    });
});

// Buscar jugadores
router.get('/players/search', fifaController.searchPlayers);

// Top goleadores
router.get('/players/topscorers', fifaController.getTopScorers);

// Equipos por liga
router.get('/teams', fifaController.getTeams);

// Ligas disponibles
router.get('/leagues', fifaController.getLeagues);

module.exports = router;