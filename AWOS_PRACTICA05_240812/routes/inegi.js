// routes/inegi.js
const express = require('express');
const router = express.Router();
const inegiController = require('../controllers/inegiController');

// Ruta principal de INEGI
router.get('/', (req, res) => {
    res.render('pages/inegi/index', {
        title: 'INEGI API Explorer'
    });
});

// Consultar indicadores económicos
router.get('/indicadores', inegiController.getIndicador);

// Buscar negocios (DENUE)
router.get('/denue', inegiController.buscarDenue);

router.get('/graficos', inegiController.getDatosGraficos);

module.exports = router;