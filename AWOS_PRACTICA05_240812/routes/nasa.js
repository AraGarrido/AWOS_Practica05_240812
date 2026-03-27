// routes/nasa.js
const express = require('express');
const router = express.Router();
const nasaController = require('../controllers/nasaController');

// Ruta principal de NASA
router.get('/', (req, res) => {
    res.render('pages/nasa/index', {
        title: 'NASA API Explorer'
    });
});

// APOD - Astronomy Picture of the Day
router.get('/apod', nasaController.getAPOD);

// Mars Rover Photos
// Comenta o elimina las rutas que no funcionan
// router.get('/mars', nasaController.getMarsRoverPhotos);
// router.get('/epic', nasaController.getEPICImages);

// Agrega nuevas rutas
router.get('/donki', nasaController.getDONKINotifications);

// Near Earth Objects
router.get('/neo', nasaController.getNearEarthObjects);

// Ruta para la NASA Image and Video Library
router.get('/library', nasaController.getNASAlibraryImages);


module.exports = router;