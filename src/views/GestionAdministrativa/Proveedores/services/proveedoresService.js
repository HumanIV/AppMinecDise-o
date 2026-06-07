import { DATOS_INICIALES_PROVEEDORES } from '../constants/proveedoresConstants'

const STORAGE_KEY = 'proveedoresMinisterio'

function _cargarDesdeStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const datos = JSON.parse(raw)
      return Array.isArray(datos) ? datos : [...DATOS_INICIALES_PROVEEDORES]
    }
  } catch (e) {
    console.error('Error leyendo proveedores de localStorage:', e)
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DATOS_INICIALES_PROVEEDORES))
  return [...DATOS_INICIALES_PROVEEDORES]
}

function _guardarEnStorage(proveedores) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(proveedores))
}

function obtenerProveedores() {
  const data = _cargarDesdeStorage()
  return { success: true, data, total: data.length }
}

function obtenerProveedorPorId(id) {
  const proveedores = _cargarDesdeStorage()
  const found = proveedores.find((p) => p.id === id)
  if (!found) return { success: false, error: 'Proveedor no encontrado' }
  return { success: true, data: found }
}

function crearProveedor(proveedorData) {
  const proveedores = _cargarDesdeStorage()
  const maxId = proveedores.reduce((max, p) => Math.max(max, p.id || 0), 0)

  const nuevoProveedor = {
    ...proveedorData,
    id: proveedorData.id || maxId + 1,
    rating: proveedorData.rating || 4.0,
  }

  proveedores.push(nuevoProveedor)
  _guardarEnStorage(proveedores)
  return { success: true, data: nuevoProveedor, message: 'Proveedor creado exitosamente' }
}

function actualizarProveedor(id, datosActualizados) {
  const proveedores = _cargarDesdeStorage()
  const index = proveedores.findIndex((p) => p.id === id)
  if (index === -1) return { success: false, error: 'Proveedor no encontrado' }

  proveedores[index] = { ...proveedores[index], ...datosActualizados }
  _guardarEnStorage(proveedores)
  return { success: true, data: proveedores[index], message: 'Proveedor actualizado exitosamente' }
}

function obtenerActivosVinculados(proveedorId) {
  try {
    const raw = localStorage.getItem('inventarioMinisterio')
    if (!raw) return []
    const data = JSON.parse(raw)
    if (!data || !Array.isArray(data.activos)) return []
    return data.activos.filter((a) => a.proveedorId === proveedorId || a.proveedorNombre === obtenerProveedorPorId(proveedorId).data?.nombre)
  } catch {
    return []
  }
}

function eliminarProveedor(id) {
  const proveedores = _cargarDesdeStorage()
  const filtrados = proveedores.filter((p) => p.id !== id)
  if (filtrados.length === proveedores.length) return { success: false, error: 'Proveedor no encontrado' }

  const activosVinculados = obtenerActivosVinculados(id)
  if (activosVinculados.length > 0) {
    return {
      success: false,
      error: `No se puede eliminar: ${activosVinculados.length} activo(s) en inventario están vinculados a este proveedor`,
      activosVinculados,
    }
  }

  _guardarEnStorage(filtrados)
  return { success: true, message: 'Proveedor eliminado exitosamente' }
}

function obtenerEstadisticas() {
  const proveedores = _cargarDesdeStorage()
  return {
    success: true,
    data: {
      total: proveedores.length,
      activos: proveedores.filter((p) => p.estado === 'Activo').length,
      inactivos: proveedores.filter((p) => p.estado === 'Inactivo').length,
      suspendidos: proveedores.filter((p) => p.estado === 'Suspendido').length,
    },
  }
}

export const proveedoresService = {
  obtenerProveedores,
  obtenerProveedorPorId,
  crearProveedor,
  actualizarProveedor,
  eliminarProveedor,
  obtenerEstadisticas,
}

export default proveedoresService
