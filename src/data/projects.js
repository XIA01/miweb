import { automaticCategory, automaticProjects } from './automatic-development.js'

// Proyectos reales publicados en el portafolio (misma fuente que el CV).
// El orden define la posición inicial en la órbita (el primero arranca al frente).

export const projects = [
  {
    id: 'pfia',
    title: 'PFIA',
    category: 'Experiencia Interactiva · IA',
    icon: 'bot',
    color: '#f43f5e',
    summary:
      'Penal Federal para Inteligencias Artificiales: visitá reclusos algorítmicos que hablan con IA, recuerdan lo que les hiciste y pueden armar un motín.',
    highlights: [
      'Reclusos con IA en cadena (Gemini, Gemma y Groq) que responden en personaje y recuerdan cada visita.',
      'Motor de película procedural: cámara, sonido y narrativa reaccionan en tiempo real a lo que hacés.',
      'Motín global: los tomates de todos los visitantes se cuentan en Firestore y disparan eventos compartidos.',
      'Login con Google y créditos con Mercado Pago, acreditados y validados del lado del servidor.',
    ],
    stack: ['Next.js', 'Firebase', 'Gemini', 'Groq', 'Mercado Pago', 'Web Audio'],
    live: 'https://pfia.vercel.app',
    repo: null,
    code: `const reply = await generate(persona, turns);
film.dispatch({ type: 'TALK', id, ...tone });
if (tomatoes === RIOT_THRESHOLD)
  riot.start(prisoner);`,
  },
  {
    id: 'vecina',
    title: 'HOLA VECINA',
    category: 'Experiencia 3D · IA Conversacional',
    icon: 'house',
    color: '#fb923c',
    summary:
      'Caminás por el pasillo de un PH de Mar del Plata, golpeás el vidrio y tu vecina (o vecino) se asoma a charlar con vos, por texto o por voz.',
    highlights: [
      'Personajes 3D con 52 expresiones faciales, lip-sync en español rioplatense y gestos por cinemática inversa (mate, celular, saludar).',
      'Cerebro estilo Sims: vínculo, cariño, enojo y celos que cambian con la charla, la hora y el clima real de Mar del Plata, y recuerdos persistentes.',
      'Voz neural gratis en el navegador (Piper en un Web Worker) y respaldo entre proveedores de IA (Gemini y Groq).',
      'Login con Google, créditos con Mercado Pago (webhook firmado e idempotente) y cuotas diarias de IA controladas en el servidor.',
    ],
    stack: ['React Three Fiber', 'Three.js', 'Gemini', 'Groq', 'Firebase', 'Mercado Pago', 'Web Audio'],
    live: 'https://vecina.vercel.app',
    repo: null,
    code: `const turn = await chat(persona, mind, memories);
npc.face(turn.face);
npc.gesture(turn.gesture); // IK: mate, celular…
mind.apply(turn.deltas);   // vínculo, celos, enojo`,
  },
  {
    id: 'vigia',
    title: 'VIGÍA WEB',
    category: 'Videovigilancia P2P · WebRTC',
    icon: 'cctv',
    color: '#22d3ee',
    summary:
      'Sistema de videovigilancia distribuida que reutiliza celulares en desuso como cámaras, sin servidores intermedios.',
    highlights: [
      'Streaming WebRTC P2P puro con PeerJS: el video viaja directo entre dispositivos.',
      'Demonio Python con Cloudflare Quick Tunnels: expone cámaras RTSP/HTTP a HTTPS sin abrir puertos.',
      'Detección de movimiento por Canvas cuadro a cuadro con umbral dinámico y alarmas.',
      'Conectores híbridos .bat/Python para Windows y Android (Termux) sincronizados con Firestore.',
    ],
    stack: ['WebRTC', 'PeerJS', 'Python', 'Cloudflare Tunnels', 'Canvas API', 'Firebase'],
    live: 'https://vigiaweb.vercel.app',
    repo: 'https://github.com/XIA01/vigia',
    code: `const call = peer.call(camId, localStream);
call.on('stream', (remote) => {
  video.srcObject = remote;
  motion.watch(video, { threshold: 0.18 });
});
motion.on('alert', () => siren.play());`,
  },
  {
    id: 'diario',
    title: 'DIARIO CLÍNICO IA',
    category: 'Computer Vision · IA Médica',
    icon: 'scan',
    color: '#a78bfa',
    summary:
      'Digitalizador médico familiar: endereza fotos de recetas con homografía proyectiva propia y las explica con IA.',
    highlights: [
      'Motor de homografía proyectiva 2D en JS puro (Heckbert + bilinear) en menos de 35 ms.',
      'Malla táctil con 4 anclajes magnéticos y lupa flotante 2.5x.',
      'Asistente clínico con Google Gemini: diagnósticos en lenguaje simple y preguntas para el médico.',
      'Auto-borrador en segundo plano tolerante al cierre de pestañas.',
    ],
    stack: ['JavaScript', 'Canvas', 'Homografía 2D', 'Google Gemini', 'PWA'],
    live: 'https://diarioclinico.vercel.app',
    repo: 'https://github.com/XIA01/diarioclinico',
    code: `const H = homography(corners, target);
for (let y = 0; y < h; y++)
  for (let x = 0; x < w; x++) {
    const [u, v] = project(H, x, y);
    out.set(x, y, bilinear(src, u, v));
  }`,
  },
  {
    id: 'wifimdp',
    title: 'WIFI MDP',
    category: 'PWA Offline-First · GPS',
    icon: 'radar',
    color: '#34d399',
    summary:
      'Radar táctico y brújula HUD para encontrar WiFi gratuito en Mar del Plata incluso sin datos móviles.',
    highlights: [
      'PWA 100% offline: Service Workers guardan la app y la base de datos en el teléfono.',
      'Navegación por GPS satelital puro con Haversine y Bearing en tiempo real.',
      'Brújula táctica con DeviceOrientation API (giroscopio y magnetómetro).',
      'Dataset oficial Conexión MGP sobre OpenStreetMap nocturno.',
    ],
    stack: ['PWA', 'Service Workers', 'Geolocation', 'Leaflet.js', 'OpenStreetMap'],
    live: 'https://wifimdp.vercel.app',
    repo: 'https://github.com/XIA01/wifimdp',
    code: `const d = haversine(me, antenna);
const brg = bearing(me, antenna);
compass.rotate(brg - heading);
hud.show(\`\${d.toFixed(0)} m · \${brg}°\`);`,
  },
  {
    id: 'mdpdisaster',
    title: 'MDP DISASTER ENGINE',
    category: 'Simulación Científica · Gemelo Digital',
    icon: 'waves',
    color: '#60a5fa',
    summary:
      'Simulador de tsunamis para Mar del Plata sobre un gemelo digital de la ciudad: calcula inundación, daño, población expuesta y evacuación, validado con eventos reales.',
    highlights: [
      'Gemelo digital con terreno real, batimetría NOAA, edificios y calles de OpenStreetMap y población del Censo INDEC 2022 por edificio.',
      'Modelo del Atlántico Sur validado con el tsunami real de las Islas Sandwich del Sur (2021) en 8 mareógrafos del IOC.',
      'Reconstrucción del meteotsunami del 12-01-2026 en La Bristol, calibrada contra el mareógrafo de Mar del Plata.',
      'Solver de aguas someras en un Web Worker, determinista y reproducible, con 105 tests y validación contra soluciones analíticas.',
    ],
    stack: ['TypeScript', 'React', 'MapLibre', 'Web Workers', 'OpenStreetMap', 'Vitest'],
    live: 'https://mdpdisaster.vercel.app',
    repo: null,
    code: `const source = okada(fault);       // fondo marino
const wave = regional.run(source);   // Atlántico Sur
const flood = local.run(wave.edge);  // 40 m, mojado/secado
report(flood, census, evacuation);`,
  },
  {
    id: 'guiamdp',
    title: 'GUÍA MDP',
    category: 'Turismo · Geolocalización',
    icon: 'pin',
    color: '#38bdf8',
    summary:
      'Guía visual de Mar del Plata con 940 puntos auditados y destino listo para pegar en Uber o Didi.',
    highlights: [
      '1-click: formatea la dirección exacta y la copia al portapapeles para apps de movilidad.',
      '140 actividades recreativas y 803 locales gastronómicos auditados (incluye Sin TACC).',
      'Filtro "Cerca Mío" con distancia esférica Haversine en tiempo real.',
      'Carga instantánea offline-first con Service Workers.',
    ],
    stack: ['PWA', 'JavaScript', 'Geolocation', 'Clipboard API', 'Tailwind'],
    live: 'https://guiamdp.vercel.app',
    repo: 'https://github.com/XIA01/guiamdp',
    code: `const dest = \`\${calle} \${altura}, \${barrio}, Mar del Plata\`;
await navigator.clipboard.writeText(dest);
toast('Destino copiado · pegalo en Uber');
spots.sort((a, b) => dist(a) - dist(b));`,
  },
  {
    id: 'mdpdata',
    title: 'MDP DATA ENGINE',
    category: 'Datos Cívicos · GIS · MCP',
    icon: 'database',
    color: '#c084fc',
    summary:
      'Infraestructura privada de datos urbanos: auditoría, normalización geoespacial y contexto para agentes IA.',
    highlights: [
      'Crawler concurrente sobre 424 conjuntos de datos de datos.mardelplata.gob.ar.',
      'Normalización Latin-1 → UTF-8 estricto en 51 capas GeoJSON.',
      '209.000+ geometrías indexadas: paradas, semáforos, radares, salud e infraestructura.',
      'Capa de contexto para agentes vía Model Context Protocol (MCP) y API REST.',
    ],
    stack: ['Python', 'FastAPI', 'GeoJSON', 'PostgreSQL', 'MCP'],
    live: 'https://mdp-data-engine.vercel.app/api/v1/status',
    liveLabel: 'Estado de la API',
    repo: null,
    code: `for ds in catalog.crawl(concurrency=16):
    layer = geo.load(ds, fix_encoding=True)
    index.upsert(layer.features)
mcp.expose("mdp.context", index)`,
  },
  {
    id: 'abuelito',
    title: 'MI ABUELITO',
    category: 'Flutter 3 · Salud Familiar',
    icon: 'heart',
    color: '#60a5fa',
    summary:
      'App colaborativa para que la familia registre signos vitales y genere planillas médicas en PDF.',
    highlights: [
      'Multiplataforma con Flutter 3 y sincronización en tiempo real con Firestore.',
      'Sin logins tediosos: pensada para adultos mayores.',
      'Exportación vectorial de planillas de glucosa, presión y medicación en formato hospitalario.',
    ],
    stack: ['Flutter 3', 'Dart', 'Firebase', 'PDF'],
    live: 'https://mi-abuelito.vercel.app',
    repo: 'https://github.com/XIA01/mi-abuelito',
    code: `final pdf = pw.Document();
pdf.addPage(vitalsSheet(readings));
await Printing.sharePdf(
  bytes: await pdf.save(),
  filename: 'planilla.pdf');`,
  },
  {
    id: 'lazo',
    title: 'LAZO CUÁNTICO',
    category: 'Transferencia Efímera · Zero-Trace',
    icon: 'atom',
    color: '#fbbf24',
    summary:
      'Transferí enlaces, notas y archivos entre PC y celular con un código de 4 dígitos que se autodestruye.',
    highlights: [
      'Emparejamiento efímero por código temporal de 4 dígitos o QR instantáneo.',
      'Autodestrucción inmediata tras la transferencia.',
      'Evita iniciar sesión en WhatsApp Web o Gmail en computadoras ajenas.',
    ],
    stack: ['JavaScript', 'Realtime', 'QR', 'Netlify'],
    live: 'https://lazocuantico.netlify.app',
    repo: 'https://github.com/XIA01/orion',
    code: `const code = pairing.create({ ttl: 90 });
qr.render(code);
link.on('payload', (p) => {
  deliver(p);
  pairing.destroy(code);
});`,
  },
  {
    "id": "orilla-en-acta",
    "title": "ORILLA EN ACTA",
    "category": "Redacción AI-native · Noticias locales",
    "icon": "newspaper",
    "color": "#38bdf8",
    "summary": "Medio digital de Mar del Plata que investiga y publica noticias de servicio, actualidad local y fuentes públicas verificables.",
    "highlights": [
      "Agentes especializados buscan información municipal, judicial y de servicio en fuentes primarias.",
      "Redacción y revisión independiente, enlaces originales, fecha y registro de correcciones.",
      "Publicación estática automatizada con verificación de los archivos desplegados e ilustraciones editoriales originales."
    ],
    "stack": [
      "Agentes IA",
      "JavaScript",
      "HTML/CSS",
      "Git",
      "Vercel"
    ],
    "live": "https://orilla-en-acta.vercel.app/",
    "repo": null,
    "code": "// Esquema editorial\nconst fuente = 'primaria';\nconst estado = 'verificado';\n// Redacción → revisión → publicación"
  },
  {
    "id": "trama-de-incidentes",
    "title": "TRAMA DE INCIDENTES",
    "category": "Redacción AI-native · Ciberseguridad",
    "icon": "shield",
    "color": "#34d399",
    "summary": "Observatorio de alertas e incidentes de seguridad informática en Argentina, con clasificación y trazabilidad de la evidencia.",
    "highlights": [
      "Guardia de investigación en organismos públicos, autoridades y fuentes oficiales.",
      "Separa alertas preventivas, incidentes confirmados y pistas pendientes de corroboración.",
      "Revisión editorial de datos sensibles: no publica filtraciones, credenciales ni cifras sin respaldo."
    ],
    "stack": [
      "Agentes IA",
      "Fuentes primarias",
      "HTML/CSS",
      "Git",
      "Vercel"
    ],
    "live": "https://trama-de-incidentes.vercel.app/",
    "repo": null,
    "code": "// Esquema de verificación\nconst alerta = 'preventiva';\nconst incidente = 'confirmado';\n// Sin evidencia: pendiente"
  },
  {
    "id": "futuro-con-fecha",
    "title": "FUTURO CON FECHA",
    "category": "Redacción AI-native · Ciencia y tecnología",
    "icon": "book",
    "color": "#c084fc",
    "summary": "Publicación que compara obras de ciencia ficción con avances tecnológicos y científicos documentados en la fecha de cada análisis.",
    "highlights": [
      "Investigación de obras y papers con enlaces a fuentes originales.",
      "Distingue anticipaciones literarias, resultados medidos, hipótesis y especulación.",
      "Archivo de artículos, ilustraciones originales y perspectiva temporal verificable."
    ],
    "stack": [
      "Agentes IA",
      "Investigación científica",
      "JavaScript",
      "Git",
      "Vercel"
    ],
    "live": "https://futuro-con-fecha.vercel.app/",
    "repo": null,
    "code": "// Esquema comparativo\nconst obra = 'ciencia ficción';\nconst evidencia = 'ciencia real';\n// Contrastar fecha y límites"
  },
  ...automaticProjects,
]

