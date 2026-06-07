/**
 * estructuraOrgService.js
 *
 * Servicio de gestión de la estructura organizativa.
 * Maneja plazas presupuestadas, organigrama y validación de plazas vacantes.
 *
 * Regla de negocio gubernamental:
 * - Todo empleado debe asignarse a una plaza vacante.
 * - Al asignar un empleado, la plaza pasa a 'ocupada'.
 * - Al eliminar un empleado, la plaza vuelve a 'vacante'.
 */

import { DEPARTAMENTOS_OFICIALES } from '../constants/estructuraConstants'

const STORAGE_KEY = 'estructuraOrgMinisterio'
const KEY_INIT = 'estructuraOrg_inicializada'

function inicializar() {
  if (localStorage.getItem(KEY_INIT)) return { success: true, message: 'Ya inicializada' }

  const data = {
    departamentos: [],
    plazas: [],
    historial: [
      {
        fecha: new Date().toISOString(),
        accion: 'Estructura inicializada',
        usuario: 'Sistema',
        detalles: 'Estructura vacía creada',
      },
    ],
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  localStorage.setItem(KEY_INIT, 'true')

  return { success: true, message: 'Estructura inicializada', data }
}

function obtenerDatos() {
  inicializar()
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return { success: true, data }
  } catch (error) {
    return { success: false, error: 'Error leyendo estructura organizativa' }
  }
}

