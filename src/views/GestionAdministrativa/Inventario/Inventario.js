/** SISTEMA DE INVENTARIO Y ALMACÉN — MINISTERIO DEL ECOSOCIALISMO VENEZUELA */
import React, { useState, useEffect, useMemo } from 'react'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCardFooter,
  CContainer,
  CRow,
  CCol,
  CWidgetStatsF,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CBadge,
  CButton,
  CProgress,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CNav,
  CNavItem,
  CNavLink,
  CTabContent,
  CTabPane,
  CForm,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CFormTextarea,
  CAlert,
  CListGroup,
  CListGroupItem,
  CInputGroup,
  CInputGroupText,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CAccordion,
  CAccordionItem,
  CAccordionHeader,
  CAccordionBody,
  CProgressBar,
  CTooltip,
  CSpinner
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cilCarAlt,
  cilLaptop,
  cilDevices,

  cilWarning,
  cilCheckCircle,
  cilPlus,
  cilPencil,
  cilTrash,
  cilMagnifyingGlass,
  cilFilter,
  cilPrint,
  cilCloudDownload,
  cilChart,
  cilTags,
  cilBarcode,
  cilList,
  cilCalculator,
  cilArrowTop,
  cilArrowBottom,
  cilReload,
  cilInfo,
  cilSpeedometer,
  cilBell,
  cilCalendar,
  cilPeople,
  cilBuilding,
  cilLocationPin,
  cilClipboard,
  cilSettings,
  cilShieldAlt,
  cilGraph,
  cilInbox,
  cilExternalLink,
  cilZoom,
  cilSync,
  cilStorage,
  cilTruck,
  cilCart
} from '@coreui/icons'

