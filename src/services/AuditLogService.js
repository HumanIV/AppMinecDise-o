/**
 * AuditLogService.js
 *
 * Servicio inmutable de logs de auditoría para todas las mutaciones cross-module.
 *
 * Esquema de entrada:
 * {
 *   id: string,
 *   timestamp: ISO string,
 *   usuario: string,
 *   moduloOrigen: 'RRHH' | 'GA' | 'Sistema',
 *   moduloDestino: 'RRHH' | 'GA' | 'Sistema',
 *   entidad: 'empleado' | 'plaza' | 'solicitud' | 'expediente' | 'cuadrilla' | 'tramite',
 *   entidadId: string | number,
 *   accion: 'crear' | 'actualizar' | 'eliminar' | 'asignar' | 'desasignar' | 'aprobar' | 'rechazar',
 *   estadoAnterior: object | null,
 *   estadoNuevo: object | null,
 *   detalles: string,
 * }
 *
 * Persistencia: localStorage key 'auditLogMinisterio'
 */

const STORAGE_KEY = 'auditLogMinisterio'
const MAX_ENTRIES = 5000

function obtenerUsuarioActual() {
  try {
    const user = JSON.parse(localStorage.getItem('usuarioActual') || '{}')
    return user.nombre || user.username || 'Administrador'
  } catch {
    return 'Administrador'
  }
}

function generarId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9)
}

function obtenerTodos() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function guardarTodos(entries) {
  // Limitar a MAX_ENTRIES entries más recientes
  const trimmed = entries.slice(-MAX_ENTRIES)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed))
}

/**
 * Registra una entrada de auditoría.
 * Esta función es la ÚNICA forma de escribir en el log.
 */
export function registrarAccion({
  moduloOrigen,
  moduloDestino,
  entidad,
  entidadId,
  accion,
  estadoAnterior = null,
  estadoNuevo = null,
  detalles = '',
}) {
  const entry = {
    id: generarId(),
    timestamp: new Date().toISOString(),
    usuario: obtenerUsuarioActual(),
    moduloOrigen: moduloOrigen || 'Sistema',
    moduloDestino: moduloDestino || 'Sistema',
    entidad,
    entidadId,
    accion,
    estadoAnterior,
    estadoNuevo,
    detalles,
  }

  const entries = obtenerTodos()
  entries.push(entry)
  guardarTodos(entries)

  return entry
}

/**
 * Obtiene todas las entradas de auditoría.
 */
export function obtenerLog(filtros = {}) {
  let entries = obtenerTodos()

  if (filtros.moduloOrigen) {
    entries = entries.filter((e) => e.moduloOrigen === filtros.moduloOrigen)
  }
  if (filtros.moduloDestino) {
    entries = entries.filter((e) => e.moduloDestino === filtros.moduloDestino)
  }
  if (filtros.entidad) {
    entries = entries.filter((e) => e.entidad === filtros.entidad)
  }
  if (filtros.entidadId) {
    entries = entries.filter((e) => String(e.entidadId) === String(filtros.entidadId))
  }
  if (filtros.accion) {
    entries = entries.filter((e) => e.accion === filtros.accion)
  }
  if (filtros.usuario) {
    entries = entries.filter((e) => e.usuario.toLowerCase().includes(filtros.usuario.toLowerCase()))
  }
  if (filtros.fechaDesde) {
    entries = entries.filter((e) => e.timestamp >= filtros.fechaDesde)
  }
  if (filtros.fechaHasta) {
    entries = entries.filter((e) => e.timestamp <= filtros.fechaHasta)
  }

  // Ordenar por timestamp descendente (más reciente primero)
  return entries.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
}

/**
 * Obtiene el historial de una entidad específica.
 */
export function obtenerHistorialEntidad(entidad, entidadId) {
  return obtenerLog({ entidad, entidadId })
}

/**
 * Exporta el log a CSV.
 */
export function exportarLogCSV(filtros = {}) {
  const entries = obtenerLog(filtros)
  const headers = [
    'Fecha',
    'Usuario',
    'Módulo Origen',
    'Módulo Destino',
    'Entidad',
    'ID Entidad',
    'Acción',
    'Detalles',
  ]
  const rows = entries.map((e) => [
    e.timestamp,
    e.usuario,
    e.moduloOrigen,
    e.moduloDestino,
    e.entidad,
    e.entidadId,
    e.accion,
    e.detalles,
  ])

  const csvContent = [headers.join(','), ...rows.map((r) => r.map((c) => `"${c}"`).join(','))].join(
    '\n',
  )
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `audit_log_${new Date().toISOString().split('T')[0]}.csv`
  link.click()
  URL.revokeObjectURL(url)
}

/**
 * Limpia el log (solo para desarrollo).
 */
export function limpiarLog() {
  localStorage.removeItem(STORAGE_KEY)
}

/**
 * Obtiene estadísticas del log.
 */
export function obtenerEstadisticasLog() {
  const entries = obtenerTodos()
  const porAccion = {}
  const porEntidad = {}
  const porModulo = {}
  const porUsuario = {}

  entries.forEach((e) => {
    porAccion[e.accion] = (porAccion[e.accion] || 0) + 1
    porEntidad[e.entidad] = (porEntidad[e.entidad] || 0) + 1
    porModulo[e.moduloOrigen] = (porModulo[e.moduloOrigen] || 0) + 1
    porUsuario[e.usuario] = (porUsuario[e.usuario] || 0) + 1
  })

  return {
    total: entries.length,
    porAccion,
    porEntidad,
    porModulo,
    porUsuario,
    ultimaAccion:
      entries.length > 0
        ? entries.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0]
        : null,
  }
}

export const AuditLogService = {
  registrarAccion,
  obtenerLog,
  obtenerHistorialEntidad,
  exportarLogCSV,
  limpiarLog,
  obtenerEstadisticasLog,
}

export default AuditLogService
