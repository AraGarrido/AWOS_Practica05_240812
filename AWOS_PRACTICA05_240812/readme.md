## Proyecto de Clase: API Trio Explorer - Consumo de APIs Especializadas
---

<p align = "Justify">
En esta práctica se pondrá en ejemplo práctico el consumo de APIs especializadas de terceros (NASA, FIFA e INEGI) para la obtención y visualización de datos reales. Se trabajará con imágenes satelitales, fotografías de Marte, estadísticas deportivas de fútbol, indicadores económicos de México y directorio de negocios georreferenciados.
Esta práctica se desarrollará con estructuras ramales, por cada fase, para que el estudiante continúe practicando la manipulación correcta de ramas en el contexto de versiones y desarrollo colaborativo utilizando Git y GitHub. 
</p>

---

### Consideraciones:

<p align = "Justify">
El proyecto está basado en una arquitectura MVC (Model, View, Controller) con servicios API REST consumidos desde el backend mediante Axios. Se implementará un frontend dinámico con Tailwind CSS, mapas interactivos con Leaflet y gráficos con Chart.js. El proyecto deberá gestionarse debidamente en el uso del control de versiones y ramas progresivas del desarrollo del mismo. </p>

### Tabla de Fases

| No. | Descripción | Potenciador | Estatus |
|-----|-------------|-------------|---------|
| 1. | Configuración inicial del Proyecto (Node.js + Express) | 1 | ✅ Terminado |
| 2. | Configuración de Tailwind CSS 4.x y estructura de vistas | 5 | ✅ Terminado |
| 3. | Gestión y obtención de API Keys (NASA, FIFA, INEGI) | 5 | ✅ Terminado |
| 4. | Creación de Landing Page con diseño responsivo | 8 | ✅ Terminado |
| 5. | Implementación de rutas y controladores para NASA | 10 | ✅ Terminado |
| 6. | Integración de APOD, Mars Rover y EPIC (NASA) | 10 | ✅ Terminado |
| 7. | Implementación de rutas y controladores para FIFA | 10 | ✅ Terminado |
| 8. | Búsqueda de jugadores y top goleadores (FIFA) | 10 | ✅ Terminado |
| 9. | Pruebas de ejecución y validación de endpoints | 10 | ✅ Terminado |
| 10. | Documentación completa y capturas de pantalla | 10 | ✅ Terminado |

## Resultados Obtenidos

### 1. Landing Page Principal
![Landing Page](Documentacion/01-landing.png)

# NASA - API de Datos Espaciales

### 2. NASA - Astronomy Picture of the Day (APOD)
![NASA APOD](Documentacion/02-nasa-apod.png)

### 3. NASA - Clima Espacial (DONKI)
![NASA DONKI](Documentacion/03-nasa-donki.png)

### 4. NASA - Asteroides Cercanos (NEO)
![NASA NEO](Documentacion/04-nasa-neo.png)

### 5. NASA - Biblioteca de Imágenes
![NASA Library](Documentacion/05-nasa-library.png)

# FIFA - API-Football

### 6. FIFA - Búsqueda de Jugadores
![FIFA Players](Documentacion/06-fifa-players.png)

### 7. FIFA - Top Goleadores
![FIFA Top Scorers](Documentacion/07-fifa-topscorers.png)

### 8. FIFA - Equipos
![FIFA Teams](Documentacion/08-fifa-teams.png)

### 9. FIFA - Ligas Disponibles
![FIFA Leagues](Documentacion/09-fifa-leagues.png)

# INEGI - API de Indicadores y DENUE

### 10. INEGI - DENUE con Mapa
![INEGI DENUE](Documentacion/10-inegi-denue.png)

### 11. INEGI - Gráficos (datos de ejemplo)
![INEGI Graficos](Documentacion/11-inegi-graficos.png)

### 12. Pruebas de APIs en Consola
![API Tests](Documentacion/12-inegi-indicadores.png)

---
## Endpoints Utilizados (20 por API)

### NASA

