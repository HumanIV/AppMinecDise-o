/**
 * permisosService.js
 *
 * Capa de acceso a datos de permisos.
 * Centraliza todas las operaciones CRUD sobre permisosMinisterio.
 */

const STORAGE_KEY = 'permisosMinisterio'

const PERMISOS_INICIALES = [
  {
    id: 'PERM-2401-0001',
    tipo: 'forestal',
    subTipo: 'Aprovechamiento forestal',
    estado: 'pendiente',
    prioridad: 'alta',
    solicitante: 'Empresa Maderera C.A.',
    ruc: 'J-12345678-9',
    estadoUbicacion: 'Miranda',
    municipio: 'Municipio Sucre',
    ubicacion: 'Sector Los Venados',
    fechaSolicitud: '2024-01-15',
    fechaVencimiento: '2024-07-15',
    documentos: ['estudio_impacto.pdf', 'plan_manejo.pdf'],
    superficie: '50 hectáreas',
    actividad: 'Extracción maderera',
    revisorAsignado: null,
    observaciones: 'Requiere revisión técnica especializada',
  },
  {
    id: 'PERM-2401-0002',
    tipo: 'hidrico',
    subTipo: 'Vertimiento controlado',
    estado: 'revision',
    prioridad: 'media',
    solicitante: 'Industrias Químicas S.A.',
    ruc: 'J-98765432-1',
    estadoUbicacion: 'Carabobo',
    municipio: 'Municipio Valencia',
    ubicacion: 'Zona Industrial Norte',
    fechaSolicitud: '2024-01-10',
    fechaVencimiento: '2024-12-10',
    documentos: ['analisis_agua.pdf', 'permiso_municipal.pdf', 'estudio_impacto.pdf'],
    caudal: '500 m³/día',
    actividad: 'Vertimiento de efluentes',
    revisorAsignado: 'TEC-002',
    fechaRevision: '2024-01-12',
    observaciones: 'En proceso de evaluación técnica',
  },
  {
    id: 'PERM-2312-0045',
    tipo: 'residuos',
    subTipo: 'Manejo de residuos peligrosos',
    estado: 'aprobado',
    prioridad: 'alta',
    solicitante: 'Hospital Central',
    ruc: 'J-45678912-3',
    estadoUbicacion: 'Distrito Capital',
    municipio: 'Municipio Libertador',
    ubicacion: 'Av. San Martín',
    fechaSolicitud: '2023-12-20',
    fechaAprobacion: '2024-01-05',
    fechaVencimiento: '2024-12-20',
    documentos: ['plan_manejo_residuos.pdf', 'certificado_ambiental.pdf'],
    tipoResiduos: 'Biológico-peligrosos',
    actividad: 'Tratamiento y disposición final',
    revisorAsignado: 'TEC-003',
    responsable: 'Dr. Luis García',
    condiciones: ['Mensualmente reportar volúmenes', 'Capacitación anual al personal'],
  },
  {
    id: 'PERM-2311-0032',
    tipo: 'emisiones',
    subTipo: 'Emisiones atmosféricas',
    estado: 'rechazado',
    prioridad: 'media',
    solicitante: 'Termoeléctrica del Centro',
    ruc: 'J-32165498-7',
    estadoUbicacion: 'Aragua',
    municipio: 'Municipio Girardot',
    ubicacion: 'Zona Industrial La Victoria',
    fechaSolicitud: '2023-11-25',
    fechaRechazo: '2023-12-15',
    documentos: ['estudio_emisiones.pdf'],
    fuente: 'Caldera principal',
    actividad: 'Generación eléctrica',
    revisorAsignado: 'TEC-004',
    motivoRechazo: 'Niveles de emisión superan límites permitidos',
    recomendaciones: ['Instalar sistemas de filtrado', 'Presentar nuevo estudio'],
  },
  {
    id: 'PERM-2310-0018',
    tipo: 'construccion',
    subTipo: 'Obra en zona protegida',
    estado: 'vencido',
    prioridad: 'baja',
    solicitante: 'Constructora Andina C.A.',
    ruc: 'J-78912345-6',
    estadoUbicacion: 'Mérida',
    municipio: 'Municipio Libertador',
    ubicacion: 'Sierra Nevada',
    fechaSolicitud: '2023-10-10',
    fechaAprobacion: '2023-10-25',
    fechaVencimiento: '2023-12-31',
    documentos: ['estudio_impacto_ambiental.pdf', 'planos.pdf', 'cronograma.pdf'],
    superficie: '2 hectáreas',
    actividad: 'Construcción de centro turístico',
    revisorAsignado: 'TEC-005',
    responsable: 'Ing. Carlos Mendoza',
    observaciones: 'Permiso no renovado a tiempo',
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
  _guardarDatos(PERMISOS_INICIALES)
  return PERMISOS_INICIALES
}

function _guardarDatos(datos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(datos))
  } catch (e) {
    console.error('[permisosService] Error guardando permisos:', e)
  }
}

