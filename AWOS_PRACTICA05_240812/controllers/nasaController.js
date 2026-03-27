// controllers/nasaController.js
const axios = require('axios');

const NASA_API_KEY = process.env.NASA_API_KEY;
const BASE_URL = process.env.NASA_BASE_URL;

// Obtener Astronomy Picture of the Day
exports.getAPOD = async (req, res) => {
    try {
        const { date } = req.query;
        let url = `${BASE_URL}/planetary/apod?api_key=${NASA_API_KEY}`;
        
        if (date) {
            url += `&date=${date}`;
        }
        
        const response = await axios.get(url);
        
        res.render('pages/nasa/apod', {
            title: 'NASA - Astronomy Picture of the Day',
            apod: response.data
        });
    } catch (error) {
        console.error('Error fetching APOD:', error);
        res.status(500).render('error', { 
            title: 'Error en NASA API',
            message: 'Error al obtener datos de NASA' 
        });
    }
};

// Obtener fotos de Mars Rover
// Obtener notificaciones de clima espacial (DONKI)
exports.getDONKINotifications = async (req, res) => {
    try {
        const { startDate, endDate } = req.query;
        let url = `${BASE_URL}/DONKI/notifications?api_key=${NASA_API_KEY}`;
        
        if (startDate) url += `&startDate=${startDate}`;
        if (endDate) url += `&endDate=${endDate}`;
        
        const response = await axios.get(url);
        
        res.render('pages/nasa/donki', {
            title: 'NASA - Clima Espacial (DONKI)',
            notifications: response.data
        });
    } catch (error) {
        console.error('Error fetching DONKI:', error);
        res.status(500).render('error', { 
            title: 'Error en NASA API',
            message: 'Error al obtener datos de clima espacial' 
        });
    }
};
// Para EPIC
exports.getEPICImages = async (req, res) => {
    try {
        console.log('🌍 Consultando EPIC API...');
        const { date } = req.query;
        let url = `${BASE_URL}/EPIC/api/natural?api_key=${NASA_API_KEY}`;
        if (date) url += `&date=${date}`;
        console.log('URL:', url);
        
        const response = await axios.get(url);
        console.log('🖼️ Imágenes EPIC encontradas:', response.data.length);
        
        res.render('pages/nasa/epic', {
            title: 'NASA - EPIC Earth Images',
            images: response.data,
            selectedDate: date || 'latest'
        });
    } catch (error) {
        console.error('❌ Error en EPIC:', error.response?.data || error.message);
        res.status(500).render('error', { 
            title: 'Error en NASA API',
            message: 'Error al obtener imágenes de la Tierra' 
        });
    }
};

// Obtener asteroides cercanos
exports.getNearEarthObjects = async (req, res) => {
    try {
        const { start_date, end_date } = req.query;
        
        // Si no hay fechas, usar últimos 3 días
        const today = new Date();
        const threeDaysAgo = new Date();
        threeDaysAgo.setDate(today.getDate() - 3);
        
        const start = start_date || threeDaysAgo.toISOString().split('T')[0];
        const end = end_date || today.toISOString().split('T')[0];
        
        const url = `${BASE_URL}/neo/rest/v1/feed?start_date=${start}&end_date=${end}&api_key=${NASA_API_KEY}`;
        
        const response = await axios.get(url);
        
        res.render('pages/nasa/neo', {
            title: 'NASA - Near Earth Objects',
            data: response.data,
            start_date: start,
            end_date: end
        });
    } catch (error) {
        console.error('Error fetching NEO:', error);
        res.status(500).render('error', { 
            title: 'Error en NASA API',
            message: 'Error al obtener asteroides' 
        });
    }
};

// Obtener imágenes EPIC de la Tierra
// Obtener imágenes de la NASA Image and Video Library
exports.getNASAlibraryImages = async (req, res) => {
    try {
        const { query = 'earth' } = req.query; // Término de búsqueda, por defecto 'earth'
        const url = `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image`;

        const response = await axios.get(url);

        res.render('pages/nasa/library', {
            title: `NASA Images - Búsqueda: ${query}`,
            images: response.data.collection.items,
            searchTerm: query
        });
    } catch (error) {
        console.error('Error fetching NASA Library:', error);
        res.status(500).render('error', {
            title: 'Error en NASA API',
            message: 'Error al obtener imágenes de la librería de NASA'
        });
    }
};