function guardarDatos(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

function obtenerPlazas() {
  const res = obtenerDatos()
  if (!res.success) return res
  return { success: true, data: res.data.plazas }
}

function obtenerPlazasPorDepartamento(departamento) {
  const res = obtenerPlazas()
  if (!res.success) return res
  return {
    success: true,
    data: res.data.filter((p) => p.departamento === departamento),
  }
}

function obtenerPlazasVacantes() {
  const res = obtenerPlazas()
  if (!res.success) return res
  return {
    success: true,
    data: res.data.filter((p) => p.estado === 'vacante'),
  }
}

function obtenerPlazaPorId(id) {
  const res = obtenerPlazas()
  if (!res.success) return res
  const plaza = res.data.find((p) => p.id === id)
  return plaza ? { success: true, data: plaza } : { success: false, error: 'Plaza no encontrada' }
}

function obtenerPlazaPorCodigo(codigo) {
  const res = obtenerPlazas()
  if (!res.success) return res
  const plaza = res.data.find((p) => p.codigo === codigo)
  return plaza ? { success: true, data: plaza } : { success: false, error: 'Plaza no encontrada' }
}

function crearPlaza(plaza) {
  const res = obtenerDatos()
  if (!res.success) return res

  const maxNum = res.data.plazas.reduce((max, p) => {
    const num = parseInt(p.id.split('-')[1])
    return num > max ? num : max
  }, 0)

  const nuevaPlaza = {
    ...plaza,
    id: `PLZ-${String(maxNum + 1).padStart(3, '0')}`,
    empleadoId: null,
    empleadoNombre: null,
    fechaCreacion: new Date().toISOString(),
  }

  res.data.plazas.push(nuevaPlaza)
  res.data.historial.push({
    fecha: new Date().toISOString(),
    accion: 'Plaza creada',
    usuario: 'Administrador',
    detalles: `Plaza ${nuevaPlaza.codigo} - ${nuevaPlaza.cargo}`,
  })

  guardarDatos(res.data)
  return { success: true, data: nuevaPlaza, message: 'Plaza creada exitosamente' }
}

function actualizarPlaza(id, datos) {
  const res = obtenerDatos()
  if (!res.success) return res

  const index = res.data.plazas.findIndex((p) => p.id === id)
  if (index === -1) {
    return { success: false, error: 'Plaza no encontrada' }
  }

  res.data.plazas[index] = { ...res.data.plazas[index], ...datos }
  res.data.historial.push({
    fecha: new Date().toISOString(),
    accion: 'Plaza actualizada',
    usuario: 'Administrador',
    detalles: `Plaza ${res.data.plazas[index].codigo}`,
  })

  guardarDatos(res.data)
  return { success: true, data: res.data.plazas[index], message: 'Plaza actualizada' }
}

function eliminarPlaza(id) {
  const res = obtenerDatos()
  if (!res.success) return res

  const index = res.data.plazas.findIndex((p) => p.id === id)
  if (index === -1) {
    return { success: false, error: 'Plaza no encontrada' }
  }

  const plaza = res.data.plazas[index]
  if (plaza.estado === 'ocupada') {
    return { success: false, error: 'No se puede eliminar una plaza ocupada. Primero desocúpela.' }
  }

  res.data.plazas.splice(index, 1)
  res.data.historial.push({
    fecha: new Date().toISOString(),
    accion: 'Plaza eliminada',
    usuario: 'Administrador',
    detalles: `Plaza ${plaza.codigo}`,
  })

  guardarDatos(res.data)
  return { success: true, data: plaza, message: 'Plaza eliminada' }
}

/**
 * Asigna un empleado a una plaza vacante.
 * Regla gubernamental: solo se puede asignar a plazas vacantes.
 */
function asignarEmpleadoAPlaza(plazaId, empleadoId, empleadoNombre) {
  const res = obtenerDatos()
  if (!res.success) return res

  const plaza = res.data.plazas.find((p) => p.id === plazaId)
  if (!plaza) {
    return { success: false, error: 'Plaza no encontrada' }
  }

  if (plaza.estado === 'ocupada') {
    return {
      success: false,
      error: `La plaza ${plaza.codigo} ya está ocupada por ${plaza.empleadoNombre}`,
    }
  }

  if (plaza.estado !== 'vacante') {
    return {
      success: false,
      error: `La plaza ${plaza.codigo} no está disponible (estado: ${plaza.estado})`,
    }
  }

  plaza.estado = 'ocupada'
  plaza.empleadoId = empleadoId
  plaza.empleadoNombre = empleadoNombre
  plaza.fechaOcupacion = new Date().toISOString()

  res.data.historial.push({
    fecha: new Date().toISOString(),
    accion: 'Plaza ocupada',
    usuario: 'Administrador',
    detalles: `Plaza ${plaza.codigo} asignada a ${empleadoNombre}`,
  })

  guardarDatos(res.data)
  return { success: true, data: plaza, message: `Empleado asignado a plaza ${plaza.codigo}` }
}

/**
 * Desocupa una plaza (cuando se elimina o traslada un empleado).
 */
function desocuparPlaza(plazaId) {
  const res = obtenerDatos()
  if (!res.success) return res

  const plaza = res.data.plazas.find((p) => p.id === plazaId)
  if (!plaza) {
    return { success: false, error: 'Plaza no encontrada' }
  }

  const nombreAnterior = plaza.empleadoNombre
  plaza.estado = 'vacante'
  plaza.empleadoId = null
  plaza.empleadoNombre = null
  plaza.fechaOcupacion = null

  res.data.historial.push({
    fecha: new Date().toISOString(),
    accion: 'Plaza desocupada',
    usuario: 'Administrador',
    detalles: `Plaza ${plaza.codigo} desocupada (era: ${nombreAnterior})`,
  })

  guardarDatos(res.data)
  return { success: true, data: plaza, message: `Plaza ${plaza.codigo} ahora está vacante` }
}

function obtenerEstadisticas() {
  const res = obtenerPlazas()
  if (!res.success) return res

  const plazas = res.data
  const porEstado = {}
  const porDepartamento = {}
  const totalSalario = plazas.reduce((sum, p) => sum + (Number(p.salario) || 0), 0)

  plazas.forEach((p) => {
    porEstado[p.estado] = (porEstado[p.estado] || 0) + 1
    porDepartamento[p.departamento] = (porDepartamento[p.departamento] || 0) + 1
  })

  return {
    success: true,
    data: {
      total: plazas.length,
      vacantes: porEstado['vacante'] || 0,
      ocupadas: porEstado['ocupada'] || 0,
      suspendidas: porEstado['suspendida'] || 0,
      porEstado,
      porDepartamento,
      totalSalarioPresupuestado: totalSalario,
    },
  }
}

function obtenerOrganigrama() {
  const res = obtenerDatos()
  if (!res.success) return res

  const organigrama = DEPARTAMENTOS_OFICIALES.map((depto) => {
    const plazas = res.data.plazas.filter((p) => p.departamento === depto.id)
    return {
      ...depto,
      plazas,
      totalPlazas: plazas.length,
      plazasOcupadas: plazas.filter((p) => p.estado === 'ocupada').length,
      plazasVacantes: plazas.filter((p) => p.estado === 'vacante').length,
    }
  })

  return { success: true, data: organigrama }
}

export const estructuraOrgService = {
  inicializar,
  obtenerDatos,
  obtenerPlazas,
  obtenerPlazasPorDepartamento,
  obtenerPlazasVacantes,
  obtenerPlazaPorId,
  obtenerPlazaPorCodigo,
  crearPlaza,
  actualizarPlaza,
  eliminarPlaza,
  asignarEmpleadoAPlaza,
  desocuparPlaza,
  obtenerEstadisticas,
  obtenerOrganigrama,
}

export default estructuraOrgService