| No. | Endpoint | Descripción | Parámetros Principales |
|-----|----------|-------------|------------------------|
| 1 | `/planetary/apod` | Astronomy Picture of the Day | `date`, `start_date`, `end_date`, `count` |
| 2 | `/mars-photos/api/v1/rovers/curiosity/photos` | Fotos del rover Curiosity | `sol`, `earth_date`, `camera` |
| 3 | `/mars-photos/api/v1/rovers/opportunity/photos` | Fotos del rover Opportunity | `sol`, `earth_date`, `camera` |
| 4 | `/mars-photos/api/v1/rovers/spirit/photos` | Fotos del rover Spirit | `sol`, `earth_date`, `camera` |
| 5 | `/mars-photos/api/v1/rovers/perseverance/photos` | Fotos del rover Perseverance | `sol`, `earth_date`, `camera` |
| 6 | `/neo/rest/v1/feed` | Asteroides cercanos a la Tierra | `start_date`, `end_date` |
| 7 | `/neo/rest/v1/neo/{asteroid_id}` | Detalle de un asteroide específico | `asteroid_id` |
| 8 | `/EPIC/api/natural` | Imágenes naturales de la Tierra | `date` |
| 9 | `/EPIC/api/enhanced` | Imágenes mejoradas de la Tierra | `date` |
| 10 | `/DONKI/notifications` | Notificaciones de clima espacial | `startDate`, `endDate`, `type` |
| 11 | `/DONKI/flr` | Erupciones solares | `startDate`, `endDate` |
| 12 | `/DONKI/cme` | Eyecciones de masa coronal | `startDate`, `endDate` |
| 13 | `/DONKI/gst` | Tormentas geomagnéticas | `startDate`, `endDate` |
| 14 | `/DONKI/ips` | Partículas interplanetarias | `startDate`, `endDate` |
| 15 | `/EONET/events` | Eventos naturales en la Tierra | `status`, `source`, `category` |
| 16 | `/EONET/categories` | Categorías de eventos naturales | - |
| 17 | `/techport/api/projects` | Proyectos tecnológicos de NASA | `updatedSince`, `page` |
| 18 | `/techport/api/project/{id}` | Detalle de proyecto específico | `id` |
| 19 | `/library/assets` | Búsqueda en biblioteca multimedia | `q`, `year_start`, `year_end`, `media_type` |
| 20 | `/library/asset/{nasa_id}` | Detalle de recurso multimedia | `nasa_id` |

### FIFA (API-Football)

| No. | Endpoint | Descripción | Parámetros Principales |
|-----|----------|-------------|------------------------|
| 1 | `/players` | Información de jugadores | `id`, `team`, `league`, `season`, `search` |
| 2 | `/players/squads` | Plantillas de equipos | `team` |
| 3 | `/players/topscorers` | Máximos goleadores | `league`, `season` |
| 4 | `/players/topassists` | Máximos asistentes | `league`, `season` |
| 5 | `/players/topyellowcards` | Jugadores con más tarjetas amarillas | `league`, `season` |
| 6 | `/players/topredcards` | Jugadores con más tarjetas rojas | `league`, `season` |
| 7 | `/teams` | Información de equipos | `id`, `name`, `league`, `country` |
| 8 | `/teams/statistics` | Estadísticas de equipos | `league`, `season`, `team` |
| 9 | `/fixtures` | Calendario de partidos | `id`, `live`, `date`, `league`, `season`, `team` |
| 10 | `/fixtures/rounds` | Jornadas de liga | `league`, `season`, `current` |
| 11 | `/fixtures/headtohead` | Historial enfrentamientos | `h2h` |
| 12 | `/fixtures/statistics` | Estadísticas de partido | `fixture` |
| 13 | `/fixtures/events` | Eventos del partido (goles, tarjetas) | `fixture` |
| 14 | `/fixtures/lineups` | Alineaciones de partido | `fixture` |
| 15 | `/fixtures/players` | Estadísticas individuales en partido | `fixture` |
| 16 | `/leagues` | Ligas disponibles | `id`, `name`, `country`, `season`, `current` |
| 17 | `/leagues/seasons` | Temporadas disponibles | `league` |
| 18 | `/countries` | Países con ligas | `name`, `code`, `search` |
| 19 | `/venues` | Estadios | `id`, `name`, `city`, `country`, `search` |
| 20 | `/predictions` | Predicciones de partidos | `fixture` |

### INEGI