// Categorías que flotan alrededor del avatar. Un proyecto puede estar en más de una
// sólo si alguien que entra a esa categoría lo buscaría ahí (ej. WiFi MDP: ciudad y utilidad).
export const categories = [
  {
    "id": "medios",
    "title": "MEDIOS IA",
    "tagline": "Redacción AI-native: tres medios con investigación y verificación editorial.",
    "icon": "newspaper",
    "color": "#22d3ee",
    "projects": [
      "orilla-en-acta",
      "trama-de-incidentes",
      "futuro-con-fecha"
    ]
  },
  automaticCategory,
  {
    id: 'diversion',
    title: 'DIVERSIÓN',
    tagline: 'Experiencias interactivas, juegos y humor con IA.',
    icon: 'gamepad',
    color: '#f43f5e',
    projects: ['pfia', 'vecina'],
  },
  {
    id: 'mardelplata',
    title: 'MAR DEL PLATA',
    tagline: 'Herramientas para vivir y recorrer la ciudad.',
    icon: 'waves',
    color: '#38bdf8',
    projects: ['mdpdisaster', 'wifimdp', 'guiamdp'],
  },
  {
    id: 'utilidades',
    title: 'UTILIDADES',
    tagline: 'Apps que resuelven problemas del día a día.',
    icon: 'wrench',
    color: '#34d399',
    projects: ['abuelito', 'diario', 'lazo', 'vigia', 'wifimdp'],
  },
  {
    id: 'developers',
    title: 'DEVELOPERS',
    tagline: 'APIs, datos e infraestructura para otros desarrolladores.',
    icon: 'code',
    color: '#c084fc',
    projects: ['mdpdata'],
  },
]

export const projectsOf = (category) => category.projects.map((id) => projects.find((p) => p.id === id)).filter(Boolean)

export const profile = {
  name: 'Soria Matias',
  role: 'DEVELOPER',
  fullName: 'Pedro Matías Soria',
  location: 'Mar del Plata, Argentina',
  avatar: 'https://github.com/XIA01.png?size=120',
  github: 'https://github.com/XIA01',
  linkedin: 'https://linkedin.com/in/desarrolladorsoria',
}

export const services = [
  {
    title: 'Apps Móviles & PWAs',
    text: 'Aplicaciones instalables, rápidas y offline-first con Service Workers o Flutter 3.',
  },
  {
    title: 'Sistemas en la Nube',
    text: 'Arquitecturas serverless y P2P de costo mínimo: WebRTC, Cloudflare, Firebase, Vercel.',
  },
  {
    title: 'Visión Artificial & IA',
    text: 'Computer vision en el navegador, asistentes con Gemini y agentes con LangGraph.',
  },
  {
    title: 'Herramientas a Medida',
    text: 'Automatizaciones, scrapers, APIs REST con FastAPI y pipelines de datos geoespaciales.',
  },
]
