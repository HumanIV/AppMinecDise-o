import { DATOS_INICIALES_CUADRILLAS } from '../constants/cuadrillasConstants'

const STORAGE_KEY = 'cuadrillasMinisterio'

function _cargarDesdeStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const datos = JSON.parse(raw)
      return Array.isArray(datos) ? datos : []
    }
  } catch (e) {
    console.error('Error leyendo cuadrillas de localStorage:', e)
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DATOS_INICIALES_CUADRILLAS))
  return [...DATOS_INICIALES_CUADRILLAS]
}

function _guardarEnStorage(cuadrillas) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cuadrillas))
}

function obtenerCuadrillas() {
  const data = _cargarDesdeStorage()
  return { success: true, data, total: data.length }
}

function obtenerCuadrillaPorId(id) {
  const cuadrillas = _cargarDesdeStorage()
  const found = cuadrillas.find((c) => c.id === id)
  if (!found) return { success: false, error: 'Cuadrilla no encontrada' }
  return { success: true, data: found }
}

function crearCuadrilla(cuadrillaData) {
  const cuadrillas = _cargarDesdeStorage()

  const zonaPrefix = (cuadrillaData.zona || 'GEN').replace('Zona ', '').toUpperCase()
  const count = cuadrillas.filter((c) => c.zona === cuadrillaData.zona).length + 1

  const nuevaCuadrilla = {
    ...cuadrillaData,
    id: cuadrillaData.id || `${zonaPrefix}-OBREROS-${String(count).padStart(3, '0')}`,
    nombre: cuadrillaData.nombre || `${zonaPrefix}-OBREROS-${String(count).padStart(3, '0')}`,
    fechaCreacion: new Date().toISOString(),
    estado: cuadrillaData.estado || 'activa',
    disponible: true,
    tareasActuales: cuadrillaData.tareasActuales || [],
    integrantes: cuadrillaData.integrantes || [],
    especialidad: cuadrillaData.especialidad || [],
  }

  cuadrillas.push(nuevaCuadrilla)
  _guardarEnStorage(cuadrillas)
  return { success: true, data: nuevaCuadrilla, message: 'Cuadrilla creada exitosamente' }
}

function actualizarCuadrilla(id, datosActualizados) {
  const cuadrillas = _cargarDesdeStorage()
  const index = cuadrillas.findIndex((c) => c.id === id)
  if (index === -1) return { success: false, error: 'Cuadrilla no encontrada' }

  cuadrillas[index] = {
    ...cuadrillas[index],
    ...datosActualizados,
    fechaActualizacion: new Date().toISOString(),
  }
  _guardarEnStorage(cuadrillas)
  return { success: true, data: cuadrillas[index], message: 'Cuadrilla actualizada exitosamente' }
}

function eliminarCuadrilla(id) {
  const cuadrillas = _cargarDesdeStorage()
  const index = cuadrillas.findIndex((c) => c.id === id)
  if (index === -1) return { success: false, error: 'Cuadrilla no encontrada' }

  cuadrillas.splice(index, 1)
  _guardarEnStorage(cuadrillas)
  return { success: true, message: 'Cuadrilla eliminada exitosamente' }
}

function obtenerEstadisticasCuadrillas() {
  const cuadrillas = _cargarDesdeStorage()
  const total = cuadrillas.length
  const activas = cuadrillas.filter((c) => c.estado === 'activa').length
  return {
    success: true,
    data: {
      total,
      activas,
      inactivas: total - activas,
      capacidadTotal: cuadrillas.reduce((s, c) => s + (c.capacidad || 0), 0),
      cuadrillasPorZona: cuadrillas.reduce((acc, c) => {
        acc[c.zona] = (acc[c.zona] || 0) + 1
        return acc
      }, {}),
    },
  }
}

export const cuadrillaService = {
  obtenerCuadrillas,
  obtenerCuadrillaPorId,
  crearCuadrilla,
  actualizarCuadrilla,
  eliminarCuadrilla,
  obtenerEstadisticasCuadrillas,
}

export default cuadrillaService
