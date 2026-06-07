/**
 * integracionService.js
 *
 * Capa de abstracción para comunicaciones cross-module entre RRHH y GestionAdministrativa.
 *
 * Reglas:
 * - NUNCA escribir directamente en localStorage de otro módulo.
 * - Todas las escrituras cross-module pasan por este servicio.
 * - Cada escritura genera un registro de auditoría automático.
 * - Las lecturas son seguras (no modifican datos).
 *
 * Flujos soportados:
 * 1. GA → RRHH: asignar empleado a cuadrilla, consultar datos de empleado
 * 2. RRHH → GA: notificar cambio de estado de empleado, consultar activos asignados
 * 3. Bandeja → RRHH: aprobar/rechazar solicitudes RRHH desde bandeja administrativa
 */

import { registrarAccion } from '../services/AuditLogService'

// ===================== CONSTANTES =====================

const KEYS = {
  EMPLEADOS: 'empleadosMinisterio',
  SOLICITUDES_RRHH: 'solicitudesRRHHMinisterio',
  EXPEDIENTES: 'expedientesMinisterio',
  CUADRILLAS: 'cuadrillasMinisterio',
  TRAMITES: 'tramitesMinisterio',
  ESTRUCTURA_ORG: 'estructuraOrgMinisterio',
  SOLICITUDES_ACTIVOS: 'solicitudesActivos',
}

// ===================== HELPERS =====================

function leerStorage(key) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

function escribirStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data))
}

function generarId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5)
}

// ===================== LECTURAS CROSS-MODULE =====================

/**
 * GA lee datos de un empleado desde RRHH.
 * Uso: BandejaAdministrativa necesita info del empleado para mostrar en detalles.
 */
export function obtenerEmpleadoParaGA(empleadoId) {
  const empleados = leerStorage(KEYS.EMPLEADOS) || []
  const empleado = empleados.find((e) => e.id === empleadoId)

  if (!empleado) {
    return { success: false, error: 'Empleado no encontrado' }
  }

  // Solo devolver campos necesarios (no datos sensibles)
  return {
    success: true,
    data: {
      id: empleado.id,
      nombre: empleado.nombre,
      apellidos: empleado.apellidos,
      cedula: empleado.cedula,
      cargo: empleado.cargo,
      departamento: empleado.departamento,
      estado: empleado.estado,
      foto: empleado.foto,
      cuadrillaId: empleado.cuadrillaId,
      cuadrillaNombre: empleado.cuadrillaNombre,
    },
  }
}

/**
 * GA obtiene todos los empleados activos para asignar a cuadrillas.
 */
export function obtenerEmpleadosActivosParaGA() {
  const empleados = leerStorage(KEYS.EMPLEADOS) || []
  return {
    success: true,
    data: empleados
      .filter((e) => e.estado === 'Activo')
      .map((e) => ({
        id: e.id,
        nombre: `${e.nombre} ${e.apellidos || ''}`.trim(),
        cedula: e.cedula,
        cargo: e.cargo,
        departamento: e.departamento,
        cuadrillaId: e.cuadrillaId,
        cuadrillaNombre: e.cuadrillaNombre,
      })),
  }
}

/**
 * RRHH lee información de cuadrillas desde GA.
 */
export function obtenerCuadrillasParaRRHH() {
  const cuadrillas = leerStorage(KEYS.CUADRILLAS) || []
  return {
    success: true,
    data: cuadrillas.map((c) => ({
      id: c.id,
      nombre: c.nombre,
      tipo: c.tipo,
      jefe: c.jefe,
      miembros: c.miembros?.length || 0,
      estado: c.estado,
    })),
  }
}

/**
 * RRHH obtiene la cuadrilla de un empleado específico.
 */
export function obtenerCuadrillaDeEmpleado(empleadoId) {
  const empleados = leerStorage(KEYS.EMPLEADOS) || []
  const empleado = empleados.find((e) => e.id === empleadoId)

  if (!empleado || !empleado.cuadrillaId) {
    return { success: true, data: null }
  }

  const cuadrillas = leerStorage(KEYS.CUADRILLAS) || []
  const cuadrilla = cuadrillas.find((c) => c.id === empleado.cuadrillaId)

  return { success: true, data: cuadrilla || null }
}

/**
 * GA obtiene solicitudes RRHH pendientes para mostrar en bandeja.
 */
export function obtenerSolicitudesRRHPPendientes() {
  const solicitudes = leerStorage(KEYS.SOLICITUDES_RRHH) || []
  return {
    success: true,
    data: solicitudes
      .filter((s) => s.estado === 'Pendiente' || s.estado === 'En revisión')
      .map((s) => ({
        id: s.id,
        tipo: s.tipo,
        empleado: s.empleado,
        empleadoId: s.empleadoId,
        departamento: s.departamento,
        estado: s.estado,
        fecha: s.fecha,
        prioridad: s.prioridad,
        diasSolicitados: s.diasSolicitados,
      })),
  }
}

