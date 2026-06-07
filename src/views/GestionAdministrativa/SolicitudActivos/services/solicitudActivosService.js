import { DATOS_INICIALES_SOLICITUDES } from '../constants/solicitudActivosConstants'

const STORAGE_KEY = 'solicitudesActivos'

function _cargarDesdeStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const datos = JSON.parse(raw)
      return Array.isArray(datos) ? datos : [...DATOS_INICIALES_SOLICITUDES]
    }
  } catch (e) {
    console.error('Error leyendo solicitudes de activos de localStorage:', e)
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DATOS_INICIALES_SOLICITUDES))
  return [...DATOS_INICIALES_SOLICITUDES]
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
    estado: solicitudData.estado || 'Pendiente',
    fechaSolicitud: solicitudData.fechaSolicitud || new Date().toLocaleString(),
    fechaAprobacion: null,
    aprobadoPor: null,
  }

  solicitudes.push(nuevaSolicitud)
  _guardarEnStorage(solicitudes)
  return { success: true, data: nuevaSolicitud, message: 'Solicitud creada exitosamente' }
}

function actualizarSolicitud(id, datosActualizados) {
  const solicitudes = _cargarDesdeStorage()
  const index = solicitudes.findIndex((s) => s.id === id)
  if (index === -1) return { success: false, error: 'Solicitud no encontrada' }

  solicitudes[index] = { ...solicitudes[index], ...datosActualizados }
  _guardarEnStorage(solicitudes)
  return { success: true, data: solicitudes[index], message: 'Solicitud actualizada' }
}

function aprobarSolicitud(id) {
  const solicitudes = _cargarDesdeStorage()
  const index = solicitudes.findIndex((s) => s.id === id)
  if (index === -1) return { success: false, error: 'Solicitud no encontrada' }

  solicitudes[index].estado = 'Aprobado'
  solicitudes[index].fechaAprobacion = new Date().toLocaleString()
  solicitudes[index].aprobadoPor = 'Administrador'

  _guardarEnStorage(solicitudes)
  return { success: true, data: solicitudes[index], message: 'Solicitud aprobada' }
}

function rechazarSolicitud(id) {
  const solicitudes = _cargarDesdeStorage()
  const index = solicitudes.findIndex((s) => s.id === id)
  if (index === -1) return { success: false, error: 'Solicitud no encontrada' }

  solicitudes[index].estado = 'Rechazado'
  solicitudes[index].fechaAprobacion = new Date().toLocaleString()
  solicitudes[index].aprobadoPor = 'Administrador'

  _guardarEnStorage(solicitudes)
  return { success: true, data: solicitudes[index], message: 'Solicitud rechazada' }
}

function obtenerEstadisticas() {
  const solicitudes = _cargarDesdeStorage()
  return {
    success: true,
    data: {
      total: solicitudes.length,
      pendientes: solicitudes.filter((s) => s.estado === 'Pendiente').length,
      aprobados: solicitudes.filter((s) => s.estado === 'Aprobado').length,
      rechazados: solicitudes.filter((s) => s.estado === 'Rechazado').length,
    },
  }
}

// Bitácora de solicitudes
const BITACORA_KEY = 'bitacoraSolicitudes'

function obtenerBitacora() {
  try {
    const raw = localStorage.getItem(BITACORA_KEY)
    return { success: true, data: raw ? JSON.parse(raw) : [] }
  } catch {
    return { success: true, data: [] }
  }
}

function agregarEntradaBitacora(accion, solicitudId, detalles) {
  const bitacora = obtenerBitacora().data
  const entrada = {
    id: bitacora.length > 0 ? Math.max(...bitacora.map((b) => b.id)) + 1 : 1,
    fecha: new Date().toLocaleString(),
    accion,
    solicitudId,
    usuario: 'Administrador',
    detalles,
  }
  const nuevaBitacora = [entrada, ...bitacora]
  localStorage.setItem(BITACORA_KEY, JSON.stringify(nuevaBitacora))
  return { success: true, data: entrada }
}

export const solicitudActivosService = {
  obtenerSolicitudes,
  obtenerSolicitudPorId,
  crearSolicitud,
  actualizarSolicitud,
  aprobarSolicitud,
  rechazarSolicitud,
  obtenerEstadisticas,
  obtenerBitacora,
  agregarEntradaBitacora,
}

export default solicitudActivosService
