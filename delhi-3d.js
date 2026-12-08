/* ==========================================================================
   DELHI 3D SPATIAL SIMULATION (1930 -> 2026)
   MapLibre GL JS (Satellite + Terrain DEM + OSM 3D Buildings)
   + Three.js WebGL Custom Layer (3D Animated Vehicles, Metro & Pedestrians)
   + 2026 IST-Aware Delhi Traffic Situation Engine ($0, 100% Client-Side)
   ========================================================================== */
(function () {
  'use strict';

  var container = document.getElementById('delhiMapCanvas');
  if (!container) return;

  /* ------------------------------------------------------------------------
     1. HISTORICAL ERAS & SPATIAL MILESTONES (1930 -> 2026)
     ------------------------------------------------------------------------ */
  var ERAS = [
    {
      year: 1930,
      name: 'Lutyens & Old Delhi',
      pop: '0.64M',
      span: '~9 km',
      forest: '62%',
      aqi: '28 AQI',
      urbanRadiusKm: 3.8,
      bldgScale: 0.48,
      maxHeightM: 16,
      riverWidthM: 680,
      riverColor: '#2563eb',
      forestOpacity: 0.60,
      maskOpacity: 1.00,
      fogColor: '#d9d0bd',
      horizonBlend: 0.08,
      trafficDensity: 0.14,
      peopleDensity: 0.20,
      noteBuildings: 'Compact walled city of Shahjahanabad paired with newly inaugurated Lutyens radial avenues, Connaught Place rings, and low-rise bungalows.',
      noteGeo: 'Wide, braided Yamuna floodplain (~680 m channel) crossed by the 1866 Old Iron Bridge; dense continuous Aravalli Ridge forest.',
      noteMob: '~0.64M urban population; sparse vintage motorcars, tongas, and pedestrian clusters around Chandni Chowk and Connaught Place.'
    },
    {
      year: 1951,
      name: 'Post-Independence Expansion',
      pop: '1.74M',
      span: '~14 km',
      forest: '54%',
      aqi: '48 AQI',
      urbanRadiusKm: 6.8,
      bldgScale: 0.58,
      maxHeightM: 22,
      riverWidthM: 610,
      riverColor: '#2b6cb0',
      forestOpacity: 0.50,
      maskOpacity: 0.98,
      fogColor: '#cfc6b4',
      horizonBlend: 0.11,
      trafficDensity: 0.24,
      peopleDensity: 0.32,
      noteBuildings: 'Rapid post-1947 resettlement colonies (Lajpat Nagar, Patel Nagar, Kalkaji) and new government & university campuses.',
      noteGeo: 'Expanding settlements begin edging toward the Northern & Central Aravalli Ridge; agricultural belts still dominate outer rings.',
      noteMob: '1.74M residents; growing bus routes and bicycle/scooter traffic along Ring Road alignments.'
    },
    {
      year: 1971,
      name: 'Ring Road & Institutional Era',
      pop: '4.07M',
      span: '~21 km',
      forest: '45%',
      aqi: '86 AQI',
      urbanRadiusKm: 11.2,
      bldgScale: 0.68,
      maxHeightM: 34,
      riverWidthM: 520,
      riverColor: '#2c5282',
      forestOpacity: 0.42,
      maskOpacity: 0.92,
      fogColor: '#b8b2a6',
      horizonBlend: 0.16,
      trafficDensity: 0.36,
      peopleDensity: 0.46,
      noteBuildings: 'Mid-rise commercial blocks emerge around ITO, Nehru Place, and Connaught Place outer circle; industrial estates grow in Okhla & Wazirpur.',
      noteGeo: 'ITO & Nizamuddin Yamuna bridges lock down eastern expansion toward Shahdara and Mayur Vihar.',
      noteMob: '4.07M population; DTC bus fleets and private scooters intensify cross-Yamuna & Ring Road commutes.'
    },
    {
      year: 1991,
      name: 'Liberalization & NCR Takeoff',
      pop: '9.42M',
      span: '~30 km',
      forest: '36%',
      aqi: '152 AQI',
      urbanRadiusKm: 17.5,
      bldgScale: 0.78,
      maxHeightM: 58,
      riverWidthM: 430,
      riverColor: '#334155',
      forestOpacity: 0.34,
      maskOpacity: 0.72,
      fogColor: '#9c968b',
      horizonBlend: 0.24,
      trafficDensity: 0.55,
      peopleDensity: 0.64,
      noteBuildings: 'Planned sub-cities Rohini and Dwarka take shape; early high-rises appear in NOIDA and Gurugram DLF corridors.',
      noteGeo: 'Urban embankment squeezes Yamuna floodplains; Aravalli quarrying and sprawl fragment southern ridge tree cover.',
      noteMob: '9.42M residents; pre-Metro arterial congestion builds across Ashram, ITO, and Dhaula Kuan.'
    },
    {
      year: 2005,
      name: 'First Metro & Flyover Spine',
      pop: '15.9M',
      span: '~38 km',
      forest: '30%',
      aqi: '205 AQI',
      urbanRadiusKm: 24.5,
      bldgScale: 0.88,
      maxHeightM: 92,
      riverWidthM: 360,
      riverColor: '#2b3a4a',
      forestOpacity: 0.28,
      maskOpacity: 0.38,
      fogColor: '#8f897f',
      horizonBlend: 0.30,
      trafficDensity: 0.74,
      peopleDensity: 0.78,
      noteBuildings: 'Red, Yellow & Blue Delhi Metro corridors ignite; DND Flyway & Commonwealth-era infrastructure accelerate multi-story infill.',
      noteGeo: 'Riverfront embankments stabilize around Akshardham and Yamuna Bank; protected Asola sanctuary preserves southern ridge core.',
      noteMob: '15.9M metro residents; elevated Metro trains begin shifting thousands off surface roads.'
    },
    {
      year: 2015,
      name: 'Dense NCR Polycentric Boom',
      pop: '25.7M',
      span: '~44 km',
      forest: '26%',
      aqi: '252 AQI',
      urbanRadiusKm: 30.0,
      bldgScale: 0.94,
      maxHeightM: 130,
      riverWidthM: 320,
      riverColor: '#24303f',
      forestOpacity: 0.24,
      maskOpacity: 0.02,
      fogColor: '#8a8275',
      horizonBlend: 0.36,
      trafficDensity: 0.88,
      peopleDensity: 0.90,
      noteBuildings: 'CyberHub Gurugram, Noida Expressway & Aerocity glass towers reshape the NCR skyline around the historic Lutyens core.',
      noteGeo: 'Signature Bridge construction & intense seasonal winter inversion trap particulate haze along the Yamuna basin.',
      noteMob: '25.7M NCR scale; Phase-III Metro rings link Outer Ring Road and dense pedestrian transit hubs.'
    },
    {
      year: 2026,
      name: 'NCR Megacity & Live Grid',
      pop: '34.6M',
      span: '~48 km',
      forest: '24%',
      aqi: '285 AQI',
      urbanRadiusKm: 40.0,
      bldgScale: 1.00,
      maxHeightM: 200,
      riverWidthM: 295,
      riverColor: '#1f2937',
      forestOpacity: 0.22,
      maskOpacity: 0.0,
      fogColor: '#8d8476',
      horizonBlend: 0.40,
      trafficDensity: 1.00,
      peopleDensity: 1.00,
      noteBuildings: 'Dense multi-core NCR skyline across Connaught Place, Noida, Gurugram, Dwarka & Rohini with full 3D OpenStreetMap heights.',
      noteGeo: 'Channelized Yamuna embankment crossed by 15+ bridges; fragmented Aravalli Ridge green belt with heightened urban heat island & winter haze.',
      noteMob: '~34.6M NCR metro population, active multi-line Delhi Metro trains, dense Connaught Place & Chandni Chowk footfall, and live-clock 2026 arterial traffic.'
    }
  ];

  function interpolateEra(year) {
    year = Math.max(1930, Math.min(2026, Number(year) || 2026));
    if (year <= ERAS[0].year) return Object.assign({}, ERAS[0], { year: year });
    var last = ERAS[ERAS.length - 1];
    if (year >= last.year) return Object.assign({}, last, { year: year });

    for (var i = 0; i < ERAS.length - 1; i++) {
      var a = ERAS[i];
      var b = ERAS[i + 1];
      if (year >= a.year && year <= b.year) {
        var t = (year - a.year) / (b.year - a.year);
        var nearest = t < 0.5 ? a : b;
        var popA = parseFloat(a.pop);
        var popB = parseFloat(b.pop);
        var spanA = parseFloat(a.span.replace(/[^0-9.]/g, ''));
        var spanB = parseFloat(b.span.replace(/[^0-9.]/g, ''));
        var forA = parseFloat(a.forest);
        var forB = parseFloat(b.forest);
        var aqiA = parseFloat(a.aqi);
        var aqiB = parseFloat(b.aqi);

        return {
          year: year,
          name: nearest.name,
          pop: (popA + (popB - popA) * t).toFixed(1) + 'M',
          span: '~' + Math.round(spanA + (spanB - spanA) * t) + ' km',
          forest: Math.round(forA + (forB - forA) * t) + '%',
          aqi: Math.round(aqiA + (aqiB - aqiA) * t) + ' AQI',
          urbanRadiusKm: a.urbanRadiusKm + (b.urbanRadiusKm - a.urbanRadiusKm) * t,
          bldgScale: a.bldgScale + (b.bldgScale - a.bldgScale) * t,
          maxHeightM: a.maxHeightM + (b.maxHeightM - a.maxHeightM) * t,
          riverWidthM: a.riverWidthM + (b.riverWidthM - a.riverWidthM) * t,
          riverColor: nearest.riverColor,
          forestOpacity: a.forestOpacity + (b.forestOpacity - a.forestOpacity) * t,
          maskOpacity: a.maskOpacity + (b.maskOpacity - a.maskOpacity) * t,
          fogColor: nearest.fogColor,
          horizonBlend: a.horizonBlend + (b.horizonBlend - a.horizonBlend) * t,
          trafficDensity: a.trafficDensity + (b.trafficDensity - a.trafficDensity) * t,
          peopleDensity: a.peopleDensity + (b.peopleDensity - a.peopleDensity) * t,
          noteBuildings: nearest.noteBuildings,
          noteGeo: nearest.noteGeo,
          noteMob: nearest.noteMob
        };
      }
    }
    return last;
  }

  /* ------------------------------------------------------------------------
     2. REAL DELHI GEOGRAPHIC DATA (YAMUNA, ARAVALLI, METRO, TRAFFIC, PEOPLE)
     ------------------------------------------------------------------------ */
  var ORIGIN_LNG = 77.2167;
  var ORIGIN_LAT = 28.6328; // Connaught Place center

  /* Real Yamuna River centerline across Delhi (Wazirabad -> Old Bridge -> ITO -> Nizamuddin -> DND -> Okhla) */
  var YAMUNA_COORDS = [
    [77.2295, 28.7095],
    [77.2328, 28.7055],
    [77.2375, 28.6920],
    [77.2430, 28.6765],
    [77.2495, 28.6615],
    [77.2590, 28.6515],
    [77.2640, 28.6380],
    [77.2610, 28.6275],
    [77.2675, 28.6105],
    [77.2680, 28.5910],
    [77.2730, 28.5740],
    [77.2910, 28.5590],
    [77.3110, 28.5445]
  ];

  /* Northern Ridge + Central/Southern Aravalli Ridge polygons */
  var ARAVALLI_GEOJSON = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { name: 'Northern Kamla Nehru Ridge' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [77.206, 28.698], [77.220, 28.702], [77.224, 28.685],
            [77.214, 28.671], [77.202, 28.676], [77.206, 28.698]
          ]]
        }
      },
      {
        type: 'Feature',
        properties: { name: 'Central Ridge Reserve' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [77.152, 28.638], [77.185, 28.636], [77.194, 28.610],
            [77.176, 28.584], [77.148, 28.592], [77.144, 28.618], [77.152, 28.638]
          ]]
        }
      },
      {
        type: 'Feature',
        properties: { name: 'Southern Aravalli & Asola Belt' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [77.110, 28.545], [77.170, 28.535], [77.235, 28.510],
            [77.262, 28.452], [77.180, 28.435], [77.088, 28.468], [77.110, 28.545]
          ]]
        }
      }
    ]
  };

  /* Major Delhi Metro lines with opening years */
  var METRO_LINES = [
    {
      name: 'Red Line (2002)',
      openYear: 2002,
      color: '#ef4444',
      coords: [[77.118, 28.718], [77.158, 28.695], [77.196, 28.674], [77.228, 28.667], [77.265, 28.673], [77.318, 28.678]]
    },
    {
      name: 'Yellow Line (2004)',
      openYear: 2004,
      color: '#facc15',
      coords: [[77.209, 28.720], [77.228, 28.667], [77.220, 28.632], [77.212, 28.598], [77.206, 28.549], [77.168, 28.514], [77.090, 28.481]]
    },
    {
      name: 'Blue Line (2005)',
      openYear: 2005,
      color: '#38bdf8',
      coords: [[77.058, 28.592], [77.115, 28.636], [77.188, 28.644], [77.220, 28.632], [77.256, 28.622], [77.289, 28.632], [77.335, 28.584]]
    },
    {
      name: 'Violet Line (2010)',
      openYear: 2010,
      color: '#a855f7',
      coords: [[77.228, 28.667], [77.241, 28.637], [77.243, 28.609], [77.252, 28.572], [77.274, 28.532], [77.305, 28.486]]
    },
    {
      name: 'Pink Ring Line (2018)',
      openYear: 2018,
      color: '#f472b6',
      coords: [[77.141, 28.704], [77.125, 28.651], [77.162, 28.587], [77.216, 28.567], [77.263, 28.578], [77.294, 28.622], [77.292, 28.685]]
    }
  ];

  /* Real Delhi arterial corridors used for 2026 Traffic Situation & 3D Vehicle Paths */
  var ROAD_CORRIDORS = [
    {
      id: 'ring-ito-ashram',
      name: 'Ring Road (ISBT – ITO – Ashram)',
      peakLevel: 'heavy',
      morningLevel: 'heavy',
      nightLevel: 'free',
      coords: [[77.229, 28.667], [77.247, 28.648], [77.249, 28.628], [77.255, 28.599], [77.259, 28.571]]
    },
    {
      id: 'ring-south-dk',
      name: 'Ring Road (Ashram – AIIMS – Dhaula Kuan)',
      peakLevel: 'heavy',
      morningLevel: 'moderate',
      nightLevel: 'free',
      coords: [[77.259, 28.571], [77.222, 28.567], [77.206, 28.567], [77.162, 28.592]]
    },
    {
      id: 'nh48-ggn',
      name: 'NH-48 (Dhaula Kuan – Aerocity – Gurugram)',
      peakLevel: 'heavy',
      morningLevel: 'heavy',
      nightLevel: 'moderate',
      coords: [[77.162, 28.592], [77.136, 28.556], [77.105, 28.528], [77.088, 28.496]]
    },
    {
      id: 'cp-kartavya',
      name: 'Connaught Place – Janpath – India Gate',
      peakLevel: 'moderate',
      morningLevel: 'moderate',
      nightLevel: 'free',
      coords: [[77.213, 28.635], [77.220, 28.632], [77.219, 28.617], [77.229, 28.613], [77.241, 28.612]]
    },
    {
      id: 'dnd-noida',
      name: 'DND Flyway & Noida Link',
      peakLevel: 'moderate',
      morningLevel: 'heavy',
      nightLevel: 'free',
      coords: [[77.259, 28.571], [77.283, 28.576], [77.314, 28.575]]
    },
    {
      id: 'vikas-marg',
      name: 'Vikas Marg (ITO – Laxmi Nagar – Anand Vihar)',
      peakLevel: 'heavy',
      morningLevel: 'heavy',
      nightLevel: 'free',
      coords: [[77.242, 28.628], [77.277, 28.630], [77.312, 28.645]]
    },
    {
      id: 'outer-ring',
      name: 'Outer Ring Road (Pitampura – IIT – Nehru Place)',
      peakLevel: 'moderate',
      morningLevel: 'moderate',
      nightLevel: 'free',
      coords: [[77.140, 28.698], [77.095, 28.644], [77.151, 28.556], [77.204, 28.545], [77.252, 28.548]]
    },
    {
      id: 'najafgarh-jharoda',
      name: 'Najafgarh – Jharoda – Dwarka Mor Rd',
      peakLevel: 'heavy',
      morningLevel: 'heavy',
      nightLevel: 'free',
      coords: [[76.952, 28.649], [76.968, 28.636], [76.980, 28.612], [77.015, 28.614], [77.036, 28.620]]
    },
    {
      id: 'bawana-narela',
      name: 'Bawana Industrial – Narela – Rohini Rd',
      peakLevel: 'moderate',
      morningLevel: 'heavy',
      nightLevel: 'free',
      coords: [[77.028, 28.798], [77.046, 28.795], [77.078, 28.784], [77.112, 28.742]]
    }
  ];

  /* Pedestrian hubs where 3D walking people cluster */
  var PEDESTRIAN_HUBS = [
    { name: 'Connaught Place', lng: 77.2195, lat: 28.6325, radiusM: 220, weight: 1.0 },
    { name: 'India Gate Lawns', lng: 77.2295, lat: 28.6129, radiusM: 260, weight: 0.9 },
    { name: 'Chandni Chowk', lng: 77.2305, lat: 28.6562, radiusM: 200, weight: 1.0 },
    { name: 'Hauz Khas / Deer Park', lng: 77.1960, lat: 28.5540, radiusM: 180, weight: 0.55 },
    { name: 'Noida Sec-18', lng: 77.3240, lat: 28.5705, radiusM: 180, weight: 0.55 },
    { name: 'Najafgarh Market', lng: 76.9800, lat: 28.6115, radiusM: 190, weight: 0.65 },
    { name: 'Bawana Sector', lng: 77.0430, lat: 28.7955, radiusM: 190, weight: 0.60 }
  ];

  /* Population density hubs for Heatmap layer */
  var POP_HUBS = [
    { lng: 77.230, lat: 28.656, base1930: 0.9, growth: 1.0 }, // Old Delhi
    { lng: 77.219, lat: 28.632, base1930: 0.6, growth: 0.9 }, // CP
    { lng: 77.190, lat: 28.651, base1930: 0.25, growth: 0.95 }, // Karol Bagh
    { lng: 77.243, lat: 28.570, base1930: 0.02, growth: 0.95 }, // Lajpat Nagar
    { lng: 77.277, lat: 28.630, base1930: 0.02, growth: 1.0 }, // Laxmi Nagar
    { lng: 77.292, lat: 28.674, base1930: 0.03, growth: 0.9 }, // Shahdara
    { lng: 77.118, lat: 28.718, base1930: 0.0, growth: 0.95 }, // Rohini
    { lng: 77.058, lat: 28.592, base1930: 0.0, growth: 0.90 }, // Dwarka
    { lng: 77.090, lat: 28.625, base1930: 0.0, growth: 0.85 }, // Janakpuri
    { lng: 77.206, lat: 28.524, base1930: 0.0, growth: 0.80 }, // Saket
    { lng: 77.324, lat: 28.570, base1930: 0.0, growth: 0.95 }, // Noida
    { lng: 77.088, lat: 28.495, base1930: 0.0, growth: 1.0 }  // Gurugram CyberHub
  ];

  /* 3D Landmark pins */
  var LANDMARKS = [
    { name: 'India Gate', lng: 77.2295, lat: 28.6129, h: 52, color: 0xff6b2c, minYear: 1930 },
    { name: 'Red Fort', lng: 77.2410, lat: 28.6562, h: 48, color: 0xf59e0b, minYear: 1930 },
    { name: 'Connaught Place', lng: 77.2195, lat: 28.6328, h: 44, color: 0x38bdf8, minYear: 1930 },
    { name: 'Qutub Minar', lng: 77.1855, lat: 28.5245, h: 72, color: 0xfbbf24, minYear: 1930 },
    { name: 'Signature Bridge', lng: 77.2325, lat: 28.7056, h: 95, color: 0x34d399, minYear: 2018 },
    { name: 'CyberHub Tower', lng: 77.0888, lat: 28.4950, h: 110, color: 0xa855f7, minYear: 2008 }
  ];

  /* Camera presets */
  var CAMERAS = {
    overview:  { center: [77.222, 28.626], zoom: 12.15, pitch: 58, bearing: -18 },
    cp:        { center: [77.220, 28.628], zoom: 15.10, pitch: 64, bearing: 22 },
    yamuna:    { center: [77.248, 28.642], zoom: 13.70, pitch: 62, bearing: -42 },
    ridge:     { center: [77.170, 28.595], zoom: 13.00, pitch: 66, bearing: 35 },
    najafgarh: { center: [76.973, 28.626], zoom: 13.75, pitch: 60, bearing: -16 },
    bawana:    { center: [77.041, 28.796], zoom: 14.15, pitch: 60, bearing: 18 }
  };

  /* Outer Delhi architectural sector massing (fills gaps where OSM lacks building polygons) */
  var OUTER_HUBS = [
    { name: 'Najafgarh Town Block', lng: 76.9800, lat: 28.6115, minYear: 1951, cols: 5, rows: 4, spacingM: 95, minH: 7, maxH: 18, rot: 0.14 },
    { name: 'Jharoda Kalan / Janta Vihar', lng: 76.9605, lat: 28.6465, minYear: 1978, cols: 5, rows: 4, spacingM: 88, minH: 6, maxH: 14, rot: -0.08 },
    { name: 'CRPF Camp & Institutional', lng: 76.9715, lat: 28.6510, minYear: 1975, cols: 4, rows: 3, spacingM: 105, minH: 8, maxH: 15, rot: 0.05 },
    { name: 'Bawana DSIIDC Sector', lng: 77.0445, lat: 28.7955, minYear: 1998, cols: 6, rows: 4, spacingM: 110, minH: 8, maxH: 19, rot: 0.04 },
    { name: 'Bawana Village Core', lng: 77.0330, lat: 28.7990, minYear: 1951, cols: 4, rows: 4, spacingM: 82, minH: 6, maxH: 13, rot: -0.18 },
    { name: 'Narela Sub-City', lng: 77.0920, lat: 28.8530, minYear: 1988, cols: 5, rows: 4, spacingM: 105, minH: 10, maxH: 26, rot: 0.10 },
    { name: 'Mundka Industrial Belt', lng: 77.0285, lat: 28.6815, minYear: 1984, cols: 5, rows: 3, spacingM: 115, minH: 8, maxH: 18, rot: 0.02 },
    { name: 'Alipur Township', lng: 77.1335, lat: 28.7980, minYear: 1982, cols: 4, rows: 3, spacingM: 100, minH: 7, maxH: 16, rot: 0.12 }
  ];

  function buildOuterDelhiBuildingsGeoJSON() {
    var features = [];
    OUTER_HUBS.forEach(function (hub, hi) {
      var mPerLat = 111000;
      var mPerLng = 111000 * Math.cos(hub.lat * Math.PI / 180);
      var cosR = Math.cos(hub.rot);
      var sinR = Math.sin(hub.rot);

      for (var r = 0; r < hub.rows; r++) {
        for (var c = 0; c < hub.cols; c++) {
          var seed = (hi * 31 + r * 17 + c * 13);
          var cxM = (c - (hub.cols - 1) * 0.5) * hub.spacingM + ((seed % 11) - 5) * 2.2;
          var cyM = (r - (hub.rows - 1) * 0.5) * hub.spacingM + (((seed * 3) % 11) - 5) * 2.2;

          var wM = 22 + (seed % 18);
          var dM = 16 + ((seed * 5) % 14);
          var hM = Math.round(hub.minH + ((seed * 7) % 100) / 100 * (hub.maxH - hub.minH));
          var levels = Math.max(1, Math.round(hM / 3.4));

          var corners = [
            [-wM * 0.5, -dM * 0.5],
            [ wM * 0.5, -dM * 0.5],
            [ wM * 0.5,  dM * 0.5],
            [-wM * 0.5,  dM * 0.5],
            [-wM * 0.5, -dM * 0.5]
          ].map(function (pt) {
            var rx = cxM + pt[0] * cosR - pt[1] * sinR;
            var ry = cyM + pt[0] * sinR + pt[1] * cosR;
            return [hub.lng + rx / mPerLng, hub.lat + ry / mPerLat];
          });

          features.push({
            type: 'Feature',
            properties: {
              name: hub.name + ' #' + (r * hub.cols + c + 1),
              render_height: hM,
              render_min_height: 0,
              levels: levels,
              minYear: hub.minYear
            },
            geometry: { type: 'Polygon', coordinates: [corners] }
          });
        }
      }
    });
    return { type: 'FeatureCollection', features: features };
  }

  /* Delhi Seismic Hazard Micro-Zonation (BIS IS 1893 Zone IV) */
  function getSeismicProfile(lng, lat) {
    /* Yamuna Floodplain & East Delhi soft alluvial liquefaction belt */
    if (lng >= 77.235 && lng <= 77.335 && lat >= 28.53 && lat <= 28.73) {
      return { zone: 'Zone IV · 0.28g', soil: 'Yamuna Soft Alluvium', amp: 1.35, level: 'high' };
    }
    /* Aravalli / Delhi Ridge hard quartzite bedrock */
    if ((lng >= 77.105 && lng <= 77.215 && lat >= 28.44 && lat <= 28.642) ||
        (lng >= 77.202 && lng <= 77.224 && lat >= 28.670 && lat <= 28.704)) {
      return { zone: 'Zone IV · 0.20g', soil: 'Aravalli Ridge Bedrock', amp: 0.72, level: 'bedrock' };
    }
    /* Deep Alluvial Plains (Connaught Place, Najafgarh, Bawana, Rohini, Dwarka) */
    return { zone: 'Zone IV · 0.24g', soil: 'Alluvial Basin', amp: 1.05, level: 'moderate' };
  }

  function buildSeismicGeoJSON() {
    return {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { zone: 'Yamuna Soft Alluvium (0.28g)', color: '#ef4444' },
          geometry: {
            type: 'Polygon',
            coordinates: [[[77.235, 28.730], [77.335, 28.730], [77.335, 28.530], [77.235, 28.530], [77.235, 28.730]]]
          }
        },
        {
          type: 'Feature',
          properties: { zone: 'Aravalli Ridge Bedrock (0.20g)', color: '#10b981' },
          geometry: {
            type: 'Polygon',
            coordinates: [[[77.105, 28.642], [77.215, 28.642], [77.215, 28.440], [77.105, 28.440], [77.105, 28.642]]]
          }
        },
        {
          type: 'Feature',
          properties: { zone: 'Outer & Central Alluvial Plain (0.24g)', color: '#f59e0b' },
          geometry: {
            type: 'Polygon',
            coordinates: [[[76.920, 28.880], [77.235, 28.880], [77.235, 28.642], [77.105, 28.642], [77.105, 28.440], [76.920, 28.440], [76.920, 28.880]]]
          }
        }
      ]
    };
  }

  /* ------------------------------------------------------------------------
     3. HELPER GEOMETRY BUILDERS (YAMUNA POLYGON, ERA MASK, TRAFFIC)
     ------------------------------------------------------------------------ */
  function buildYamunaPolygon(widthMeters) {
    var halfDeg = (widthMeters / 2) / 97000; // approx lng degrees at ~28.6N
    var left = [];
    var right = [];
    for (var i = 0; i < YAMUNA_COORDS.length; i++) {
      var pt = YAMUNA_COORDS[i];
      left.push([pt[0] - halfDeg, pt[1]]);
      right.unshift([pt[0] + halfDeg, pt[1]]);
    }
    var ring = left.concat(right);
    ring.push(left[0]);
    return {
      type: 'FeatureCollection',
      features: [{
        type: 'Feature',
        properties: {},
        geometry: { type: 'Polygon', coordinates: [ring] }
      }]
    };
  }

  function buildHistoricCorePolygon(radiusKm) {
    var centerLng = 77.222;
    var centerLat = 28.636;
    var steps = 36;
    var ring = [];
    var dLat = radiusKm / 111.0;
    var dLng = radiusKm / (111.0 * Math.cos(centerLat * Math.PI / 180));
    for (var i = 0; i <= steps; i++) {
      var a = (i / steps) * Math.PI * 2;
      ring.push([centerLng + Math.cos(a) * dLng, centerLat + Math.sin(a) * dLat]);
    }
    return {
      type: 'Feature',
      properties: {},
      geometry: { type: 'Polygon', coordinates: [ring] }
    };
  }

  /* Inverted mask outside an urban circle around historic Delhi */
  function buildEraMaskGeoJSON(radiusKm) {
    var outer = [
      [76.6, 28.1], [77.8, 28.1], [77.8, 29.1], [76.6, 29.1], [76.6, 28.1]
    ];
    var centerLng = 77.222;
    var centerLat = 28.636;
    var steps = 48;
    var hole = [];
    var dLat = radiusKm / 111.0;
    var dLng = radiusKm / (111.0 * Math.cos(centerLat * Math.PI / 180));
    for (var i = 0; i <= steps; i++) {
      var a = (i / steps) * Math.PI * 2;
      hole.push([centerLng + Math.cos(a) * dLng, centerLat + Math.sin(a) * dLat]);
    }
    hole.reverse();
    return {
      type: 'FeatureCollection',
      features: [{
        type: 'Feature',
        properties: {},
        geometry: { type: 'Polygon', coordinates: [outer, hole] }
      }]
    };
  }

  function buildPopGeoJSON(year) {
    var t = Math.max(0, Math.min(1, (year - 1930) / 96));
    return {
      type: 'FeatureCollection',
      features: POP_HUBS.map(function (h) {
        var w = h.base1930 * (1 - t * 0.25) + h.growth * Math.pow(t, 0.85);
        return {
          type: 'Feature',
          properties: { weight: Math.max(0.05, Math.min(1.5, w)) },
          geometry: { type: 'Point', coordinates: [h.lng, h.lat] }
        };
      })
    };
  }

  function buildMetroGeoJSON(year) {
    return {
      type: 'FeatureCollection',
      features: METRO_LINES.filter(function (m) { return year >= m.openYear; }).map(function (m) {
        return {
          type: 'Feature',
          properties: { color: m.color, name: m.name },
          geometry: { type: 'LineString', coordinates: m.coords }
        };
      })
    };
  }

  function getIstHourAndLabel(mode) {
    if (mode === 'morning') return { mode: 'morning', label: 'Morning Rush (09:00 IST)', mult: 0.42 };
    if (mode === 'evening') return { mode: 'evening', label: 'Evening Peak (18:30 IST)', mult: 0.34 };
    if (mode === 'night') return { mode: 'night', label: 'Late Night Free Flow', mult: 1.15 };

    /* Live IST clock */
    var now = new Date();
    var utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    var ist = new Date(utcMs + 5.5 * 3600000);
    var hr = ist.getHours();
    var hhmm = String(hr).padStart(2, '0') + ':' + String(ist.getMinutes()).padStart(2, '0') + ' IST';

    if ((hr >= 8 && hr <= 11)) return { mode: 'morning', label: 'Live ' + hhmm + ' · Morning Rush', mult: 0.44 };
    if ((hr >= 17 && hr <= 21)) return { mode: 'evening', label: 'Live ' + hhmm + ' · Evening Peak', mult: 0.35 };
    if (hr >= 23 || hr <= 5) return { mode: 'night', label: 'Live ' + hhmm + ' · Clear Roads', mult: 1.12 };
    return { mode: 'moderate', label: 'Live ' + hhmm + ' · Midday Flow', mult: 0.72 };
  }

  function buildTrafficGeoJSON(trafficMode) {
    var info = getIstHourAndLabel(trafficMode);
    return {
      type: 'FeatureCollection',
      features: ROAD_CORRIDORS.map(function (r) {
        var lvl = info.mode === 'night'
          ? r.nightLevel
          : (info.mode === 'morning' ? r.morningLevel : (info.mode === 'moderate' ? 'moderate' : r.peakLevel));
        var color = lvl === 'heavy' ? '#ef4444' : (lvl === 'moderate' ? '#f59e0b' : '#22c55e');
        return {
          type: 'Feature',
          properties: { color: color, level: lvl, name: r.name },
          geometry: { type: 'LineString', coordinates: r.coords }
        };
      })
    };
  }

  var HISTORICAL_LABELS = [
    /* Colonial 1930 -> 1954 names */
    { minY: 1930, maxY: 1954, kind: 'area', name: 'SHAHJAHANABAD', lng: 77.2305, lat: 28.6562 },
    { minY: 1930, maxY: 1954, kind: 'area', name: 'IMPERIAL NEW DELHI', lng: 77.2130, lat: 28.6130 },
    { minY: 1930, maxY: 1964, kind: 'landmark', name: 'CONNAUGHT CIRCUS (1931)', lng: 77.2195, lat: 28.6328 },
    { minY: 1930, maxY: 1949, kind: 'landmark', name: "VICEROY'S HOUSE", lng: 77.1995, lat: 28.6143 },
    { minY: 1930, maxY: 1954, kind: 'landmark', name: 'ALL-INDIA WAR MEMORIAL', lng: 77.2295, lat: 28.6129 },
    { minY: 1930, maxY: 1965, kind: 'landmark', name: 'OLD IRON BRIDGE (1866)', lng: 77.2495, lat: 28.6615 },
    { minY: 1930, maxY: 1954, kind: 'road', name: 'Kingsway', lng: 77.2200, lat: 28.6135 },
    { minY: 1930, maxY: 1954, kind: 'road', name: 'Queensway', lng: 77.2192, lat: 28.6250 },
    { minY: 1930, maxY: 1965, kind: 'road', name: 'Parliament Street', lng: 77.2145, lat: 28.6260 },
    { minY: 1930, maxY: 1965, kind: 'road', name: 'Irwin Road', lng: 77.2145, lat: 28.6310 },
    { minY: 1930, maxY: 1965, kind: 'road', name: 'Curzon Road', lng: 77.2245, lat: 28.6280 },
    { minY: 1930, maxY: 1965, kind: 'road', name: 'Wellesley Road', lng: 77.2370, lat: 28.6040 },
    { minY: 1930, maxY: 1965, kind: 'road', name: 'Reading Road', lng: 77.2040, lat: 28.6330 },

    /* Post-Independence 1955 -> 1994 names */
    { minY: 1955, maxY: 2021, kind: 'road', name: 'Rajpath', lng: 77.2200, lat: 28.6135 },
    { minY: 1955, maxY: 1994, kind: 'road', name: 'Janpath', lng: 77.2192, lat: 28.6250 },
    { minY: 1966, maxY: 1994, kind: 'road', name: 'Sansad Marg', lng: 77.2145, lat: 28.6260 },
    { minY: 1966, maxY: 1994, kind: 'road', name: 'Baba Kharak Singh Marg', lng: 77.2145, lat: 28.6310 },
    { minY: 1966, maxY: 1994, kind: 'road', name: 'Kasturba Gandhi Marg', lng: 77.2245, lat: 28.6280 },
    { minY: 1950, maxY: 1994, kind: 'landmark', name: 'Rashtrapati Bhavan', lng: 77.1995, lat: 28.6143 },
    { minY: 1955, maxY: 1994, kind: 'landmark', name: 'India Gate', lng: 77.2295, lat: 28.6129 },
    { minY: 1955, maxY: 1994, kind: 'area', name: 'OLD DELHI · CHANDNI CHOWK', lng: 77.2305, lat: 28.6562 },
    { minY: 1965, maxY: 1994, kind: 'area', name: 'CONNAUGHT PLACE', lng: 77.2195, lat: 28.6328 },

    /* Outer rural towns / historic settlements in 1930 */
    { minY: 1930, maxY: 1965, kind: 'area', name: 'NAJAFGARH (VILLAGE)', lng: 76.9798, lat: 28.6092 },
    { minY: 1930, maxY: 1965, kind: 'area', name: 'MEHRAULI', lng: 77.1775, lat: 28.5245 },
    { minY: 1930, maxY: 1965, kind: 'area', name: 'SHAHDARA', lng: 77.2890, lat: 28.6730 },
    { minY: 1930, maxY: 1965, kind: 'area', name: 'JHARODA KALAN (FARMLAND)', lng: 76.9560, lat: 28.6470 },

    /* Outer NCR town/industrial labels (1966 -> 2026) */
    { minY: 1966, maxY: 2026, kind: 'area', name: 'NAJAFGARH', lng: 76.9798, lat: 28.6115 },
    { minY: 1966, maxY: 2026, kind: 'area', name: 'BAWANA', lng: 77.0410, lat: 28.7965 },
    { minY: 1978, maxY: 2026, kind: 'area', name: 'JHARODA KALAN · JANTA VIHAR', lng: 76.9605, lat: 28.6465 },
    { minY: 1988, maxY: 2026, kind: 'area', name: 'NARELA', lng: 77.0920, lat: 28.8530 },
    { minY: 1984, maxY: 2026, kind: 'area', name: 'MUNDKA', lng: 77.0285, lat: 28.6815 },

    /* Modern landmark renames (2022+) */
    { minY: 2022, maxY: 2026, kind: 'road', name: 'Kartavya Path', lng: 77.2200, lat: 28.6135 }
  ];

  function buildEraLabelsGeoJSON(year) {
    return {
      type: 'FeatureCollection',
      features: HISTORICAL_LABELS.filter(function (l) {
        return year >= l.minY && year <= l.maxY;
      }).map(function (l) {
        return {
          type: 'Feature',
          properties: { name: l.name, kind: l.kind },
          geometry: { type: 'Point', coordinates: [l.lng, l.lat] }
        };
      })
    };
  }

  /* ------------------------------------------------------------------------
     4. STATE & DOM REFERENCES
     ------------------------------------------------------------------------ */
  var state = {
    year: 2026,
    renderStyle: 'satellite', // 'satellite' | 'blender'
    trafficMode: 'live',
    showBuildings: true,
    showLabels: true,
    showAgents: true,
    showMetro: true,
    showSeismic: false,
    showPop: false,
    autoOrbit: false,
    playing: false,
    mapReady: false
  };

  var yearSlider = document.getElementById('d3dYearSlider');
  var yearBadge = document.getElementById('d3dYearBadge');
  var eraNameEl = document.getElementById('d3dEraName');
  var popValEl = document.getElementById('d3dPopVal');
  var spanValEl = document.getElementById('d3dSpanVal');
  var forestValEl = document.getElementById('d3dForestVal');
  var aqiValEl = document.getElementById('d3dAqiVal');
  var seismicValEl = document.getElementById('d3dSeismicVal');
  var soilValEl = document.getElementById('d3dSoilVal');
  var playYearLabel = document.getElementById('d3dPlayYearLabel');
  var noteBuildings = document.getElementById('d3dNoteBuildings');
  var noteGeo = document.getElementById('d3dNoteGeo');
  var noteMob = document.getElementById('d3dNoteMob');
  var trafficHud = document.getElementById('d3dTrafficHud');
  var trafficStatusEl = document.getElementById('d3dTrafficStatus');
  var trafficMetaEl = document.getElementById('d3dTrafficMeta');
  var playBtn = document.getElementById('d3dPlayBtn');
  var orbitBtn = document.getElementById('d3dOrbitBtn');

  var bldgCard = document.getElementById('d3dBldgCard');
  var bldgNameEl = document.getElementById('d3dBldgName');
  var bldgSubEl = document.getElementById('d3dBldgSub');
  var bldgHeightEl = document.getElementById('d3dBldgHeight');
  var bldgFloorsEl = document.getElementById('d3dBldgFloors');
  var bldgWinFloorEl = document.getElementById('d3dBldgWinFloor');
  var bldgWinTotalEl = document.getElementById('d3dBldgWinTotal');
  var bldgSeismicEl = document.getElementById('d3dBldgSeismic');
  var bldgSoilEl = document.getElementById('d3dBldgSoil');
  var bldgNoteEl = document.getElementById('d3dBldgNote');
  var bldgCloseBtn = document.getElementById('d3dBldgClose');
  var bldgOrbitBtn = document.getElementById('d3dBldgOrbitBtn');
  var bldgSwayBtn = document.getElementById('d3dBldgSwayBtn');
  var bldgResetBtn = document.getElementById('d3dBldgResetBtn');

  var map = null;
  var threeLayer = null;

  /* ------------------------------------------------------------------------
     5. THREE.JS 3D TRAFFIC, METRO TRAINS, PEDESTRIANS & LANDMARKS LAYER
     ------------------------------------------------------------------------ */
  function createThreeLayer() {
    if (typeof window.THREE === 'undefined' || typeof window.maplibregl === 'undefined') return null;
    var THREE = window.THREE;

    var origin = maplibregl.MercatorCoordinate.fromLngLat([ORIGIN_LNG, ORIGIN_LAT], 0);
    var scale = origin.meterInMercatorCoordinateUnits();

    function lngLatToLocal(lng, lat) {
      var mc = maplibregl.MercatorCoordinate.fromLngLat([lng, lat], 0);
      return {
        x: (mc.x - origin.x) / scale,
        y: (mc.y - origin.y) / scale
      };
    }

    function buildPathLocal(coords) {
      var pts = coords.map(function (c) {
        var p = lngLatToLocal(c[0], c[1]);
        return { lng: c[0], lat: c[1], x: p.x, y: p.y };
      });
      var segs = [];
      var total = 0;
      for (var i = 0; i < pts.length - 1; i++) {
        var dx = pts[i + 1].x - pts[i].x;
        var dy = pts[i + 1].y - pts[i].y;
        var len = Math.sqrt(dx * dx + dy * dy);
        segs.push({ a: pts[i], b: pts[i + 1], dx: dx, dy: dy, len: len, start: total });
        total += len;
      }
      return { segs: segs, total: total };
    }

    function samplePath(path, dist) {
      var d = ((dist % path.total) + path.total) % path.total;
      for (var i = 0; i < path.segs.length; i++) {
        var s = path.segs[i];
        if (d <= s.start + s.len || i === path.segs.length - 1) {
          var t = s.len > 0 ? (d - s.start) / s.len : 0;
          return {
            x: s.a.x + s.dx * t,
            y: s.a.y + s.dy * t,
            lng: s.a.lng + (s.b.lng - s.a.lng) * t,
            lat: s.a.lat + (s.b.lat - s.a.lat) * t,
            angle: Math.atan2(s.dy, s.dx)
          };
        }
      }
      return { x: 0, y: 0, lng: ORIGIN_LNG, lat: ORIGIN_LAT, angle: 0 };
    }

    var roadPaths = ROAD_CORRIDORS.map(function (r) {
      return { meta: r, path: buildPathLocal(r.coords) };
    });
    var metroPaths = METRO_LINES.map(function (m) {
      return { meta: m, path: buildPathLocal(m.coords) };
    });
    var yamunaPath = buildPathLocal(YAMUNA_COORDS);

    var scene = new THREE.Scene();
    var camera = new THREE.Camera();

    var dirLight = new THREE.DirectionalLight(0xffffff, 1.35);
    dirLight.position.set(1, -1.2, 2.2).normalize();
    scene.add(dirLight);
    scene.add(new THREE.AmbientLight(0xdbeafe, 0.88));

    var boxGeo = new THREE.BoxGeometry(1, 1, 1);

    /* ----------------------------------------------------------------------
       A. FLOWING YAMUNA RIVER WAVE RIPPLES & CURRENT PHYSICS
       ---------------------------------------------------------------------- */
    var riverGroup = new THREE.Group();
    scene.add(riverGroup);
    var riverRipples = [];
    for (var ri = 0; ri < 72; ri++) {
      var rMat = new THREE.MeshBasicMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.45
      });
      var rMesh = new THREE.Mesh(boxGeo, rMat);
      rMesh.scale.set(42 + (ri % 4) * 14, 16 + (ri % 3) * 6, 1.2);
      riverGroup.add(rMesh);
      riverRipples.push({
        mesh: rMesh,
        mat: rMat,
        dist: (ri * (yamunaPath.total / 72)) % yamunaPath.total,
        laneOffset: ((ri % 7) - 3) * 0.13,
        speed: 34 + (ri % 5) * 4.5,
        phase: ri * 0.65
      });
    }

    /* ----------------------------------------------------------------------
       B. FLOCKING 3D PIGEONS (SCULPTED BODY + SWEPT WINGS + TAIL + BEAK)
       ---------------------------------------------------------------------- */
    var birdsGroup = new THREE.Group();
    scene.add(birdsGroup);
    var birds = [];
    var birdFlocks = [
      { lng: 77.248, lat: 28.642, alt: 120, radius: 520, speed: 0.22 }, // Yamuna riverfront flock
      { lng: 77.229, lat: 28.613, alt: 135, radius: 410, speed: -0.19 }, // India Gate / CP flock
      { lng: 77.175, lat: 28.615, alt: 165, radius: 490, speed: 0.17 }  // Aravalli Ridge flock
    ];

    var pigeonBodyGeo = new THREE.SphereGeometry(1, 10, 8);
    var pigeonBeakGeo = new THREE.ConeGeometry(0.32, 1.3, 6);
    var pigeonTailShape = new THREE.Shape();
    pigeonTailShape.moveTo(0, -0.5);
    pigeonTailShape.lineTo(-2.6, -1.6);
    pigeonTailShape.lineTo(-2.9, 0);
    pigeonTailShape.lineTo(-2.6, 1.6);
    pigeonTailShape.lineTo(0, 0.5);
    pigeonTailShape.closePath();
    var pigeonTailGeo = new THREE.ExtrudeGeometry(pigeonTailShape, { depth: 0.22, bevelEnabled: false });

    /* Swept pigeon wing profile (+Y outward from shoulder) */
    var wingShapeR = new THREE.Shape();
    wingShapeR.moveTo(1.2, 0);
    wingShapeR.quadraticCurveTo(1.6, 3.2, -0.6, 6.2);
    wingShapeR.lineTo(-1.8, 5.6);
    wingShapeR.quadraticCurveTo(-0.8, 2.6, -1.0, 0);
    wingShapeR.closePath();
    var wingGeoR = new THREE.ExtrudeGeometry(wingShapeR, { depth: 0.2, bevelEnabled: false });

    var wingShapeL = new THREE.Shape();
    wingShapeL.moveTo(1.2, 0);
    wingShapeL.quadraticCurveTo(1.6, -3.2, -0.6, -6.2);
    wingShapeL.lineTo(-1.8, -5.6);
    wingShapeL.quadraticCurveTo(-0.8, -2.6, -1.0, 0);
    wingShapeL.closePath();
    var wingGeoL = new THREE.ExtrudeGeometry(wingShapeL, { depth: 0.2, bevelEnabled: false });

    var pigeonBodyMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
    var pigeonNeckMat = new THREE.MeshLambertMaterial({ color: 0x10b981 });
    var pigeonDarkMat = new THREE.MeshLambertMaterial({ color: 0x334155 });
    var pigeonWingMat = new THREE.MeshLambertMaterial({ color: 0xcbd5e1 });
    var pigeonBeakMat = new THREE.MeshBasicMaterial({ color: 0xf97316 });

    for (var bi = 0; bi < 36; bi++) {
      var flock = birdFlocks[bi % birdFlocks.length];
      var flockCenter = lngLatToLocal(flock.lng, flock.lat);
      var bGroup = new THREE.Group();

      /* Sculpted plump pigeon torso */
      var torsoMesh = new THREE.Mesh(pigeonBodyGeo, pigeonBodyMat);
      torsoMesh.scale.set(2.5, 1.15, 1.05);
      bGroup.add(torsoMesh);

      /* Iridescent neck ring + head + coral beak */
      var neck = new THREE.Mesh(pigeonBodyGeo, pigeonNeckMat);
      neck.scale.set(1.05, 0.88, 0.92);
      neck.position.set(1.75, 0, 0.55);
      bGroup.add(neck);

      var bHead = new THREE.Mesh(pigeonBodyGeo, pigeonDarkMat);
      bHead.scale.set(0.85, 0.72, 0.78);
      bHead.position.set(2.55, 0, 1.05);
      bGroup.add(bHead);

      var beak = new THREE.Mesh(pigeonBeakGeo, pigeonBeakMat);
      beak.rotation.z = -Math.PI / 2;
      beak.position.set(3.45, 0, 0.95);
      bGroup.add(beak);

      /* Fanned slate tail */
      var tail = new THREE.Mesh(pigeonTailGeo, pigeonDarkMat);
      tail.position.set(-1.7, 0, 0.05);
      bGroup.add(tail);

      /* Curved swept wings */
      var wingLPivot = new THREE.Group();
      wingLPivot.position.set(0.5, -0.7, 0.35);
      wingLPivot.add(new THREE.Mesh(wingGeoL, pigeonWingMat));
      bGroup.add(wingLPivot);

      var wingRPivot = new THREE.Group();
      wingRPivot.position.set(0.5, 0.7, 0.35);
      wingRPivot.add(new THREE.Mesh(wingGeoR, pigeonWingMat));
      bGroup.add(wingRPivot);

      birdsGroup.add(bGroup);
      birds.push({
        mesh: bGroup,
        wingL: wingLPivot,
        wingR: wingRPivot,
        flock: flock,
        cx: flockCenter.x,
        cy: flockCenter.y,
        theta: (bi * 0.48) % (Math.PI * 2),
        radialOff: ((bi % 5) - 2) * 38,
        altOff: ((bi % 4) - 1.5) * 22,
        flapSpeed: 9.0 + (bi % 4) * 1.4,
        phase: bi * 0.9,
        rank: bi / 36
      });
    }

    /* ----------------------------------------------------------------------
       C. ATMOSPHERIC WIND-DRIFTING MOTES (HAZE / RIVER MIST)
       ---------------------------------------------------------------------- */
    var motesGroup = new THREE.Group();
    scene.add(motesGroup);
    var motes = [];
    var moteOrigin = lngLatToLocal(ORIGIN_LNG, ORIGIN_LAT);
    for (var mi = 0; mi < 85; mi++) {
      var mMat = new THREE.MeshBasicMaterial({
        color: 0xe2e8f0,
        transparent: true,
        opacity: 0.32
      });
      var mMesh = new THREE.Mesh(boxGeo, mMat);
      mMesh.scale.set(8, 8, 3);
      motesGroup.add(mMesh);
      motes.push({
        mesh: mMesh,
        mat: mMat,
        x: moteOrigin.x + ((mi * 487) % 5200) - 2600,
        y: moteOrigin.y + ((mi * 613) % 5200) - 2600,
        zBase: 35 + (mi % 9) * 22,
        speedX: 22 + (mi % 5) * 6,
        speedY: 14 + (mi % 4) * 5,
        phase: mi * 0.5,
        rank: mi / 85
      });
    }

    /* ----------------------------------------------------------------------
       D. 3D VEHICLES WITH CAR-FOLLOWING BRAKING PHYSICS
       ---------------------------------------------------------------------- */
    var vehiclesGroup = new THREE.Group();
    scene.add(vehiclesGroup);
    var vehicles = [];

    var carColors = [0xff6b2c, 0xf8fafc, 0x38bdf8, 0xfacc15, 0xf43f5e, 0x94a3b8];

    for (var vi = 0; vi < 96; vi++) {
      var rpIdx = vi % roadPaths.length;
      var rp = roadPaths[rpIdx];
      var isBus = vi % 5 === 0;

      var vGroup = new THREE.Group();
      var bodyMat = new THREE.MeshLambertMaterial({
        color: isBus ? 0x10b981 : carColors[vi % carColors.length]
      });
      var body = new THREE.Mesh(boxGeo, bodyMat);
      var len = isBus ? 18 : 11;
      var wid = isBus ? 7.5 : 5.5;
      var hgt = isBus ? 7.0 : 4.2;
      body.scale.set(len, wid, hgt);
      body.position.z = hgt * 0.5;
      vGroup.add(body);

      /* Cabin / roof */
      var cab = new THREE.Mesh(boxGeo, new THREE.MeshBasicMaterial({ color: 0x0f172a }));
      cab.scale.set(len * 0.52, wid * 0.82, hgt * 0.45);
      cab.position.z = hgt + hgt * 0.2;
      vGroup.add(cab);

      /* Glowing headlights + dynamic brake taillights */
      var headL = new THREE.Mesh(boxGeo, new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      headL.scale.set(1.2, wid * 0.72, 1.4);
      headL.position.set(len * 0.52, 0, hgt * 0.45);
      vGroup.add(headL);

      var tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
      var tailL = new THREE.Mesh(boxGeo, tailMat);
      tailL.scale.set(1.0, wid * 0.72, 1.4);
      tailL.position.set(-len * 0.52, 0, hgt * 0.45);
      vGroup.add(tailL);

      vehiclesGroup.add(vGroup);
      vehicles.push({
        mesh: vGroup,
        tailL: tailL,
        tailMat: tailMat,
        road: rp,
        roadIdx: rpIdx,
        dir: vi % 2 === 0 ? 1 : -1,
        dist: (vi * 537) % rp.path.total,
        baseSpeed: (isBus ? 26 : 36) + (vi % 11) * 2.2,
        curSpeed: (isBus ? 26 : 36),
        brake: 0,
        rank: vi / 96
      });
    }

    /* Build 3D Elevated Metro Trains */
    var metroGroup = new THREE.Group();
    scene.add(metroGroup);
    var trains = [];
    for (var ti = 0; ti < metroPaths.length * 2; ti++) {
      var mp = metroPaths[ti % metroPaths.length];
      var tGroup = new THREE.Group();
      var trainBody = new THREE.Mesh(
        boxGeo,
        new THREE.MeshLambertMaterial({ color: 0xf8fafc })
      );
      trainBody.scale.set(48, 8.5, 8.5);
      trainBody.position.z = 5;
      tGroup.add(trainBody);

      var stripe = new THREE.Mesh(
        boxGeo,
        new THREE.MeshBasicMaterial({ color: new THREE.Color(mp.meta.color) })
      );
      stripe.scale.set(49, 9.0, 2.5);
      stripe.position.z = 6.5;
      tGroup.add(stripe);

      metroGroup.add(tGroup);
      trains.push({
        mesh: tGroup,
        metro: mp,
        dir: ti % 2 === 0 ? 1 : -1,
        dist: (ti * 2400) % mp.path.total,
        speed: 78
      });
    }

    /* Build 3D Animated Walking Pedestrians */
    var peopleGroup = new THREE.Group();
    scene.add(peopleGroup);
    var people = [];
    var personColors = [0xf8fafc, 0xfbbf24, 0x38bdf8, 0xfb7185, 0x34d399, 0xc084fc];

    for (var pi = 0; pi < 84; pi++) {
      var hub = PEDESTRIAN_HUBS[pi % PEDESTRIAN_HUBS.length];
      var hubLocal = lngLatToLocal(hub.lng, hub.lat);
      var pGroup = new THREE.Group();

      var torso = new THREE.Mesh(boxGeo, new THREE.MeshLambertMaterial({ color: personColors[pi % personColors.length] }));
      torso.scale.set(2.4, 2.0, 4.2);
      torso.position.z = 4.6;
      pGroup.add(torso);

      var head = new THREE.Mesh(boxGeo, new THREE.MeshLambertMaterial({ color: 0xfde68a }));
      head.scale.set(1.8, 1.8, 1.8);
      head.position.z = 7.8;
      pGroup.add(head);

      var legMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
      var legL = new THREE.Mesh(boxGeo, legMat);
      legL.scale.set(0.95, 0.95, 2.8);
      legL.position.set(0, -0.55, 1.4);
      pGroup.add(legL);

      var legR = new THREE.Mesh(boxGeo, legMat);
      legR.scale.set(0.95, 0.95, 2.8);
      legR.position.set(0, 0.55, 1.4);
      pGroup.add(legR);

      peopleGroup.add(pGroup);
      people.push({
        mesh: pGroup,
        legL: legL,
        legR: legR,
        hub: hub,
        cx: hubLocal.x,
        cy: hubLocal.y,
        orbitR: 35 + ((pi * 31) % hub.radiusM),
        theta: (pi * 0.73) % (Math.PI * 2),
        speed: (0.04 + (pi % 5) * 0.014) * (pi % 2 === 0 ? 1 : -1),
        phase: pi * 0.8,
        rank: pi / 84
      });
    }

    /* Build 3D Architectural Landmarks (India Gate Triumphal Arch + Landmark Spires) */
    var landmarkGroup = new THREE.Group();
    scene.add(landmarkGroup);
    var sandstoneMat = new THREE.MeshLambertMaterial({ color: 0xd6a674 });
    var sandstoneTopMat = new THREE.MeshLambertMaterial({ color: 0xb48252 });

    var landmarkMeshes = LANDMARKS.map(function (lm) {
      var pos = lngLatToLocal(lm.lng, lm.lat);
      var g = new THREE.Group();

      if (lm.name === 'India Gate') {
        /* True 3D India Gate Triumphal Arch (2 piers + upper entablature + stepped dome) */
        var pierL = new THREE.Mesh(boxGeo, sandstoneMat);
        pierL.scale.set(14, 9, 30);
        pierL.position.set(0, -10.5, 15);
        g.add(pierL);

        var pierR = new THREE.Mesh(boxGeo, sandstoneMat);
        pierR.scale.set(14, 9, 30);
        pierR.position.set(0, 10.5, 15);
        g.add(pierR);

        var archDeck = new THREE.Mesh(boxGeo, sandstoneMat);
        archDeck.scale.set(15.5, 31, 10);
        archDeck.position.set(0, 0, 34);
        g.add(archDeck);

        var cornice = new THREE.Mesh(boxGeo, sandstoneTopMat);
        cornice.scale.set(17, 33, 2.4);
        cornice.position.set(0, 0, 40);
        g.add(cornice);

        var crown = new THREE.Mesh(boxGeo, sandstoneTopMat);
        crown.scale.set(10, 14, 3.2);
        crown.position.set(0, 0, 42.6);
        g.add(crown);
      } else {
        var spire = new THREE.Mesh(
          boxGeo,
          new THREE.MeshBasicMaterial({ color: lm.color, transparent: true, opacity: 0.72 })
        );
        spire.scale.set(8, 8, lm.h);
        spire.position.z = lm.h * 0.5;
        g.add(spire);
      }

      g.position.set(pos.x, pos.y, 216);
      landmarkGroup.add(g);
      return { mesh: g, meta: lm, x: pos.x, y: pos.y };
    });

    /* ----------------------------------------------------------------------
       E. HIGH-DETAIL 3D INSPECTED BUILDING GROUP (EXACT FLOORS & WINDOWS)
       ---------------------------------------------------------------------- */
    var inspectedGroup = new THREE.Group();
    scene.add(inspectedGroup);

    function clearInspectedBuilding() {
      while (inspectedGroup.children.length > 0) {
        var ch = inspectedGroup.children[0];
        inspectedGroup.remove(ch);
      }
    }

    function buildDetailedBuilding(feature, era) {
      clearInspectedBuilding();
      if (!feature || !feature.geometry) return null;

      var ring = feature.geometry.type === 'Polygon'
        ? feature.geometry.coordinates[0]
        : (feature.geometry.type === 'MultiPolygon' ? feature.geometry.coordinates[0][0] : null);
      if (!ring || ring.length < 3) return null;

      var pts = ring.map(function (c) {
        var p = lngLatToLocal(c[0], c[1]);
        return { lng: c[0], lat: c[1], x: p.x, y: p.y };
      });

      /* Centroid & shoelace area */
      var cx = 0, cy = 0, cLng = 0, cLat = 0;
      var count = pts.length - 1;
      for (var i = 0; i < count; i++) {
        cx += pts[i].x;
        cy += pts[i].y;
        cLng += pts[i].lng;
        cLat += pts[i].lat;
      }
      cx /= Math.max(1, count);
      cy /= Math.max(1, count);
      cLng /= Math.max(1, count);
      cLat /= Math.max(1, count);

      var areaM2 = 0;
      for (var aIdx = 0; aIdx < count; aIdx++) {
        var p1 = pts[aIdx];
        var p2 = pts[(aIdx + 1) % count];
        areaM2 += (p1.x * p2.y - p2.x * p1.y);
      }
      areaM2 = Math.abs(areaM2) * 0.5;

      var props = feature.properties || {};
      var rawH = Number(props.render_height) || 14;
      var actualH = Math.max(4, Math.min(era.maxHeightM, rawH * era.bldgScale));
      var osmLevels = Number(props['building:levels'] || props.levels || 0);
      var floors = osmLevels > 0
        ? Math.max(1, Math.round(osmLevels * era.bldgScale))
        : Math.max(1, Math.round(actualH / 3.4));
      var floorH = actualH / floors;

      var elev = (map.queryTerrainElevation([cLng, cLat]) || 216);

      /* 1. Core extruded footprint mass */
      var shape = new THREE.Shape();
      shape.moveTo(pts[0].x - cx, pts[0].y - cy);
      for (var sIdx = 1; sIdx < count; sIdx++) {
        shape.lineTo(pts[sIdx].x - cx, pts[sIdx].y - cy);
      }
      shape.closePath();

      var coreGeo = new THREE.ExtrudeGeometry(shape, {
        depth: actualH,
        bevelEnabled: false
      });
      var coreMesh = new THREE.Mesh(
        coreGeo,
        new THREE.MeshLambertMaterial({ color: 0x2a3342 })
      );
      inspectedGroup.add(coreMesh);

      /* 2. Ground lobby colonnade, floor slab ledges, recessed framed windows & rooftop parapet */
      var slabMat = new THREE.MeshLambertMaterial({ color: 0xcbd5e1 });
      var frameMat = new THREE.MeshLambertMaterial({ color: 0x0f172a });
      var glassDarkMat = new THREE.MeshLambertMaterial({ color: 0x1d4ed8 });
      var glassLitMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      var lobbyGlassMat = new THREE.MeshLambertMaterial({ color: 0x38bdf8 });

      var totalWinPerFloor = 0;
      var maxDetailFloors = Math.min(floors, 45);

      for (var eIdx = 0; eIdx < count; eIdx++) {
        var pa = pts[eIdx];
        var pb = pts[(eIdx + 1) % count];
        var dx = pb.x - pa.x;
        var dy = pb.y - pa.y;
        var segLen = Math.sqrt(dx * dx + dy * dy);
        if (segLen < 2.2) continue;

        var wallAngle = Math.atan2(dy, dx);
        var nx = -dy / segLen;
        var ny = dx / segLen;
        var midX = (pa.x + pb.x) * 0.5;
        var midY = (pa.y + pb.y) * 0.5;
        if ((midX - cx) * nx + (midY - cy) * ny < 0) {
          nx = -nx;
          ny = -ny;
        }

        var nWin = Math.max(1, Math.floor(segLen / 3.2));
        totalWinPerFloor += nWin;
        var winW = Math.min(2.05, (segLen / nWin) * 0.62);
        var winH = Math.min(2.15, floorH * 0.56);

        for (var fl = 0; fl < maxDetailFloors; fl++) {
          var flZ = fl * floorH;

          /* Projecting architectural floor slab cornice */
          var slab = new THREE.Mesh(boxGeo, slabMat);
          slab.scale.set(segLen + 0.4, 0.55, 0.34);
          slab.position.set((midX - cx) + nx * 0.22, (midY - cy) + ny * 0.22, flZ + floorH - 0.16);
          slab.rotation.z = wallAngle;
          inspectedGroup.add(slab);

          for (var wi = 0; wi < nWin; wi++) {
            var frac = (wi + 0.5) / nWin;
            var wx = (pa.x + dx * frac) - cx;
            var wy = (pa.y + dy * frac) - cy;

            if (fl === 0) {
              /* Ground floor: tall lobby storefront glass + exterior colonnade pillar */
              var lobbyPane = new THREE.Mesh(boxGeo, lobbyGlassMat);
              lobbyPane.scale.set(winW * 1.15, 0.22, floorH * 0.72);
              lobbyPane.position.set(wx + nx * 0.14, wy + ny * 0.14, floorH * 0.40);
              lobbyPane.rotation.z = wallAngle;
              inspectedGroup.add(lobbyPane);

              var pillar = new THREE.Mesh(boxGeo, slabMat);
              pillar.scale.set(0.45, 0.52, floorH * 0.92);
              pillar.position.set((pa.x + dx * ((wi + 1) / nWin)) - cx + nx * 0.26, (pa.y + dy * ((wi + 1) / nWin)) - cy + ny * 0.26, floorH * 0.46);
              pillar.rotation.z = wallAngle;
              if (wi < nWin - 1) inspectedGroup.add(pillar);
            } else {
              /* Upper floors: dark window frame + recessed glass pane */
              var wFrame = new THREE.Mesh(boxGeo, frameMat);
              wFrame.scale.set(winW + 0.28, 0.26, winH + 0.24);
              wFrame.position.set(wx + nx * 0.13, wy + ny * 0.13, flZ + floorH * 0.48);
              wFrame.rotation.z = wallAngle;
              inspectedGroup.add(wFrame);

              var isLit = ((fl * 7 + wi * 13 + eIdx * 3) % 10) < 4;
              var pane = new THREE.Mesh(boxGeo, isLit ? glassLitMat : glassDarkMat);
              pane.scale.set(winW, 0.30, winH);
              pane.position.set(wx + nx * 0.17, wy + ny * 0.17, flZ + floorH * 0.48);
              pane.rotation.z = wallAngle;
              inspectedGroup.add(pane);
            }
          }
        }

        /* Rooftop perimeter parapet wall */
        var parapet = new THREE.Mesh(boxGeo, slabMat);
        parapet.scale.set(segLen + 0.4, 0.42, 1.1);
        parapet.position.set((midX - cx) + nx * 0.16, (midY - cy) + ny * 0.16, actualH + 0.55);
        parapet.rotation.z = wallAngle;
        inspectedGroup.add(parapet);
      }

      /* 3. Rooftop mechanical penthouse + HVAC unit */
      var pent = new THREE.Mesh(boxGeo, new THREE.MeshLambertMaterial({ color: 0x475569 }));
      var pentSize = Math.max(4, Math.min(13, Math.sqrt(areaM2) * 0.28));
      pent.scale.set(pentSize, pentSize, 3.0);
      pent.position.set(0, 0, actualH + 1.5);
      inspectedGroup.add(pent);

      var hvac = new THREE.Mesh(boxGeo, slabMat);
      hvac.scale.set(pentSize * 0.55, pentSize * 0.45, 1.2);
      hvac.position.set(pentSize * 0.15, 0, actualH + 3.6);
      inspectedGroup.add(hvac);

      inspectedGroup.position.set(cx, cy, elev + 0.05);

      return {
        lng: cLng,
        lat: cLat,
        heightM: actualH,
        floors: floors,
        osmLevels: osmLevels,
        windowsPerFloor: Math.max(4, totalWinPerFloor),
        totalWindows: Math.max(4, totalWinPerFloor) * floors,
        areaM2: Math.round(areaM2),
        name: props.name || props['name:en'] || ''
      };
    }

    var renderer = null;
    var lastTime = performance.now();
    var swayStart = 0;
    var swayDur = 4.2;
    var swayAmp = 1.0;
    var swayHeight = 16;

    return {
      id: 'three-agents-layer',
      type: 'custom',
      renderingMode: '3d',
      onAdd: function (m, gl) {
        renderer = new THREE.WebGLRenderer({
          canvas: m.getCanvas(),
          context: gl,
          antialias: true
        });
        renderer.autoClear = false;
      },
      render: function (gl, matrix) {
        if (!renderer) return;
        var now = performance.now();
        var dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        /* Damped harmonic seismic Zone IV structural sway on inspected building */
        if (inspectedGroup.children.length > 0) {
          var elapsedSway = (now - swayStart) / 1000;
          if (swayStart > 0 && elapsedSway < swayDur) {
            var decay = Math.exp(-elapsedSway * 0.72);
            var hFactor = Math.min(2.2, Math.max(0.6, swayHeight / 20));
            inspectedGroup.rotation.x = Math.sin(elapsedSway * 15.0) * decay * 0.032 * swayAmp * hFactor;
            inspectedGroup.rotation.y = Math.cos(elapsedSway * 12.0) * decay * 0.026 * swayAmp * hFactor;
          } else {
            inspectedGroup.rotation.x = 0;
            inspectedGroup.rotation.y = 0;
          }
        }

        var era = interpolateEra(state.year);
        var zoom = map.getZoom();
        var agentScale = Math.max(0.5, Math.min(2.8, Math.pow(2, 14.8 - zoom) * 0.72));

        var istTraffic = state.year === 2026 ? getIstHourAndLabel(state.trafficMode) : { mode: 'historical', mult: 1.0 };

        vehiclesGroup.visible = state.showAgents;
        peopleGroup.visible = state.showAgents;
        birdsGroup.visible = state.showAgents;
        riverGroup.visible = true;
        motesGroup.visible = true;
        metroGroup.visible = state.showAgents && state.showMetro && state.year >= 2002;

        /* 1. Flowing Yamuna River Wave Ripples (Era-aware width & speed) */
        var riverElev = (map.queryTerrainElevation([77.252, 28.641]) || 205);
        var riverFlowMult = state.year < 1960 ? 1.25 : 0.92;
        var rippleColor = state.year < 1980 ? 0x7dd3fc : 0x64748b;
        for (var rIdx = 0; rIdx < riverRipples.length; rIdx++) {
          var rip = riverRipples[rIdx];
          rip.dist = (rip.dist + rip.speed * riverFlowMult * dt * 2.1) % yamunaPath.total;
          var rpt = samplePath(yamunaPath, rip.dist);
          var perpX = -Math.sin(rpt.angle);
          var perpY = Math.cos(rpt.angle);
          var lateral = rip.laneOffset * era.riverWidthM + Math.sin(now * 0.0018 + rip.phase) * 14;
          var waveZ = Math.sin(now * 0.003 + rip.phase) * 0.9;
          rip.mesh.position.set(rpt.x + perpX * lateral, rpt.y + perpY * lateral, riverElev + 1.5 + waveZ);
          rip.mesh.rotation.z = rpt.angle;
          rip.mat.color.setHex(rippleColor);
          rip.mat.opacity = 0.22 + 0.22 * (0.5 + 0.5 * Math.sin(now * 0.0025 + rip.phase));
        }

        /* 2. Flocking 3D Birds with Wing-Flapping, Banking & Thermal Physics */
        if (birdsGroup.visible) {
          var birdRatio = state.year < 1980 ? 1.0 : 0.72;
          for (var bIdx = 0; bIdx < birds.length; bIdx++) {
            var bd = birds[bIdx];
            var bShow = bd.rank <= birdRatio;
            bd.mesh.visible = bShow;
            if (!bShow) continue;

            bd.theta += bd.flock.speed * dt;
            var rNow = bd.flock.radius + bd.radialOff + Math.sin(now * 0.0007 + bd.phase) * 45;
            var bx = bd.cx + Math.cos(bd.theta) * rNow;
            var by = bd.cy + Math.sin(bd.theta) * rNow;
            var thermal = Math.sin(now * 0.0012 + bd.phase) * 24;
            var bElev = (map.queryTerrainElevation([bd.flock.lng, bd.flock.lat]) || 215);

            bd.mesh.position.set(bx, by, bElev + bd.flock.alt + bd.altOff + thermal);
            bd.mesh.rotation.z = bd.theta + (bd.flock.speed > 0 ? Math.PI / 2 : -Math.PI / 2);
            /* Bank slightly inward while turning */
            bd.mesh.rotation.x = bd.flock.speed > 0 ? -0.22 : 0.22;
            bd.mesh.scale.set(agentScale * 1.15, agentScale * 1.15, agentScale * 1.15);

            /* Alternate active flapping with brief soaring glides */
            var glideCycle = Math.sin(now * 0.0014 + bd.phase);
            var flapAmp = glideCycle > -0.25 ? 0.65 : 0.08;
            var flapAngle = Math.sin(now * 0.001 * bd.flapSpeed + bd.phase) * flapAmp;
            bd.wingL.rotation.x = flapAngle;
            bd.wingR.rotation.x = -flapAngle;
          }
        }

        /* 3. Wind-Drifting Atmospheric Dust / Mist Motes */
        var hazeRatio = 0.25 + ((state.year - 1930) / 96) * 0.75;
        var hazeColor = state.year < 1975 ? 0xfef3c7 : 0xcbd5e1;
        for (var mIdx = 0; mIdx < motes.length; mIdx++) {
          var mt = motes[mIdx];
          var mShow = mt.rank <= hazeRatio;
          mt.mesh.visible = mShow;
          if (!mShow) continue;

          mt.x += mt.speedX * dt;
          mt.y += mt.speedY * dt;
          if (mt.x > moteOrigin.x + 2600) mt.x -= 5200;
          if (mt.y > moteOrigin.y + 2600) mt.y -= 5200;

          mt.mesh.position.set(mt.x, mt.y, 218 + mt.zBase + Math.sin(now * 0.0015 + mt.phase) * 8);
          mt.mat.color.setHex(hazeColor);
          mt.mat.opacity = 0.14 + hazeRatio * 0.18;
        }

        if (state.showAgents) {
          /* 4. Update 3D Cars & Buses with Car-Following Braking Physics */
          for (var i = 0; i < vehicles.length; i++) {
            var v = vehicles[i];
            var active = v.rank <= era.trafficDensity;
            v.mesh.visible = active;
            if (!active) continue;

            var roadMult = 1.0;
            if (state.year === 2026) {
              var lvl = istTraffic.mode === 'night'
                ? v.road.meta.nightLevel
                : (istTraffic.mode === 'morning' ? v.road.meta.morningLevel : (istTraffic.mode === 'moderate' ? 'moderate' : v.road.meta.peakLevel));
              roadMult = lvl === 'heavy' ? 0.32 : (lvl === 'moderate' ? 0.68 : 1.25);
            }

            /* Check closest active vehicle ahead in same corridor & direction */
            var minAhead = 99999;
            var pathLen = v.road.path.total;
            for (var j = 0; j < vehicles.length; j++) {
              if (i === j) continue;
              var other = vehicles[j];
              if (other.roadIdx !== v.roadIdx || other.dir !== v.dir || other.rank > era.trafficDensity) continue;
              var rawDiff = v.dir > 0 ? (other.dist - v.dist) : (v.dist - other.dist);
              var gap = ((rawDiff % pathLen) + pathLen) % pathLen;
              if (gap > 1 && gap < minAhead) minAhead = gap;
            }

            var safeGap = (state.year === 2026 && roadMult < 0.5) ? 95 : 70;
            var targetSpeed = v.baseSpeed * roadMult;
            if (minAhead < safeGap) {
              targetSpeed *= Math.max(0.12, (minAhead - 24) / safeGap);
            }

            var prevSpeed = v.curSpeed;
            v.curSpeed += (targetSpeed - v.curSpeed) * Math.min(1, dt * 4.5);
            var isBraking = v.curSpeed < prevSpeed - 0.15 || minAhead < safeGap * 0.85;
            v.brake += ((isBraking ? 1 : 0) - v.brake) * Math.min(1, dt * 8.0);

            v.dist += v.dir * v.curSpeed * dt * 2.2;
            var pt = samplePath(v.road.path, v.dist);
            var elev = (map.queryTerrainElevation([pt.lng, pt.lat]) || 216);

            v.mesh.position.set(pt.x, pt.y, elev + 0.6);
            v.mesh.rotation.z = pt.angle + (v.dir < 0 ? Math.PI : 0);
            /* Subtle suspension nose-dive when braking */
            v.mesh.rotation.y = v.brake * 0.08;
            v.mesh.scale.set(agentScale, agentScale, agentScale);
            v.tailMat.color.setHex(v.brake > 0.35 ? 0xff2222 : 0x991b1b);
            v.tailL.scale.y = (v.brake > 0.35 ? 1.3 : 0.9) * 4.5;
          }

          /* 5. Update 3D Metro Trains */
          if (metroGroup.visible) {
            for (var ti2 = 0; ti2 < trains.length; ti2++) {
              var tr = trains[ti2];
              var open = state.year >= tr.metro.meta.openYear;
              tr.mesh.visible = open;
              if (!open) continue;
              tr.dist += tr.dir * tr.speed * dt * 2.4;
              var mpt = samplePath(tr.metro.path, tr.dist);
              var mElev = (map.queryTerrainElevation([mpt.lng, mpt.lat]) || 216);
              tr.mesh.position.set(mpt.x, mpt.y, mElev + 16);
              tr.mesh.rotation.z = mpt.angle + (tr.dir < 0 ? Math.PI : 0);
              tr.mesh.scale.set(agentScale * 0.9, agentScale * 0.9, agentScale * 0.9);
            }
          }

          /* 6. Update 3D Pedestrians (Stride + Bounce Physics) */
          for (var pi2 = 0; pi2 < people.length; pi2++) {
            var p = people[pi2];
            var pActive = p.rank <= era.peopleDensity;
            p.mesh.visible = pActive;
            if (!pActive) continue;

            p.theta += p.speed * dt;
            var px = p.cx + Math.cos(p.theta) * p.orbitR;
            var py = p.cy + Math.sin(p.theta) * p.orbitR;
            var pElev = (map.queryTerrainElevation([p.hub.lng, p.hub.lat]) || 216);
            var stridePhase = now * 0.009 + p.phase;
            var bounce = Math.abs(Math.sin(stridePhase)) * 0.55;

            p.mesh.position.set(px, py, pElev + 0.4 + bounce);
            p.mesh.rotation.z = p.theta + (p.speed > 0 ? Math.PI / 2 : -Math.PI / 2);
            p.mesh.scale.set(agentScale * 0.85, agentScale * 0.85, agentScale * 0.85);

            var swing = Math.sin(stridePhase) * 0.58;
            p.legL.rotation.y = swing;
            p.legR.rotation.y = -swing;
          }
        }

        /* Update Landmark heights onto DEM */
        for (var li = 0; li < landmarkMeshes.length; li++) {
          var lm = landmarkMeshes[li];
          lm.mesh.visible = state.year >= lm.meta.minYear;
          var lElev = (map.queryTerrainElevation([lm.meta.lng, lm.meta.lat]) || 216);
          lm.mesh.position.z = lElev;
          var pulse = 0.85 + 0.15 * Math.sin(now * 0.003 + li);
          lm.mesh.scale.set(agentScale * 0.7, agentScale * 0.7, agentScale * 0.7 * pulse);
        }

        /* Sync MapLibre Mercator matrix -> Three.js local meter space */
        var m = new THREE.Matrix4().fromArray(matrix);
        var l = new THREE.Matrix4()
          .makeTranslation(origin.x, origin.y, 0)
          .scale(new THREE.Vector3(scale, scale, scale));

        camera.projectionMatrix = m.multiply(l);
        renderer.resetState();
        renderer.render(scene, camera);
        map.triggerRepaint();
      },
      inspectFeature: function (feature) {
        var res = buildDetailedBuilding(feature, interpolateEra(state.year));
        if (res) swayHeight = res.heightM;
        return res;
      },
      triggerSway: function (amp) {
        swayAmp = amp || 1.0;
        swayStart = performance.now();
      },
      clearInspect: function () {
        swayStart = 0;
        clearInspectedBuilding();
      }
    };
  }

  /* ------------------------------------------------------------------------
     6. INITIALIZE MAPLIBRE GL JS WITH SATELLITE + TERRAIN + 3D BUILDINGS
     ------------------------------------------------------------------------ */
  function getThemeGroundColor() {
    return document.documentElement.getAttribute('data-theme') === 'paper' ? '#eae4d8' : '#090b10';
  }

  function getThemeBuildingColor() {
    return document.documentElement.getAttribute('data-theme') === 'paper'
      ? ['interpolate', ['linear'], ['coalesce', ['get', 'render_height'], 12], 0, '#d6cfc2', 30, '#bfb6a6', 90, '#ff6b2c']
      : ['interpolate', ['linear'], ['coalesce', ['get', 'render_height'], 12], 0, '#1e2430', 30, '#334155', 90, '#ff6b2c'];
  }

  function isWebGLSupported() {
    try {
      var c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) {
      return false;
    }
  }

  function createFacadeImage(mode, themeOverride) {
    var size = 128;
    var c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    var ctx = c.getContext('2d');
    var theme = themeOverride || document.documentElement.getAttribute('data-theme') || 'obsidian';

    /* Base architectural wall tone */
    ctx.fillStyle = mode === 'sat' ? '#334155' : (theme === 'paper' ? '#cfc8ba' : '#1e2533');
    ctx.fillRect(0, 0, size, size);

    /* 8 floors per 128px repeat (16px per floor) x 8 window bays (16px wide) */
    var rows = 8;
    var cols = 8;
    var cellH = size / rows;
    var cellW = size / cols;

    for (var r = 0; r < rows; r++) {
      var y = r * cellH;
      /* Horizontal floor slab band */
      ctx.fillStyle = mode === 'sat' ? '#64748b' : (theme === 'paper' ? '#a89f8e' : '#0f172a');
      ctx.fillRect(0, y, size, 3);

      for (var col = 0; col < cols; col++) {
        var x = col * cellW;
        var lit = ((r * 7 + col * 11) % 9) < 3;
        if (lit) {
          ctx.fillStyle = mode === 'sat' ? '#3b5978' : (theme === 'paper' ? '#64748b' : '#334e68');
        } else {
          ctx.fillStyle = mode === 'sat' ? '#1e293b' : (theme === 'paper' ? '#475569' : '#1e293b');
        }
        ctx.fillRect(x + 3, y + 5, cellW - 6, cellH - 7);
      }
    }
    return ctx.getImageData(0, 0, size, size);
  }

  function createFarmlandImage() {
    var size = 256;
    var c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    var ctx = c.getContext('2d');

    /* Seamless 1930 agricultural fields patchwork */
    ctx.fillStyle = '#3f5a34';
    ctx.fillRect(0, 0, size, size);

    var plotColors = ['#3d5c33', '#4e6b3a', '#5f733d', '#455934', '#6d723e', '#36502d', '#546b3b'];
    var grid = [
      [0, 0, 128, 86], [128, 0, 128, 108],
      [0, 86, 92, 92], [92, 86, 36, 92],
      [128, 108, 72, 74], [200, 108, 56, 148],
      [0, 178, 128, 78], [128, 182, 72, 74]
    ];

    grid.forEach(function (g, idx) {
      ctx.fillStyle = plotColors[idx % plotColors.length];
      ctx.fillRect(g[0], g[1], g[2], g[3]);

      /* Subtle plow furrow lines */
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      if (idx % 2 === 0) {
        for (var y = g[1] + 5; y < g[1] + g[3] - 3; y += 6) {
          ctx.beginPath();
          ctx.moveTo(g[0] + 3, y);
          ctx.lineTo(g[0] + g[2] - 3, y);
          ctx.stroke();
        }
      } else {
        for (var x = g[0] + 5; x < g[0] + g[2] - 3; x += 6) {
          ctx.beginPath();
          ctx.moveTo(x, g[1] + 3);
          ctx.lineTo(x, g[1] + g[3] - 3);
          ctx.stroke();
        }
      }

      /* Earthen bund / hedgerow border */
      ctx.strokeStyle = '#2b3f23';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(g[0] + 1, g[1] + 1, g[2] - 2, g[3] - 2);
    });

    /* Scattered green village trees along field borders */
    var trees = [[124, 82], [90, 176], [198, 108], [46, 178], [130, 182], [204, 212], [62, 84], [180, 38]];
    trees.forEach(function (t, ti) {
      ctx.fillStyle = ti % 2 === 0 ? '#233b1d' : '#2c4a24';
      ctx.beginPath();
      ctx.arc(t[0], t[1], 5 + (ti % 3), 0, Math.PI * 2);
      ctx.fill();
    });

    return ctx.getImageData(0, 0, size, size);
  }

  function isInsideEraUrbanCore(lng, lat, era) {
    var dLatKm = (lat - 28.636) * 111.0;
    var dLngKm = (lng - 77.222) * (111.0 * Math.cos(28.636 * Math.PI / 180));
    var distKm = Math.sqrt(dLatKm * dLatKm + dLngKm * dLngKm);
    return distKm <= era.urbanRadiusKm;
  }

  function registerFacadeImages() {
    if (!map) return;
    try {
      if (!map.hasImage('rk-facade-sat')) map.addImage('rk-facade-sat', createFacadeImage('sat', 'obsidian'));
      if (!map.hasImage('rk-facade-clay-dark')) map.addImage('rk-facade-clay-dark', createFacadeImage('clay', 'obsidian'));
      if (!map.hasImage('rk-facade-clay-paper')) map.addImage('rk-facade-clay-paper', createFacadeImage('clay', 'paper'));
    } catch (e) {}
  }

  function initMap() {
    if (map) return;
    if (typeof window.maplibregl === 'undefined' || !isWebGLSupported()) {
      container.innerHTML = '<div style="display:grid;place-items:center;height:100%;padding:24px;text-align:center;color:#94a3b8;">WebGL 3D map requires a modern browser with WebGL enabled.</div>';
      return;
    }

    var era = interpolateEra(state.year);

    var style = {
      version: 8,
      glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
      sources: {
        'esri-sat': {
          type: 'raster',
          tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
          tileSize: 256,
          maxzoom: 18,
          attribution: 'Satellite © Esri'
        },
        'terrarium-dem': {
          type: 'raster-dem',
          tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
          tileSize: 256,
          maxzoom: 14,
          encoding: 'terrarium'
        },
        'openmaptiles': {
          type: 'vector',
          url: 'https://tiles.openfreemap.org/planet'
        },
        'yamuna-src': {
          type: 'geojson',
          data: {
            type: 'FeatureCollection',
            features: [{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: YAMUNA_COORDS } }]
          }
        },
        'aravalli-src': {
          type: 'geojson',
          data: ARAVALLI_GEOJSON
        },
        'era-mask-src': {
          type: 'geojson',
          data: buildEraMaskGeoJSON(era.urbanRadiusKm)
        },
        'pop-src': {
          type: 'geojson',
          data: buildPopGeoJSON(state.year)
        },
        'metro-src': {
          type: 'geojson',
          data: buildMetroGeoJSON(state.year)
        },
        'traffic-src': {
          type: 'geojson',
          data: buildTrafficGeoJSON(state.trafficMode)
        },
        'selected-bldg-src': {
          type: 'geojson',
          data: { type: 'FeatureCollection', features: [] }
        },
        'era-labels-src': {
          type: 'geojson',
          data: buildEraLabelsGeoJSON(state.year)
        },
        'outer-buildings-src': {
          type: 'geojson',
          data: buildOuterDelhiBuildingsGeoJSON()
        },
        'seismic-src': {
          type: 'geojson',
          data: buildSeismicGeoJSON()
        }
      },
      layers: [
        {
          id: 'blender-ground',
          type: 'background',
          paint: { 'background-color': getThemeGroundColor() }
        },
        {
          id: 'sat-base',
          type: 'raster',
          source: 'esri-sat',
          paint: {
            'raster-opacity': 1,
            'raster-saturation': 0,
            'raster-contrast': 0.08
          }
        },
        {
          id: 'pop-density-heat',
          type: 'heatmap',
          source: 'pop-src',
          layout: { visibility: 'none' },
          paint: {
            'heatmap-weight': ['get', 'weight'],
            'heatmap-intensity': 1.25,
            'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 10, 26, 15, 62],
            'heatmap-opacity': 0.72,
            'heatmap-color': [
              'interpolate', ['linear'], ['heatmap-density'],
              0, 'rgba(0,0,0,0)',
              0.25, '#38bdf8',
              0.55, '#f59e0b',
              0.85, '#ff6b2c',
              1, '#ef4444'
            ]
          }
        },
        {
          id: 'osm-roads',
          type: 'line',
          source: 'openmaptiles',
          'source-layer': 'transportation',
          filter: ['in', 'class', 'motorway', 'trunk', 'primary', 'secondary'],
          paint: {
            'line-color': 'rgba(244, 241, 234, 0.22)',
            'line-width': ['interpolate', ['linear'], ['zoom'], 10, 0.7, 15, 2.4]
          }
        },
        {
          id: 'traffic-corridors-2026',
          type: 'line',
          source: 'traffic-src',
          paint: {
            'line-color': ['get', 'color'],
            'line-width': ['interpolate', ['linear'], ['zoom'], 11, 2.8, 16, 6.2],
            'line-opacity': 0.85
          }
        },
        {
          id: 'metro-lines',
          type: 'line',
          source: 'metro-src',
          paint: {
            'line-color': ['get', 'color'],
            'line-width': ['interpolate', ['linear'], ['zoom'], 11, 2.2, 16, 4.5],
            'line-opacity': 0.92
          }
        },
        {
          id: 'building-3d',
          type: 'fill-extrusion',
          source: 'openmaptiles',
          'source-layer': 'building',
          minzoom: 11.2,
          paint: {
            'fill-extrusion-color': getThemeBuildingColor(),
            'fill-extrusion-vertical-gradient': true,
            'fill-extrusion-height': [
              'min',
              era.maxHeightM,
              ['*', ['coalesce', ['get', 'render_height'], 10], era.bldgScale]
            ],
            'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
            'fill-extrusion-opacity': 0.88
          }
        },
        {
          id: 'outer-buildings-3d',
          type: 'fill-extrusion',
          source: 'outer-buildings-src',
          minzoom: 10.8,
          paint: {
            'fill-extrusion-color': getThemeBuildingColor(),
            'fill-extrusion-vertical-gradient': true,
            'fill-extrusion-height': ['*', ['coalesce', ['get', 'render_height'], 10], era.bldgScale],
            'fill-extrusion-base': 0,
            'fill-extrusion-opacity': 0.88
          }
        },
        {
          id: 'era-rural-mask',
          type: 'fill',
          source: 'era-mask-src',
          paint: {
            'fill-color': '#3f5a34',
            'fill-opacity': era.maskOpacity
          }
        },
        {
          id: 'aravalli-ridge',
          type: 'fill',
          source: 'aravalli-src',
          paint: {
            'fill-color': '#15803d',
            'fill-opacity': era.forestOpacity
          }
        },
        {
          id: 'yamuna-river',
          type: 'fill',
          source: 'openmaptiles',
          'source-layer': 'water',
          filter: ['==', ['get', 'class'], 'river'],
          paint: {
            'fill-color': era.riverColor,
            'fill-opacity': 0.34
          }
        },
        {
          id: 'seismic-zone-layer',
          type: 'fill',
          source: 'seismic-src',
          layout: { visibility: 'none' },
          paint: {
            'fill-color': ['get', 'color'],
            'fill-opacity': 0.24
          }
        },
        {
          id: 'yamuna-floodplain',
          type: 'line',
          source: 'yamuna-src',
          layout: { 'line-cap': 'round', 'line-join': 'round' },
          paint: {
            'line-color': era.riverColor,
            'line-width': ['interpolate', ['linear'], ['zoom'], 10, 6, 15, 24],
            'line-opacity': 0.0
          }
        },
        {
          id: 'selected-bldg-outline',
          type: 'line',
          source: 'selected-bldg-src',
          paint: {
            'line-color': '#ff6b2c',
            'line-width': 3.5,
            'line-opacity': 0.95
          }
        },
        {
          id: 'label-roads-major',
          type: 'symbol',
          source: 'openmaptiles',
          'source-layer': 'transportation_name',
          minzoom: 11.5,
          filter: ['match', ['get', 'class'], ['motorway', 'trunk', 'primary', 'secondary', 'tertiary'], true, false],
          layout: {
            'symbol-placement': 'line',
            'text-font': ['Noto Sans Regular'],
            'text-field': ['coalesce', ['get', 'name_en'], ['get', 'name:latin'], ['get', 'name']],
            'text-size': ['interpolate', ['linear'], ['zoom'], 12, 10.5, 16, 13.5],
            'text-max-angle': 30
          },
          paint: {
            'text-color': '#f8fafc',
            'text-halo-color': 'rgba(8, 10, 15, 0.92)',
            'text-halo-width': 1.8
          }
        },
        {
          id: 'label-roads-minor',
          type: 'symbol',
          source: 'openmaptiles',
          'source-layer': 'transportation_name',
          minzoom: 14.2,
          filter: ['match', ['get', 'class'], ['minor', 'service', 'track'], true, false],
          layout: {
            'symbol-placement': 'line',
            'text-font': ['Noto Sans Regular'],
            'text-field': ['coalesce', ['get', 'name_en'], ['get', 'name:latin'], ['get', 'name']],
            'text-size': 10.5
          },
          paint: {
            'text-color': '#cbd5e1',
            'text-halo-color': 'rgba(8, 10, 15, 0.92)',
            'text-halo-width': 1.6
          }
        },
        {
          id: 'label-poi-buildings',
          type: 'symbol',
          source: 'openmaptiles',
          'source-layer': 'poi',
          minzoom: 13.0,
          layout: {
            'text-font': ['Noto Sans Italic'],
            'text-field': ['coalesce', ['get', 'name_en'], ['get', 'name:latin'], ['get', 'name']],
            'text-size': ['interpolate', ['linear'], ['zoom'], 13, 10.5, 17, 13],
            'text-max-width': 9,
            'text-offset': [0, 0.6],
            'text-anchor': 'top'
          },
          paint: {
            'text-color': '#fde68a',
            'text-halo-color': 'rgba(8, 10, 15, 0.94)',
            'text-halo-width': 1.8
          }
        },
        {
          id: 'label-areas',
          type: 'symbol',
          source: 'openmaptiles',
          'source-layer': 'place',
          minzoom: 10.0,
          layout: {
            'text-font': ['Noto Sans Bold'],
            'text-field': ['coalesce', ['get', 'name_en'], ['get', 'name:latin'], ['get', 'name']],
            'text-size': ['interpolate', ['linear'], ['zoom'], 10, 12, 14, 15],
            'text-transform': 'uppercase',
            'text-letter-spacing': 0.08
          },
          paint: {
            'text-color': '#ff8c5a',
            'text-halo-color': 'rgba(8, 10, 15, 0.95)',
            'text-halo-width': 2.2
          }
        },
        {
          id: 'era-labels',
          type: 'symbol',
          source: 'era-labels-src',
          layout: {
            'text-font': ['Noto Sans Bold'],
            'text-field': ['get', 'name'],
            'text-size': [
              'match', ['get', 'kind'],
              'area', 14.5,
              'landmark', 13,
              12
            ],
            'text-allow-overlap': true
          },
          paint: {
            'text-color': [
              'match', ['get', 'kind'],
              'area', '#ff8c5a',
              'landmark', '#fde68a',
              '#f8fafc'
            ],
            'text-halo-color': 'rgba(8, 10, 15, 0.95)',
            'text-halo-width': 2.0
          }
        }
      ]
    };

    map = new maplibregl.Map({
      container: 'delhiMapCanvas',
      style: style,
      center: CAMERAS.overview.center,
      zoom: CAMERAS.overview.zoom,
      pitch: CAMERAS.overview.pitch,
      bearing: CAMERAS.overview.bearing,
      maxPitch: 80,
      antialias: true,
      attributionControl: false
    });

    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'bottom-right');

    function findNearestLabel(pt, layerId) {
      try {
        var box = [[pt.x - 90, pt.y - 90], [pt.x + 90, pt.y + 90]];
        var feats = map.queryRenderedFeatures(box, { layers: [layerId] });
        for (var i = 0; i < feats.length; i++) {
          var p = feats[i].properties || {};
          var txt = p.name_en || p['name:latin'] || p.name;
          if (txt) return String(txt);
        }
      } catch (e) {}
      return '';
    }

    function closeBuildingInspector(flyBack) {
      if (bldgCard) bldgCard.classList.add('hidden');
      if (threeLayer && threeLayer.clearInspect) threeLayer.clearInspect();
      var selSrc = map.getSource('selected-bldg-src');
      if (selSrc) selSrc.setData({ type: 'FeatureCollection', features: [] });
      if (state.autoOrbit) {
        state.autoOrbit = false;
        if (orbitBtn) orbitBtn.classList.remove('active');
        if (bldgOrbitBtn) bldgOrbitBtn.classList.remove('active');
      }
      if (flyBack) {
        map.flyTo({
          center: CAMERAS.overview.center,
          zoom: CAMERAS.overview.zoom,
          pitch: CAMERAS.overview.pitch,
          bearing: CAMERAS.overview.bearing,
          duration: 1100
        });
      }
    }

    function inspectBuildingFeature(feature, screenPoint) {
      if (!threeLayer || !threeLayer.inspectFeature || !feature) return;
      var info = threeLayer.inspectFeature(feature);
      if (!info) return;

      var selSrc = map.getSource('selected-bldg-src');
      if (selSrc) selSrc.setData({ type: 'FeatureCollection', features: [feature] });

      var isModernEra = state.year >= 1995;
      var poiName = (screenPoint && isModernEra) ? findNearestLabel(screenPoint, 'label-poi-buildings') : '';
      var roadName = screenPoint
        ? (findNearestLabel(screenPoint, 'era-labels') || (isModernEra ? (findNearestLabel(screenPoint, 'label-roads-minor') || findNearestLabel(screenPoint, 'label-roads-major')) : ''))
        : '';
      var areaName = screenPoint
        ? (state.year < 1965 ? 'Connaught Circus / Imperial New Delhi' : (findNearestLabel(screenPoint, 'label-areas') || 'New Delhi'))
        : 'New Delhi';

      var displayName = isModernEra
        ? (info.name || poiName || (roadName ? 'Building on ' + roadName : 'Delhi Structure'))
        : (state.year < 1955 ? 'Colonial Block (' + state.year + ')' : 'Mid-Century Block (' + state.year + ')');
      var subParts = [roadName, areaName].filter(Boolean);

      var seis = getSeismicProfile(info.lng, info.lat);

      if (bldgNameEl) bldgNameEl.textContent = displayName;
      if (bldgSubEl) bldgSubEl.textContent = subParts.join(' · ');
      if (bldgHeightEl) bldgHeightEl.textContent = info.heightM.toFixed(1) + ' m';
      if (bldgFloorsEl) bldgFloorsEl.textContent = info.floors + (info.osmLevels > 0 ? ' (OSM)' : ' (est.)');
      if (bldgWinFloorEl) bldgWinFloorEl.textContent = '~' + info.windowsPerFloor + ' / flr';
      if (bldgWinTotalEl) bldgWinTotalEl.textContent = info.totalWindows.toLocaleString();
      if (bldgSeismicEl) bldgSeismicEl.textContent = seis.zone;
      if (bldgSoilEl) bldgSoilEl.textContent = seis.soil;
      if (bldgNoteEl) {
        bldgNoteEl.textContent = 'Footprint ' + info.areaM2.toLocaleString() + ' m² · ' +
          (info.osmLevels > 0 ? 'Exact OSM floor count' : 'Floors derived at 3.4 m/floor');
      }
      if (bldgCard) bldgCard.classList.remove('hidden');

      map.flyTo({
        center: [info.lng, info.lat],
        zoom: Math.max(17.2, map.getZoom()),
        pitch: 70,
        bearing: map.getBearing(),
        duration: 1100
      });
    }

    function updateCameraSeismicHUD() {
      if (!map) return;
      var c = map.getCenter();
      var seis = getSeismicProfile(c.lng, c.lat);
      if (seismicValEl) seismicValEl.textContent = seis.zone;
      if (soilValEl) soilValEl.textContent = seis.soil;
    }

    map.on('load', function () {
      state.mapReady = true;
      try {
        if (!map.hasImage('rk-farmland-1930')) map.addImage('rk-farmland-1930', createFarmlandImage());
        if (map.getLayer('era-rural-mask')) {
          map.setPaintProperty('era-rural-mask', 'fill-pattern', 'rk-farmland-1930');
        }
      } catch (e) {}
      try {
        map.setTerrain({ source: 'terrarium-dem', exaggeration: 1.1 });
      } catch (e) {}

      try {
        threeLayer = createThreeLayer();
        if (threeLayer) map.addLayer(threeLayer);
      } catch (e) {}

      applyYearToMap(state.year);
      applyRenderStyle(state.renderStyle);
      updateCameraSeismicHUD();
    });

    map.on('moveend', updateCameraSeismicHUD);

    ['building-3d', 'outer-buildings-3d'].forEach(function (bLayer) {
      map.on('mousemove', bLayer, function (e) {
        var eraNow = interpolateEra(state.year);
        var allowed = eraNow.maskOpacity < 0.7 || isInsideEraUrbanCore(e.lngLat.lng, e.lngLat.lat, eraNow);
        map.getCanvas().style.cursor = allowed ? 'pointer' : '';
      });
      map.on('mouseleave', bLayer, function () {
        map.getCanvas().style.cursor = '';
      });
      map.on('click', bLayer, function (e) {
        var eraNow = interpolateEra(state.year);
        if (eraNow.maskOpacity >= 0.7 && !isInsideEraUrbanCore(e.lngLat.lng, e.lngLat.lat, eraNow)) {
          return;
        }
        if (e.features && e.features.length) {
          inspectBuildingFeature(e.features[0], e.point);
        }
      });
    });

    if (bldgCloseBtn) bldgCloseBtn.addEventListener('click', function () { closeBuildingInspector(false); });
    if (bldgResetBtn) bldgResetBtn.addEventListener('click', function () { closeBuildingInspector(true); });
    if (bldgSwayBtn) {
      bldgSwayBtn.addEventListener('click', function () {
        if (!threeLayer || !threeLayer.triggerSway || !map) return;
        var c = map.getCenter();
        var seis = getSeismicProfile(c.lng, c.lat);
        threeLayer.triggerSway(seis.amp);
      });
    }
    if (bldgOrbitBtn) {
      bldgOrbitBtn.addEventListener('click', function () {
        state.autoOrbit = !state.autoOrbit;
        bldgOrbitBtn.classList.toggle('active', state.autoOrbit);
        if (orbitBtn) orbitBtn.classList.toggle('active', state.autoOrbit);
        if (state.autoOrbit) stepOrbit();
        else if (orbitRaf) cancelAnimationFrame(orbitRaf);
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. APPLY YEAR, RENDER STYLE, TRAFFIC & CAMERA UPDATES
     ------------------------------------------------------------------------ */
  function applyYearToMap(year) {
    state.year = Number(year);
    var era = interpolateEra(state.year);

    if (yearBadge) yearBadge.textContent = era.year;
    if (eraNameEl) eraNameEl.textContent = era.name;
    if (popValEl) popValEl.textContent = era.pop;
    if (spanValEl) spanValEl.textContent = era.span;
    if (forestValEl) forestValEl.textContent = era.forest;
    if (aqiValEl) aqiValEl.textContent = era.aqi;
    if (playYearLabel) playYearLabel.textContent = 'YEAR // ' + era.year;
    if (noteBuildings) noteBuildings.textContent = era.noteBuildings;
    if (noteGeo) noteGeo.textContent = era.noteGeo;
    if (noteMob) noteMob.textContent = era.noteMob;
    if (yearSlider) yearSlider.value = String(era.year);

    document.querySelectorAll('#d3dEraChips button').forEach(function (b) {
      b.classList.toggle('active', Number(b.getAttribute('data-year')) === era.year);
    });

    /* Traffic situation panel & road congestion colors ONLY active in 2026 */
    var is2026 = era.year === 2026;
    if (trafficHud) trafficHud.classList.toggle('hidden', !is2026);
    if (is2026) updateTrafficHUD();

    if (!map || !state.mapReady) return;

    var maskSrc = map.getSource('era-mask-src');
    if (maskSrc) maskSrc.setData(buildEraMaskGeoJSON(era.urbanRadiusKm));

    var popSrc = map.getSource('pop-src');
    if (popSrc) popSrc.setData(buildPopGeoJSON(era.year));

    var metroSrc = map.getSource('metro-src');
    if (metroSrc) metroSrc.setData(buildMetroGeoJSON(era.year));

    if (map.getLayer('aravalli-ridge')) {
      map.setPaintProperty('aravalli-ridge', 'fill-opacity', era.forestOpacity);
    }
    if (map.getLayer('yamuna-river')) {
      map.setPaintProperty('yamuna-river', 'fill-color', era.riverColor);
      var riverOp = state.renderStyle === 'satellite'
        ? (era.year < 1975 ? 0.54 : 0.28)
        : 0.85;
      map.setPaintProperty('yamuna-river', 'fill-opacity', riverOp);
    }
    if (map.getLayer('era-rural-mask')) {
      map.setLayoutProperty('era-rural-mask', 'visibility', era.maskOpacity > 0.01 ? 'visible' : 'none');
      map.setPaintProperty('era-rural-mask', 'fill-opacity', era.maskOpacity);
    }
    if (map.getLayer('sat-base')) {
      var satSat = state.renderStyle === 'satellite' ? ((era.year - 1930) / 96) * 0.9 - 0.85 : 0;
      map.setPaintProperty('sat-base', 'raster-saturation', Math.min(0.05, satSat));
    }
    if (map.getLayer('traffic-corridors-2026')) {
      map.setLayoutProperty('traffic-corridors-2026', 'visibility', is2026 ? 'visible' : 'none');
    }
    if (map.getLayer('metro-lines')) {
      map.setLayoutProperty('metro-lines', 'visibility', (state.showMetro && era.year >= 2002) ? 'visible' : 'none');
    }
    if (map.getLayer('building-3d')) {
      map.setLayoutProperty('building-3d', 'visibility', state.showBuildings ? 'visible' : 'none');
      /* Filter out taller modern towers AND outer-Delhi buildings in historical eras */
      var bldgFilters = [
        'all',
        ['!', ['has', 'hide_3d']],
        ['<=', ['coalesce', ['get', 'render_height'], 10], era.maxHeightM]
      ];
      if (era.year < 2020) {
        bldgFilters.push(['within', buildHistoricCorePolygon(era.urbanRadiusKm)]);
      }
      map.setFilter('building-3d', bldgFilters);
      map.setPaintProperty('building-3d', 'fill-extrusion-height', [
        'min',
        era.maxHeightM,
        ['*', ['coalesce', ['get', 'render_height'], 10], era.bldgScale]
      ]);
    }
    if (map.getLayer('outer-buildings-3d')) {
      map.setLayoutProperty('outer-buildings-3d', 'visibility', state.showBuildings ? 'visible' : 'none');
      map.setFilter('outer-buildings-3d', ['<=', ['coalesce', ['get', 'minYear'], 1990], era.year]);
      map.setPaintProperty('outer-buildings-3d', 'fill-extrusion-height', [
        '*', ['coalesce', ['get', 'render_height'], 10], era.bldgScale
      ]);
    }

    var eraLabelSrc = map.getSource('era-labels-src');
    if (eraLabelSrc) eraLabelSrc.setData(buildEraLabelsGeoJSON(era.year));

    function setVis(id, show) {
      if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', show ? 'visible' : 'none');
    }
    setVis('era-labels', state.showLabels);
    setVis('label-areas', state.showLabels && era.year >= 1965);
    setVis('label-roads-major', state.showLabels && era.year >= 1965);
    setVis('label-roads-minor', state.showLabels && era.year >= 1995);
    setVis('label-poi-buildings', state.showLabels && era.year >= 1995);
    if (typeof map.setFog === 'function') {
      try {
        map.setFog({
          color: era.fogColor,
          'high-color': '#1e293b',
          'horizon-blend': era.horizonBlend
        });
      } catch (e) {}
    }
    map.triggerRepaint();
  }

  function applyRenderStyle(styleMode) {
    state.renderStyle = styleMode;
    document.querySelectorAll('[data-d3d-style]').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-d3d-style') === styleMode);
    });
    if (!map || !state.mapReady) return;

    var isSat = styleMode === 'satellite';
    if (map.getLayer('sat-base')) {
      map.setLayoutProperty('sat-base', 'visibility', isSat ? 'visible' : 'none');
    }
    if (map.getLayer('blender-ground')) {
      map.setPaintProperty('blender-ground', 'background-color', getThemeGroundColor());
    }
    if (map.getLayer('building-3d')) {
      map.setPaintProperty('building-3d', 'fill-extrusion-color', getThemeBuildingColor());
      map.setPaintProperty('building-3d', 'fill-extrusion-vertical-gradient', true);
      map.setPaintProperty('building-3d', 'fill-extrusion-opacity', isSat ? 0.84 : 0.94);
    }
    if (map.getLayer('outer-buildings-3d')) {
      map.setPaintProperty('outer-buildings-3d', 'fill-extrusion-color', getThemeBuildingColor());
      map.setPaintProperty('outer-buildings-3d', 'fill-extrusion-vertical-gradient', true);
      map.setPaintProperty('outer-buildings-3d', 'fill-extrusion-opacity', isSat ? 0.84 : 0.94);
    }
    if (map.getLayer('yamuna-river')) {
      var eraNow = interpolateEra(state.year);
      map.setPaintProperty('yamuna-river', 'fill-opacity', isSat ? (eraNow.year < 1975 ? 0.54 : 0.28) : 0.85);
    }
    if (map.getLayer('osm-roads')) {
      var isPaper = document.documentElement.getAttribute('data-theme') === 'paper';
      map.setPaintProperty(
        'osm-roads',
        'line-color',
        isSat ? 'rgba(244, 241, 234, 0.20)' : (isPaper ? 'rgba(17, 19, 24, 0.18)' : 'rgba(148, 163, 184, 0.25)')
      );
    }
  }

  function updateTrafficHUD() {
    var info = getIstHourAndLabel(state.trafficMode);
    if (trafficStatusEl) trafficStatusEl.textContent = info.label;
    if (trafficMetaEl) {
      trafficMetaEl.textContent = info.mode === 'night'
        ? 'Clear Corridors: Ring Rd · NH-48 · DND · ITO'
        : 'Congestion Focus: ITO · Dhaula Kuan · NH-48 · Ashram';
    }
    if (map && state.mapReady && map.getSource('traffic-src')) {
      map.getSource('traffic-src').setData(buildTrafficGeoJSON(state.trafficMode));
    }
  }

  /* ------------------------------------------------------------------------
     8. UI EVENT LISTENERS & AUTO-PLAY / AUTO-ORBIT
     ------------------------------------------------------------------------ */
  if (yearSlider) {
    yearSlider.addEventListener('input', function () {
      stopPlay();
      applyYearToMap(yearSlider.value);
    });
  }

  document.querySelectorAll('#d3dEraChips button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      stopPlay();
      applyYearToMap(Number(btn.getAttribute('data-year')));
    });
  });

  document.querySelectorAll('[data-d3d-style]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyRenderStyle(btn.getAttribute('data-d3d-style'));
    });
  });

  document.querySelectorAll('[data-d3d-cam]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-d3d-cam');
      var preset = CAMERAS[key];
      if (!preset || !map) return;
      document.querySelectorAll('[data-d3d-cam]').forEach(function (b) { b.classList.toggle('active', b === btn); });
      map.flyTo({
        center: preset.center,
        zoom: preset.zoom,
        pitch: preset.pitch,
        bearing: preset.bearing,
        duration: 1300
      });
    });
  });

  document.querySelectorAll('.d3d-tbtn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.trafficMode = btn.getAttribute('data-tmode');
      document.querySelectorAll('.d3d-tbtn').forEach(function (b) { b.classList.toggle('active', b === btn); });
      updateTrafficHUD();
    });
  });

  var toggleBuildingsBtn = document.getElementById('d3dToggleBuildings');
  if (toggleBuildingsBtn) {
    toggleBuildingsBtn.addEventListener('click', function () {
      state.showBuildings = !state.showBuildings;
      toggleBuildingsBtn.classList.toggle('active', state.showBuildings);
      if (map && state.mapReady) {
        var bVis = state.showBuildings ? 'visible' : 'none';
        if (map.getLayer('building-3d')) map.setLayoutProperty('building-3d', 'visibility', bVis);
        if (map.getLayer('outer-buildings-3d')) map.setLayoutProperty('outer-buildings-3d', 'visibility', bVis);
      }
    });
  }

  var toggleSeismicBtn = document.getElementById('d3dToggleSeismic');
  if (toggleSeismicBtn) {
    toggleSeismicBtn.addEventListener('click', function () {
      state.showSeismic = !state.showSeismic;
      toggleSeismicBtn.classList.toggle('active', state.showSeismic);
      if (map && state.mapReady && map.getLayer('seismic-zone-layer')) {
        map.setLayoutProperty('seismic-zone-layer', 'visibility', state.showSeismic ? 'visible' : 'none');
      }
    });
  }

  var toggleLabelsBtn = document.getElementById('d3dToggleLabels');
  if (toggleLabelsBtn) {
    toggleLabelsBtn.addEventListener('click', function () {
      state.showLabels = !state.showLabels;
      toggleLabelsBtn.classList.toggle('active', state.showLabels);
      applyYearToMap(state.year);
    });
  }

  var toggleAgentsBtn = document.getElementById('d3dToggleAgents');
  if (toggleAgentsBtn) {
    toggleAgentsBtn.addEventListener('click', function () {
      state.showAgents = !state.showAgents;
      toggleAgentsBtn.classList.toggle('active', state.showAgents);
      if (map) map.triggerRepaint();
    });
  }

  var toggleMetroBtn = document.getElementById('d3dToggleMetro');
  if (toggleMetroBtn) {
    toggleMetroBtn.addEventListener('click', function () {
      state.showMetro = !state.showMetro;
      toggleMetroBtn.classList.toggle('active', state.showMetro);
      applyYearToMap(state.year);
    });
  }

  var togglePopBtn = document.getElementById('d3dTogglePop');
  if (togglePopBtn) {
    togglePopBtn.addEventListener('click', function () {
      state.showPop = !state.showPop;
      togglePopBtn.classList.toggle('active', state.showPop);
      if (map && state.mapReady && map.getLayer('pop-density-heat')) {
        map.setLayoutProperty('pop-density-heat', 'visibility', state.showPop ? 'visible' : 'none');
      }
    });
  }

  var playTimer = null;
  function stopPlay() {
    state.playing = false;
    if (playTimer) clearInterval(playTimer);
    playTimer = null;
    if (playBtn) playBtn.textContent = '▶ Play 1930→2026';
  }

  if (playBtn) {
    playBtn.addEventListener('click', function () {
      if (state.playing) {
        stopPlay();
        return;
      }
      state.playing = true;
      playBtn.textContent = '❚❚ Pause';
      var cur = state.year >= 2026 ? 1930 : state.year;
      applyYearToMap(cur);
      playTimer = setInterval(function () {
        cur += 1;
        applyYearToMap(cur);
        if (cur >= 2026) stopPlay();
      }, 115);
    });
  }

  var orbitRaf = null;
  function stepOrbit() {
    if (!state.autoOrbit || !map) return;
    map.setBearing((map.getBearing() + 0.14) % 360);
    orbitRaf = requestAnimationFrame(stepOrbit);
  }
  if (orbitBtn) {
    orbitBtn.addEventListener('click', function () {
      state.autoOrbit = !state.autoOrbit;
      orbitBtn.classList.toggle('active', state.autoOrbit);
      if (state.autoOrbit) stepOrbit();
      else if (orbitRaf) cancelAnimationFrame(orbitRaf);
    });
  }

  /* Sync Blender Clay colors when user toggles Obsidian / Paper theme */
  if (typeof MutationObserver !== 'undefined') {
    new MutationObserver(function () {
      if (state.mapReady) applyRenderStyle(state.renderStyle);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  /* Lazy initialize when section comes near viewport */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) {
        io.disconnect();
        initMap();
      }
    }, { rootMargin: '400px' });
    io.observe(container);
  } else {
    initMap();
  }
})();
