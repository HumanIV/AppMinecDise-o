/**
 * denunciasService.js
 *
 * Capa de acceso a datos de denuncias.
 * Centraliza todas las operaciones CRUD sobre denunciasMinisterio.
 */

const STORAGE_KEY = 'denunciasMinisterio'

const DENUNCIAS_INICIALES = [
  {
    id: 'DEN-2401-00001',
    titulo: 'Tala ilegal en Parque Nacional El Ávila',
    tipo: 'deforestacion',
    descripcion:
      'Se observa tala indiscriminada de árboles en el sector norte del parque. Se estiman más de 50 árboles talados.',
    estado: 'pendiente',
    prioridad: 'alta',
    estadoUbicacion: 'Miranda',
    municipio: 'Municipio Sucre',
    ubicacion: 'Sector Los Venados, Parque Nacional El Ávila',
    latitud: '10.5412',
    longitud: '-66.8765',
    fecha: '2024-01-15',
    fechaIncidente: '2024-01-10',
    evidencia: ['foto1.jpg', 'video1.mp4'],
    reportante: { anonimo: true, email: 'anonimo@ejemplo.com' },
  },
  {
    id: 'DEN-2401-00002',
    titulo: 'Vertido de químicos en Río Guaire',
    tipo: 'contaminacion_agua',
    descripcion:
      'Se detectó vertido de líquidos químicos desde una fábrica textil. El agua presenta coloración anormal y olor fuerte.',
    estado: 'investigando',
    prioridad: 'alta',
    estadoUbicacion: 'Distrito Capital',
    municipio: 'Municipio Libertador',
    ubicacion: 'Cerca del Puente de la Concordia, Río Guaire',
    latitud: '10.4961',
    longitud: '-66.8983',
    fecha: '2024-01-12',
    fechaIncidente: '2024-01-10',
    evidencia: ['foto2.jpg', 'documento.pdf'],
    fechaInvestigacion: '2024-01-13',
    investigador: 'Carlos Rodríguez',
  },
  {
    id: 'DEN-2312-00045',
    titulo: 'Acumulación de basura en playa',
    tipo: 'residuos_solidos',
    descripcion:
      'Gran acumulación de desechos plásticos y orgánicos en la playa. Se estiman más de 2 toneladas de basura.',
    estado: 'asignada',
    prioridad: 'media',
    estadoUbicacion: 'Vargas',
    municipio: 'Municipio Vargas',
    ubicacion: 'Playa Camurí Chico',
    latitud: '10.6012',
    longitud: '-66.9321',
    fecha: '2023-12-20',
    fechaIncidente: '2023-12-18',
    evidencia: ['foto3.jpg', 'foto4.jpg', 'video2.mp4'],
    cuadrillaId: 'CUAD-003',
    fechaAsignacion: '2024-01-05',
    responsable: 'Pedro Sánchez',
  },
  {
    id: 'DEN-2311-00032',
    titulo: 'Tráfico de fauna silvestre',
    tipo: 'fauna_silvestre',
    descripcion: 'Se detectó venta ilegal de loros y guacamayas en mercado informal.',
    estado: 'en_proceso',
    prioridad: 'alta',
    estadoUbicacion: 'Zulia',
    municipio: 'Municipio Maracaibo',
    ubicacion: 'Mercado Las Pulgas',
    latitud: '10.6423',
    longitud: '-71.6124',
    fecha: '2023-11-25',
    fechaIncidente: '2023-11-20',
    evidencia: ['foto5.jpg'],
    cuadrillaId: 'CUAD-002',
    fechaAsignacion: '2023-11-30',
    responsable: 'José Martínez',
    progreso: 'Coordinación con autoridades ambientales',
  },
  {
    id: 'DEN-2310-00018',
    titulo: 'Contaminación por quema de basura',
    tipo: 'contaminacion_aire',
    descripcion:
      'Quema constante de basura en vertedero clandestino. Humo afecta a comunidad aledaña.',
    estado: 'resuelta',
    prioridad: 'media',
    estadoUbicacion: 'Carabobo',
    municipio: 'Municipio Valencia',
    ubicacion: 'Sector Los Guayos',
    latitud: '10.1830',
    longitud: '-68.0037',
    fecha: '2023-10-10',
    fechaIncidente: '2023-10-05',
    fechaResolucion: '2023-11-15',
    evidencia: ['foto6.jpg', 'foto7.jpg'],
    cuadrillaId: 'CUAD-004',
    responsable: 'Juan Pérez',
    solucion: 'Clausurado vertedero y multado a responsables',
  },
]

function _obtenerDatos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const datos = JSON.parse(raw)
      if (Array.isArray(datos) && datos.length > 0) return datos
    }
  } catch {
    // Corrupt data, use defaults
  }
  _guardarDatos(DENUNCIAS_INICIALES)
  return DENUNCIAS_INICIALES
}

function _guardarDatos(datos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(datos))
  } catch (e) {
    console.error('[denunciasService] Error guardando denuncias:', e)
  }
}

