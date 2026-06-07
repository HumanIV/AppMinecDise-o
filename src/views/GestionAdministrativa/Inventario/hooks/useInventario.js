import { useState, useEffect, useMemo, useCallback } from 'react'
import {
  CATEGORIAS,
  UBICACIONES,
  DATOS_INICIALES_ACTIVOS,
  DATOS_INICIALES_MOVIMIENTOS,
  DATOS_INICIALES_ALERTAS,
} from '../constants/inventarioConstants'
import inventarioService from '../services/inventarioService'
import { proveedoresService } from '../../Proveedores/services/proveedoresService'
import { cuadrillaService } from '../../cuadrillas/services/cuadrillaService'

const useInventario = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [visibleModal, setVisibleModal] = useState(false)
  const [modalType, setModalType] = useState(null)
  const [selectedItem, setSelectedItem] = useState(null)

  const [filtros, setFiltros] = useState({
    busqueda: '',
    categoria: '',
    estado: '',
    ubicacion: '',
  })

  const [activos, setActivos] = useState([])
  const [movimientos, setMovimientos] = useState([])
  const [alertas, setAlertas] = useState([])
  const [proveedores, setProveedores] = useState([])
  const [cuadrillas, setCuadrillas] = useState([])

  const [formActivo, setFormActivo] = useState({
    codigo: '',
    nombre: '',
    categoria: '',
    subcategoria: '',
    descripcion: '',
    ubicacion: '',
    departamento: '',
    responsable: '',
    modelo: '',
    marca: '',
    estado: 'Disponible',
    fechaRegistro: '',
    valorCompra: '',
    valorActual: '',
    garantia: '',
    proveedorId: '',
    proveedorNombre: '',
    condiciones: '',
    mantenimiento: '',
    tipoActivo: 'contable',
    matricula: '',
    tipoVehiculo: '',
    color: '',
  })

  const [formMovimiento, setFormMovimiento] = useState({
    tipo: 'Asignación',
    activoId: '',
    cantidad: '1',
    ubicacionOrigen: '',
    ubicacionDestino: '',
    motivo: '',
    referencia: '',
  })

  useEffect(() => {
    const invRes = inventarioService.obtenerInventario()
    if (invRes.success) {
      setActivos(invRes.data.activos.length > 0 ? invRes.data.activos : DATOS_INICIALES_ACTIVOS)
      setMovimientos(invRes.data.movimientos.length > 0 ? invRes.data.movimientos : DATOS_INICIALES_MOVIMIENTOS)
      setAlertas(invRes.data.alertas.length > 0 ? invRes.data.alertas : DATOS_INICIALES_ALERTAS)
    } else {
      setActivos(DATOS_INICIALES_ACTIVOS)
      setMovimientos(DATOS_INICIALES_MOVIMIENTOS)
      setAlertas(DATOS_INICIALES_ALERTAS)
    }

    const provRes = proveedoresService.obtenerProveedores()
    if (provRes.success) {
      setProveedores(provRes.data)
    }

    const cuadRes = cuadrillaService.obtenerCuadrillas()
    if (cuadRes.success) {
      setCuadrillas(cuadRes.data)
    }
  }, [])

  const activosFiltrados = useMemo(() => {
    return activos.filter((activo) => {
      const matchBusqueda =
        !filtros.busqueda ||
        activo.nombre.toLowerCase().includes(filtros.busqueda.toLowerCase()) ||
        activo.codigo.toLowerCase().includes(filtros.busqueda.toLowerCase()) ||
        (activo.serial && activo.serial.toLowerCase().includes(filtros.busqueda.toLowerCase()))

      const matchCategoria = !filtros.categoria || activo.categoria === filtros.categoria
      const matchEstado = !filtros.estado || activo.estado === filtros.estado
      const matchUbicacion = !filtros.ubicacion || activo.ubicacion.includes(filtros.ubicacion)

      return matchBusqueda && matchCategoria && matchEstado && matchUbicacion
    })
  }, [activos, filtros])

  const metricas = useMemo(() => {
    const totalActivos = activos.length
    const valorTotalActivos = activos.reduce((sum, a) => sum + a.valorActual, 0)
    const activosEnUso = activos.filter((a) => a.estado === 'En Uso').length
    const activosMantenimiento = activos.filter((a) => a.estado === 'En Mantenimiento').length

    const distribucionCategorias = CATEGORIAS.map((cat) => ({
      ...cat,
      cantidad: activos.filter((a) => a.categoria === cat.nombre).length,
      valor: activos
        .filter((a) => a.categoria === cat.nombre)
        .reduce((sum, a) => sum + a.valorActual, 0),
    }))

    const ocupacionTotal =
      UBICACIONES.reduce(
        (sum, u) => (u.ocupacion !== 'N/A' ? sum + parseInt(u.ocupacion) : sum),
        0,
      ) / UBICACIONES.filter((u) => u.ocupacion !== 'N/A').length

    return {
      totalActivos,
      valorTotalActivos,
      activosEnUso,
      activosMantenimiento,
      distribucionCategorias,
      ocupacionTotal,
    }
  }, [activos])

  const handleOpenModal = useCallback((type, item = null) => {
    setModalType(type)
    setSelectedItem(item)
    setVisibleModal(true)
  }, [])

  const handleCloseModal = useCallback(() => {
    setVisibleModal(false)
    setModalType(null)
    setSelectedItem(null)
  }, [])

  const handleFiltroChange = useCallback((campo, valor) => {
    setFiltros((prev) => ({ ...prev, [campo]: valor }))
  }, [])

  const limpiarFiltros = useCallback(() => {
    setFiltros({ busqueda: '', categoria: '', estado: '', ubicacion: '' })
  }, [])

  const refreshData = useCallback(async () => {
    setLoading(true)
    try {
      const invRes = inventarioService.obtenerInventario()
      if (invRes.success) {
        setActivos(invRes.data.activos || [])
        setMovimientos(invRes.data.movimientos || [])
        setAlertas(invRes.data.alertas || [])
      }
    } catch (err) {
      setError(err)
    } finally {
      setLoading(false)
    }
  }, [])

  const agregarActivo = useCallback(
    (e) => {
      e.preventDefault()

      if (!formActivo.nombre?.trim()) {
        setError('El nombre del activo es obligatorio')
        return
      }
      if (!formActivo.categoria) {
        setError('La categoria es obligatoria')
        return
      }
      if (!formActivo.departamento) {
        setError('El departamento es obligatorio')
        return
      }
      if (!formActivo.ubicacion) {
        setError('La ubicacion es obligatoria')
        return
      }
      if (!formActivo.valorCompra) {
        setError('El valor de compra es obligatorio')
        return
      }
      if (isNaN(Number(formActivo.valorCompra)) || Number(formActivo.valorCompra) <= 0) {
        setError('El valor de compra debe ser un número válido mayor a 0')
        return
      }
      if (formActivo.categoria === 'Vehículos' && !formActivo.matricula) {
        setError('La matricula del vehiculo es obligatoria')
        return
      }
      if (formActivo.categoria === 'Vehículos' && !formActivo.tipoVehiculo) {
        setError('El tipo de vehiculo es obligatorio')
        return
      }

      const valorDeCompra = parseFloat(formActivo.valorCompra) || 0

      const nuevoActivo = {
        id: activos.length > 0 ? Math.max(...activos.map((a) => a.id)) + 1 : 1,
        codigo:
          formActivo.codigo ||
          `MINECO-${formActivo.categoria?.substring(0, 3).toUpperCase() || 'XXX'}-${String(activos.length + 1).padStart(3, '0')}`,
        nombre: formActivo.nombre,
        categoria: formActivo.categoria,
        subcategoria: formActivo.subcategoria || '',
        descripcion: formActivo.descripcion || '',
        ubicacion: formActivo.ubicacion,
        departamento: formActivo.departamento,
        responsable: formActivo.responsable || '',
        modelo: formActivo.modelo || '',
        marca: formActivo.marca || '',
        estado: 'Disponible',
        fechaRegistro: new Date().toLocaleDateString('es-VE'),
        valorCompra: valorDeCompra,
        valorActual: valorDeCompra,
        garantia: formActivo.garantia || '',
        proveedorId: formActivo.proveedorId || '',
        proveedorNombre: formActivo.proveedorNombre || '',
        condiciones: formActivo.condiciones || '',
        mantenimiento: formActivo.mantenimiento || '',
        tipoActivo: formActivo.tipoActivo || 'contable',
        cantidad: 1,
        matricula: formActivo.matricula || '',
        tipoVehiculo: formActivo.tipoVehiculo || '',
        color: formActivo.color || '',
      }

      setActivos([...activos, nuevoActivo])

      const nuevoMovimiento = {
        id: movimientos.length + 1,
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

      setMovimientos([nuevoMovimiento, ...movimientos])
      setError(null)
      setFormActivo({
        codigo: '',
        nombre: '',
        categoria: '',
        subcategoria: '',
        descripcion: '',
        ubicacion: '',
        departamento: '',
        responsable: '',
        modelo: '',
        marca: '',
        estado: 'Disponible',
        fechaRegistro: '',
        valorCompra: '',
        valorActual: '',
        garantia: '',
        proveedorId: '',
        proveedorNombre: '',
        condiciones: '',
        mantenimiento: '',
        tipoActivo: 'contable',
        matricula: '',
        tipoVehiculo: '',
        color: '',
      })
      handleCloseModal()
    },
    [activos, movimientos, formActivo, handleCloseModal],
  )

  const registrarMovimiento = useCallback(
    (movimientoData) => {
      const activo = activos.find((a) => a.id === parseInt(movimientoData.activoId))
      if (!activo) return null

      const nuevaSolicitud = {
        id: Date.now(),
        cuadrillaId: movimientoData.cuadrillaId || null,
        cuadrillaNombre: movimientoData.cuadrillaNombre || null,
        activoId: activo.id,
        activoNombre: activo.nombre,
        activoCodigo: activo.codigo,
        cantidad: parseInt(movimientoData.cantidad) || 1,
        observaciones: movimientoData.motivo || '',
        estado: 'Pendiente',
        origen: 'inventario',
        origenDetalle: `Movimiento ${movimientoData.tipo} - De: ${movimientoData.ubicacionOrigen || 'N/A'} A: ${movimientoData.ubicacionDestino}`,
        fechaSolicitud: new Date().toLocaleString(),
        fechaAprobacion: null,
        aprobadoPor: null,
        tipoMovimiento: movimientoData.tipo,
        ubicacionOrigen: movimientoData.ubicacionOrigen,
        ubicacionDestino: movimientoData.ubicacionDestino,
        motivo: movimientoData.motivo,
        referencia: movimientoData.referencia || `MOV-SOL-${Date.now()}`,
      }

      setFormMovimiento({
        tipo: 'Asignacion',
        activoId: '',
        cantidad: '1',
        ubicacionOrigen: '',
        ubicacionDestino: '',
        motivo: '',
        referencia: '',
        cuadrillaId: '',
        cuadrillaNombre: '',
      })
      handleCloseModal()
      return nuevaSolicitud
    },
    [activos, handleCloseModal],
  )

  const generarReporte = useCallback((tipo) => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
    }, 1500)
  }, [])

  return {
    loading,
    error,
    activeTab,
    setActiveTab,
    visibleModal,
    modalType,
    selectedItem,
    filtros,
    activos: activosFiltrados,
    todosActivos: activos,
    movimientos,
    alertas,
    metricas,
    formActivo,
    setFormActivo,
    formMovimiento,
    setFormMovimiento,
    proveedores,
    cuadrillas,
    handleFiltroChange,
    limpiarFiltros,
    refreshData,
    handleOpenModal,
    handleCloseModal,
    agregarActivo,
    registrarMovimiento,
    generarReporte,
  }
}

export default useInventario