/**
 * RRHH lee solicitudes de activos aprobadas para una cuadrilla.
 * Uso: perfilEmpleado necesita ver equipos asignados a la cuadrilla del empleado.
 */
export function obtenerSolicitudesActivosPorCuadrilla(cuadrillaId) {
  const solicitudes = leerStorage(KEYS.SOLICITUDES_ACTIVOS) || []
  return {
    success: true,
    data: solicitudes.filter(
      (s) => s.cuadrillaId === cuadrillaId && s.estado === 'Aprobado',
    ),
  }
}

// ===================== ESCRITURAS CROSS-MODULE =====================

/**
 * GA asigna un empleado a una cuadrilla.
 * Esta es la forma CORRECTA de modificar empleados desde GA.
 */
export function asignarEmpleadoACuadrilla(empleadoId, cuadrillaId, cuadrillaNombre) {
  const empleados = leerStorage(KEYS.EMPLEADOS) || []
  const index = empleados.findIndex((e) => e.id === empleadoId)

  if (index === -1) {
    return { success: false, error: 'Empleado no encontrado' }
  }

  const estadoAnterior = {
    cuadrillaId: empleados[index].cuadrillaId,
    cuadrillaNombre: empleados[index].cuadrillaNombre,
  }

  empleados[index].cuadrillaId = cuadrillaId
  empleados[index].cuadrillaNombre = cuadrillaNombre

  escribirStorage(KEYS.EMPLEADOS, empleados)

  registrarAccion({
    moduloOrigen: 'GA',
    moduloDestino: 'RRHH',
    entidad: 'empleado',
    entidadId: empleadoId,
    accion: 'asignar',
    estadoAnterior,
    estadoNuevo: { cuadrillaId, cuadrillaNombre },
    detalles: `Empleado asignado a cuadrilla ${cuadrillaNombre}`,
  })

  return { success: true, message: `Empleado asignado a ${cuadrillaNombre}` }
}

/**
 * GA remueve un empleado de su cuadrilla.
 */
export function removerEmpleadoDeCuadrilla(empleadoId) {
  const empleados = leerStorage(KEYS.EMPLEADOS) || []
  const index = empleados.findIndex((e) => e.id === empleadoId)

  if (index === -1) {
    return { success: false, error: 'Empleado no encontrado' }
  }

  const estadoAnterior = {
    cuadrillaId: empleados[index].cuadrillaId,
    cuadrillaNombre: empleados[index].cuadrillaNombre,
  }

  empleados[index].cuadrillaId = null
  empleados[index].cuadrillaNombre = null

  escribirStorage(KEYS.EMPLEADOS, empleados)

  registrarAccion({
    moduloOrigen: 'GA',
    moduloDestino: 'RRHH',
    entidad: 'empleado',
    entidadId: empleadoId,
    accion: 'desasignar',
    estadoAnterior,
    estadoNuevo: { cuadrillaId: null, cuadrillaNombre: null },
    detalles: 'Empleado removido de cuadrilla',
  })

  return { success: true, message: 'Empleado removido de cuadrilla' }
}

/**
 * BandejaAdministrativa aprueba una solicitud RRHH.
 */
export function aprobarSolicitudDesdeBandeja(solicitudId, comentario) {
  const solicitudes = leerStorage(KEYS.SOLICITUDES_RRHH) || []
  const index = solicitudes.findIndex((s) => s.id === solicitudId)

  if (index === -1) {
    return { success: false, error: 'Solicitud no encontrada' }
  }

  const estadoAnterior = { estado: solicitudes[index].estado }

  solicitudes[index].estado = 'Aprobada'
  solicitudes[index].fechaRespuesta = new Date().toISOString().split('T')[0]
  solicitudes[index].comentarios = comentario || solicitudes[index].comentarios

  escribirStorage(KEYS.SOLICITUDES_RRHH, solicitudes)

  registrarAccion({
    moduloOrigen: 'GA',
    moduloDestino: 'RRHH',
    entidad: 'solicitud',
    entidadId: solicitudId,
    accion: 'aprobar',
    estadoAnterior,
    estadoNuevo: { estado: 'Aprobada' },
    detalles: comentario || 'Solicitud aprobada desde bandeja administrativa',
  })

  return { success: true, message: 'Solicitud aprobada' }
}

/**
 * BandejaAdministrativa rechaza una solicitud RRHH.
 */
