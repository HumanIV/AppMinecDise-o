const STORAGE_KEY = 'expedientesMinisterio'

function _cargarDesdeStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const datos = JSON.parse(raw)
      if (Array.isArray(datos) && datos.length > 0) return datos
    }
  } catch (e) {
    console.error('Error leyendo expedientes de localStorage:', e)
  }
  return []
}

function _guardarEnStorage(expedientes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expedientes))
}

function obtenerExpedientes() {
  const data = _cargarDesdeStorage()
  return { success: true, data, total: data.length }
}

function obtenerExpedientePorId(id) {
  const expedientes = _cargarDesdeStorage()
  const found = expedientes.find((e) => e.id === Number(id))
  if (!found) return { success: false, error: 'Expediente no encontrado' }
  return { success: true, data: found }
}

function obtenerExpedientePorEmpleadoId(empleadoId) {
  const expedientes = _cargarDesdeStorage()
  const found = expedientes.find((e) => e.empleadoId === Number(empleadoId))
  if (!found) return { success: false, error: 'Expediente no encontrado para este empleado' }
  return { success: true, data: found }
}

function crearExpediente(expedienteData) {
  if (!expedienteData.empleadoId) {
    return { success: false, error: 'Debe especificar un empleadoId válido' }
  }

  const expedientes = _cargarDesdeStorage()
  const existente = expedientes.find((e) => e.empleadoId === Number(expedienteData.empleadoId))
  if (existente) {
    return { success: false, error: 'Este empleado ya tiene un expediente asignado' }
  }

  const maxId = expedientes.reduce((max, e) => Math.max(max, e.id || 0), 0)

  const nuevoExpediente = {
    id: expedienteData.id || maxId + 1,
    empleadoId: Number(expedienteData.empleadoId),
    fechaCreacion: new Date().toISOString().split('T')[0],
    ultimaActualizacion: new Date().toISOString().split('T')[0],
    documentos: expedienteData.documentos || [],
    historial: expedienteData.historial || [
      {
        fecha: new Date().toISOString().split('T')[0],
        evento: 'Expediente creado',
        usuario: 'RRHH',
      },
    ],
    porcentajeCompletado: 0,
    estadoExp: 'Pendiente',
  }

  expedientes.push(nuevoExpediente)
  _guardarEnStorage(expedientes)
  return { success: true, data: nuevoExpediente, message: 'Expediente creado exitosamente' }
}

function actualizarExpediente(id, datosActualizados) {
  const expedientes = _cargarDesdeStorage()
  const index = expedientes.findIndex((e) => e.id === Number(id))
  if (index === -1) return { success: false, error: 'Expediente no encontrado' }

  expedientes[index] = {
    ...expedientes[index],
    ...datosActualizados,
    id: expedientes[index].id,
    ultimaActualizacion: new Date().toISOString().split('T')[0],
  }
  _guardarEnStorage(expedientes)
  return {
    success: true,
    data: expedientes[index],
    message: 'Expediente actualizado exitosamente',
  }
}

function eliminarExpediente(id) {
  const expedientes = _cargarDesdeStorage()
  const index = expedientes.findIndex((e) => e.id === Number(id))
  if (index === -1) return { success: false, error: 'Expediente no encontrado' }

  expedientes.splice(index, 1)
  _guardarEnStorage(expedientes)
  return { success: true, message: 'Expediente eliminado exitosamente' }
}

function eliminarMultiplesExpedientes(ids) {
  const expedientes = _cargarDesdeStorage()
  const filtered = expedientes.filter((e) => !ids.includes(Number(e)))
  _guardarEnStorage(filtered)
  return { success: true, message: `${ids.length} expedientes eliminados` }
}

function agregarDocumento(expedienteId, documento) {
  const expedientes = _cargarDesdeStorage()
  const index = expedientes.findIndex((e) => e.id === Number(expedienteId))
  if (index === -1) return { success: false, error: 'Expediente no encontrado' }

  const nuevoDoc = {
    id: (expedientes[index].documentos || []).length + 1,
    ...documento,
    fecha: documento.fecha || new Date().toISOString().split('T')[0],
  }

  expedientes[index].documentos = [...(expedientes[index].documentos || []), nuevoDoc]
  expedientes[index].historial = [
    ...(expedientes[index].historial || []),
    {
      fecha: new Date().toISOString().split('T')[0],
      evento: `Documento añadido: ${documento.nombre}`,
      usuario: 'RRHH',
    },
  ]
  expedientes[index].ultimaActualizacion = new Date().toISOString().split('T')[0]

  _guardarEnStorage(expedientes)
  return { success: true, data: expedientes[index], message: 'Documento agregado exitosamente' }
}

function obtenerEstadisticas() {
  const expedientes = _cargarDesdeStorage()
  const total = expedientes.length
  const completos = expedientes.filter((e) => e.estadoExp === 'Completo').length
  const incompletos = expedientes.filter((e) => e.estadoExp === 'Incompleto').length
  const enRevision = expedientes.filter((e) => e.estadoExp === 'En revisión').length
  const pendientes = expedientes.filter((e) => e.estadoExp === 'Pendiente').length

  return {
    success: true,
    data: {
      total,
      completos,
      incompletos,
      enRevision,
      pendientes,
      promedioCompletado:
        total > 0
          ? Math.round(expedientes.reduce((s, e) => s + (e.porcentajeCompletado || 0), 0) / total)
          : 0,
    },
  }
}

export const expedienteService = {
  obtenerExpedientes,
  obtenerExpedientePorId,
  obtenerExpedientePorEmpleadoId,
  crearExpediente,
  actualizarExpediente,
  eliminarExpediente,
  eliminarMultiplesExpedientes,
  agregarDocumento,
  obtenerEstadisticas,
}

export default expedienteService
