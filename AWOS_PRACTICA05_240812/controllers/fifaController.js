// controllers/fifaController.js
const axios = require('axios');

const FIFA_API_KEY = process.env.FIFA_API_KEY;
const FIFA_HOST = process.env.FIFA_API_HOST;
const BASE_URL = process.env.FIFA_BASE_URL;

const headers = {
    'x-rapidapi-key': FIFA_API_KEY,
    'x-rapidapi-host': FIFA_HOST
};

// Buscar jugadores por nombre
// Buscar jugadores por nombre
// Buscar jugadores por nombre
exports.searchPlayers = async (req, res) => {
    try {
        // Recibimos nombre, liga y temporada (por defecto 2024 si no viene)
        const { name, league = '253', season = '2024' } = req.query;
        
        if (!name) {
            return res.render('pages/fifa/players', {
                title: 'Búsqueda de Jugadores',
                players: [],
                searchTerm: '',
                error: null
            });
        }
        
        const url = `${BASE_URL}/players`;
        
        // La API exige search, league y season juntos
        const params = {
            search: name,
            league: league,
            season: season
        };
        
        const response = await axios.get(url, { headers, params });
        
        // Si la API nos manda un error, lo imprimimos
        if (response.data.errors && Object.keys(response.data.errors).length > 0) {
            console.error('API Error:', response.data.errors);
        }
        
        res.render('pages/fifa/players', {
            title: 'Resultados de Búsqueda',
            players: response.data.response || [],
            searchTerm: name,
            error: null
        });
        
    } catch (error) {
        console.error('Error searching players:', error);
        res.render('pages/fifa/players', {
            title: 'Búsqueda de Jugadores',
            players: [],
            searchTerm: req.query.name || '',
            error: 'Error al buscar jugadores. Verifica tu API key o intenta más tarde.'
        });
    }
};

// Obtener top goleadores de una liga
exports.getTopScorers = async (req, res) => {
    try {
        const { league = 262, season = 2024 } = req.query; // 262 = Liga MX
        
        const url = `${BASE_URL}/players/topscorers`;
        const params = {
            league: league,
            season: season
        };
        
        const response = await axios.get(url, { headers, params });
        
        res.render('pages/fifa/topscorers', {
            title: 'Top Goleadores',
            players: response.data.response,
            league: league,
            season: season
        });
        
    } catch (error) {
        console.error('Error fetching top scorers:', error);
        res.status(500).render('error', {
            title: 'Error en FIFA API',
            message: 'Error al obtener top goleadores'
        });
    }
};

// Obtener equipos de una liga
exports.getTeams = async (req, res) => {
    try {
        const { league = 262, season = 2024 } = req.query;
        
        const url = `${BASE_URL}/teams`;
        const params = {
            league: league,
            season: season
        };
        
        const response = await axios.get(url, { headers, params });
        
        res.render('pages/fifa/teams', {
            title: 'Equipos',
            teams: response.data.response,
            league: league,
            season: season
        });
        
    } catch (error) {
        console.error('Error fetching teams:', error);
        res.status(500).render('error', {
            title: 'Error en FIFA API',
            message: 'Error al obtener equipos'
        });
    }
};

// Obtener ligas disponibles
exports.getLeagues = async (req, res) => {
    try {
        const { country = 'Mexico' } = req.query;
        
        const url = `${BASE_URL}/leagues`;
        const params = {
            country: country,
            current: true
        };
        
        const response = await axios.get(url, { headers, params });
        
        res.render('pages/fifa/leagues', {
            title: 'Ligas Disponibles',
            leagues: response.data.response,
            country: country
        });
        
    } catch (error) {
        console.error('Error fetching leagues:', error);
        res.status(500).render('error', {
            title: 'Error en FIFA API',
            message: 'Error al obtener ligas'
        });
    }
};