/**
 * empleadoService.js
 *
 * Capa de acceso a datos de empleados.
 * Centraliza todas las operaciones CRUD sobre empleadosMinisterio.
 * Reemplaza los accesos directos a localStorage en componentes.
 */

const STORAGE_KEY = 'empleadosMinisterio'

function obtenerTodos() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return { success: true, data: data ? JSON.parse(data) : [] }
  } catch (error) {
    console.error('[empleadoService] Error obteniendo empleados:', error)
    return { success: false, error: error.message, data: [] }
  }
}

function obtenerPorId(id) {
  const res = obtenerTodos()
  if (!res.success) return res
  const empleado = res.data.find((e) => e.id === id)
  return empleado
    ? { success: true, data: empleado }
    : { success: false, error: 'Empleado no encontrado' }
}

function obtenerPorCedula(cedula) {
  const res = obtenerTodos()
  if (!res.success) return res
  const empleado = res.data.find((e) => e.cedula === cedula)
  return empleado
    ? { success: true, data: empleado }
    : { success: false, error: 'Empleado no encontrado' }
}

function obtenerActivos() {
  const res = obtenerTodos()
  if (!res.success) return res
  return { success: true, data: res.data.filter((e) => e.estado === 'Activo') }
}

function obtenerPorDepartamento(departamento) {
  const res = obtenerTodos()
  if (!res.success) return res
  return { success: true, data: res.data.filter((e) => e.departamento === departamento) }
}

function obtenerPorCuadrilla(cuadrillaId) {
  const res = obtenerTodos()
  if (!res.success) return res
  return { success: true, data: res.data.filter((e) => e.cuadrillaId === cuadrillaId) }
}

function crear(empleado) {
  const res = obtenerTodos()
  if (!res.success) return res

  const maxId = res.data.reduce((max, e) => Math.max(max, e.id || 0), 0)
  const nuevoEmpleado = {
    ...empleado,
    id: maxId + 1,
    fechaCreacion: new Date().toISOString(),
  }

  res.data.push(nuevoEmpleado)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(res.data))

  return { success: true, data: nuevoEmpleado, message: 'Empleado creado exitosamente' }
}

function actualizar(id, datos) {
  const res = obtenerTodos()
  if (!res.success) return res

  const index = res.data.findIndex((e) => e.id === id)
  if (index === -1) {
    return { success: false, error: 'Empleado no encontrado' }
  }

  res.data[index] = {
    ...res.data[index],
    ...datos,
    fechaActualizacion: new Date().toISOString(),
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(res.data))

  return { success: true, data: res.data[index], message: 'Empleado actualizado exitosamente' }
}

function eliminar(id) {
  const res = obtenerTodos()
  if (!res.success) return res

  const index = res.data.findIndex((e) => e.id === id)
  if (index === -1) {
    return { success: false, error: 'Empleado no encontrado' }
  }

  const eliminado = res.data.splice(index, 1)[0]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(res.data))

  return { success: true, data: eliminado, message: 'Empleado eliminado exitosamente' }
}

function asignarCuadrilla(empleadoId, cuadrillaId, cuadrillaNombre) {
  return actualizar(empleadoId, { cuadrillaId, cuadrillaNombre })
}

function removerDeCuadrilla(empleadoId) {
  return actualizar(empleadoId, { cuadrillaId: null, cuadrillaNombre: null })
}

function buscar(query) {
  const res = obtenerTodos()
  if (!res.success) return res

  const q = query.toLowerCase()
  const resultados = res.data.filter(
    (e) =>
      `${e.nombre} ${e.apellidos || ''}`.toLowerCase().includes(q) ||
      (e.cedula || '').includes(q) ||
      (e.departamento || '').toLowerCase().includes(q) ||
      (e.cargo || '').toLowerCase().includes(q),
  )

  return { success: true, data: resultados }
}

function obtenerEstadisticas() {
  const res = obtenerTodos()
  if (!res.success) return res

  const data = res.data
  const porEstado = {}
  const porDepartamento = {}
  const porTipoContrato = {}

  data.forEach((e) => {
    porEstado[e.estado] = (porEstado[e.estado] || 0) + 1
    porDepartamento[e.departamento] = (porDepartamento[e.departamento] || 0) + 1
    porTipoContrato[e.tipoContrato] = (porTipoContrato[e.tipoContrato] || 0) + 1
  })

  return {
    success: true,
    data: {
      total: data.length,
      activos: porEstado['Activo'] || 0,
      porEstado,
      porDepartamento,
      porTipoContrato,
    },
  }
}

export const empleadoService = {
  obtenerTodos,
  obtenerPorId,
  obtenerPorCedula,
  obtenerActivos,
  obtenerPorDepartamento,
  obtenerPorCuadrilla,
  crear,
  actualizar,
  eliminar,
  asignarCuadrilla,
  removerDeCuadrilla,
  buscar,
  obtenerEstadisticas,
}

export default empleadoService
