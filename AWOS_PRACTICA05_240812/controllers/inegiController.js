// controllers/inegiController.js
const axios = require('axios');

const INEGI_TOKEN = process.env.INEGI_TOKEN;
const DENUE_TOKEN = process.env.DENUE_TOKEN;
const BASE_URL = process.env.INEGI_BASE_URL;
const DENUE_URL = process.env.DENUE_BASE_URL;

// Consultar indicadores económicos
// Consultar indicadores económicos
exports.getIndicador = async (req, res) => {
    try {
        // CAMBIO 1: Cambiamos el ID por defecto al de Población Total (1002000001)
        const { id = '1002000001', area = '00' } = req.query; 
        
        // Usar process.env directamente por si las dudas con el tiempo de carga del .env
        const token = process.env.INEGI_TOKEN;
        const baseUrl = process.env.INEGI_BASE_URL;

        // Construir URL de INEGI
        const url = `${baseUrl}/INDICATOR/${id}/es/${area}/false/BISE/2.0/${token}?type=json`;
        
        const response = await axios.get(url);
        
        // Procesar datos para gráfico
        const datos = response.data.Series[0]?.OBSERVATIONS || [];
        
        res.render('pages/inegi/indicadores', {
            title: 'Indicadores INEGI',
            indicador: response.data,
            datos: datos,
            indicadorId: id,
            area: area,
            error: null // Añadimos esto para asegurar que no haya error
        });
        
    } catch (error) {
        console.error('Error fetching INEGI:', error.message);
        res.render('pages/inegi/indicadores', {
            title: 'Indicadores INEGI',
            indicador: null,
            datos: [],
            indicadorId: req.query.id || '1002000001', // CAMBIO 2: Aquí también actualizamos el ID por defecto
            area: req.query.area || '00',
            error: 'Error al consultar el indicador. Verifica tu token.'
        });
    }
};

// Buscar negocios en DENUE
// Buscar negocios en DENUE
exports.buscarDenue = async (req, res) => {
    try {
        const { termino, entidad = '09', pagina = '1', resultados = '20' } = req.query;
        
        if (!termino) {
            return res.render('pages/inegi/denue', {
                title: 'Directorio de Negocios DENUE',
                negocios: [],
                termino: '',
                entidad: entidad, // <--- ¡AQUÍ FALTABA!
                error: null
            });
        }
        
        // Usar método BuscarEntidad
        const url = `${DENUE_URL}/BuscarEntidad/${termino}/${entidad}/${pagina}/${resultados}/${DENUE_TOKEN}`;
        
        const response = await axios.get(url);
        
        // Procesar resultados
        const negocios = response.data.map(item => {
    // Si item es un array, usar índices
    if (Array.isArray(item)) {
        return {
            id: item[1],
            nombre: item[2],
            razonSocial: item[3],
            actividad: item[4],
            personal: item[5],
            calle: item[7],
            numeroExterior: item[8],
            numeroInterior: item[9],
            colonia: item[10],
            cp: item[11],
            localidad: item[12],
            telefono: item[13],
            email: item[14],
            latitud: item[18],
            longitud: item[17]
        };
    } 
    // Si item es un objeto, intentar usar propiedades comunes (ajusta según la realidad)
    else if (typeof item === 'object') {
        return {
            id: item.Id || item.id || item[1],
            nombre: item.Nombre || item.nombre || item[2],
            razonSocial: item.RazonSocial || item.razonSocial || item[3],
            actividad: item.Actividad || item.actividad || item[4],
            personal: item.Personal || item.personal || item[5],
            calle: item.Calle || item.calle || item[7],
            numeroExterior: item.NumeroExterior || item.numeroExterior || item[8],
            numeroInterior: item.NumeroInterior || item.numeroInterior || item[9],
            colonia: item.Colonia || item.colonia || item[10],
            cp: item.CP || item.cp || item[11],
            localidad: item.Localidad || item.localidad || item[12],
            telefono: item.Telefono || item.telefono || item[13],
            email: item.Email || item.email || item[14],
            latitud: item.Latitud || item.latitud || item[18],
            longitud: item.Longitud || item.longitud || item[17]
        };
    }
    return {};
});
        console.log('Primer elemento de response.data:', JSON.stringify(response.data[0]));

        // Después de mapear negocios, justo antes de res.render:
negocios.slice(0, 3).forEach((n, i) => {
    console.log(`Ejemplo ${i}: ${n.nombre} - lat: ${n.latitud}, lng: ${n.longitud}`);
});
        
        res.render('pages/inegi/denue', {
            title: 'Directorio de Negocios DENUE',
            negocios: negocios,
            termino: termino,
            entidad: entidad, // Aquí sí lo tenías bien
            error: null
        });
        
    } catch (error) {
        console.error('Error fetching DENUE:', error);
        res.render('pages/inegi/denue', {
            title: 'Directorio de Negocios DENUE',
            negocios: [],
            termino: req.query.termino || '',
            entidad: req.query.entidad || '09', // <--- ¡Y AQUÍ TAMBIÉN FALTABA!
            error: 'Error al buscar negocios. Verifica tu token de DENUE.'
        });
    }
};

// Obtener datos para gráficos (múltiples indicadores)
// Datos de ejemplo para gráficos (mock)
exports.getDatosGraficos = async (req, res) => {
    try {
        console.log('📡 Iniciando getDatosGraficos');
        const indicadores = [
    { id: '1002000001', nombre: 'Población Total', db: 'BISE' },
    { id: '1002000002', nombre: 'Población Masculina', db: 'BISE' },
    { id: '1002000003', nombre: 'Población Femenina', db: 'BISE' },
    { id: '1002000041', nombre: 'Esperanza de Vida', db: 'BISE' }
];
        console.log('📡 Token usado:', process.env.INEGI_TOKEN ? '✓ presente' : '✗ ausente');

        const resultados = [];

        for (const ind of indicadores) {
            const url = `${BASE_URL}/INDICATOR/${ind.id}/es/00/false/${ind.db}/2.0/${INEGI_TOKEN}?type=json`;
            console.log(`📡 Consultando ${ind.nombre}: ${url}`);
            try {
                const response = await axios.get(url);
                console.log(`✅ Respuesta para ${ind.nombre}:`, response.status);
                const observaciones = response.data.Series[0]?.OBSERVATIONS || [];
                console.log(`   → ${observaciones.length} observaciones`);
                resultados.push({
                    nombre: ind.nombre,
                    datos: observaciones
                });
            } catch (e) {
                console.error(`❌ Error con indicador ${ind.id}:`, e.message);
                if (e.response) console.error('   Status:', e.response.status);
            }
        }

        console.log(`📊 Resultados finales: ${resultados.length} indicadores con datos`);
        res.render('pages/inegi/graficos', {
            title: 'Gráficos INEGI',
            indicadores: resultados
        });
    } catch (error) {
        console.error('❌ Error general:', error);
        res.status(500).render('error', { message: 'Error al obtener datos' });
    }
};