export function rechazarSolicitudDesdeBandeja(solicitudId, motivo) {
  const solicitudes = leerStorage(KEYS.SOLICITUDES_RRHH) || []
  const index = solicitudes.findIndex((s) => s.id === solicitudId)

  if (index === -1) {
    return { success: false, error: 'Solicitud no encontrada' }
  }

  const estadoAnterior = { estado: solicitudes[index].estado }

  solicitudes[index].estado = 'Rechazada'
  solicitudes[index].fechaRespuesta = new Date().toISOString().split('T')[0]
  solicitudes[index].comentarios = motivo || solicitudes[index].comentarios

  escribirStorage(KEYS.SOLICITUDES_RRHH, solicitudes)

  registrarAccion({
    moduloOrigen: 'GA',
    moduloDestino: 'RRHH',
    entidad: 'solicitud',
    entidadId: solicitudId,
    accion: 'rechazar',
    estadoAnterior,
    estadoNuevo: { estado: 'Rechazada' },
    detalles: motivo || 'Solicitud rechazada desde bandeja administrativa',
  })

  return { success: true, message: 'Solicitud rechazada' }
}

/**
 * BandejaAdministrativa envía una solicitud RRHH a revisión.
 */
export function enviarARevisionDesdeBandeja(solicitudId, comentario) {
  const solicitudes = leerStorage(KEYS.SOLICITUDES_RRHH) || []
  const index = solicitudes.findIndex((s) => s.id === solicitudId)

  if (index === -1) {
    return { success: false, error: 'Solicitud no encontrada' }
  }

  const estadoAnterior = { estado: solicitudes[index].estado }

  solicitudes[index].estado = 'En revisión'
  solicitudes[index].fechaRespuesta = new Date().toISOString().split('T')[0]
  solicitudes[index].comentarios = comentario || solicitudes[index].comentarios

  escribirStorage(KEYS.SOLICITUDES_RRHH, solicitudes)

  registrarAccion({
    moduloOrigen: 'GA',
    moduloDestino: 'RRHH',
    entidad: 'solicitud',
    entidadId: solicitudId,
    accion: 'enviar_a_revision',
    estadoAnterior,
    estadoNuevo: { estado: 'En revisión' },
    detalles: comentario || 'Solicitud enviada a revisión desde bandeja administrativa',
  })

  return { success: true, message: 'Solicitud enviada a revisión' }
}

/**
 * RRHH notifica a GA un cambio de estado de empleado.
 * Ejemplo: cuando un empleado pasa de Activo → Reposo médico.
 */
export function notificarCambioEstadoEmpleado(empleadoId, estadoAnterior, estadoNuevo, motivo) {
  const empleados = leerStorage(KEYS.EMPLEADOS) || []
  const index = empleados.findIndex((e) => e.id === empleadoId)

  if (index === -1) {
    return { success: false, error: 'Empleado no encontrado' }
  }

  empleados[index].estado = estadoNuevo

  escribirStorage(KEYS.EMPLEADOS, empleados)

  registrarAccion({
    moduloOrigen: 'RRHH',
    moduloDestino: 'GA',
    entidad: 'empleado',
    entidadId: empleadoId,
    accion: 'actualizar',
    estadoAnterior: { estado: estadoAnterior },
    estadoNuevo: { estado: estadoNuevo },
    detalles: motivo || `Estado cambiado de ${estadoAnterior} a ${estadoNuevo}`,
  })

  return { success: true, message: `Estado de empleado actualizado a ${estadoNuevo}` }
}

/**
 * RRHH actualiza el departamento de un empleado (afecta asignaciones en GA).
 */
export function cambiarDepartamentoEmpleado(empleadoId, deptoAnterior, deptoNuevo) {
  const empleados = leerStorage(KEYS.EMPLEADOS) || []
  const index = empleados.findIndex((e) => e.id === empleadoId)

  if (index === -1) {
    return { success: false, error: 'Empleado no encontrado' }
  }

  empleados[index].departamento = deptoNuevo

  escribirStorage(KEYS.EMPLEADOS, empleados)

  registrarAccion({
    moduloOrigen: 'RRHH',
    moduloDestino: 'GA',
    entidad: 'empleado',
    entidadId: empleadoId,
    accion: 'actualizar',
    estadoAnterior: { departamento: deptoAnterior },
    estadoNuevo: { departamento: deptoNuevo },
    detalles: `Departamento cambiado de ${deptoAnterior} a ${deptoNuevo}`,
  })

  return { success: true, message: 'Departamento actualizado' }
}

/**
 * BandejaAdministrativa aprueba una Solicitud de Contratación → crea empleado real.
 */