function obtenerDenuncias(filtros = {}) {
  try {
    let denuncias = _obtenerDatos()

    if (filtros.estado && filtros.estado !== 'todas') {
      denuncias = denuncias.filter((d) => d.estado === filtros.estado)
    }
    if (filtros.tipo && filtros.tipo !== 'todos') {
      denuncias = denuncias.filter((d) => d.tipo === filtros.tipo)
    }
    if (filtros.prioridad && filtros.prioridad !== 'todas') {
      denuncias = denuncias.filter((d) => d.prioridad === filtros.prioridad)
    }

    return {
      success: true,
      data: denuncias,
      total: denuncias.length,
      timestamp: new Date().toISOString(),
    }
  } catch (error) {
    console.error('[denunciasService] Error obteniendo denuncias:', error)
    return { success: false, error: 'No se pudieron cargar las denuncias', data: [] }
  }
}

function obtenerEstadisticas(filtros = {}) {
  try {
    const respuesta = obtenerDenuncias(filtros)
    const denuncias = respuesta.data

    const estadisticas = {
      total: denuncias.length,
      pendiente: denuncias.filter((d) => d.estado === 'pendiente').length,
      investigando: denuncias.filter((d) => d.estado === 'investigando').length,
      asignada: denuncias.filter((d) => d.estado === 'asignada').length,
      en_proceso: denuncias.filter((d) => d.estado === 'en_proceso').length,
      resuelta: denuncias.filter((d) => d.estado === 'resuelta').length,
      alta: denuncias.filter((d) => d.prioridad === 'alta').length,
      media: denuncias.filter((d) => d.prioridad === 'media').length,
      baja: denuncias.filter((d) => d.prioridad === 'baja').length,
      denunciasEsteMes: denuncias.filter((d) => {
        const fecha = new Date(d.fecha)
        const ahora = new Date()
        return fecha.getMonth() === ahora.getMonth() && fecha.getFullYear() === ahora.getFullYear()
      }).length,
    }

    return { success: true, data: estadisticas, timestamp: new Date().toISOString() }
  } catch (error) {
    console.error('[denunciasService] Error obteniendo estadísticas:', error)
    return { success: false, error: 'No se pudieron cargar las estadísticas', data: {} }
  }
}

function actualizarEstado(id, nuevoEstado) {
  try {
    const datos = _obtenerDatos()
    const index = datos.findIndex((d) => d.id === id)

    if (index === -1) {
      return { success: false, error: 'Denuncia no encontrada' }
    }

    datos[index].estado = nuevoEstado
    datos[index].fechaActualizacion = new Date().toISOString()

    if (nuevoEstado === 'resuelta') {
      datos[index].fechaResolucion = new Date().toISOString()
    }

    _guardarDatos(datos)

    return {
      success: true,
      data: datos[index],
      message: `Estado actualizado a: ${nuevoEstado}`,
    }
  } catch (error) {
    console.error('[denunciasService] Error actualizando estado:', error)
    return { success: false, error: 'No se pudo actualizar el estado' }
  }
}

function asignarDenuncia(id, cuadrillaId) {
  try {
    const datos = _obtenerDatos()
    const index = datos.findIndex((d) => d.id === id)

    if (index === -1) {
      return { success: false, error: 'Denuncia no encontrada' }
    }

    datos[index].cuadrillaId = cuadrillaId
    datos[index].estado = 'asignada'
    datos[index].fechaAsignacion = new Date().toISOString()

    _guardarDatos(datos)

    return {
      success: true,
      data: datos[index],
      message: `Denuncia asignada a cuadrilla ${cuadrillaId}`,
    }
  } catch (error) {
    console.error('[denunciasService] Error asignando denuncia:', error)
    return { success: false, error: 'No se pudo asignar la denuncia' }
  }
}

function generarReporte(filtros = {}) {
  try {
    const respuesta = obtenerDenuncias(filtros)
    const denuncias = respuesta.data

    const reporte = {
      metadata: {
        titulo: 'Reporte de Denuncias Ambientales',
        fechaGeneracion: new Date().toISOString(),
        filtrosAplicados: filtros,
        totalRegistros: denuncias.length,
      },
      datos: denuncias,
      resumen: generarResumenReporte(denuncias),
      recomendaciones: generarRecomendacionesReporte(denuncias),
    }

    return { success: true, data: reporte, message: 'Reporte generado exitosamente' }
  } catch (error) {
    console.error('[denunciasService] Error generando reporte:', error)
    return { success: false, error: 'No se pudo generar el reporte' }
  }
}