function obtenerPermisos(filtros = {}) {
  try {
    let permisos = _obtenerDatos()

    if (filtros.estado && filtros.estado !== 'todos') {
      permisos = permisos.filter((p) => p.estado === filtros.estado)
    }
    if (filtros.tipo && filtros.tipo !== 'todos') {
      permisos = permisos.filter((p) => p.tipo === filtros.tipo)
    }
    if (filtros.subTipo) {
      permisos = permisos.filter((p) => p.subTipo === filtros.subTipo)
    }
    if (filtros.solicitante) {
      permisos = permisos.filter((p) =>
        p.solicitante.toLowerCase().includes(filtros.solicitante.toLowerCase()),
      )
    }
    if (filtros.ruc) {
      permisos = permisos.filter((p) => p.ruc.includes(filtros.ruc))
    }
    if (filtros.municipio) {
      permisos = permisos.filter((p) =>
        p.municipio.toLowerCase().includes(filtros.municipio.toLowerCase()),
      )
    }
    if (filtros.estadoUbicacion) {
      permisos = permisos.filter((p) =>
        p.estadoUbicacion.toLowerCase().includes(filtros.estadoUbicacion.toLowerCase()),
      )
    }
    if (filtros.fechaDesde) {
      permisos = permisos.filter((p) => new Date(p.fechaSolicitud) >= new Date(filtros.fechaDesde))
    }
    if (filtros.fechaHasta) {
      permisos = permisos.filter((p) => new Date(p.fechaSolicitud) <= new Date(filtros.fechaHasta))
    }
    if (filtros.documentacionCompleta === 'si') {
      permisos = permisos.filter((p) => p.documentos && p.documentos.length >= 3)
    } else if (filtros.documentacionCompleta === 'no') {
      permisos = permisos.filter((p) => !p.documentos || p.documentos.length < 3)
    }

    return {
      success: true,
      data: permisos,
      total: permisos.length,
      timestamp: new Date().toISOString(),
    }
  } catch (error) {
    console.error('[permisosService] Error obteniendo permisos:', error)
    return { success: false, error: 'No se pudieron cargar los permisos', data: [] }
  }
}

function obtenerEstadisticas(filtros = {}) {
  try {
    const respuesta = obtenerPermisos(filtros)
    const permisos = respuesta.data

    const estadisticas = {
      total: permisos.length,
      pendientes: permisos.filter((p) => p.estado === 'pendiente').length,
      revision: permisos.filter((p) => p.estado === 'revision').length,
      aprobados: permisos.filter((p) => p.estado === 'aprobado').length,
      rechazados: permisos.filter((p) => p.estado === 'rechazado').length,
      vencidos: permisos.filter((p) => p.estado === 'vencido').length,
      forestal: permisos.filter((p) => p.tipo === 'forestal').length,
      hidrico: permisos.filter((p) => p.tipo === 'hidrico').length,
      residuos: permisos.filter((p) => p.tipo === 'residuos').length,
      emisiones: permisos.filter((p) => p.tipo === 'emisiones').length,
      construccion: permisos.filter((p) => p.tipo === 'construccion').length,
      completos: permisos.filter((p) => p.documentos && p.documentos.length >= 3).length,
    }

    return { success: true, data: estadisticas, timestamp: new Date().toISOString() }
  } catch (error) {
    console.error('[permisosService] Error obteniendo estadísticas:', error)
    return { success: false, error: 'No se pudieron cargar las estadísticas', data: {} }
  }
}

