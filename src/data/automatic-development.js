// Fichas públicas del desarrollo automático. No incluir rutas locales, repos privados ni datos de clientes.
// Una aplicación sólo recibe enlace cuando tiene una publicación HTTPS y una verificación documentada.
export const automaticWorkflow = 'Identificar oportunidades y estudiar literatura técnica; diseñar y construir la solución; probarla y revisarla; publicar únicamente resultados verificados y dar a conocer las aplicaciones terminadas.'

const inDevelopment = 'En desarrollo'
const published = 'Publicado y verificado'

export function toAutomaticProject(record) {
  const { release, ...project } = record
  if (!release) {
    return {
      ...project,
      status: inDevelopment,
      live: null,
      repo: null,
      workflow: automaticWorkflow,
    }
  }

  const { url, verifiedOn, verification } = release
  const link = new URL(url)
  const hostname = link.hostname.replace(/\.+$/, '')
  const date = new Date(verifiedOn + 'T00:00:00Z')
  if (
    link.protocol !== 'https:' || link.username || link.password ||
    !hostname.includes('.') || /(?:^|\.)(?:local|localhost|internal)$/.test(hostname) ||
    /^(?:\d+\.){3}\d+$/.test(hostname) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(verifiedOn) ||
    !Number.isFinite(date.valueOf()) || date.toISOString().slice(0, 10) !== verifiedOn ||
    typeof verification !== 'string' || !verification.trim()
  ) {
    throw new Error('Una publicación necesita URL HTTPS, fecha y verificación pública.')
  }
  return {
    ...project,
    status: published,
    live: link.href,
    liveLabel: 'Abrir aplicación',
    repo: null,
    workflow: automaticWorkflow,
    release: { verifiedOn, verification },
  }
}

const records = [
  {
    id: 'auto-genesis',
    title: 'GENESIS',
    category: 'Desarrollo automático · Simulación',
    icon: 'atom',
    color: '#a78bfa',
    summary: 'Entorno experimental para explorar universos con reglas modificables y estudiar cómo evolucionan sus estados.',
    highlights: [
      'Objetivo: llevar los prototipos a una herramienta reproducible para experimentar con leyes dinámicas.',
      'Trabajo actual: controles deterministas para guardar, restaurar y reproducir estados.',
      'Pendiente: compilación y validación integral de la aplicación antes de publicar una demo.',
    ],
    stack: ['Zig', 'Simulación', 'Validación reproducible'],
    code: '// Plan de trabajo\n// Reglas y estados\n// Guardar / restaurar\n// Validar reproducción',
    release: null,
  },
  {
    id: 'auto-cerejax',
    title: 'CereJAX',
    category: 'Desarrollo automático · Computación científica',
    icon: 'atom',
    color: '#38bdf8',
    summary: 'Proyecto de organismo virtual que explora la integración de fisiología y control sensoriomotor mediante modelos computacionales.',
    highlights: [
      'Objetivo: estudiar respuestas sensoriomotoras medibles dentro de un organismo simulado.',
      'Trabajo actual: revisar la reproducibilidad del circuito central con entradas controladas.',
      'Pendiente: validar el comportamiento integrado del organismo. No se presenta como un sistema biológico validado.',
    ],
    stack: ['Modelado computacional', 'Fisiología', 'Simulación científica'],
    code: '// Plan de trabajo\n// Sensores y circuito\n// Simulación\n// Validación causal',
    release: null,
  },
  {
    id: 'auto-visionlab',
    title: 'VisionLab',
    category: 'Desarrollo automático · Visión artificial',
    icon: 'scan',
    color: '#34d399',
    summary: 'Laboratorio de visión artificial orientado a representar cambios, contornos y manos en escenas visuales.',
    highlights: [
      'Objetivo: desarrollar una herramienta interactiva de análisis visual y superposición de información.',
      'Trabajo actual: comprobar latencia, colas de procesamiento y comportamiento de respaldo con datos sintéticos.',
      'Pendiente: pruebas de escena real y experiencia de usuario. No se presenta como reconocimiento de identidad.',
    ],
    stack: ['Visión artificial', 'Procesamiento de imágenes', 'Pruebas CPU'],
    code: '// Plan de trabajo\n// Cuadros de entrada\n// Procesar y anotar\n// Validar latencia',
    release: null,
  },
]

export const automaticProjects = records.map(toAutomaticProject)

export const automaticCategory = {
  id: 'automatic-development',
  title: 'DESARROLLO AUTOMÁTICO',
  tagline: 'Oportunidades y papers → desarrollo → pruebas → publicación de soluciones verificadas.',
  icon: 'code',
  color: '#a78bfa',
  projects: automaticProjects.map((project) => project.id),
}