function obtenerCuadrillas() {
  try {
    const cuadrillas = [
      {
        id: 'CUAD-001',
        nombre: 'Cuadrilla Norte',
        zona: 'Zona Norte',
        responsables: ['Carlos Rodríguez', 'María González'],
        telefono: '+58 412-555-0101',
        capacidad: 5,
        especialidad: ['deforestacion', 'contaminacion_agua'],
        denunciasActivas: 3,
        disponible: true,
      },
      {
        id: 'CUAD-002',
        nombre: 'Cuadrilla Sur',
        zona: 'Zona Sur',
        responsables: ['José Martínez', 'Ana López'],
        telefono: '+58 414-555-0202',
        capacidad: 4,
        especialidad: ['fauna_silvestre', 'mineria_ilegal'],
        denunciasActivas: 2,
        disponible: true,
      },
      {
        id: 'CUAD-003',
        nombre: 'Cuadrilla Este',
        zona: 'Zona Este',
        responsables: ['Pedro Sánchez', 'Laura Ramírez'],
        telefono: '+58 424-555-0303',
        capacidad: 6,
        especialidad: ['urbanismo', 'residuos_solidos'],
        denunciasActivas: 1,
        disponible: true,
      },
      {
        id: 'CUAD-004',
        nombre: 'Cuadrilla Oeste',
        zona: 'Zona Oeste',
        responsables: ['Juan Pérez', 'Carmen Torres'],
        telefono: '+58 416-555-0404',
        capacidad: 5,
        especialidad: ['contaminacion_aire', 'otros'],
        denunciasActivas: 4,
        disponible: false,
      },
      {
        id: 'CUAD-005',
        nombre: 'Cuadrilla Central',
        zona: 'Zona Central',
        responsables: ['Luis García', 'Sofía Mendoza'],
        telefono: '+58 412-555-0505',
        capacidad: 7,
        especialidad: ['todos'],
        denunciasActivas: 5,
        disponible: true,
      },
    ]

    return { success: true, data: cuadrillas, total: cuadrillas.length }
  } catch (error) {
    console.error('[denunciasService] Error obteniendo cuadrillas:', error)
    return { success: false, error: 'No se pudieron cargar las cuadrillas', data: [] }
  }
}

function obtenerNotificaciones() {
  try {
    const notificaciones = [
      {
        id: 1,
        tipo: 'nueva_denuncia',
        mensaje: 'Nueva denuncia de deforestación en Amazonas',
        fecha: '2024-01-15T10:30:00Z',
        leida: false,
        prioridad: 'alta',
      },
      {
        id: 2,
        tipo: 'estado_cambiado',
        mensaje: 'Denuncia #DEN-2401-00002 cambiada a "En investigación"',
        fecha: '2024-01-14T15:45:00Z',
        leida: true,
        prioridad: 'media',
      },
      {
        id: 3,
        tipo: 'asignacion',
        mensaje: 'Se te ha asignado una nueva denuncia en Carabobo',
        fecha: '2024-01-13T09:15:00Z',
        leida: true,
        prioridad: 'media',
      },
      {
        id: 4,
        tipo: 'recordatorio',
        mensaje: '3 denuncias pendientes requieren atención urgente',
        fecha: '2024-01-12T16:20:00Z',
        leida: false,
        prioridad: 'alta',
      },
    ]

    return {
      success: true,
      data: notificaciones,
      totalNoLeidas: notificaciones.filter((n) => !n.leida).length,
    }
  } catch (error) {
    console.error('[denunciasService] Error obteniendo notificaciones:', error)
    return { success: false, error: 'No se pudieron cargar las notificaciones', data: [] }
  }
}

function generarResumenReporte(denuncias) {
  const total = denuncias.length
  const resueltas = denuncias.filter((d) => d.estado === 'resuelta').length
  const pendientes = denuncias.filter((d) => d.estado === 'pendiente').length

  const denunciasResueltas = denuncias.filter(
    (d) => d.estado === 'resuelta' && d.fechaResolucion,
  )
  const tiempoPromedio =
    denunciasResueltas.length > 0
      ? denunciasResueltas.reduce((sum, d) => {
          const inicio = new Date(d.fecha)
          const fin = new Date(d.fechaResolucion)
          return sum + (fin - inicio)
        }, 0) /
        denunciasResueltas.length /
        (1000 * 60 * 60 * 24)
      : 0

  return {
    total,
    resueltas,
    pendientes,
    tiempoPromedioResolucion: Math.round(tiempoPromedio),
    eficiencia: total > 0 ? Math.round((resueltas / total) * 100) : 0,
  }
}

function generarRecomendacionesReporte(denuncias) {
  const recomendaciones = []

  const pendientesAltas = denuncias.filter(
    (d) => d.estado === 'pendiente' && d.prioridad === 'alta',
  ).length

  if (pendientesAltas > 5) {
    recomendaciones.push('Asignar más recursos a denuncias de alta prioridad pendientes')
  }

  const resumen = generarResumenReporte(denuncias)
  const tiempoPromedio = resumen.tiempoPromedioResolucion
  if (tiempoPromedio > 30) {
    recomendaciones.push('Optimizar procesos para reducir tiempos de respuesta')
  }

  const denunciasSinUbicacion = denuncias.filter(
    (d) => !d.latitud || !d.longitud,
  ).length
  if (denunciasSinUbicacion > 0) {
    recomendaciones.push(
      `Solicitar ubicación precisa para ${denunciasSinUbicacion} denuncias`,
    )
  }

  return recomendaciones.length > 0
    ? recomendaciones
    : ['Situación bajo control. Mantener estrategias actuales.']
}

export const denunciasService = {
  obtenerDenuncias,
  obtenerEstadisticas,
  actualizarEstado,
  asignarDenuncia,
  generarReporte,
  obtenerCuadrillas,
  obtenerNotificaciones,
}

export default denunciasService