function actualizarEstado(id, nuevoEstado) {
  try {
    const datos = _obtenerDatos()
    const index = datos.findIndex((p) => p.id === id)

    if (index === -1) {
      return { success: false, error: 'Permiso no encontrado' }
    }

    const estadoAnterior = datos[index].estado
    datos[index].estado = nuevoEstado
    datos[index].fechaActualizacion = new Date().toISOString()

    if (nuevoEstado === 'aprobado') {
      datos[index].fechaAprobacion = new Date().toISOString().split('T')[0]
    }
    if (nuevoEstado === 'rechazado') {
      datos[index].fechaRechazo = new Date().toISOString().split('T')[0]
    }

    _guardarDatos(datos)

    return {
      success: true,
      data: datos[index],
      message: `Estado actualizado a: ${nuevoEstado}`,
      estadoAnterior,
    }
  } catch (error) {
    console.error('[permisosService] Error actualizando estado:', error)
    return { success: false, error: 'No se pudo actualizar el estado' }
  }
}

function asignarRevisor(id, revisorId) {
  try {
    const datos = _obtenerDatos()
    const index = datos.findIndex((p) => p.id === id)

    if (index === -1) {
      return { success: false, error: 'Permiso no encontrado' }
    }

    datos[index].revisorAsignado = revisorId
    datos[index].estado = 'revision'
    datos[index].fechaAsignacion = new Date().toISOString().split('T')[0]

    _guardarDatos(datos)

    return {
      success: true,
      data: datos[index],
      message: `Permiso asignado al revisor ${revisorId}`,
    }
  } catch (error) {
    console.error('[permisosService] Error asignando revisor:', error)
    return { success: false, error: 'No se pudo asignar el permiso' }
  }
}

function generarReporte(filtros = {}) {
  try {
    const respuesta = obtenerPermisos(filtros)
    const permisos = respuesta.data

    const reporte = {
      metadata: {
        titulo: 'Reporte de Permisos Ambientales',
        fechaGeneracion: new Date().toISOString(),
        filtrosAplicados: filtros,
        totalRegistros: permisos.length,
      },
      datos: permisos,
      resumen: generarResumenReporte(permisos),
      recomendaciones: generarRecomendacionesReporte(permisos),
    }

    return { success: true, data: reporte, message: 'Reporte generado exitosamente' }
  } catch (error) {
    console.error('[permisosService] Error generando reporte:', error)
    return { success: false, error: 'No se pudo generar el reporte' }
  }
}

function obtenerRevisores() {
  try {
    const revisores = [
      {
        id: 'TEC-001',
        nombre: 'Ing. Carlos Rodríguez',
        especialidad: 'Forestal',
        experiencia: '15 años',
        telefono: '+58 412-555-0101',
        email: 'carlos.rodriguez@ambiente.gob.ve',
        permisosActivos: 3,
        disponible: true,
        calificacion: 4.8,
      },
      {
        id: 'TEC-002',
        nombre: 'Ing. María González',
        especialidad: 'Hídrico',
        experiencia: '12 años',
        telefono: '+58 414-555-0202',
        email: 'maria.gonzalez@ambiente.gob.ve',
        permisosActivos: 2,
        disponible: true,
        calificacion: 4.9,
      },
      {
        id: 'TEC-003',
        nombre: 'Ing. José Martínez',
        especialidad: 'Residuos',
        experiencia: '10 años',
        telefono: '+58 424-555-0303',
        email: 'jose.martinez@ambiente.gob.ve',
        permisosActivos: 4,
        disponible: true,
        calificacion: 4.7,
      },
      {
        id: 'TEC-004',
        nombre: 'Ing. Ana López',
        especialidad: 'Emisiones',
        experiencia: '8 años',
        telefono: '+58 416-555-0404',
        email: 'ana.lopez@ambiente.gob.ve',
        permisosActivos: 1,
        disponible: false,
        calificacion: 4.6,
      },
      {
        id: 'TEC-005',
        nombre: 'Ing. Pedro Sánchez',
        especialidad: 'Construcción',
        experiencia: '20 años',
        telefono: '+58 412-555-0505',
        email: 'pedro.sanchez@ambiente.gob.ve',
        permisosActivos: 5,
        disponible: true,
        calificacion: 4.9,
      },
    ]

    return { success: true, data: revisores, total: revisores.length }
  } catch (error) {
    console.error('[permisosService] Error obteniendo revisores:', error)
    return { success: false, error: 'No se pudieron cargar los revisores', data: [] }
  }
}

