import {
  DATOS_INICIALES_ACTIVOS,
  DATOS_INICIALES_MOVIMIENTOS,
  DATOS_INICIALES_ALERTAS,
} from '../constants/inventarioConstants'

const STORAGE_KEY = 'inventarioMinisterio'

function _cargarDesdeStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const datos = JSON.parse(raw)
      return {
        activos: Array.isArray(datos.activos) ? datos.activos : [...DATOS_INICIALES_ACTIVOS],
        movimientos: Array.isArray(datos.movimientos) ? datos.movimientos : [...DATOS_INICIALES_MOVIMIENTOS],
        alertas: Array.isArray(datos.alertas) ? datos.alertas : [...DATOS_INICIALES_ALERTAS],
      }
    }
  } catch (e) {
    console.error('Error leyendo inventario de localStorage:', e)
  }
  const datosIniciales = {
    activos: [...DATOS_INICIALES_ACTIVOS],
    movimientos: [...DATOS_INICIALES_MOVIMIENTOS],
    alertas: [...DATOS_INICIALES_ALERTAS],
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(datosIniciales))
  return datosIniciales
}

function _guardarEnStorage(datos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(datos))
}

function obtenerInventario() {
  const data = _cargarDesdeStorage()
  return { success: true, data }
}

function obtenerActivos() {
  const data = _cargarDesdeStorage()
  return { success: true, data: data.activos }
}

function obtenerActivoPorId(id) {
  const data = _cargarDesdeStorage()
  const found = data.activos.find((a) => a.id === id)
  if (!found) return { success: false, error: 'Activo no encontrado' }
  return { success: true, data: found }
}

function crearActivo(activoData) {
  const data = _cargarDesdeStorage()
  const maxId = data.activos.reduce((max, a) => Math.max(max, a.id || 0), 0)

  const nuevoActivo = {
    ...activoData,
    id: activoData.id || maxId + 1,
    estado: activoData.estado || 'Disponible',
    fechaRegistro: activoData.fechaRegistro || new Date().toLocaleDateString('es-VE'),
    valorActual: activoData.valorActual || activoData.valorCompra || 0,
    cantidad: activoData.cantidad || 1,
  }

  data.activos.push(nuevoActivo)

  const nuevoMovimiento = {
    id: data.movimientos.length + 1,
    tipo: 'Asignacion',
    activo: nuevoActivo.nombre,
    codigoActivo: nuevoActivo.codigo,
    cantidad: 1,
    ubicacionOrigen: 'Nuevo Ingreso',
    ubicacionDestino: nuevoActivo.ubicacion,
    motivo: 'Alta de nuevo activo',
    usuario: 'Administrador',
    fecha: new Date().toLocaleString(),
    referencia: 'ALTA-ACTIVO',
  }
  data.movimientos.unshift(nuevoMovimiento)

  _guardarEnStorage(data)
  return { success: true, data: nuevoActivo, message: 'Activo creado exitosamente' }
}

function actualizarActivo(id, datosActualizados) {
  const data = _cargarDesdeStorage()
  const index = data.activos.findIndex((a) => a.id === id)
  if (index === -1) return { success: false, error: 'Activo no encontrado' }

  data.activos[index] = { ...data.activos[index], ...datosActualizados }
  _guardarEnStorage(data)
  return { success: true, data: data.activos[index], message: 'Activo actualizado exitosamente' }
}

function eliminarActivo(id) {
  const data = _cargarDesdeStorage()
  const filtrados = data.activos.filter((a) => a.id !== id)
  if (filtrados.length === data.activos.length) return { success: false, error: 'Activo no encontrado' }

  data.activos = filtrados
  _guardarEnStorage(data)
  return { success: true, message: 'Activo eliminado exitosamente' }
}

function registrarMovimiento(movimientoData) {
  const data = _cargarDesdeStorage()
  const nuevoMovimiento = {
    ...movimientoData,
    id: data.movimientos.length + 1,
    fecha: movimientoData.fecha || new Date().toLocaleString(),
  }
  data.movimientos.unshift(nuevoMovimiento)
  _guardarEnStorage(data)
  return { success: true, data: nuevoMovimiento, message: 'Movimiento registrado' }
}

function obtenerMovimientos() {
  const data = _cargarDesdeStorage()
  return { success: true, data: data.movimientos }
}

function obtenerAlertas() {
  const data = _cargarDesdeStorage()
  return { success: true, data: data.alertas }
}

function obtenerEstadisticas() {
  const data = _cargarDesdeStorage()
  const activos = data.activos
  return {
    success: true,
    data: {
      totalActivos: activos.length,
      valorTotalActivos: activos.reduce((sum, a) => sum + (a.valorActual || 0), 0),
      activosEnUso: activos.filter((a) => a.estado === 'En Uso').length,
      activosMantenimiento: activos.filter((a) => a.estado === 'En Mantenimiento').length,
      totalMovimientos: data.movimientos.length,
      totalAlertas: data.alertas.length,
    },
  }
}

export const inventarioService = {
  obtenerInventario,
  obtenerActivos,
  obtenerActivoPorId,
  crearActivo,
  actualizarActivo,
  eliminarActivo,
  registrarMovimiento,
  obtenerMovimientos,
  obtenerAlertas,
  obtenerEstadisticas,
}

export default inventarioService