export function crearEmpleadoDesdeBandeja(solicitudId) {
  const solicitudes = leerStorage(KEYS.SOLICITUDES_RRHH) || []
  const solicitud = solicitudes.find((s) => s.id === solicitudId)

  if (!solicitud) {
    return { success: false, error: 'Solicitud de contratación no encontrada' }
  }

  let datosEmpleado
  try {
    datosEmpleado = JSON.parse(solicitud.detalles || '{}')
  } catch {
    return { success: false, error: 'Datos de empleado inválidos en la solicitud' }
  }

  const { datosPersonales = {}, datosLaborales = {}, datosDocumentales = [] } = datosEmpleado
  const empleados = leerStorage(KEYS.EMPLEADOS) || []
  const maxId = empleados.reduce((max, e) => Math.max(max, e.id || 0), 0)

  const nuevoEmpleado = {
    id: maxId + 1,
    ...datosPersonales,
    ...datosLaborales,
    estado: 'Activo',
    ingreso: new Date().toISOString().split('T')[0],
    foto: '',
    email: datosPersonales.correo || '',
    correo: datosPersonales.correo || '',
    ubicacion: '',
    direccion: '',
    edad: '',
    genero: '',
    fechaNacimiento: '',
    skills: [],
    rendimiento: 0,
    ultimaEvaluacion: '',
    contratacion: datosLaborales.tipoContrato || 'Indefinido',
    tipoContrato: datosLaborales.tipoContrato || 'Indefinido',
    supervisor: '',
    habilidades: [],
    documentos: datosDocumentales.map((d, i) => ({
      id: i + 1,
      nombre: d.nombreArchivo || d.nombre || `Documento ${i + 1}`,
      tipo: d.tipo || 'Documento',
      fecha: d.fechaCarga || new Date().toISOString().split('T')[0],
    })),
    cuadrillaId: null,
    cuadrillaNombre: null,
    apellidos: datosPersonales.apellido || '',
  }

  empleados.push(nuevoEmpleado)
  escribirStorage(KEYS.EMPLEADOS, empleados)

  // Crear expediente automáticamente
  const expedientes = leerStorage(KEYS.EXPEDIENTES) || []
  const maxExpId = expedientes.reduce((max, e) => Math.max(max, e.id || 0), 0)
  const nuevoExpediente = {
    id: maxExpId + 1,
    empleadoId: nuevoEmpleado.id,
    estadoExp: 'Incompleto',
    fechaCreacion: new Date().toISOString().split('T')[0],
    ultimaActualizacion: new Date().toISOString().split('T')[0],
    documentos: (nuevoEmpleado.documentos || []).map((d, i) => ({
      id: i + 1,
      nombre: d.nombre || `Documento ${i + 1}`,
      tipo: d.tipo || 'Documento',
      fecha: d.fecha || new Date().toISOString().split('T')[0],
      tamaño: d.tamaño || '0 KB',
    })),
    historial: [
      {
        fecha: new Date().toISOString().split('T')[0],
        evento: 'Expediente creado automáticamente tras aprobación de contratación',
        usuario: 'Bandeja Administrativa',
      },
    ],
    porcentajeCompletado: (nuevoEmpleado.documentos || []).length > 0 ? 50 : 0,
  }
  expedientes.push(nuevoExpediente)
  escribirStorage(KEYS.EXPEDIENTES, expedientes)

  solicitud.estado = 'Aprobada'
  solicitud.fechaRespuesta = new Date().toISOString().split('T')[0]
  solicitud.comentarios = 'Contratación aprobada — empleado y expediente creados'
  escribirStorage(KEYS.SOLICITUDES_RRHH, solicitudes)

  registrarAccion({
    moduloOrigen: 'GA',
    moduloDestino: 'RRHH',
    entidad: 'solicitud_contratacion',
    entidadId: solicitudId,
    accion: 'aprobar',
    estadoAnterior: { estado: 'Pendiente' },
    estadoNuevo: { estado: 'Aprobada', empleadoCreado: nuevoEmpleado.id, expedienteCreado: nuevoExpediente.id },
    detalles: `Empleado ${nuevoEmpleado.nombre} ${nuevoEmpleado.apellidos || ''} y su expediente creados desde Bandeja Administrativa`,
  })

  return { success: true, data: nuevoEmpleado, message: 'Empleado y expediente creados exitosamente' }
}

// ===================== SERVICIO UNIFICADO =====================

export const integracionService = {
  // Lecturas
  obtenerEmpleadoParaGA,
  obtenerEmpleadosActivosParaGA,
  obtenerCuadrillasParaRRHH,
  obtenerCuadrillaDeEmpleado,
  obtenerSolicitudesRRHPPendientes,
  obtenerSolicitudesActivosPorCuadrilla,

  // Escrituras (con auditoría automática)
  asignarEmpleadoACuadrilla,
  removerEmpleadoDeCuadrilla,
  aprobarSolicitudDesdeBandeja,
  rechazarSolicitudDesdeBandeja,
  enviarARevisionDesdeBandeja,
  crearEmpleadoDesdeBandeja,
  notificarCambioEstadoEmpleado,
  cambiarDepartamentoEmpleado,
}

export default integracionService