const InventarioMinisterio = () => {
  /* ------------------ ESTADOS PRINCIPALES ------------------ */
  const [activeTab, setActiveTab] = useState('dashboard')
  const [visibleModal, setVisibleModal] = useState(false)
  const [modalType, setModalType] = useState(null)
  const [selectedItem, setSelectedItem] = useState(null)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [selectedResponsable, setSelectedResponsable] = useState('')

  /* ------------------ DATOS DEL MINISTERIO ------------------ */
  const [departamentos] = useState([
    'Dirección General',
    'Tecnología e Informática',
    'Logística y Transporte',
    'Administración y Finanzas',
    'Recursos Humanos',
    'Planificación y Proyectos',
    'Comunicaciones',
    'Almacén Central',
    'Mantenimiento'
  ])

  const [responsables] = useState([
    'Lic. María Rodríguez - Director General',
    'Ing. Carlos Pérez - Jefe de TI',
    'TSU. Pedro González - Logística',
    'Lic. Ana Martínez - Administración',
    'TSU. Luis Hernández - Mantenimiento',
    'Dra. Carmen López - Recursos Humanos'
  ])

  /* ------------------ ESTADOS DE DATOS ------------------ */
  const [activos, setActivos] = useState([
    {
      id: 1,
      codigo: 'MINECO-IT-001',
      nombre: 'Servidor Dell PowerEdge R740',
      categoria: 'Tecnología',
      subcategoria: 'Servidores',
      descripcion: 'Servidor empresarial para base de datos',
      ubicacion: 'Sala de Servidores - Piso 3',
      departamento: 'Tecnología e Informática',
      responsable: 'Ing. Carlos Pérez',
      serial: 'DLXPS740-2024-001',
      modelo: 'PowerEdge R740',
      marca: 'Dell',
      estado: 'En Uso',
      fechaAdquisicion: '2024-01-15',
      valorCompra: 12500.00,
      valorActual: 9800.00,
      garantia: '2026-01-15',
      proveedor: 'Tecnología Venezuela C.A.',
      condiciones: 'Funcionamiento óptimo',
      mantenimiento: 'Cada 6 meses'
    },
    {
      id: 2,
      codigo: 'MINECO-VEH-001',
      nombre: 'Camioneta Toyota Hilux 4x4',
      categoria: 'Vehículos',
      subcategoria: 'Camionetas',
      descripcion: 'Vehículo oficial para trabajo de campo',
      ubicacion: 'Estacionamiento Principal',
      departamento: 'Logística y Transporte',
      responsable: 'TSU. Pedro González',
      serial: 'VIN-TOYHILUX2024',
      modelo: 'Hilux 4x4 SR5',
      marca: 'Toyota',
      estado: 'Disponible',
      fechaAdquisicion: '2024-03-10',
      valorCompra: 45000.00,
      valorActual: 42000.00,
      kilometraje: '15,250 km',
      placa: 'ABC-123',
      seguro: 'Seguros Caracas',
      mantenimiento: 'Cada 5,000 km'
    },
    {
      id: 3,
      codigo: 'MINECO-COM-001',
      nombre: 'Computadora de Escritorio HP Elite',
      categoria: 'Tecnología',
      subcategoria: 'Computadoras',
      descripcion: 'Estación de trabajo para gestión administrativa',
      ubicacion: 'Oficina 304 - Dirección General',
      departamento: 'Dirección General',
      responsable: 'Lic. María Rodríguez',
      serial: 'HPELITE-2024-045',
      modelo: 'EliteDesk 800 G6',
      marca: 'HP',
      estado: 'En Uso',
      fechaAdquisicion: '2024-02-20',
      valorCompra: 850.00,
      valorActual: 750.00,
      especificaciones: 'i7, 16GB RAM, 512GB SSD',
      sistemaOperativo: 'Windows 11 Pro',
      mantenimiento: 'Anual'
    },
    {
      id: 4,
      codigo: 'MINECO-MOB-001',
      nombre: 'Conjunto de Oficina Ejecutivo',
      categoria: 'Mobiliario',
      subcategoria: 'Muebles',
      descripcion: 'Conjunto completo para oficina ejecutiva',
      ubicacion: 'Oficina 301 - Dirección',
      departamento: 'Dirección General',
      responsable: 'Lic. María Rodríguez',
      serial: 'MOB-EXEC-2024-01',
      modelo: 'Serie Ejecutiva',
      marca: 'Mobiliario Profesional',
      estado: 'En Uso',
      fechaAdquisicion: '2024-01-05',
      valorCompra: 3200.00,
      valorActual: 3000.00,
      componentes: 'Escritorio, silla ejecutiva, archivador, estantería',
      condiciones: 'Excelente estado'
    },
    {
      id: 5,
      codigo: 'MINECO-COM-002',
      nombre: 'Router Cisco Catalyst 9200',
      categoria: 'Comunicaciones',
      subcategoria: 'Redes',
      descripcion: 'Router empresarial para red interna',
      ubicacion: 'Sala de Comunicaciones',
      departamento: 'Tecnología e Informática',
      responsable: 'Ing. Carlos Pérez',
      serial: 'CISCO-9200-2024',
      modelo: 'Catalyst 9200',
      marca: 'Cisco',
      estado: 'Operativo',
      fechaAdquisicion: '2024-04-15',
      valorCompra: 1800.00,
      valorActual: 1600.00,
      especificaciones: '48 puertos Gigabit',
      mantenimiento: 'Cada 12 meses'
    },
    {
      id: 6,
      codigo: 'MINECO-HER-001',
      nombre: 'Kit de Herramientas Completas',
      categoria: 'Herramientas',
      subcategoria: 'Mantenimiento',
      descripcion: 'Kit completo para mantenimiento general',
      ubicacion: 'Bodega de Mantenimiento',
      departamento: 'Mantenimiento',
      responsable: 'TSU. Luis Hernández',
      serial: 'TOOL-KIT-2024',
      modelo: 'Kit Profesional 256 piezas',
      marca: 'Stanley',
      estado: 'Disponible',
      fechaAdquisicion: '2024-03-25',
      valorCompra: 450.00,
      valorActual: 420.00,
      componentes: 'Herramientas manuales, eléctricas y de medición'
    },
    {
      id: 7,
      codigo: 'MINECO-RAD-001',
      nombre: 'Radio Comunicación Motorola',
      categoria: 'Comunicaciones',
      subcategoria: 'Radios',
      descripcion: 'Equipo de comunicación para trabajo de campo',
      ubicacion: 'Oficina de Logística',
      departamento: 'Logística y Transporte',
      responsable: 'TSU. Pedro González',
      serial: 'MOTOROLA-RAD-001',
      modelo: 'MOTOTRBO SL 3000',
      marca: 'Motorola',
      estado: 'En Uso',
      fechaAdquisicion: '2024-02-10',
      valorCompra: 380.00,
      valorActual: 350.00,
      frecuencia: 'UHF 400-470 MHz',
      mantenimiento: 'Cada 6 meses'
    }
  ])

  const [movimientos, setMovimientos] = useState([
    {
      id: 1,
      tipo: 'Asignación',
      activo: 'Computadora de Escritorio HP Elite',
      codigoActivo: 'MINECO-COM-001',
      cantidad: 1,
      ubicacionOrigen: 'Almacén Central',
      ubicacionDestino: 'Oficina 304 - Dirección General',
      motivo: 'Asignación a Dirección General',
      usuario: 'Admin Sistema',
      fecha: '2024-02-25 09:30:00',
      referencia: 'ASIG-DIR-001'
    },
    {
      id: 2,
      tipo: 'Mantenimiento',
      activo: 'Servidor Dell PowerEdge R740',
      codigoActivo: 'MINECO-IT-001',
      cantidad: 1,
      ubicacionOrigen: 'Sala de Servidores',
      ubicacionDestino: 'Taller de Mantenimiento',
      motivo: 'Mantenimiento preventivo programado',
      usuario: 'TSU. Luis Hernández',
      fecha: '2024-03-15 14:00:00',
      referencia: 'MANT-IT-001'
    },
    {
      id: 3,
      tipo: 'Transferencia',
      activo: 'Kit de Herramientas Completas',
      codigoActivo: 'MINECO-HER-001',
      cantidad: 1,
      ubicacionOrigen: 'Bodega Principal',
      ubicacionDestino: 'Bodega de Mantenimiento',
      motivo: 'Reubicación por reorganización',
      usuario: 'TSU. Pedro González',
      fecha: '2024-04-01 11:15:00',
      referencia: 'TRF-MANT-001'
    },
    {
      id: 4,
      tipo: 'Baja',
      activo: 'Monitor LCD Samsung 24"',
      codigoActivo: 'MINECO-IT-015',
      cantidad: 1,
      ubicacionOrigen: 'Almacén Central',
      ubicacionDestino: 'Baja Técnica',
      motivo: 'Equipo obsoleto - fuera de servicio',
      usuario: 'Ing. Carlos Pérez',
      fecha: '2024-03-28 10:45:00',
      referencia: 'BAJA-TEC-001'
    }
  ])

  const [proveedores, setProveedores] = useState([
    {
      id: 1,
      nombre: 'Tecnología Venezuela C.A.',
      rif: 'J-30123456-7',
      contacto: 'Ing. Roberto Sánchez',
      telefono: '+58 276-1234567',
      email: 'compras@tecnologiave.com',
      direccion: 'Av. Libertador, San Cristóbal',
      categoria: 'Tecnología',
      estado: 'Activo',
      rating: 4.5
    },
    {
      id: 2,
      nombre: 'Automotriz Los Andes C.A.',
      rif: 'J-30765432-1',
      contacto: 'Sr. José Ramírez',
      telefono: '+58 276-7654321',
      email: 'ventas@automotrizandes.com',
      direccion: 'Zona Industrial Paramillo',
      categoria: 'Vehículos',
      estado: 'Activo',
      rating: 4.3
    },
    {
      id: 3,
      nombre: 'Mobiliario Oficina Plus',
      rif: 'J-30111222-3',
      contacto: 'Lic. Carmen Rojas',
      telefono: '+58 276-2223344',
      email: 'info@mobiliarioplus.com',
      direccion: 'Centro Comercial Sambil',
      categoria: 'Mobiliario',
      estado: 'Activo',
      rating: 4.2
    }
  ])

  const [categorias] = useState([
    { id: 1, nombre: 'Tecnología', icon: cilLaptop, color: 'info' },
    { id: 2, nombre: 'Vehículos', icon: cilCarAlt, color: 'success' },
    { id: 3, nombre: 'Mobiliario', icon: cilLaptop, color: 'warning' },
    { id: 4, nombre: 'Comunicaciones', icon: cilLaptop, color: 'primary' },
    { id: 5, nombre: 'Herramientas', icon: cilLaptop, color: 'danger' },
    { id: 6, nombre: 'Equipos Especiales', icon: cilDevices, color: 'secondary' }
  ])

  const [ubicaciones] = useState([
    { id: 1, nombre: 'Almacén Central', capacidad: '500 m²', ocupacion: '75%', responsable: 'TSU. Pedro González' },
    { id: 2, nombre: 'Sala de Servidores', capacidad: '80 m²', ocupacion: '90%', responsable: 'Ing. Carlos Pérez' },
    { id: 3, nombre: 'Taller de Mantenimiento', capacidad: '120 m²', ocupacion: '60%', responsable: 'TSU. Luis Hernández' },
    { id: 4, nombre: 'Estacionamiento Principal', capacidad: '30 vehículos', ocupacion: '70%', responsable: 'TSU. Pedro González' },
    { id: 5, nombre: 'Oficina Dirección General', capacidad: 'N/A', ocupacion: 'N/A', responsable: 'Lic. María Rodríguez' }
  ])

  const [ordenesCompra, setOrdenesCompra] = useState([
    {
      id: 1,
      numero: 'OC-MINECO-2024-001',
      proveedor: 'Tecnología Venezuela C.A.',
      fecha: '2024-01-10',
      estado: 'Completada',
      total: 25000.00,
      productos: [
        { nombre: 'Servidor Dell PowerEdge', cantidad: 1, precio: 12500.00 },
        { nombre: 'Computadoras HP Elite', cantidad: 10, precio: 1250.00 }
      ]
    },
    {
      id: 2,
      numero: 'OC-MINECO-2024-002',
      proveedor: 'Automotriz Los Andes C.A.',
      fecha: '2024-03-05',
      estado: 'Completada',
      total: 45000.00,
      productos: [
        { nombre: 'Camioneta Toyota Hilux', cantidad: 1, precio: 45000.00 }
      ]
    }
  ])

  const [alertas, setAlertas] = useState([
    { id: 1, tipo: 'mantenimiento', activo: 'Servidor Dell PowerEdge', mensaje: 'Mantenimiento preventivo próximo', fecha: '2024-06-15', prioridad: 'alta' },
    { id: 2, tipo: 'garantia', activo: 'Router Cisco Catalyst', mensaje: 'Garantía vence en 30 días', fecha: '2024-05-10', prioridad: 'media' },
    { id: 3, tipo: 'revision', activo: 'Camioneta Toyota Hilux', mensaje: 'Revisión de 20,000 km próxima', fecha: '2024-04-20', prioridad: 'alta' }
  ])

  const [conteosFisicos, setConteosFisicos] = useState([
    {
      id: 1,
      fecha: '2024-03-25',
      ubicacion: 'Almacén Central',
      responsable: 'Auditor Interno',
      activosContados: 45,
      activosTotales: 50,
      diferencia: 5,
      estado: 'Completado'
    }
  ])

  /* ------------------ ESTADOS DE FORMULARIOS ------------------ */
  const [formActivo, setFormActivo] = useState({
    codigo: '',
    nombre: '',
    categoria: '',
    subcategoria: '',
    descripcion: '',
    ubicacion: '',
    departamento: '',
    responsable: '',
    serial: '',
    modelo: '',
    marca: '',
    estado: 'Disponible',
    fechaAdquisicion: '',
    valorCompra: '',
    valorActual: '',
    garantia: '',
    proveedor: '',
    condiciones: '',
    mantenimiento: ''
  })

  const [formMovimiento, setFormMovimiento] = useState({
    tipo: 'Asignación',
    activoId: '',
    cantidad: '1',
    ubicacionOrigen: '',
    ubicacionDestino: '',
    motivo: '',
    referencia: ''
  })

  const [formProveedor, setFormProveedor] = useState({
    nombre: '',
    rif: '',
    contacto: '',
    telefono: '',
    email: '',
    direccion: '',
    categoria: '',
    estado: 'Activo'
  })

  /* ------------------ EFECTOS ------------------ */
  useEffect(() => {
    // Cargar datos del localStorage
    const datosGuardados = localStorage.getItem('inventarioMinisterio')
    if (datosGuardados) {
      try {
        const datos = JSON.parse(datosGuardados)
        if (datos.activos) setActivos(datos.activos)
        if (datos.movimientos) setMovimientos(datos.movimientos)
        if (datos.proveedores) setProveedores(datos.proveedores)
        if (datos.alertas) setAlertas(datos.alertas)
      } catch (error) {
        console.error('Error al cargar datos:', error)
      }
    }
  }, [])

  useEffect(() => {
    // Guardar datos en localStorage
    const datos = {
      activos,
      movimientos,
      proveedores,
      alertas
    }
    try {
      localStorage.setItem('inventarioMinisterio', JSON.stringify(datos))
    } catch (error) {
      console.error('Error al guardar datos:', error)
    }
  }, [activos, movimientos, proveedores, alertas])

  /* ------------------ CÁLCULOS Y MÉTRICAS ------------------ */
  const metricas = useMemo(() => {
    const totalActivos = activos.length
    const valorTotalActivos = activos.reduce((sum, a) => sum + a.valorActual, 0)
    const activosEnUso = activos.filter(a => a.estado === 'En Uso').length
    const activosMantenimiento = activos.filter(a => a.estado === 'En Mantenimiento').length
    
    const distribucionCategorias = categorias.map(cat => ({
      ...cat,
      cantidad: activos.filter(a => a.categoria === cat.nombre).length,
      valor: activos.filter(a => a.categoria === cat.nombre)
        .reduce((sum, a) => sum + a.valorActual, 0)
    }))

    return {
      totalActivos,
      valorTotalActivos,
      activosEnUso,
      activosMantenimiento,
      distribucionCategorias,
      ocupacionTotal: ubicaciones.reduce((sum, u) => 
        u.ocupacion !== 'N/A' ? sum + parseInt(u.ocupacion) : sum, 0) / 
        ubicaciones.filter(u => u.ocupacion !== 'N/A').length
    }
  }, [activos, categorias, ubicaciones])

  const getEstadoColor = (estado) => {
    switch(estado) {
      case 'En Uso': return 'success'
      case 'Disponible': return 'info'
      case 'En Mantenimiento': return 'warning'
      case 'Dañado': return 'danger'
      case 'Obsoleto': return 'secondary'
      case 'Baja': return 'dark'
      default: return 'info'
    }
  }

  const getTipoMovimientoColor = (tipo) => {
    switch(tipo) {
      case 'Asignación': return 'success'
      case 'Baja': return 'danger'
      case 'Transferencia': return 'info'
      case 'Mantenimiento': return 'warning'
      case 'Reparación': return 'warning'
      default: return 'secondary'
    }
  }

  /* ------------------ FUNCIONES PRINCIPALES ------------------ */
  const handleOpenModal = (type, item = null) => {
    setModalType(type)
    setSelectedItem(item)
    setVisibleModal(true)
  }

  const handleCloseModal = () => {
    setVisibleModal(false)
    setModalType(null)
    setSelectedItem(null)
  }

  const agregarActivo = (e) => {
    e.preventDefault()
    const nuevoActivo = {
      id: activos.length + 1,
      codigo: formActivo.codigo || `MINECO-${formActivo.categoria.substring(0, 3).toUpperCase()}-${String(activos.length + 1).padStart(3, '0')}`,
      nombre: formActivo.nombre,
      categoria: formActivo.categoria,
      subcategoria: formActivo.subcategoria,
      descripcion: formActivo.descripcion,
      ubicacion: formActivo.ubicacion,
      departamento: formActivo.departamento,
      responsable: formActivo.responsable,
      serial: formActivo.serial,
      modelo: formActivo.modelo,
      marca: formActivo.marca,
      estado: formActivo.estado,
      fechaAdquisicion: formActivo.fechaAdquisicion,
      valorCompra: parseFloat(formActivo.valorCompra),
      valorActual: parseFloat(formActivo.valorActual),
      garantia: formActivo.garantia,
      proveedor: formActivo.proveedor,
      condiciones: formActivo.condiciones,
      mantenimiento: formActivo.mantenimiento
    }

    setActivos([...activos, nuevoActivo])
    
    // Registrar movimiento de entrada
    const nuevoMovimiento = {
      id: movimientos.length + 1,
      tipo: 'Asignación',
      activo: nuevoActivo.nombre,
      codigoActivo: nuevoActivo.codigo,
      cantidad: 1,
      ubicacionOrigen: 'Nuevo Ingreso',
      ubicacionDestino: nuevoActivo.ubicacion,
      motivo: 'Alta de nuevo activo',
      usuario: 'Administrador',
      fecha: new Date().toLocaleString(),
      referencia: 'ALTA-ACTIVO'
    }

    setMovimientos([nuevoMovimiento, ...movimientos])
    setFormActivo({
      codigo: '',
      nombre: '',
      categoria: '',
      subcategoria: '',
      descripcion: '',
      ubicacion: '',
      departamento: '',
      responsable: '',
      serial: '',
      modelo: '',
      marca: '',
      estado: 'Disponible',
      fechaAdquisicion: '',
      valorCompra: '',
      valorActual: '',
      garantia: '',
      proveedor: '',
      condiciones: '',
      mantenimiento: ''
    })
    
    handleCloseModal()
    alert('✅ Activo registrado exitosamente')
  }

  const registrarMovimiento = (e) => {
    e.preventDefault()
    
    const activo = activos.find(a => a.id === parseInt(formMovimiento.activoId))
    if (!activo) {
      alert('❌ Activo no encontrado')
      return
    }

    const nuevoMovimiento = {
      id: movimientos.length + 1,
      tipo: formMovimiento.tipo,
      activo: activo.nombre,
      codigoActivo: activo.codigo,
      cantidad: parseInt(formMovimiento.cantidad),
      ubicacionOrigen: formMovimiento.ubicacionOrigen,
      ubicacionDestino: formMovimiento.ubicacionDestino,
      motivo: formMovimiento.motivo,
      usuario: 'Usuario Actual',
      fecha: new Date().toLocaleString(),
      referencia: formMovimiento.referencia || 'MOV-' + Date.now()
    }

    // Actualizar estado del activo
    const nuevoEstado = formMovimiento.tipo === 'Mantenimiento' ? 'En Mantenimiento' :
                       formMovimiento.tipo === 'Baja' ? 'Baja' : activo.estado

    const nuevaUbicacion = formMovimiento.ubicacionDestino || activo.ubicacion

    setActivos(activos.map(a => 
      a.id === activo.id 
        ? { 
            ...a, 
            estado: nuevoEstado,
            ubicacion: nuevaUbicacion
          }
        : a
    ))

    setMovimientos([nuevoMovimiento, ...movimientos])
    setFormMovimiento({
      tipo: 'Asignación',
      activoId: '',
      cantidad: '1',
      ubicacionOrigen: '',
      ubicacionDestino: '',
      motivo: '',
      referencia: ''
    })
    
    handleCloseModal()
    alert('✅ Movimiento registrado exitosamente')
  }

  const agregarProveedor = (e) => {
    e.preventDefault()
    
    const nuevoProveedor = {
      id: proveedores.length + 1,
      nombre: formProveedor.nombre,
      rif: formProveedor.rif,
      contacto: formProveedor.contacto,
      telefono: formProveedor.telefono,
      email: formProveedor.email,
      direccion: formProveedor.direccion,
      categoria: formProveedor.categoria,
      estado: formProveedor.estado,
      rating: 4.0
    }

    setProveedores([...proveedores, nuevoProveedor])
    setFormProveedor({
      nombre: '',
      rif: '',
      contacto: '',
      telefono: '',
      email: '',
      direccion: '',
      categoria: '',
      estado: 'Activo'
    })
    
    handleCloseModal()
    alert('✅ Proveedor registrado exitosamente')
  }

  const eliminarActivo = (id) => {
    if (window.confirm('¿Está seguro de dar de baja este activo?')) {
      setActivos(activos.filter(a => a.id !== id))
      alert('✅ Activo dado de baja exitosamente')
    }
  }

  const generarReporte = (tipo) => {
    setLoading(true)
    setTimeout(() => {
      alert(`📊 Reporte ${tipo} generado exitosamente`)
      setLoading(false)
    }, 1500)
  }

  /* ------------------ FILTROS Y BÚSQUEDA ------------------ */
  const activosFiltrados = useMemo(() => {
    return activos.filter(activo => {
      const matchesSearch = !searchTerm || 
        activo.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        activo.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        activo.serial.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesCategory = !selectedCategory || activo.categoria === selectedCategory
      const matchesLocation = !selectedLocation || activo.ubicacion.includes(selectedLocation)
      const matchesStatus = !selectedStatus || activo.estado === selectedStatus
      const matchesResponsable = !selectedResponsable || activo.responsable.includes(selectedResponsable)
      
      return matchesSearch && matchesCategory && matchesLocation && matchesStatus && matchesResponsable
    })
  }, [activos, searchTerm, selectedCategory, selectedLocation, selectedStatus, selectedResponsable])

  /* ------------------ RENDER ------------------ */
  return (
    <div className="inventario-ministerio">
      {/* Header Principal */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <div className="d-flex align-items-center mb-2">
            <CIcon icon={cilBuilding} className="me-2 text-success" size="xl" />
            <div>
              <h1 className="fw-bold mb-1 text-gradient-verde">
                Sistema de Gestión de Activos
              </h1>
              <p className="text-muted mb-0">
                Ministerio del Ecosocialismo • Táchira, San Cristóbal
              </p>
            </div>
          </div>
          <CBadge color="success" className="px-3 py-2">
            <CIcon icon={cilShieldAlt} className="me-2" />
            Gobierno de Venezuela
          </CBadge>
        </div>
        <div className="d-flex gap-2">
          <CDropdown>
            <CDropdownToggle color="primary">
              <CIcon icon={cilCloudDownload} className="me-2" />
              Reportes
            </CDropdownToggle>
            <CDropdownMenu>
              <CDropdownItem onClick={() => generarReporte('Inventario General')}>Inventario General</CDropdownItem>
              <CDropdownItem onClick={() => generarReporte('Activos por Departamento')}>Activos por Departamento</CDropdownItem>
              <CDropdownItem onClick={() => generarReporte('Valuación de Activos')}>Valuación de Activos</CDropdownItem>
              <CDropdownItem onClick={() => generarReporte('Movimientos')}>Movimientos</CDropdownItem>
            </CDropdownMenu>
          </CDropdown>
          <CButton color="success" onClick={() => handleOpenModal('activo')}>
            <CIcon icon={cilPlus} className="me-2" />
            Nuevo Activo
          </CButton>
        </div>
      </div>

      {/* KPI Cards - Dashboard */}
      <CRow className="mb-4 g-4">
        <CCol md={3}>
          <CWidgetStatsF
            color="info"
            icon={<CIcon icon={cilStorage} height={36} />}
            value={metricas.totalActivos.toString()}
            title="Total de Activos"
            footer={`${metricas.activosEnUso} en uso`}
          />
        </CCol>
        <CCol md={3}>
          <CWidgetStatsF
            color="success"
            icon={<CIcon icon={cilCalculator} height={36} />}
            value={`$${metricas.valorTotalActivos.toLocaleString()}`}
            title="Valor Total"
            footer="Valor actual estimado"
          />
        </CCol>
        <CCol md={3}>
          <CWidgetStatsF
            color="warning"
            icon={<CIcon icon={cilLaptop} height={36} />}
            value={metricas.activosMantenimiento.toString()}
            title="En Mantenimiento"
            footer="Requieren atención"
          />
        </CCol>
        <CCol md={3}>
          <CWidgetStatsF
            color="primary"
            icon={<CIcon icon={cilPeople} height={36} />}
            value={departamentos.length.toString()}
            title="Departamentos"
            footer="Con activos asignados"
          />
        </CCol>
      </CRow>

      {/* Alertas y Notificaciones */}
      {alertas.length > 0 && (
        <CCard className="mb-4 border-warning">
          <CCardBody className="p-3">
            <div className="d-flex align-items-center">
              <CIcon icon={cilBell} className="text-warning me-3" size="lg" />
              <div className="flex-grow-1">
                <h6 className="mb-1">Alertas del Sistema</h6>
                <div className="d-flex gap-3">
                  {alertas.slice(0, 3).map(alerta => (
                    <CBadge 
                      key={alerta.id} 
                      color={alerta.prioridad === 'alta' ? 'danger' : alerta.prioridad === 'media' ? 'warning' : 'info'}
                      className="px-3 py-2"
                    >
                      <CIcon icon={cilWarning} className="me-1" />
                      {alerta.mensaje}
                    </CBadge>
                  ))}
                </div>
              </div>
              <CButton size="sm" color="warning" variant="outline">
                Ver Todas
              </CButton>
            </div>
          </CCardBody>
        </CCard>
      )}

      {/* Navegación por pestañas */}
      <CCard className="shadow-sm border-0">
        <CCardHeader className="border-0 pt-3">
          <CNav variant="tabs" role="tablist" className="border-0">
            <CNavItem>
              <CNavLink
                active={activeTab === 'dashboard'}
                onClick={() => setActiveTab('dashboard')}
                className="border-0"
              >
                <CIcon icon={cilSpeedometer} className="me-2" />
                Dashboard
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink
                active={activeTab === 'activos'}
                onClick={() => setActiveTab('activos')}
                className="border-0"
              >
                <CIcon icon={cilStorage} className="me-2" />
                Activos
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink
                active={activeTab === 'movimientos'}
                onClick={() => setActiveTab('movimientos')}
                className="border-0"
              >
                <CIcon icon={cilTruck} className="me-2" />
                Movimientos
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink
                active={activeTab === 'proveedores'}
                onClick={() => setActiveTab('proveedores')}
                className="border-0"
              >
                <CIcon icon={cilPeople} className="me-2" />
                Proveedores
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink
                active={activeTab === 'ubicaciones'}
                onClick={() => setActiveTab('ubicaciones')}
                className="border-0"
              >
                <CIcon icon={cilLocationPin} className="me-2" />
                Ubicaciones
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink
                active={activeTab === 'reportes'}
                onClick={() => setActiveTab('reportes')}
                className="border-0"
              >
                <CIcon icon={cilGraph} className="me-2" />
                Reportes
              </CNavLink>
            </CNavItem>
          </CNav>
        </CCardHeader>

        <CCardBody className="pt-4">
          <CTabContent>
            {/* Pestaña: Dashboard */}
            <CTabPane visible={activeTab === 'dashboard'}>
              <CRow>
                <CCol md={8}>
                  <CCard className="mb-4">
                    <CCardHeader>
                      <h6 className="mb-0">Distribución de Activos por Categoría</h6>
                    </CCardHeader>
                    <CCardBody>
                      <div className="table-responsive">
                        <CTable hover>
                          <CTableHead>
                            <CTableRow>
                              <CTableHeaderCell>Categoría</CTableHeaderCell>
                              <CTableHeaderCell>Activos</CTableHeaderCell>
                              <CTableHeaderCell>Valor Total</CTableHeaderCell>
                              <CTableHeaderCell>En Uso</CTableHeaderCell>
                              <CTableHeaderCell>Estado</CTableHeaderCell>
                            </CTableRow>
                          </CTableHead>
                          <CTableBody>
                            {metricas.distribucionCategorias.map(cat => {
                              const activosCat = activos.filter(a => a.categoria === cat.nombre)
                              const enUsoCat = activosCat.filter(a => a.estado === 'En Uso').length
                              const porcentajeUso = activosCat.length > 0 ? (enUsoCat / activosCat.length) * 100 : 0
                              
                              return (
                                <CTableRow key={cat.id}>
                                  <CTableDataCell>
                                    <div className="d-flex align-items-center">
                                      <CIcon icon={cat.icon} className={`text-${cat.color} me-2`} />
                                      <span className="fw-semibold">{cat.nombre}</span>
                                    </div>
                                  </CTableDataCell>
                                  <CTableDataCell>
                                    <div className="fw-bold">{cat.cantidad}</div>
                                    <small className="text-muted">activos</small>
                                  </CTableDataCell>
                                  <CTableDataCell className="fw-bold">
                                    ${cat.valor.toLocaleString()}
                                  </CTableDataCell>
                                  <CTableDataCell>
                                    <div className="d-flex align-items-center">
                                      <div className="flex-grow-1 me-3">
                                        <CProgress value={porcentajeUso} color={cat.color} />
                                      </div>
                                      <small>{porcentajeUso.toFixed(0)}%</small>
                                    </div>
                                  </CTableDataCell>
                                  <CTableDataCell>
                                    <CBadge color={porcentajeUso > 80 ? 'success' : porcentajeUso > 50 ? 'warning' : 'danger'}>
                                      {porcentajeUso > 80 ? 'Óptimo' : porcentajeUso > 50 ? 'Regular' : 'Bajo'}
                                    </CBadge>
                                  </CTableDataCell>
                                </CTableRow>
                              )
                            })}
                          </CTableBody>
                        </CTable>
                      </div>
                    </CCardBody>
                  </CCard>

                  <CCard>
                    <CCardHeader>
                      <h6 className="mb-0">Movimientos Recientes</h6>
                    </CCardHeader>
                    <CCardBody>
                      <CListGroup>
                        {movimientos.slice(0, 5).map(mov => (
                          <CListGroupItem key={mov.id} className="d-flex justify-content-between align-items-center">
                            <div>
                              <div className="fw-semibold">{mov.activo}</div>
                              <small className="text-muted">
                                {mov.tipo} • {mov.fecha} • {mov.usuario}
                              </small>
                            </div>
                            <div className="text-end">
                              <CBadge color={getTipoMovimientoColor(mov.tipo)} className="mb-1">
                                {mov.cantidad} unidad
                              </CBadge>
                              <div className="small text-muted">{mov.referencia}</div>
                            </div>
                          </CListGroupItem>
                        ))}
                      </CListGroup>
                    </CCardBody>
                  </CCard>
                </CCol>

                <CCol md={4}>
                  <CCard className="mb-4">
                    <CCardHeader>
                      <h6 className="mb-0">Resumen por Departamento</h6>
                    </CCardHeader>
                    <CCardBody>
                      {departamentos.map(depto => {
                        const activosDepto = activos.filter(a => a.departamento === depto)
                        return activosDepto.length > 0 && (
                          <div key={depto} className="mb-3">
                            <div className="d-flex justify-content-between mb-1">
                              <span className="fw-semibold">{depto}</span>
                              <span>{activosDepto.length}</span>
                            </div>
                            <CProgress 
                              value={(activosDepto.length / metricas.totalActivos) * 100} 
                              color="success" 
                            />
                          </div>
                        )
                      })}
                    </CCardBody>
                  </CCard>

                  <CCard>
                    <CCardHeader>
                      <h6 className="mb-0">Ocupación de Ubicaciones</h6>
                    </CCardHeader>
                    <CCardBody>
                      {ubicaciones.map(ubic => (
                        <div key={ubic.id} className="mb-3">
                          <div className="d-flex justify-content-between mb-1">
                            <span className="fw-semibold">{ubic.nombre}</span>
                            <span>{ubic.ocupacion}</span>
                          </div>
                          {ubic.ocupacion !== 'N/A' && (
                            <CProgress value={parseInt(ubic.ocupacion)} color={
                              parseInt(ubic.ocupacion) > 80 ? 'danger' : 
                              parseInt(ubic.ocupacion) > 60 ? 'warning' : 'success'
                            } />
                          )}
                          <small className="text-muted">Responsable: {ubic.responsable}</small>
                        </div>
                      ))}
                    </CCardBody>
                  </CCard>
                </CCol>
              </CRow>
            </CTabPane>

            {/* Pestaña: Activos */}
            <CTabPane visible={activeTab === 'activos'}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h5 className="mb-0">
                    <CIcon icon={cilStorage} className="me-2" />
                    Catálogo de Activos
                  </h5>
                  <p className="text-muted mb-0">
                    {activosFiltrados.length} de {activos.length} activos registrados
                  </p>
                </div>
                <div className="d-flex gap-2">
                  <CFormInput
                    type="text"
                    placeholder="Buscar activo..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ width: '250px' }}
                  />
                  <CFormSelect
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    style={{ width: '150px' }}
                  >
                    <option value="">Todas las categorías</option>
                    {categorias.map(cat => (
                      <option key={cat.id} value={cat.nombre}>{cat.nombre}</option>
                    ))}
                  </CFormSelect>
                  <CFormSelect
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    style={{ width: '150px' }}
                  >
                    <option value="">Todos los estados</option>
                    <option value="En Uso">En Uso</option>
                    <option value="Disponible">Disponible</option>
                    <option value="En Mantenimiento">En Mantenimiento</option>
                    <option value="Dañado">Dañado</option>
                    <option value="Baja">Baja</option>
                  </CFormSelect>
                  <CButton color="primary" onClick={() => handleOpenModal('activo')}>
                    <CIcon icon={cilPlus} className="me-2" />
                    Nuevo Activo
                  </CButton>
                </div>
              </div>

              <div className="table-responsive">
                <CTable hover striped className="align-middle">
                  <CTableHead className="table-light">
                    <CTableRow>
                      <CTableHeaderCell>Código</CTableHeaderCell>
                      <CTableHeaderCell>Activo</CTableHeaderCell>
                      <CTableHeaderCell>Categoría</CTableHeaderCell>
                      <CTableHeaderCell>Departamento</CTableHeaderCell>
                      <CTableHeaderCell className="text-end">Valor Actual</CTableHeaderCell>
                      <CTableHeaderCell>Ubicación</CTableHeaderCell>
                      <CTableHeaderCell>Responsable</CTableHeaderCell>
                      <CTableHeaderCell>Estado</CTableHeaderCell>
                      <CTableHeaderCell>Acciones</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {activosFiltrados.map(activo => (
                      <CTableRow key={activo.id} 
                        className={activo.estado === 'En Mantenimiento' ? 'table-warning-light' : 
                                 activo.estado === 'Dañado' ? 'table-danger-light' : ''}>
                        <CTableDataCell>
                          <div className="fw-semibold">{activo.codigo}</div>
                          <small className="text-muted">S/N: {activo.serial}</small>
                        </CTableDataCell>
                        <CTableDataCell>
                          <div className="fw-semibold">{activo.nombre}</div>
                          <small className="text-muted">{activo.descripcion.substring(0, 50)}...</small>
                          <div className="small">
                            <CIcon icon={getCategoriaIcon(activo.categoria)} className="me-1" />
                            {activo.marca} {activo.modelo}
                          </div>
                        </CTableDataCell>
                        <CTableDataCell>
                          <CBadge color="info">{activo.categoria}</CBadge>
                          <div className="small text-muted">{activo.subcategoria}</div>
                        </CTableDataCell>
                        <CTableDataCell>
                          <div>{activo.departamento}</div>
                        </CTableDataCell>
                        <CTableDataCell className="text-end fw-bold">
                          ${activo.valorActual.toLocaleString()}
                          <div className="small text-muted">
                            Compra: ${activo.valorCompra.toLocaleString()}
                          </div>
                        </CTableDataCell>
                        <CTableDataCell>
                          <div>{activo.ubicacion}</div>
                        </CTableDataCell>
                        <CTableDataCell>
                          <div className="small">{activo.responsable}</div>
                        </CTableDataCell>
                        <CTableDataCell>
                          <CBadge color={getEstadoColor(activo.estado)}>
                            {activo.estado}
                          </CBadge>
                          {activo.garantia && (
                            <div className="small text-muted">
                              Garantía: {activo.garantia}
                            </div>
                          )}
                        </CTableDataCell>
                        <CTableDataCell>
                          <div className="btn-group btn-group-sm">
                            <CButton
                              size="sm"
                              color="info"
                              variant="outline"
                              onClick={() => handleOpenModal('detalle', activo)}
                            >
                              <CIcon icon={cilMagnifyingGlass} />
                            </CButton>
                            <CButton
                              size="sm"
                              color="warning"
                              variant="outline"
                              onClick={() => handleOpenModal('editar', activo)}
                            >
                              <CIcon icon={cilPencil} />
                            </CButton>
                            <CButton
                              size="sm"
                              color="primary"
                              variant="outline"
                              onClick={() => handleOpenModal('movimiento', activo)}
                            >
                              <CIcon icon={cilTruck} />
                            </CButton>
                          </div>
                        </CTableDataCell>
                      </CTableRow>
                    ))}
                  </CTableBody>
                </CTable>
              </div>
            </CTabPane>

            {/* Pestaña: Movimientos */}
            <CTabPane visible={activeTab === 'movimientos'}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h5 className="mb-0">
                    <CIcon icon={cilTruck} className="me-2" />
                    Registro de Movimientos
                  </h5>
                  <p className="text-muted mb-0">Historial de asignaciones, mantenimientos y bajas</p>
                </div>
                <div className="d-flex gap-2">
                  <CButton color="success" onClick={() => handleOpenModal('movimiento')}>
                    <CIcon icon={cilPlus} className="me-2" />
                    Nuevo Movimiento
                  </CButton>
                </div>
              </div>

              <div className="table-responsive">
                <CTable hover responsive>
                  <CTableHead>
                    <CTableRow>
                      <CTableHeaderCell>Fecha/Hora</CTableHeaderCell>
                      <CTableHeaderCell>Tipo</CTableHeaderCell>
                      <CTableHeaderCell>Activo</CTableHeaderCell>
                      <CTableHeaderCell>Ubicaciones</CTableHeaderCell>
                      <CTableHeaderCell>Motivo/Referencia</CTableHeaderCell>
                      <CTableHeaderCell>Usuario</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {movimientos.map(mov => (
                      <CTableRow key={mov.id}>
                        <CTableDataCell>
                          <div>{mov.fecha.split(' ')[0]}</div>
                          <small className="text-muted">{mov.fecha.split(' ')[1]}</small>
                        </CTableDataCell>
                        <CTableDataCell>
                          <CBadge color={getTipoMovimientoColor(mov.tipo)}>
                            {mov.tipo}
                          </CBadge>
                        </CTableDataCell>
                        <CTableDataCell>
                          <div className="fw-semibold">{mov.activo}</div>
                          <small className="text-muted">{mov.codigoActivo}</small>
                        </CTableDataCell>
                        <CTableDataCell>
                          <div className="small">
                            <div>Origen: {mov.ubicacionOrigen}</div>
                            <div>Destino: {mov.ubicacionDestino}</div>
                          </div>
                        </CTableDataCell>
                        <CTableDataCell>
                          <div>{mov.motivo}</div>
                          <small className="text-muted">{mov.referencia}</small>
                        </CTableDataCell>
                        <CTableDataCell>
                          <small className="text-muted">{mov.usuario}</small>
                        </CTableDataCell>
                      </CTableRow>
                    ))}
                  </CTableBody>
                </CTable>
              </div>
            </CTabPane>

            {/* Pestaña: Proveedores */}
            <CTabPane visible={activeTab === 'proveedores'}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h5 className="mb-0">
                    <CIcon icon={cilPeople} className="me-2" />
                    Proveedores Autorizados
                  </h5>
                  <p className="text-muted mb-0">Empresas proveedoras del Ministerio</p>
                </div>
                <CButton color="success" onClick={() => handleOpenModal('proveedor')}>
                  <CIcon icon={cilPlus} className="me-2" />
                  Nuevo Proveedor
                </CButton>
              </div>

              <CRow>
                {proveedores.map(prov => (
                  <CCol md={4} key={prov.id} className="mb-4">
                    <CCard className="h-100">
                      <CCardBody>
                        <div className="text-center mb-3">
                          <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-3 mb-2">
                            <CIcon icon={cilBuilding} size="xl" className="text-primary" />
                          </div>
                          <h5 className="fw-bold mb-1">{prov.nombre}</h5>
                          <small className="text-muted">RIF: {prov.rif}</small>
                        </div>
                        
                        <div className="mb-3">
                          <div className="d-flex align-items-center mb-2">
                            <CIcon icon={cilTags} className="me-2 text-muted" />
                            <span>{prov.categoria}</span>
                          </div>
                          <div className="d-flex align-items-center mb-2">
                            <CIcon icon={cilPeople} className="me-2 text-muted" />
                            <span>{prov.contacto}</span>
                          </div>
                          <div className="d-flex align-items-center mb-2">
                            <CIcon icon={cilLocationPin} className="me-2 text-muted" />
                            <span className="small">{prov.direccion}</span>
                          </div>
                          <div className="d-flex align-items-center">
                            <CIcon icon={cilLaptop} className="me-2 text-muted" />
                            <span>{prov.telefono}</span>
                          </div>
                        </div>
                        
                        <div className="d-flex justify-content-between align-items-center">
                          <CBadge color={prov.estado === 'Activo' ? 'success' : 'secondary'}>
                            {prov.estado}
                          </CBadge>
                          <div className="btn-group">
                            <CButton size="sm" color="info" variant="outline">
                              <CIcon icon={cilMagnifyingGlass} />
                            </CButton>
                            <CButton size="sm" color="warning" variant="outline">
                              <CIcon icon={cilPencil} />
                            </CButton>
                          </div>
                        </div>
                      </CCardBody>
                    </CCard>
                  </CCol>
                ))}
              </CRow>
            </CTabPane>

            {/* Pestaña: Ubicaciones */}
            <CTabPane visible={activeTab === 'ubicaciones'}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h5 className="mb-0">
                    <CIcon icon={cilLocationPin} className="me-2" />
                    Ubicaciones Físicas
                  </h5>
                  <p className="text-muted mb-0">Almacenes, oficinas y áreas del Ministerio</p>
                </div>
              </div>

              <CRow>
                {ubicaciones.map(ubic => {
                  const activosUbic = activos.filter(a => a.ubicacion.includes(ubic.nombre))
                  const valorUbic = activosUbic.reduce((sum, a) => sum + a.valorActual, 0)
                  
                  return (
                    <CCol md={6} key={ubic.id} className="mb-4">
                      <CCard className="h-100">
                        <CCardHeader>
                          <div className="d-flex justify-content-between align-items-center">
                            <h6 className="mb-0">{ubic.nombre}</h6>
                            <CBadge color={
                              ubic.ocupacion === 'N/A' ? 'info' :
                              parseInt(ubic.ocupacion) > 80 ? 'danger' : 
                              parseInt(ubic.ocupacion) > 60 ? 'warning' : 'success'
                            }>
                              {ubic.ocupacion}
                            </CBadge>
                          </div>
                        </CCardHeader>
                        <CCardBody>
                          <div className="mb-3">
                            <div className="d-flex justify-content-between mb-1">
                              <small>Capacidad</small>
                              <small>{ubic.capacidad}</small>
                            </div>
                            {ubic.ocupacion !== 'N/A' && (
                              <CProgress value={parseInt(ubic.ocupacion)} color={
                                parseInt(ubic.ocupacion) > 80 ? 'danger' : 
                                parseInt(ubic.ocupacion) > 60 ? 'warning' : 'success'
                              } />
                            )}
                          </div>
                          
                          <div className="row mb-3">
                            <div className="col-6">
                              <div className="text-center p-2 border rounded">
                                <div className="fw-bold">{activosUbic.length}</div>
                                <small className="text-muted">Activos</small>
                              </div>
                            </div>
                            <div className="col-6">
                              <div className="text-center p-2 border rounded">
                                <div className="fw-bold">${valorUbic.toLocaleString()}</div>
                                <small className="text-muted">Valor</small>
                              </div>
                            </div>
                          </div>
                          
                          <div className="small text-muted">
                            <div className="d-flex align-items-center mb-1">
                              <CIcon icon={cilPeople} className="me-2" />
                              <span>Responsable: {ubic.responsable}</span>
                            </div>
                          </div>
                        </CCardBody>
                      </CCard>
                    </CCol>
                  )
                })}
              </CRow>
            </CTabPane>

            {/* Pestaña: Reportes */}
            <CTabPane visible={activeTab === 'reportes'}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h5 className="mb-0">
                    <CIcon icon={cilGraph} className="me-2" />
                    Reportes Institucionales
                  </h5>
                  <p className="text-muted mb-0">Generación de reportes oficiales</p>
                </div>
                <CButton color="primary">
                  <CIcon icon={cilPrint} className="me-2" />
                  Imprimir Todos
                </CButton>
              </div>

              <CRow>
                <CCol md={4} className="mb-4">
                  <CCard className="h-100 text-center">
                    <CCardBody className="d-flex flex-column">
                      <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3 mx-auto">
                        <CIcon icon={cilStorage} size="xl" className="text-primary" />
                      </div>
                      <h5 className="fw-bold">Inventario General</h5>
                      <p className="text-muted mb-4">Estado actual de todos los activos</p>
                      <CButton 
                        color="primary" 
                        className="mt-auto"
                        onClick={() => generarReporte('Inventario General')}
                        disabled={loading}
                      >
                        {loading ? <CSpinner size="sm" /> : 'Generar Reporte'}
                      </CButton>
                    </CCardBody>
                  </CCard>
                </CCol>

                <CCol md={4} className="mb-4">
                  <CCard className="h-100 text-center">
                    <CCardBody className="d-flex flex-column">
                      <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3 mx-auto">
                        <CIcon icon={cilPeople} size="xl" className="text-success" />
                      </div>
                      <h5 className="fw-bold">Por Departamento</h5>
                      <p className="text-muted mb-4">Activos asignados por área</p>
                      <CButton 
                        color="success" 
                        className="mt-auto"
                        onClick={() => generarReporte('Activos por Departamento')}
                        disabled={loading}
                      >
                        {loading ? <CSpinner size="sm" /> : 'Generar Reporte'}
                      </CButton>
                    </CCardBody>
                  </CCard>
                </CCol>

                <CCol md={4} className="mb-4">
                  <CCard className="h-100 text-center">
                    <CCardBody className="d-flex flex-column">
                      <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3 mx-auto">
                        <CIcon icon={cilCalculator} size="xl" className="text-warning" />
                      </div>
                      <h5 className="fw-bold">Valuación</h5>
                      <p className="text-muted mb-4">Valor económico del patrimonio</p>
                      <CButton 
                        color="warning" 
                        className="mt-auto"
                        onClick={() => generarReporte('Valuación de Activos')}
                        disabled={loading}
                      >
                        {loading ? <CSpinner size="sm" /> : 'Generar Reporte'}
                      </CButton>
                    </CCardBody>
                  </CCard>
                </CCol>
              </CRow>
            </CTabPane>
          </CTabContent>
        </CCardBody>
      </CCard>

      {/* Modales */}
      <CModal 
        visible={visibleModal} 
        onClose={handleCloseModal}
        size={modalType === 'detalle' ? 'lg' : 'md'}
      >
        <CModalHeader closeButton>
          <CModalTitle>
            {modalType === 'activo' && '📦 Nuevo Activo'}
            {modalType === 'editar' && '✏️ Editar Activo'}
            {modalType === 'detalle' && '🔍 Detalle del Activo'}
            {modalType === 'movimiento' && '🚚 Nuevo Movimiento'}
            {modalType === 'proveedor' && '🏢 Nuevo Proveedor'}
          </CModalTitle>
        </CModalHeader>

        <CModalBody>
          {modalType === 'activo' && (
            <CForm onSubmit={agregarActivo}>
              <CRow className="g-3">
                <CCol md={6}>
                  <CFormLabel>Código del Activo</CFormLabel>
                  <CFormInput
                    value={formActivo.codigo}
                    onChange={(e) => setFormActivo({ ...formActivo, codigo: e.target.value })}
                    placeholder="MINECO-IT-001"
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Número de Serie</CFormLabel>
                  <CFormInput
                    value={formActivo.serial}
                    onChange={(e) => setFormActivo({ ...formActivo, serial: e.target.value })}
                    placeholder="SN-2024-001"
                  />
                </CCol>
                <CCol md={12}>
                  <CFormLabel>Nombre del Activo</CFormLabel>
                  <CFormInput
                    value={formActivo.nombre}
                    onChange={(e) => setFormActivo({ ...formActivo, nombre: e.target.value })}
                    placeholder="Ej: Servidor Dell PowerEdge"
                    required
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Categoría</CFormLabel>
                  <CFormSelect
                    value={formActivo.categoria}
                    onChange={(e) => setFormActivo({ ...formActivo, categoria: e.target.value })}
                    required
                  >
                    <option value="">Seleccionar categoría</option>
                    {categorias.map(cat => (
                      <option key={cat.id} value={cat.nombre}>{cat.nombre}</option>
                    ))}
                  </CFormSelect>
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Subcategoría</CFormLabel>
                  <CFormInput
                    value={formActivo.subcategoria}
                    onChange={(e) => setFormActivo({ ...formActivo, subcategoria: e.target.value })}
                    placeholder="Ej: Servidores, Computadoras, etc."
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Marca</CFormLabel>
                  <CFormInput
                    value={formActivo.marca}
                    onChange={(e) => setFormActivo({ ...formActivo, marca: e.target.value })}
                    placeholder="Dell, HP, Toyota, etc."
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Modelo</CFormLabel>
                  <CFormInput
                    value={formActivo.modelo}
                    onChange={(e) => setFormActivo({ ...formActivo, modelo: e.target.value })}
                    placeholder="PowerEdge R740, Hilux 4x4, etc."
                  />
                </CCol>
                <CCol md={12}>
                  <CFormLabel>Descripción</CFormLabel>
                  <CFormTextarea
                    rows={2}
                    value={formActivo.descripcion}
                    onChange={(e) => setFormActivo({ ...formActivo, descripcion: e.target.value })}
                    placeholder="Descripción detallada del activo"
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Departamento</CFormLabel>
                  <CFormSelect
                    value={formActivo.departamento}
                    onChange={(e) => setFormActivo({ ...formActivo, departamento: e.target.value })}
                    required
                  >
                    <option value="">Seleccionar departamento</option>
                    {departamentos.map(depto => (
                      <option key={depto} value={depto}>{depto}</option>
                    ))}
                  </CFormSelect>
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Responsable</CFormLabel>
                  <CFormSelect
                    value={formActivo.responsable}
                    onChange={(e) => setFormActivo({ ...formActivo, responsable: e.target.value })}
                    required
                  >
                    <option value="">Seleccionar responsable</option>
                    {responsables.map(resp => (
                      <option key={resp} value={resp}>{resp}</option>
                    ))}
                  </CFormSelect>
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Ubicación</CFormLabel>
                  <CFormSelect
                    value={formActivo.ubicacion}
                    onChange={(e) => setFormActivo({ ...formActivo, ubicacion: e.target.value })}
                    required
                  >
                    <option value="">Seleccionar ubicación</option>
                    {ubicaciones.map(ubic => (
                      <option key={ubic.id} value={ubic.nombre}>{ubic.nombre}</option>
                    ))}
                  </CFormSelect>
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Estado</CFormLabel>
                  <CFormSelect
                    value={formActivo.estado}
                    onChange={(e) => setFormActivo({ ...formActivo, estado: e.target.value })}
                  >
                    <option value="Disponible">Disponible</option>
                    <option value="En Uso">En Uso</option>
                    <option value="En Mantenimiento">En Mantenimiento</option>
                    <option value="Dañado">Dañado</option>
                    <option value="Obsoleto">Obsoleto</option>
                  </CFormSelect>
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Fecha de Adquisición</CFormLabel>
                  <CFormInput
                    type="date"
                    value={formActivo.fechaAdquisicion}
                    onChange={(e) => setFormActivo({ ...formActivo, fechaAdquisicion: e.target.value })}
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Fecha de Garantía</CFormLabel>
                  <CFormInput
                    type="date"
                    value={formActivo.garantia}
                    onChange={(e) => setFormActivo({ ...formActivo, garantia: e.target.value })}
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Valor de Compra ($)</CFormLabel>
                  <CInputGroup>
                    <CInputGroupText>$</CInputGroupText>
                    <CFormInput
                      type="number"
                      step="0.01"
                      value={formActivo.valorCompra}
                      onChange={(e) => setFormActivo({ ...formActivo, valorCompra: e.target.value })}
                      placeholder="0.00"
                    />
                  </CInputGroup>
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Valor Actual ($)</CFormLabel>
                  <CInputGroup>
                    <CInputGroupText>$</CInputGroupText>
                    <CFormInput
                      type="number"
                      step="0.01"
                      value={formActivo.valorActual}
                      onChange={(e) => setFormActivo({ ...formActivo, valorActual: e.target.value })}
                      placeholder="0.00"
                    />
                  </CInputGroup>
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Proveedor</CFormLabel>
                  <CFormSelect
                    value={formActivo.proveedor}
                    onChange={(e) => setFormActivo({ ...formActivo, proveedor: e.target.value })}
                  >
                    <option value="">Seleccionar proveedor</option>
                    {proveedores.map(prov => (
                      <option key={prov.id} value={prov.nombre}>{prov.nombre}</option>
                    ))}
                  </CFormSelect>
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Frecuencia Mantenimiento</CFormLabel>
                  <CFormInput
                    value={formActivo.mantenimiento}
                    onChange={(e) => setFormActivo({ ...formActivo, mantenimiento: e.target.value })}
                    placeholder="Cada 6 meses, Anual, etc."
                  />
                </CCol>
                <CCol md={12}>
                  <CFormLabel>Condiciones Actuales</CFormLabel>
                  <CFormTextarea
                    rows={2}
                    value={formActivo.condiciones}
                    onChange={(e) => setFormActivo({ ...formActivo, condiciones: e.target.value })}
                    placeholder="Estado actual y observaciones"
                  />
                </CCol>
              </CRow>

              <CModalFooter>
                <CButton color="secondary" onClick={handleCloseModal}>
                  Cancelar
                </CButton>
                <CButton type="submit" color="success" className="fw-bold">
                  <CIcon icon={cilCheckCircle} className="me-2" />
                  Registrar Activo
                </CButton>
              </CModalFooter>
            </CForm>
          )}

          {modalType === 'movimiento' && (
            <CForm onSubmit={registrarMovimiento}>
              <CRow className="g-3">
                <CCol md={6}>
                  <CFormLabel>Tipo de Movimiento</CFormLabel>
                  <CFormSelect
                    value={formMovimiento.tipo}
                    onChange={(e) => setFormMovimiento({ ...formMovimiento, tipo: e.target.value })}
                    required
                  >
                    <option value="Asignación">Asignación</option>
                    <option value="Transferencia">Transferencia</option>
                    <option value="Mantenimiento">Mantenimiento</option>
                    <option value="Reparación">Reparación</option>
                    <option value="Baja">Baja Técnica</option>
                  </CFormSelect>
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Activo</CFormLabel>
                  <CFormSelect
                    value={formMovimiento.activoId}
                    onChange={(e) => setFormMovimiento({ ...formMovimiento, activoId: e.target.value })}
                    required
                  >
                    <option value="">Seleccionar activo</option>
                    {activos.map(act => (
                      <option key={act.id} value={act.id}>
                        {act.codigo} - {act.nombre}
                      </option>
                    ))}
                  </CFormSelect>
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Ubicación Origen</CFormLabel>
                  <CFormInput
                    value={formMovimiento.ubicacionOrigen}
                    onChange={(e) => setFormMovimiento({ ...formMovimiento, ubicacionOrigen: e.target.value })}
                    placeholder="Ej: Almacén Central"
                    required
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Ubicación Destino</CFormLabel>
                  <CFormInput
                    value={formMovimiento.ubicacionDestino}
                    onChange={(e) => setFormMovimiento({ ...formMovimiento, ubicacionDestino: e.target.value })}
                    placeholder="Ej: Oficina 304"
                    required
                  />
                </CCol>
                <CCol md={12}>
                  <CFormLabel>Motivo</CFormLabel>
                  <CFormTextarea
                    rows={3}
                    value={formMovimiento.motivo}
                    onChange={(e) => setFormMovimiento({ ...formMovimiento, motivo: e.target.value })}
                    placeholder="Descripción detallada del movimiento"
                    required
                  />
                </CCol>
                <CCol md={12}>
                  <CFormLabel>Referencia/No. Documento</CFormLabel>
                  <CFormInput
                    value={formMovimiento.referencia}
                    onChange={(e) => setFormMovimiento({ ...formMovimiento, referencia: e.target.value })}
                    placeholder="ASIG-001, MANT-2024-001, etc."
                  />
                </CCol>
              </CRow>

              <CModalFooter>
                <CButton color="secondary" onClick={handleCloseModal}>
                  Cancelar
                </CButton>
                <CButton type="submit" color="primary" className="fw-bold">
                  <CIcon icon={cilCheckCircle} className="me-2" />
                  Registrar Movimiento
                </CButton>
              </CModalFooter>
            </CForm>
          )}

          {modalType === 'proveedor' && (
            <CForm onSubmit={agregarProveedor}>
              <CRow className="g-3">
                <CCol md={12}>
                  <CFormLabel>Nombre del Proveedor</CFormLabel>
                  <CFormInput
                    value={formProveedor.nombre}
                    onChange={(e) => setFormProveedor({ ...formProveedor, nombre: e.target.value })}
                    placeholder="Nombre completo o razón social"
                    required
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>RIF</CFormLabel>
                  <CFormInput
                    value={formProveedor.rif}
                    onChange={(e) => setFormProveedor({ ...formProveedor, rif: e.target.value })}
                    placeholder="J-30123456-7"
                    required
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Contacto</CFormLabel>
                  <CFormInput
                    value={formProveedor.contacto}
                    onChange={(e) => setFormProveedor({ ...formProveedor, contacto: e.target.value })}
                    placeholder="Persona de contacto"
                    required
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Teléfono</CFormLabel>
                  <CFormInput
                    value={formProveedor.telefono}
                    onChange={(e) => setFormProveedor({ ...formProveedor, telefono: e.target.value })}
                    placeholder="+58 276-1234567"
                    required
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Email</CFormLabel>
                  <CFormInput
                    type="email"
                    value={formProveedor.email}
                    onChange={(e) => setFormProveedor({ ...formProveedor, email: e.target.value })}
                    placeholder="correo@proveedor.com"
                    required
                  />
                </CCol>
                <CCol md={12}>
                  <CFormLabel>Dirección</CFormLabel>
                  <CFormInput
                    value={formProveedor.direccion}
                    onChange={(e) => setFormProveedor({ ...formProveedor, direccion: e.target.value })}
                    placeholder="Dirección completa"
                    required
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Categoría</CFormLabel>
                  <CFormSelect
                    value={formProveedor.categoria}
                    onChange={(e) => setFormProveedor({ ...formProveedor, categoria: e.target.value })}
                    required
                  >
                    <option value="">Seleccionar categoría</option>
                    {categorias.map(cat => (
                      <option key={cat.id} value={cat.nombre}>{cat.nombre}</option>
                    ))}
                  </CFormSelect>
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Estado</CFormLabel>
                  <CFormSelect
                    value={formProveedor.estado}
                    onChange={(e) => setFormProveedor({ ...formProveedor, estado: e.target.value })}
                  >
                    <option value="Activo">Activo</option>
                    <option value="Inactivo">Inactivo</option>
                    <option value="Suspendido">Suspendido</option>
                  </CFormSelect>
                </CCol>
              </CRow>

              <CModalFooter>
                <CButton color="secondary" onClick={handleCloseModal}>
                  Cancelar
                </CButton>
                <CButton type="submit" color="success" className="fw-bold">
                  <CIcon icon={cilCheckCircle} className="me-2" />
                  Registrar Proveedor
                </CButton>
              </CModalFooter>
            </CForm>
          )}

          {modalType === 'detalle' && selectedItem && (
            <div>
              <CRow className="mb-4">
                <CCol md={8}>
                  <h5 className="fw-bold">{selectedItem.nombre}</h5>
                  <p className="text-muted">{selectedItem.descripcion}</p>
                </CCol>
                <CCol md={4} className="text-end">
                  <CBadge color={getEstadoColor(selectedItem.estado)} className="px-3 py-2">
                    {selectedItem.estado}
                  </CBadge>
                </CCol>
              </CRow>

              <CRow className="g-3">
                <CCol md={6}>
                  <div className="border rounded p-3">
                    <small className="text-muted">Código / Serial</small>
                    <div className="fw-bold">{selectedItem.codigo}</div>
                    <small className="text-muted">SN: {selectedItem.serial}</small>
                  </div>
                </CCol>
                <CCol md={6}>
                  <div className="border rounded p-3">
                    <small className="text-muted">Categoría</small>
                    <div className="fw-bold">{selectedItem.categoria}</div>
                    <small className="text-muted">{selectedItem.subcategoria}</small>
                  </div>
                </CCol>
                <CCol md={6}>
                  <div className="border rounded p-3">
                    <small className="text-muted">Ubicación</small>
                    <div className="fw-bold">{selectedItem.ubicacion}</div>
                  </div>
                </CCol>
                <CCol md={6}>
                  <div className="border rounded p-3">
                    <small className="text-muted">Departamento</small>
                    <div className="fw-bold">{selectedItem.departamento}</div>
                  </div>
                </CCol>
                <CCol md={6}>
                  <div className="border rounded p-3">
                    <small className="text-muted">Responsable</small>
                    <div className="fw-bold">{selectedItem.responsable}</div>
                  </div>
                </CCol>
                <CCol md={6}>
                  <div className="border rounded p-3">
                    <small className="text-muted">Proveedor</small>
                    <div className="fw-bold">{selectedItem.proveedor}</div>
                  </div>
                </CCol>
                <CCol md={6}>
                  <div className="border rounded p-3 text-center">
                    <small className="text-muted">Valor de Compra</small>
                    <div className="fw-bold h4 mb-0">${selectedItem.valorCompra.toLocaleString()}</div>
                  </div>
                </CCol>
                <CCol md={6}>
                  <div className="border rounded p-3 text-center">
                    <small className="text-muted">Valor Actual</small>
                    <div className="fw-bold h4 mb-0 text-success">${selectedItem.valorActual.toLocaleString()}</div>
                  </div>
                </CCol>
                <CCol md={6}>
                  <div className="border rounded p-3">
                    <small className="text-muted">Fecha Adquisición</small>
                    <div className="fw-bold">{selectedItem.fechaAdquisicion}</div>
                  </div>
                </CCol>
                <CCol md={6}>
                  <div className="border rounded p-3">
                    <small className="text-muted">Garantía Hasta</small>
                    <div className="fw-bold">{selectedItem.garantia || 'No aplica'}</div>
                  </div>
                </CCol>
                <CCol md={6}>
                  <div className="border rounded p-3">
                    <small className="text-muted">Marca/Modelo</small>
                    <div className="fw-bold">{selectedItem.marca} {selectedItem.modelo}</div>
                  </div>
                </CCol>
                <CCol md={6}>
                  <div className="border rounded p-3">
                    <small className="text-muted">Mantenimiento</small>
                    <div className="fw-bold">{selectedItem.mantenimiento || 'No especificado'}</div>
                  </div>
                </CCol>
                <CCol md={12}>
                  <div className="border rounded p-3">
                    <small className="text-muted">Condiciones Actuales</small>
                    <div>{selectedItem.condiciones}</div>
                  </div>
                </CCol>
              </CRow>

              <div className="mt-4">
                <h6 className="mb-3">Historial de Movimientos</h6>
                <CListGroup>
                  {movimientos
                    .filter(m => m.codigoActivo === selectedItem.codigo)
                    .slice(0, 5)
                    .map(mov => (
                      <CListGroupItem key={mov.id} className="d-flex justify-content-between align-items-center">
                        <div>
                          <div className="fw-semibold">{mov.tipo} - {mov.fecha}</div>
                          <small className="text-muted">{mov.motivo}</small>
                        </div>
                        <CBadge color={getTipoMovimientoColor(mov.tipo)}>
                          {mov.cantidad} unidad
                        </CBadge>
                      </CListGroupItem>
                    ))}
                </CListGroup>
              </div>

              <CModalFooter>
                <CButton color="secondary" onClick={handleCloseModal}>
                  Cerrar
                </CButton>
                <CButton color="primary" onClick={() => handleOpenModal('movimiento', selectedItem)}>
                  <CIcon icon={cilTruck} className="me-2" />
                  Registrar Movimiento
                </CButton>
              </CModalFooter>
            </div>
          )}
        </CModalBody>
      </CModal>

      {/* CSS Inline */}
      <style jsx>{`
        .inventario-ministerio {
          min-height: 100vh;
          padding: 20px;
        }
        
        .text-gradient-verde {
          background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .table-danger-light {
          background-color: rgba(220, 53, 69, 0.05);
        }
        
        .table-warning-light {
          background-color: rgba(255, 193, 7, 0.05);
        }
        
        .nav-tabs .nav-link {
          border: none;
          color: #6c757d;
          font-weight: 500;
          padding: 0.75rem 1.5rem;
          transition: all 0.3s;
        }
        
        .nav-tabs .nav-link.active {
          color: #28a745;
          border-bottom: 3px solid #28a745;
          background: transparent;
        }
        
        .nav-tabs .nav-link:hover {
          color: #20c997;
          background: rgba(40, 167, 69, 0.1);
        }
        
        .card {
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #e9ecef;
          transition: transform 0.3s;
        }
        
        .card:hover {
          transform: translateY(-2px);
        }
        
        .progress {
          height: 8px;
          border-radius: 4px;
        }
        
        .btn-group-sm .btn {
          padding: 0.25rem 0.5rem;
          font-size: 0.75rem;
        }
        
        .widget-stats-f {
          transition: transform 0.3s;
        }
        
        .widget-stats-f:hover {
          transform: translateY(-2px);
        }
        
        .modal-content {
          border-radius: 15px;
        }
      `}</style>
    </div>
  )
}

// Función auxiliar para obtener iconos por categoría
const getCategoriaIcon = (categoria) => {
  switch(categoria) {
    case 'Tecnología': return cilLaptop
    case 'Vehículos': return cilCarAlt
    case 'Mobiliario': return cilLaptop
    case 'Comunicaciones': return cilLaptop
    case 'Herramientas': return cilLaptop
    case 'Equipos Especiales': return cilDevices
    default: return cilStorage
  }
}

export default InventarioMinisterio