| No. | Endpoint | Descripción | Parámetros Principales |
|-----|----------|-------------|------------------------|
| 1 | `/INDICATOR/{id}/es/{area}/false/BIE/2.0/{token}/json` | Consulta de indicador | `id`, `area` |
| 2 | `/BuscarEntidad/{termino}/{entidad}/{pagina}/{resultados}/{token}` | Buscar negocios por entidad | `termino`, `entidad`, `pagina`, `resultados` |
| 3 | `/Ficha/{id}/{token}` | Detalle de un establecimiento | `id` |
| 4 | `/Nombre/{nombre}/{entidad}/{paginaInicial}/{paginaFinal}/{token}` | Buscar por nombre | `nombre`, `entidad` |
| 5 | `/BuscarAreaAct/{entidad}/{municipio}/{localidad}/{ageb}/{manzana}/{sector}/{subsector}/{rama}/{clase}/{nombre}/{paginaInicial}/{paginaFinal}/{id}/{token}` | Búsqueda avanzada por actividad | múltiples |
| 6 | `/BuscarAreaActEstr/{...}/{estrato}/{token}` | Búsqueda avanzada con estrato | múltiples |
| 7 | `/Cuantificar/{actividad}/{area}/{estrato}/{token}` | Conteo de establecimientos | `actividad`, `area`, `estrato` |
| 8 | `/INDICATOR/493942/es/00/false/BIE/2.0/{token}/json` | PIB Total | `area` |
| 9 | `/INDICATOR/493943/es/00/false/BIE/2.0/{token}/json` | PIB Actividades Primarias | `area` |
| 10 | `/INDICATOR/493944/es/00/false/BIE/2.0/{token}/json` | PIB Actividades Secundarias | `area` |
| 11 | `/INDICATOR/493945/es/00/false/BIE/2.0/{token}/json` | PIB Actividades Terciarias | `area` |
| 12 | `/INDICATOR/217514/es/00/false/BIE/2.0/{token}/json` | INPC - General | `area` |
| 13 | `/INDICATOR/217515/es/00/false/BIE/2.0/{token}/json` | INPC - Subyacente | `area` |
| 14 | `/INDICATOR/217516/es/00/false/BIE/2.0/{token}/json` | INPC - No subyacente | `area` |
| 15 | `/INDICATOR/444557/es/00/false/BIE/2.0/{token}/json` | Población Total | `area` |
| 16 | `/INDICATOR/444558/es/00/false/BIE/2.0/{token}/json` | Población Masculina | `area` |
| 17 | `/INDICATOR/444559/es/00/false/BIE/2.0/{token}/json` | Población Femenina | `area` |
| 18 | `/INDICATOR/446701/es/00/false/BIE/2.0/{token}/json` | Tasa de Desocupación | `area` |
| 19 | `/INDICATOR/446702/es/00/false/BIE/2.0/{token}/json` | Población Ocupada | `area` |
| 20 | `/INDICATOR/310100/es/00/false/BIE/2.0/{token}/json` | Viviendas Particulares | `area` |

---

## Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| Node.js | 18.x | Entorno de ejecución backend |
| Express | 4.18.2 | Framework web |
| Tailwind CSS | 3.3.5 | Estilos responsivos |
| EJS | 3.1.9 | Motor de plantillas |
| Axios | 1.6.0 | Cliente HTTP |
| Leaflet | 1.9.4 | Mapas interactivos |
| Chart.js | 4.4.0 | Gráficos |
| Nodemon | 3.0.0 | Recarga automática |

---
# Estructura del Proyecto

AWOS_PRACTICA05_240603/

├── .env
├── .gitignore
├── package.json
├── server.js
├── tailwind.config.js
├── src/input.css
├── public/
│   └── css/output.css
├── views/
│   ├── index.ejs
│   ├── error.ejs
│   └── pages/
│       ├── nasa/
│       ├── fifa/
│       └── inegi/
├── routes/
│   ├── nasa.js
│   ├── fifa.js
│   └── inegi.js
└── controllers/
    ├── nasaController.js
    ├── fifaController.js
    └── inegiController.js

---

# Conclusiones
Esta práctica permitió comprender el consumo de APIs especializadas, manejo de autenticación mediante tokens, visualización de datos georreferenciados con Leaflet, y generación de gráficos interactivos. Se enfrentaron desafíos como la inestabilidad de algunos endpoints de NASA (Mars, EPIC) que fueron sustituidos por alternativas funcionales (DONKI, Library), y la falta de token para Indicadores de INEGI, que se solucionó con datos de ejemplo (mock) para mantener la funcionalidad visual. Al final, la aplicación integra tres APIs diferentes con interfaces responsivas y funcionales.

---
## Creador por: 
Jonathan Isai Leal Cruz - 240603