function obtenerNotificaciones() {
  try {
    const notificaciones = [
      {
        id: 1,
        tipo: 'nuevo_permiso',
        mensaje: 'Nueva solicitud de permiso forestal en Amazonas',
        fecha: '2024-01-15T10:30:00Z',
        leida: false,
        prioridad: 'alta',
      },
      {
        id: 2,
        tipo: 'estado_cambiado',
        mensaje: 'Permiso #PERM-2401-0002 cambiado a "En revisión"',
        fecha: '2024-01-14T15:45:00Z',
        leida: true,
        prioridad: 'media',
      },
      {
        id: 3,
        tipo: 'asignacion',
        mensaje: 'Se te ha asignado un nuevo permiso para revisar',
        fecha: '2024-01-13T09:15:00Z',
        leida: true,
        prioridad: 'media',
      },
      {
        id: 4,
        tipo: 'recordatorio',
        mensaje: '3 permisos próximos a vencer requieren atención',
        fecha: '2024-01-12T16:20:00Z',
        leida: false,
        prioridad: 'alta',
      },
      {
        id: 5,
        tipo: 'vencimiento',
        mensaje: 'El permiso #PERM-2310-0018 ha vencido',
        fecha: '2024-01-01T08:00:00Z',
        leida: true,
        prioridad: 'media',
      },
    ]

    return {
      success: true,
      data: notificaciones,
      totalNoLeidas: notificaciones.filter((n) => !n.leida).length,
    }
  } catch (error) {
    console.error('[permisosService] Error obteniendo notificaciones:', error)
    return { success: false, error: 'No se pudieron cargar las notificaciones', data: [] }
  }
}

function generarResumenReporte(permisos) {
  const total = permisos.length
  const aprobados = permisos.filter((p) => p.estado === 'aprobado').length
  const pendientes = permisos.filter((p) => p.estado === 'pendiente').length

  const permisosAprobados = permisos.filter(
    (p) => p.estado === 'aprobado' && p.fechaAprobacion,
  )
  const tiempoPromedio =
    permisosAprobados.length > 0
      ? permisosAprobados.reduce((sum, p) => {
          const inicio = new Date(p.fechaSolicitud)
          const fin = new Date(p.fechaAprobacion)
          return sum + (fin - inicio)
        }, 0) /
        permisosAprobados.length /
        (1000 * 60 * 60 * 24)
      : 0

  return {
    total,
    aprobados,
    pendientes,
    tiempoPromedioTramitacion: Math.round(tiempoPromedio),
    tasaAprobacion: total > 0 ? Math.round((aprobados / total) * 100) : 0,
  }
}

function generarRecomendacionesReporte(permisos) {
  const recomendaciones = []

  const pendientesAltas = permisos.filter(
    (p) => p.estado === 'pendiente' && p.prioridad === 'alta',
  ).length

  if (pendientesAltas > 3) {
    recomendaciones.push('Asignar más revisores a permisos de alta prioridad pendientes')
  }

  const tiempoPromedio = generarResumenReporte(permisos).tiempoPromedioTramitacion
  if (tiempoPromedio > 30) {
    recomendaciones.push('Optimizar procesos para reducir tiempos de tramitación')
  }

  const permisosSinDocumentacion = permisos.filter(
    (p) => !p.documentos || p.documentos.length < 2,
  ).length
  if (permisosSinDocumentacion > 0) {
    recomendaciones.push(
      `Solicitar documentación completa para ${permisosSinDocumentacion} permisos`,
    )
  }

  const permisosProximosVencer = permisos.filter((p) => {
    if (!p.fechaVencimiento) return false
    const fechaVencimiento = new Date(p.fechaVencimiento)
    const hoy = new Date()
    const diasRestantes = Math.floor((fechaVencimiento - hoy) / (1000 * 60 * 60 * 24))
    return diasRestantes > 0 && diasRestantes <= 30
  }).length

  if (permisosProximosVencer > 0) {
    recomendaciones.push(
      `Notificar a ${permisosProximosVencer} solicitantes sobre prórroga de permisos`,
    )
  }

  return recomendaciones.length > 0
    ? recomendaciones
    : ['Situación bajo control. Mantener estrategias actuales.']
}

export const permisosService = {
  obtenerPermisos,
  obtenerEstadisticas,
  actualizarEstado,
  asignarRevisor,
  generarReporte,
  obtenerRevisores,
  obtenerNotificaciones,
}

export default permisosService
