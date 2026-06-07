const STORAGE_KEY = 'solicitudesRRHHMinisterio'

function _cargarDesdeStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const datos = JSON.parse(raw)
      if (Array.isArray(datos) && datos.length > 0) return datos
    }
  } catch (e) {
    console.error('Error leyendo solicitudes de localStorage:', e)
  }
  return []
}

function _guardarEnStorage(solicitudes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(solicitudes))
}

function obtenerSolicitudes() {
  const data = _cargarDesdeStorage()
  return { success: true, data, total: data.length }
}

function obtenerSolicitudPorId(id) {
  const solicitudes = _cargarDesdeStorage()
  const found = solicitudes.find((s) => s.id === id)
  if (!found) return { success: false, error: 'Solicitud no encontrada' }
  return { success: true, data: found }
}

function crearSolicitud(solicitudData) {
  const solicitudes = _cargarDesdeStorage()
  const maxId = solicitudes.reduce((max, s) => Math.max(max, s.id || 0), 0)

  const nuevaSolicitud = {
    ...solicitudData,
    id: solicitudData.id || maxId + 1,
    fecha: solicitudData.fecha || new Date().toISOString().split('T')[0],
    fechaSolicitud: solicitudData.fechaSolicitud || new Date().toISOString().split('T')[0],
    estado: solicitudData.estado || 'Pendiente',
    fechaRespuesta: '',
    comentarios: '',
  }

  solicitudes.push(nuevaSolicitud)
  _guardarEnStorage(solicitudes)
  return { success: true, data: nuevaSolicitud, message: 'Solicitud creada exitosamente' }
}

function actualizarSolicitud(id, datosActualizados) {
  const solicitudes = _cargarDesdeStorage()
  const index = solicitudes.findIndex((s) => s.id === id)
  if (index === -1) return { success: false, error: 'Solicitud no encontrada' }

  solicitudes[index] = {
    ...solicitudes[index],
    ...datosActualizados,
    id: solicitudes[index].id,
  }
  _guardarEnStorage(solicitudes)
  return {
    success: true,
    data: solicitudes[index],
    message: 'Solicitud actualizada exitosamente',
  }
}

function aprobarSolicitud(id, comentario = '') {
  const solicitudes = _cargarDesdeStorage()
  const index = solicitudes.findIndex((s) => s.id === id)
  if (index === -1) return { success: false, error: 'Solicitud no encontrada' }

  solicitudes[index].estado = 'Aprobada'
  solicitudes[index].fechaRespuesta = new Date().toISOString().split('T')[0]
  solicitudes[index].comentarios = comentario || 'Aprobado por RRHH'

  _guardarEnStorage(solicitudes)
  return { success: true, data: solicitudes[index], message: 'Solicitud aprobada exitosamente' }
}

function rechazarSolicitud(id, motivo = '') {
  const solicitudes = _cargarDesdeStorage()
  const index = solicitudes.findIndex((s) => s.id === id)
  if (index === -1) return { success: false, error: 'Solicitud no encontrada' }

  solicitudes[index].estado = 'Rechazada'
  solicitudes[index].fechaRespuesta = new Date().toISOString().split('T')[0]
  solicitudes[index].comentarios = motivo || 'Rechazado'

  _guardarEnStorage(solicitudes)
  return { success: true, data: solicitudes[index], message: 'Solicitud rechazada' }
}

function enviarARevision(id) {
  const solicitudes = _cargarDesdeStorage()
  const index = solicitudes.findIndex((s) => s.id === id)
  if (index === -1) return { success: false, error: 'Solicitud no encontrada' }

  solicitudes[index].estado = 'En revisión'
  _guardarEnStorage(solicitudes)
  return { success: true, data: solicitudes[index], message: 'Solicitud enviada a revisión' }
}

function aprobarMultiples(ids) {
  const solicitudes = _cargarDesdeStorage()
  const hoy = new Date().toISOString().split('T')[0]
  let count = 0

  for (const id of ids) {
    const index = solicitudes.findIndex((s) => s.id === id)
    if (index !== -1) {
      solicitudes[index].estado = 'Aprobada'
      solicitudes[index].fechaRespuesta = hoy
      solicitudes[index].comentarios = 'Aprobación masiva'
      count++
    }
  }

  _guardarEnStorage(solicitudes)
  return { success: true, message: `${count} solicitudes aprobadas` }
}

function rechazarMultiples(ids) {
  const solicitudes = _cargarDesdeStorage()
  const hoy = new Date().toISOString().split('T')[0]
  let count = 0

  for (const id of ids) {
    const index = solicitudes.findIndex((s) => s.id === id)
    if (index !== -1) {
      solicitudes[index].estado = 'Rechazada'
      solicitudes[index].fechaRespuesta = hoy
      solicitudes[index].comentarios = 'Rechazo masivo'
      count++
    }
  }

  _guardarEnStorage(solicitudes)
  return { success: true, message: `${count} solicitudes rechazadas` }
}

function obtenerEstadisticas() {
  const solicitudes = _cargarDesdeStorage()
  const total = solicitudes.length
  const pendientes = solicitudes.filter((s) => s.estado === 'Pendiente').length
  const enRevision = solicitudes.filter((s) => s.estado === 'En revisión').length
  const aprobadas = solicitudes.filter((s) => s.estado === 'Aprobada').length
  const rechazadas = solicitudes.filter((s) => s.estado === 'Rechazada').length

  return {
    success: true,
    data: {
      total,
      pendientes,
      enRevision,
      aprobadas,
      rechazadas,
      porTipo: solicitudes.reduce((acc, s) => {
        acc[s.tipo] = (acc[s.tipo] || 0) + 1
        return acc
      }, {}),
    },
  }
}

export const solicitudService = {
  obtenerSolicitudes,
  obtenerSolicitudPorId,
  crearSolicitud,
  actualizarSolicitud,
  aprobarSolicitud,
  rechazarSolicitud,
  enviarARevision,
  aprobarMultiples,
  rechazarMultiples,
  obtenerEstadisticas,
}

export default solicitudService
