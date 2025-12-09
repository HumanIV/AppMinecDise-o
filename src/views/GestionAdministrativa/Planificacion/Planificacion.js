/** PLANIFICACIÓN Y PRESUPUESTO — MÓDULO PROFESIONAL - CORREGIDO */
import React, { useMemo, useState, useEffect } from 'react'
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
  CDropdownItem
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cilCalendar,
  cilDollar,
  cilChartLine,
  cilPlus,
  cilFilter,
  cilCheckCircle,
  cilWarning,
  cilArrowTop,
  cilArrowBottom,
  cilLockLocked,
  cilLockUnlocked,
  cilCalculator,
  cilBarChart,
  cilCloudDownload,
  cilPrint,
  cilTrash,
  cilPencil,
  cilMoney,
  cilBank,
  cilChart,
  cilInfo,
} from '@coreui/icons'

const PlanificacionPresupuesto = () => {
  /* ------------------ ESTADOS CORREGIDOS ------------------ */
  const [activeTab, setActiveTab] = useState('presupuesto')
  const [mesBalance, setMesBalance] = useState('')
  const [balanceMensual, setBalanceMensual] = useState(null)
  const [balancesHistoricos, setBalancesHistoricos] = useState([])
  const [mesesCerrados, setMesesCerrados] = useState([])
  const [visibleModal, setVisibleModal] = useState(false)
  const [modalType, setModalType] = useState(null)
  // ELIMINADO: const [modalData, setModalData] = useState({}) // Estado innecesario
  const [areaSeleccionada, setAreaSeleccionada] = useState(null)
  const [filtros, setFiltros] = useState({
    area: '',
    estado: '',
    año: 2025
  })

  // Estados para formularios mejorados
  const [formAjuste, setFormAjuste] = useState({
    tipo: 'incremento',
    monto: '',
    motivo: '',
    categoria: 'operativo'
  })

  const [formIngreso, setFormIngreso] = useState({
    mes: '',
    año: 2025,
    concepto: '',
    monto: '',
    tipoIngreso: 'ordinario',
    fuente: '',
    numeroDocumento: ''
  })

  const [formPresupuestoArea, setFormPresupuestoArea] = useState({
    area: '',
    asignado: '',
    responsable: '',
    categoria: 'operativo'
  })

  const [presupuestoAnual] = useState({
    anio: 2025,
    total: 5000000,
    estado: 'Aprobado',
    fechaAprobacion: '2025-01-15',
    codigoResolucion: 'RES-2025-001'
  })

  const [presupuestoAreas, setPresupuestoAreas] = useState([
    { 
      id: 1, 
      area: 'Administración', 
      asignado: 1500000, 
      ejecutado: 820000,
      responsable: 'Juan Pérez',
      categoria: 'operativo',
      historico: [
        { fecha: '2025-01-01', monto: 1500000, tipo: 'asignacion' },
        { fecha: '2025-01-20', monto: -50000, tipo: 'ajuste', motivo: 'Optimización' }
      ]
    },
    { 
      id: 2, 
      area: 'Académica', 
      asignado: 2000000, 
      ejecutado: 1340000,
      responsable: 'María García',
      categoria: 'academico',
      historico: [
        { fecha: '2025-01-01', monto: 2000000, tipo: 'asignacion' }
      ]
    },
    { 
      id: 3, 
      area: 'Servicios', 
      asignado: 1000000, 
      ejecutado: 912000,
      responsable: 'Carlos López',
      categoria: 'servicios',
      historico: [
        { fecha: '2025-01-01', monto: 1000000, tipo: 'asignacion' }
      ]
    },
    { 
      id: 4, 
      area: 'Finanzas', 
      asignado: 500000, 
      ejecutado: 230000,
      responsable: 'Ana Martínez',
      categoria: 'administrativo',
      historico: [
        { fecha: '2025-01-01', monto: 500000, tipo: 'asignacion' },
        { fecha: '2025-01-15', monto: 100000, tipo: 'ajuste', motivo: 'Reforzamiento' }
      ]
    }
  ])

  const [ajustes, setAjustes] = useState([])
  const [ingresos, setIngresos] = useState([
    { id: 1, mes: '2025-01', concepto: 'Transferencia Ministerio de Educación', monto: 3000000, tipoIngreso: 'ordinario', fuente: 'Gobierno Central', numeroDocumento: 'TRF-001', fecha: '2025-01-05' },
    { id: 2, mes: '2025-01', concepto: 'Recaudación matrículas', monto: 1200000, tipoIngreso: 'propio', fuente: 'Matrículas', numeroDocumento: 'REC-001', fecha: '2025-01-10' },
    { id: 3, mes: '2025-02', concepto: 'Subvención especial', monto: 800000, tipoIngreso: 'extraordinario', fuente: 'Fondo Social', numeroDocumento: 'SUB-001', fecha: '2025-02-01' }
  ])

  const [proyecciones, setProyecciones] = useState([
    { mes: 'Enero', ingresos: 4200000, gastos: 3800000, diferencia: 400000 },
    { mes: 'Febrero', ingresos: 3800000, gastos: 3500000, diferencia: 300000 },
    { mes: 'Marzo', ingresos: 4500000, gastos: 4200000, diferencia: 300000 },
    { mes: 'Abril', ingresos: 4000000, gastos: 3800000, diferencia: 200000 }
  ])

  /* ------------------ EFECTOS ------------------ */
  useEffect(() => {
    // Cargar datos del localStorage al iniciar
    const datosGuardados = localStorage.getItem('planificacionPresupuesto')
    if (datosGuardados) {
      try {
        const datos = JSON.parse(datosGuardados)
        if (datos.presupuestoAreas) setPresupuestoAreas(datos.presupuestoAreas)
        if (datos.ingresos) setIngresos(datos.ingresos)
        if (datos.ajustes) setAjustes(datos.ajustes)
        if (datos.balancesHistoricos) setBalancesHistoricos(datos.balancesHistoricos)
        if (datos.mesesCerrados) setMesesCerrados(datos.mesesCerrados)
      } catch (error) {
        console.error('Error al cargar datos:', error)
      }
    }
  }, [])

  useEffect(() => {
    // Guardar datos en localStorage cuando cambian
    const datos = {
      presupuestoAreas,
      ingresos,
      ajustes,
      balancesHistoricos,
      mesesCerrados
    }
    try {
      localStorage.setItem('planificacionPresupuesto', JSON.stringify(datos))
    } catch (error) {
      console.error('Error al guardar datos:', error)
    }
  }, [presupuestoAreas, ingresos, ajustes, balancesHistoricos, mesesCerrados])

  /* ------------------ FUNCIONES MEJORADAS ------------------ */
  const cerrarMes = (mes) => {
    if (!mes) {
      alert('❌ Por favor selecciona un mes primero')
      return
    }

    if (mesesCerrados.includes(mes)) {
      alert('❌ Este mes ya está cerrado')
      return
    }

    if (window.confirm(`¿Confirmar cierre del mes ${mes}? No podrás modificar datos.`)) {
      setMesesCerrados([...mesesCerrados, mes])
      
      // Registrar el cierre en el historial
      const nuevoCierre = {
        mes,
        fechaCierre: new Date().toLocaleDateString(),
        usuario: 'Administrador',
        totalIngresos: ingresos.filter(i => i.mes === mes).reduce((a, b) => a + b.monto, 0),
        totalEgresos: presupuestoAreas.reduce((a, b) => a + b.ejecutado, 0)
      }
      
      alert(`✅ Mes ${mes} cerrado exitosamente`)
      
      // Recalcular balance si está abierto
      if (mesBalance === mes) {
        calcularBalanceMensual(mes)
      }
    }
  }

  const calcularBalanceMensual = (mes) => {
    if (!mes) {
      alert('❌ Por favor selecciona un mes')
      return
    }

    const ingresosMes = ingresos
      .filter((i) => i.mes === mes)
      .reduce((a, b) => a + b.monto, 0)

    const egresosMes = presupuestoAreas.reduce(
      (a, b) => a + b.ejecutado,
      0
    )

    // Calcular saldo inicial del mes anterior si existe
    const balancesOrdenados = [...balancesHistoricos].sort((a, b) => a.mes.localeCompare(b.mes))
    const mesAnterior = balancesOrdenados[balancesOrdenados.length - 1]
    const saldoInicial = mesAnterior ? mesAnterior.saldoFinal : 0
    
    const saldoFinal = saldoInicial + ingresosMes - egresosMes

    const nuevoBalance = {
      id: Date.now(),
      mes,
      saldoInicial,
      ingresosMes,
      egresosMes,
      saldoFinal,
      fechaRegistro: new Date().toISOString(),
      estado: mesesCerrados.includes(mes) ? 'cerrado' : 'abierto'
    }

    setBalanceMensual(nuevoBalance)

    // Actualizar histórico reemplazando si ya existe
    setBalancesHistoricos((prev) => {
      const nuevos = prev.filter((b) => b.mes !== mes)
      return [...nuevos, nuevoBalance].sort((a, b) => a.mes.localeCompare(b.mes))
    })
    
    return nuevoBalance
  }

  const registrarIngreso = (e) => {
    e.preventDefault()
    
    if (!formIngreso.mes || !formIngreso.concepto || !formIngreso.monto) {
      alert('❌ Por favor completa todos los campos obligatorios')
      return
    }

    const nuevoIngreso = {
      id: Date.now(),
      mes: formIngreso.mes,
      año: formIngreso.año,
      concepto: formIngreso.concepto,
      monto: Number(formIngreso.monto),
      tipoIngreso: formIngreso.tipoIngreso,
      fuente: formIngreso.fuente,
      numeroDocumento: formIngreso.numeroDocumento,
      fechaRegistro: new Date().toISOString(),
      estado: 'registrado'
    }

    setIngresos((prev) => [...prev, nuevoIngreso].sort((a, b) => a.mes.localeCompare(b.mes)))
    setFormIngreso({ 
      mes: '', 
      año: 2025, 
      concepto: '', 
      monto: '', 
      tipoIngreso: 'ordinario',
      fuente: '',
      numeroDocumento: ''
    })
    
    // Recalcular balance si corresponde
    if (formIngreso.mes === mesBalance) {
      calcularBalanceMensual(formIngreso.mes)
    }
    
    setVisibleModal(false)
    alert('✅ Ingreso registrado exitosamente')
  }

  const registrarAjuste = (e) => {
    e.preventDefault()
    
    if (!areaSeleccionada) {
      alert('❌ No hay área seleccionada')
      return
    }

    const monto = Number(formAjuste.monto)

    if (!monto || monto <= 0) {
      alert('❌ El monto debe ser mayor a cero')
      return
    }

    if (!formAjuste.motivo.trim()) {
      alert('❌ Por favor ingresa un motivo para el ajuste')
      return
    }

    // Validar que no exceda límites si es reducción
    if (formAjuste.tipo === 'reduccion' && monto > areaSeleccionada.asignado) {
      alert('❌ No se puede reducir más del presupuesto asignado')
      return
    }

    if (formAjuste.tipo === 'reduccion' &&
        areaSeleccionada.ejecutado > (areaSeleccionada.asignado - monto)) {
      alert('❌ No se puede reducir un presupuesto que dejaría ejecución excedida')
      return
    }

    // Actualizar presupuesto del área
    const nuevoAsignado = formAjuste.tipo === 'incremento'
      ? areaSeleccionada.asignado + monto
      : areaSeleccionada.asignado - monto

    setPresupuestoAreas((prev) =>
      prev.map((a) => {
        if (a.id !== areaSeleccionada.id) return a
        return {
          ...a,
          asignado: nuevoAsignado,
          historico: [
            ...a.historico,
            {
              fecha: new Date().toISOString().split('T')[0],
              monto: formAjuste.tipo === 'incremento' ? monto : -monto,
              tipo: 'ajuste',
              motivo: formAjuste.motivo
            }
          ]
        }
      })
    )

    // Registrar ajuste en el historial
    const nuevoAjuste = {
      id: Date.now(),
      area: areaSeleccionada.area,
      tipo: formAjuste.tipo,
      monto,
      motivo: formAjuste.motivo,
      categoria: formAjuste.categoria,
      fecha: new Date().toISOString(),
      usuario: 'Administrador',
      asignadoAnterior: areaSeleccionada.asignado,
      asignadoNuevo: nuevoAsignado
    }

    setAjustes((prev) => [...prev, nuevoAjuste].sort((a, b) => b.fecha.localeCompare(a.fecha)))

    setVisibleModal(false)
    setFormAjuste({ tipo: 'incremento', monto: '', motivo: '', categoria: 'operativo' })
    setAreaSeleccionada(null)
    alert('✅ Ajuste presupuestario registrado exitosamente')
  }

  const agregarNuevaArea = (e) => {
    e.preventDefault()
    
    if (!formPresupuestoArea.area.trim() || !formPresupuestoArea.asignado || !formPresupuestoArea.responsable.trim()) {
      alert('❌ Por favor completa todos los campos')
      return
    }

    const nuevaArea = {
      id: Date.now(),
      area: formPresupuestoArea.area,
      asignado: Number(formPresupuestoArea.asignado),
      ejecutado: 0,
      responsable: formPresupuestoArea.responsable,
      categoria: formPresupuestoArea.categoria,
      historico: [{
        fecha: new Date().toISOString().split('T')[0],
        monto: Number(formPresupuestoArea.asignado),
        tipo: 'asignacion',
        motivo: 'Creación inicial'
      }]
    }

    setPresupuestoAreas([...presupuestoAreas, nuevaArea])
    setFormPresupuestoArea({ area: '', asignado: '', responsable: '', categoria: 'operativo' })
    setVisibleModal(false)
    alert('✅ Nueva área presupuestaria creada')
  }

  const ejecutarGasto = (areaId, monto, concepto) => {
    const area = presupuestoAreas.find(a => a.id === areaId)
    if (!area) {
      alert('❌ Área no encontrada')
      return
    }

    const montoNum = Number(monto)
    if (!montoNum || montoNum <= 0) {
      alert('❌ Monto inválido')
      return
    }

    if (area.ejecutado + montoNum > area.asignado * 1.1) {
      if (!window.confirm('⚠️ Este gasto excederá el presupuesto en más del 10%. ¿Continuar?')) {
        return
      }
    }

    setPresupuestoAreas((prev) =>
      prev.map((a) => {
        if (a.id !== areaId) return a
        return {
          ...a,
          ejecutado: a.ejecutado + montoNum
        }
      })
    )
    alert(`✅ Gasto de $${montoNum.toLocaleString()} registrado en ${area.area}`)
  }

  const exportarReporte = (tipo) => {
    // Simulación de exportación
    const datosExportar = {
      presupuestoAnual,
      presupuestoAreas,
      ingresos,
      balancesHistoricos,
      fecha: new Date().toLocaleString()
    }
    
    switch(tipo) {
      case 'excel':
        alert(`📊 Exportando a Excel...\nTotal de registros: ${presupuestoAreas.length + ingresos.length}`)
        break
      case 'pdf':
        alert(`📄 Generando PDF...\nFecha: ${new Date().toLocaleDateString()}`)
        break
      case 'csv':
        alert(`📋 Exportando CSV...\nArchivo listo para descargar`)
        break
      default:
        alert('📤 Exportando datos...')
    }
    
    // En una implementación real, aquí se generaría y descargaría el archivo
    console.log('Datos para exportar:', datosExportar)
  }

  /* ------------------ CÁLCULOS Y MÉTRICAS ------------------ */
  const resumen = useMemo(() => {
    const totalAsignado = presupuestoAreas.reduce((a, b) => a + b.asignado, 0)
    const totalEjecutado = presupuestoAreas.reduce((a, b) => a + b.ejecutado, 0)
    const totalIngresosAnual = ingresos.reduce((a, b) => a + b.monto, 0)
    
    return {
      totalAsignado,
      totalEjecutado,
      disponible: totalAsignado - totalEjecutado,
      porcentajeEjecucion: totalAsignado ? Math.round((totalEjecutado / totalAsignado) * 100) : 0,
      totalIngresosAnual,
      desviacionPresupuesto: totalAsignado - presupuestoAnual.total,
      eficienciaPresupuestaria: totalIngresosAnual ? Math.round((totalEjecutado / totalIngresosAnual) * 100) : 0
    }
  }, [presupuestoAreas, ingresos, presupuestoAnual.total])

  const calcularEstado = (porcentaje) => {
    if (porcentaje < 50) return { color: 'success', texto: 'Bajo', icon: cilCheckCircle }
    if (porcentaje < 75) return { color: 'warning', texto: 'Moderado', icon: cilWarning }
    if (porcentaje < 90) return { color: 'danger', texto: 'Alto', icon: cilWarning }
    return { color: 'danger', texto: 'Crítico', icon: cilWarning }
  }

  const getCategoriaColor = (categoria) => {
    const colores = {
      'operativo': 'primary',
      'academico': 'info',
      'servicios': 'success',
      'administrativo': 'warning',
      'inversion': 'danger'
    }
    return colores[categoria] || 'secondary'
  }

  const filtrarAreas = () => {
    return presupuestoAreas.filter(area => {
      const porcentaje = area.asignado ? (area.ejecutado / area.asignado) * 100 : 0
      
      let cumpleEstado = true
      if (filtros.estado) {
        switch(filtros.estado) {
          case 'optimo': cumpleEstado = porcentaje < 50; break
          case 'moderado': cumpleEstado = porcentaje >= 50 && porcentaje < 75; break
          case 'alto': cumpleEstado = porcentaje >= 75 && porcentaje < 90; break
          case 'critico': cumpleEstado = porcentaje >= 90; break
        }
      }
      
      return (
        (!filtros.area || area.area.toLowerCase().includes(filtros.area.toLowerCase())) &&
        cumpleEstado
      )
    })
  }

  const handleOpenModal = (type, data = null) => {
    setModalType(type)
    if (type === 'ajuste' && data) {
      setAreaSeleccionada(data)
    }
    setVisibleModal(true)
  }

  const handleCloseModal = () => {
    setVisibleModal(false)
    setModalType(null)
    setAreaSeleccionada(null)
  }

  /* ------------------ RENDER ------------------ */
  return (
    <div className="planificacion-presupuesto">
      {/* Header Principal Mejorado */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="fw-bold mb-1 text-gradient-primary">
            <CIcon icon={cilChartLine} className="me-2" />
            Planificación y Presupuesto Institucional
          </h1>
          <div className="d-flex align-items-center gap-3">
            <p className="text-muted mb-0">Año Fiscal {presupuestoAnual.anio}</p>
            <CBadge color="success" className="px-3 py-1">
              <CIcon icon={cilCheckCircle} className="me-1" />
              {presupuestoAnual.estado} - {presupuestoAnual.codigoResolucion}
            </CBadge>
            <small className="text-muted">Aprobado: {presupuestoAnual.fechaAprobacion}</small>
          </div>
        </div>
        <div className="d-flex gap-2">
          <CDropdown>
            <CDropdownToggle color="primary">
              <CIcon icon={cilCloudDownload} className="me-2" />
              Exportar
            </CDropdownToggle>
            <CDropdownMenu>
              <CDropdownItem onClick={() => exportarReporte('excel')}>Excel</CDropdownItem>
              <CDropdownItem onClick={() => exportarReporte('pdf')}>PDF</CDropdownItem>
              <CDropdownItem onClick={() => exportarReporte('csv')}>CSV</CDropdownItem>
            </CDropdownMenu>
          </CDropdown>
          <CButton color="warning" onClick={() => handleOpenModal('nuevaArea')}>
            <CIcon icon={cilPlus} className="me-2" />
            Nueva Área
          </CButton>
          <CButton color="success" onClick={() => handleOpenModal('ingreso')}>
            <CIcon icon={cilMoney} className="me-2" />
            Nuevo Ingreso
          </CButton>
        </div>
      </div>

      {/* KPI Cards - Dashboard Mejorado */}
      <CRow className="mb-4 g-4">
        <CCol md={3}>
          <CWidgetStatsF
            color="info"
            icon={<CIcon icon={cilBank} height={36} />}
            value={`$${presupuestoAnual.total.toLocaleString()}`}
            title="Presupuesto Anual Aprobado"
            footer={`Resolución ${presupuestoAnual.codigoResolucion}`}
          />
        </CCol>
        <CCol md={3}>
          <CWidgetStatsF
            color={resumen.desviacionPresupuesto >= 0 ? 'success' : 'danger'}
            icon={<CIcon icon={cilDollar} height={36} />}
            value={`$${resumen.totalAsignado.toLocaleString()}`}
            title="Presupuesto Asignado"
            footer={
              resumen.desviacionPresupuesto >= 0 
                ? `+$${resumen.desviacionPresupuesto.toLocaleString()} sobre aprobado`
                : `-$${Math.abs(resumen.desviacionPresupuesto).toLocaleString()} bajo aprobado`
            }
          />
        </CCol>
        <CCol md={3}>
          <CWidgetStatsF
            color={resumen.porcentajeEjecucion > 90 ? 'danger' : resumen.porcentajeEjecucion > 75 ? 'warning' : 'primary'}
            icon={<CIcon icon={cilChart} height={36} />}
            value={`${resumen.porcentajeEjecucion}%`}
            title="Ejecución Presupuestaria"
            footer={`$${resumen.totalEjecutado.toLocaleString()} ejecutado`}
          />
        </CCol>
        <CCol md={3}>
          <CWidgetStatsF
            color={resumen.disponible > 0 ? 'success' : 'danger'}
            icon={<CIcon icon={cilArrowTop} height={36} />}
            value={`$${resumen.disponible.toLocaleString()}`}
            title="Saldo Disponible"
            footer={`${presupuestoAreas.length} áreas presupuestarias`}
          />
        </CCol>
      </CRow>

      {/* Progress Bar Presupuestario con Métricas */}
      <CCard className="mb-4 shadow-lg border-0 bg-gradient-primary">
        <CCardBody className="text-white">
          <CRow className="align-items-center">
            <CCol md={8}>
              <h5 className="mb-2">
                <CIcon icon={cilBarChart} className="me-2" />
                Análisis de Ejecución Presupuestaria
              </h5>
              <div className="d-flex gap-4">
                <div>
                  <small className="opacity-75">Ingresos Totales</small>
                  <h6 className="mb-0">${resumen.totalIngresosAnual.toLocaleString()}</h6>
                </div>
                <div>
                  <small className="opacity-75">Eficiencia</small>
                  <h6 className="mb-0">{resumen.eficienciaPresupuestaria}%</h6>
                </div>
                <div>
                  <small className="opacity-75">Meses Cerrados</small>
                  <h6 className="mb-0">{mesesCerrados.length}</h6>
                </div>
              </div>
            </CCol>
            <CCol md={4} className="text-end">
              <h2 className="mb-0 fw-bold">{resumen.porcentajeEjecucion}%</h2>
              <small className="opacity-75">Tasa de Ejecución General</small>
            </CCol>
          </CRow>
          <CProgress className="mt-3" color="light" value={resumen.porcentajeEjecucion} />
          <div className="d-flex justify-content-between mt-2 small">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </CCardBody>
      </CCard>

      {/* Navegación por pestañas mejorada */}
      <CCard className="shadow-sm border-0">
        <CCardHeader className="border-0 pt-3">
          <div className="d-flex justify-content-between align-items-center">
            <CNav variant="tabs" role="tablist" className="border-0">
              <CNavItem>
                <CNavLink
                  active={activeTab === 'presupuesto'}
                  onClick={() => setActiveTab('presupuesto')}
                  className="border-0"
                >
                  <CIcon icon={cilBank} className="me-2" />
                  Presupuesto por Áreas
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink
                  active={activeTab === 'ingresos'}
                  onClick={() => setActiveTab('ingresos')}
                  className="border-0"
                >
                  <CIcon icon={cilMoney} className="me-2" />
                  Ingresos y Financiamiento
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink
                  active={activeTab === 'balances'}
                  onClick={() => setActiveTab('balances')}
                  className="border-0"
                >
                  <CIcon icon={cilCalculator} className="me-2" />
                  Balances y Estados Financieros
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink
                  active={activeTab === 'proyecciones'}
                  onClick={() => setActiveTab('proyecciones')}
                  className="border-0"
                >
                  <CIcon icon={cilChart} className="me-2" />
                  Proyecciones y Pronósticos
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink
                  active={activeTab === 'historial'}
                  onClick={() => setActiveTab('historial')}
                  className="border-0"
                >
                  <CIcon icon={cilFilter} className="me-2" />
                  Historial y Auditoría
                </CNavLink>
              </CNavItem>
            </CNav>
            <div className="d-flex gap-2">
              <CButton color="secondary" size="sm" variant="outline">
                <CIcon icon={cilPrint} className="me-1" />
                Imprimir
              </CButton>
            </div>
          </div>
        </CCardHeader>

        <CCardBody className="pt-4">
          <CTabContent>
            {/* Pestaña: Presupuesto por Áreas Mejorada */}
            <CTabPane visible={activeTab === 'presupuesto'}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h5 className="mb-0">
                    <CIcon icon={cilBank} className="me-2" />
                    Distribución Presupuestaria por Área y Categoría
                  </h5>
                  <p className="text-muted mb-0">
                    {filtrarAreas().length} de {presupuestoAreas.length} áreas mostradas
                  </p>
                </div>
                <div className="d-flex gap-2">
                  <CFormSelect
                    size="sm"
                    style={{ width: '200px' }}
                    value={filtros.area}
                    onChange={(e) => setFiltros({...filtros, area: e.target.value})}
                  >
                    <option value="">Todas las áreas</option>
                    {presupuestoAreas.map(area => (
                      <option key={area.id} value={area.area}>{area.area}</option>
                    ))}
                  </CFormSelect>
                  <CFormSelect
                    size="sm"
                    style={{ width: '200px' }}
                    value={filtros.estado}
                    onChange={(e) => setFiltros({...filtros, estado: e.target.value})}
                  >
                    <option value="">Todos los estados</option>
                    <option value="optimo">Óptimo (&lt;50%)</option>
                    <option value="moderado">Moderado (50-75%)</option>
                    <option value="alto">Alto (75-90%)</option>
                    <option value="critico">Crítico (&gt;90%)</option>
                  </CFormSelect>
                  <CButton color="primary" size="sm" onClick={() => handleOpenModal('balance')}>
                    <CIcon icon={cilCalculator} className="me-1" />
                    Calcular Balance
                  </CButton>
                </div>
              </div>

              {/* Resumen por Categorías */}
              <CRow className="mb-4">
                {['operativo', 'academico', 'servicios', 'administrativo'].map(categoria => {
                  const areasCategoria = presupuestoAreas.filter(a => a.categoria === categoria)
                  const totalAsignado = areasCategoria.reduce((a, b) => a + b.asignado, 0)
                  const totalEjecutado = areasCategoria.reduce((a, b) => a + b.ejecutado, 0)
                  const porcentaje = totalAsignado ? Math.round((totalEjecutado / totalAsignado) * 100) : 0
                  
                  return (
                    <CCol md={3} key={categoria}>
                      <CCard className={`border-start border-5 border-${getCategoriaColor(categoria)}`}>
                        <CCardBody className="p-3">
                          <div className="d-flex justify-content-between align-items-center">
                            <div>
                              <h6 className="mb-0 text-uppercase small">{categoria}</h6>
                              <h5 className="mb-0 mt-1">${totalAsignado.toLocaleString()}</h5>
                            </div>
                            <CBadge color={getCategoriaColor(categoria)}>
                              {porcentaje}%
                            </CBadge>
                          </div>
                          <CProgress className="mt-2" value={porcentaje} color={getCategoriaColor(categoria)} />
                        </CCardBody>
                      </CCard>
                    </CCol>
                  )
                })}
              </CRow>

              {/* Tabla de Presupuestos Mejorada */}
              <div className="table-responsive">
                <CTable hover striped className="align-middle">
                  <CTableHead className="table-light">
                    <CTableRow>
                      <CTableHeaderCell>Área / Responsable</CTableHeaderCell>
                      <CTableHeaderCell>Categoría</CTableHeaderCell>
                      <CTableHeaderCell className="text-end">Asignado</CTableHeaderCell>
                      <CTableHeaderCell className="text-end">Ejecutado</CTableHeaderCell>
                      <CTableHeaderCell className="text-end">Disponible</CTableHeaderCell>
                      <CTableHeaderCell>Ejecución</CTableHeaderCell>
                      <CTableHeaderCell>Estado</CTableHeaderCell>
                      <CTableHeaderCell>Acciones</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {filtrarAreas().map((p) => {
                      const porcentaje = p.asignado
                        ? Math.round((p.ejecutado / p.asignado) * 100)
                        : 0
                      const excedido = p.ejecutado > p.asignado
                      const estado = excedido
                        ? { color: 'danger', texto: 'Excedido', icon: cilWarning }
                        : calcularEstado(porcentaje)
                      const disponible = p.asignado - p.ejecutado

                      return (
                        <CTableRow key={p.id} className={excedido ? 'table-danger-light' : ''}>
                          <CTableDataCell>
                            <div className="fw-semibold">{p.area}</div>
                            <small className="text-muted">{p.responsable}</small>
                          </CTableDataCell>
                          <CTableDataCell>
                            <CBadge color={getCategoriaColor(p.categoria)}>
                              {p.categoria}
                            </CBadge>
                          </CTableDataCell>
                          <CTableDataCell className="text-end">
                            <div className="fw-semibold">${p.asignado.toLocaleString()}</div>
                            <small className="text-muted">
                              {p.historico.length} {p.historico.length === 1 ? 'modificación' : 'modificaciones'}
                            </small>
                          </CTableDataCell>
                          <CTableDataCell className="text-end">
                            <div className="fw-semibold">${p.ejecutado.toLocaleString()}</div>
                            {p.ejecutado > 0 && (
                              <small className="text-muted">
                                {((p.ejecutado / p.asignado) * 100).toFixed(1)}%
                              </small>
                            )}
                          </CTableDataCell>
                          <CTableDataCell className="text-end fw-bold">
                            <span className={disponible < 0 ? 'text-danger' : 'text-success'}>
                              ${disponible.toLocaleString()}
                            </span>
                            {disponible < 0 && (
                              <div className="small text-danger">
                                Excedido: ${Math.abs(disponible).toLocaleString()}
                              </div>
                            )}
                          </CTableDataCell>
                          <CTableDataCell>
                            <div className="d-flex align-items-center">
                              <div className="flex-grow-1 me-3">
                                <CProgress value={porcentaje} color={estado.color} className="mb-1" />
                                <div className="small text-muted">{porcentaje}% ejecutado</div>
                              </div>
                            </div>
                          </CTableDataCell>
                          <CTableDataCell>
                            <CBadge color={estado.color}>
                              <CIcon icon={estado.icon} className="me-1" />
                              {estado.texto}
                            </CBadge>
                          </CTableDataCell>
                          <CTableDataCell>
                            <div className="btn-group btn-group-sm">
                              <CButton
                                size="sm"
                                color="info"
                                variant="outline"
                                onClick={() => {
                                  const historial = p.historico.map(h => 
                                    `${h.fecha}: ${h.tipo} - $${Math.abs(h.monto).toLocaleString()} ${h.motivo ? `(${h.motivo})` : ''}`
                                  ).join('\n')
                                  alert(`Historial de ${p.area}:\n\n${historial}`)
                                }}
                              >
                              </CButton>
                              <CButton
                                size="sm"
                                color={excedido ? 'secondary' : 'warning'}
                                disabled={excedido}
                                onClick={() => handleOpenModal('ajuste', p)}
                              >
                                {excedido ? (
                                  <>
                                    <CIcon icon={cilLockLocked} className="me-1" />
                                    Bloqueado
                                  </>
                                ) : (
                                  <>
                                    <CIcon icon={cilPencil} className="me-1" />
                                    Ajustar
                                  </>
                                )}
                              </CButton>
                              <CButton
                                size="sm"
                                color="success"
                                variant="outline"
                                onClick={() => {
                                  const monto = prompt(`Monto a ejecutar en ${p.area}:`, "0")
                                  if (monto && !isNaN(monto)) {
                                    const concepto = prompt(`Concepto del gasto:`, "Gasto operativo")
                                    ejecutarGasto(p.id, monto, concepto || "Gasto operativo")
                                  }
                                }}
                              >
                                <CIcon icon={cilDollar} />
                              </CButton>
                            </div>
                          </CTableDataCell>
                        </CTableRow>
                      )
                    })}
                  </CTableBody>
                </CTable>
              </div>

              <CCardFooter className="bg-transparent border-top">
                <CRow className="align-items-center">
                  <CCol md={6}>
                    <div className="small text-muted">
                      Mostrando {filtrarAreas().length} de {presupuestoAreas.length} áreas presupuestarias
                    </div>
                  </CCol>
                  <CCol md={6} className="text-end">
                    <div className="d-flex justify-content-end gap-3">
                      <div className="text-muted">
                        <strong>Total Asignado:</strong> ${resumen.totalAsignado.toLocaleString()}
                      </div>
                      <div className="text-muted">
                        <strong>Total Ejecutado:</strong> ${resumen.totalEjecutado.toLocaleString()}
                      </div>
                      <div className={resumen.disponible >= 0 ? 'text-success' : 'text-danger'}>
                        <strong>Disponible:</strong> ${resumen.disponible.toLocaleString()}
                      </div>
                    </div>
                  </CCol>
                </CRow>
              </CCardFooter>
            </CTabPane>

            {/* Pestaña: Ingresos y Financiamiento Mejorada */}
            <CTabPane visible={activeTab === 'ingresos'}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h5 className="mb-0">
                    <CIcon icon={cilMoney} className="me-2" />
                    Registro y Clasificación de Ingresos
                  </h5>
                  <p className="text-muted mb-0">Control de fuentes de financiamiento institucional</p>
                </div>
                <div className="d-flex gap-2">
                  <CButton color="success" size="sm" onClick={() => handleOpenModal('ingreso')}>
                    <CIcon icon={cilPlus} className="me-2" />
                    Nuevo Ingreso
                  </CButton>
                  <CButton color="primary" size="sm" variant="outline">
                    <CIcon icon={cilFilter} className="me-1" />
                    Filtrar
                  </CButton>
                </div>
              </div>

              {/* Estadísticas de Ingresos */}
              <CRow className="mb-4">
                <CCol md={3}>
                  <CCard className="border-success border-start border-5">
                    <CCardBody className="p-3">
                      <div className="d-flex justify-content-between">
                        <div>
                          <h6 className="text-muted mb-1">Ingresos Totales</h6>
                          <h4 className="mb-0">${resumen.totalIngresosAnual.toLocaleString()}</h4>
                        </div>
                        <CIcon icon={cilMoney} className="text-success" size="xl" />
                      </div>
                    </CCardBody>
                  </CCard>
                </CCol>
                <CCol md={3}>
                  <CCard className="border-primary border-start border-5">
                    <CCardBody className="p-3">
                      <div className="d-flex justify-content-between">
                        <div>
                          <h6 className="text-muted mb-1">Ingresos Ordinarios</h6>
                          <h4 className="mb-0">
                            ${ingresos.filter(i => i.tipoIngreso === 'ordinario').reduce((a, b) => a + b.monto, 0).toLocaleString()}
                          </h4>
                        </div>
                        <CIcon icon={cilBank} className="text-primary" size="xl" />
                      </div>
                    </CCardBody>
                  </CCard>
                </CCol>
                <CCol md={3}>
                  <CCard className="border-info border-start border-5">
                    <CCardBody className="p-3">
                      <div className="d-flex justify-content-between">
                        <div>
                          <h6 className="text-muted mb-1">Ingresos Propios</h6>
                          <h4 className="mb-0">
                            ${ingresos.filter(i => i.tipoIngreso === 'propio').reduce((a, b) => a + b.monto, 0).toLocaleString()}
                          </h4>
                        </div>
                        <CIcon icon={cilDollar} className="text-info" size="xl" />
                      </div>
                    </CCardBody>
                  </CCard>
                </CCol>
                <CCol md={3}>
                  <CCard className="border-warning border-start border-5">
                    <CCardBody className="p-3">
                      <div className="d-flex justify-content-between">
                        <div>
                          <h6 className="text-muted mb-1">Ingresos Extraordinarios</h6>
                          <h4 className="mb-0">
                            ${ingresos.filter(i => i.tipoIngreso === 'extraordinario').reduce((a, b) => a + b.monto, 0).toLocaleString()}
                          </h4>
                        </div>
                        <CIcon icon={cilChart} className="text-warning" size="xl" />
                      </div>
                    </CCardBody>
                  </CCard>
                </CCol>
              </CRow>

              {ingresos.length === 0 ? (
                <CAlert color="info" className="text-center">
                  <CIcon icon={cilMoney} className="me-2" />
                  No hay ingresos registrados. Comienza agregando uno.
                </CAlert>
              ) : (
                <div className="table-responsive">
                  <CTable hover responsive>
                    <CTableHead>
                      <CTableRow>
                        <CTableHeaderCell>Fecha/Mes</CTableHeaderCell>
                        <CTableHeaderCell>Concepto / Fuente</CTableHeaderCell>
                        <CTableHeaderCell>Tipo</CTableHeaderCell>
                        <CTableHeaderCell className="text-end">Monto</CTableHeaderCell>
                        <CTableHeaderCell>Documento</CTableHeaderCell>
                        <CTableHeaderCell>Estado</CTableHeaderCell>
                        <CTableHeaderCell>Acciones</CTableHeaderCell>
                      </CTableRow>
                    </CTableHead>
                    <CTableBody>
                      {ingresos.map((i) => (
                        <CTableRow key={i.id}>
                          <CTableDataCell>
                            <div className="fw-semibold">{i.mes}</div>
                            <small className="text-muted">{new Date(i.fechaRegistro).toLocaleDateString()}</small>
                          </CTableDataCell>
                          <CTableDataCell>
                            <div>{i.concepto}</div>
                            <small className="text-muted">{i.fuente}</small>
                          </CTableDataCell>
                          <CTableDataCell>
                            <CBadge color={
                              i.tipoIngreso === 'ordinario' ? 'primary' :
                              i.tipoIngreso === 'propio' ? 'info' : 'warning'
                            }>
                              {i.tipoIngreso}
                            </CBadge>
                          </CTableDataCell>
                          <CTableDataCell className="text-end">
                            <div className="text-success fw-bold">${i.monto.toLocaleString()}</div>
                          </CTableDataCell>
                          <CTableDataCell>
                            <small className="text-muted">{i.numeroDocumento || 'N/A'}</small>
                          </CTableDataCell>
                          <CTableDataCell>
                            <CBadge color="success">Confirmado</CBadge>
                          </CTableDataCell>
                          <CTableDataCell>
                            <div className="btn-group btn-group-sm">
                              <CButton size="sm" color="secondary" variant="outline">
                              </CButton>
                              <CButton 
                                size="sm" 
                                color="warning" 
                                variant="outline"
                                onClick={() => {
                                  // Aquí iría la lógica para editar
                                  alert(`Editar ingreso: ${i.concepto}`)
                                }}
                              >
                                <CIcon icon={cilPencil} />
                              </CButton>
                              <CButton 
                                size="sm" 
                                color="danger" 
                                variant="outline"
                                onClick={() => {
                                  if (window.confirm(`¿Eliminar ingreso: ${i.concepto}?`)) {
                                    setIngresos(prev => prev.filter(ing => ing.id !== i.id))
                                  }
                                }}
                              >
                                <CIcon icon={cilTrash} />
                              </CButton>
                            </div>
                          </CTableDataCell>
                        </CTableRow>
                      ))}
                    </CTableBody>
                  </CTable>
                </div>
              )}

              {/* Resumen por Mes */}
              <CCard className="mt-4">
                <CCardHeader>
                  <h6 className="mb-0">Ingresos Acumulados por Mes</h6>
                </CCardHeader>
                <CCardBody>
                  <CListGroup>
                    {Array.from(new Set(ingresos.map(i => i.mes))).sort().map(mes => {
                      const totalMes = ingresos.filter(i => i.mes === mes).reduce((a, b) => a + b.monto, 0)
                      return (
                        <CListGroupItem key={mes} className="d-flex justify-content-between align-items-center">
                          <span className="fw-semibold">{mes}</span>
                          <div className="d-flex align-items-center gap-3">
                            <span className="text-success">${totalMes.toLocaleString()}</span>
                            <CBadge color="info">{ingresos.filter(i => i.mes === mes).length} registros</CBadge>
                          </div>
                        </CListGroupItem>
                      )
                    })}
                  </CListGroup>
                </CCardBody>
              </CCard>
            </CTabPane>

            {/* Pestaña: Balances y Estados Financieros Mejorada */}
            <CTabPane visible={activeTab === 'balances'}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h5 className="mb-0">
                    <CIcon icon={cilCalculator} className="me-2" />
                    Estados Financieros y Balances Mensuales
                  </h5>
                  <p className="text-muted mb-0">Análisis contable y situación financiera</p>
                </div>
                <div className="d-flex gap-2">
                  <CFormInput
                    type="month"
                    className="w-auto"
                    value={mesBalance}
                    onChange={(e) => {
                      setMesBalance(e.target.value)
                      if (e.target.value) {
                        calcularBalanceMensual(e.target.value)
                      }
                    }}
                    placeholder="Seleccionar mes"
                  />
                  <CButton 
                    color="primary" 
                    onClick={() => mesBalance && calcularBalanceMensual(mesBalance)}
                    disabled={!mesBalance}
                  >
                    Recalcular
                  </CButton>
                </div>
              </div>

              {balanceMensual ? (
                <>
                  {/* Cards de Balance */}
                  <CRow className="mb-4 g-4">
                    <CCol md={3}>
                      <CCard className="border-secondary border-start border-5">
                        <CCardBody className="text-center">
                          <h6 className="text-muted mb-2">Saldo Inicial</h6>
                          <h3 className="fw-bold mb-0">${balanceMensual.saldoInicial.toLocaleString()}</h3>
                          <small className="text-muted">Al inicio del período</small>
                        </CCardBody>
                      </CCard>
                    </CCol>
                    <CCol md={3}>
                      <CCard className="border-success border-start border-5">
                        <CCardBody className="text-center">
                          <h6 className="text-muted mb-2">Total Ingresos</h6>
                          <h3 className="fw-bold text-success mb-0">
                            ${balanceMensual.ingresosMes.toLocaleString()}
                          </h3>
                          <small className="text-muted">
                            {ingresos.filter(i => i.mes === balanceMensual.mes).length} registros
                          </small>
                        </CCardBody>
                      </CCard>
                    </CCol>
                    <CCol md={3}>
                      <CCard className="border-danger border-start border-5">
                        <CCardBody className="text-center">
                          <h6 className="text-muted mb-2">Total Egresos</h6>
                          <h3 className="fw-bold text-danger mb-0">
                            ${balanceMensual.egresosMes.toLocaleString()}
                          </h3>
                          <small className="text-muted">
                            {presupuestoAreas.length} áreas ejecutadas
                          </small>
                        </CCardBody>
                      </CCard>
                    </CCol>
                    <CCol md={3}>
                      <CCard className={`border-start border-5 ${balanceMensual.saldoFinal >= 0 ? 'border-primary' : 'border-danger'}`}>
                        <CCardBody className="text-center">
                          <h6 className="text-muted mb-2">Saldo Final</h6>
                          <h3 className={`fw-bold ${balanceMensual.saldoFinal >= 0 ? 'text-primary' : 'text-danger'} mb-0`}>
                            ${balanceMensual.saldoFinal.toLocaleString()}
                          </h3>
                          <small className="text-muted">
                            {balanceMensual.saldoFinal >= 0 ? 'Superávit' : 'Déficit'}
                          </small>
                        </CCardBody>
                      </CCard>
                    </CCol>
                  </CRow>

                  {/* Indicadores de Rentabilidad */}
                  <CRow className="mb-4">
                    <CCol md={12}>
                      <CCard>
                        <CCardHeader>
                          <h6 className="mb-0">Indicadores Financieros del Mes</h6>
                        </CCardHeader>
                        <CCardBody>
                          <CRow>
                            <CCol md={4}>
                              <div className="text-center p-3">
                                <h5 className="mb-1">
                                  {balanceMensual.ingresosMes > 0 
                                    ? ((balanceMensual.egresosMes / balanceMensual.ingresosMes) * 100).toFixed(1)
                                    : '0'}%
                                </h5>
                                <small className="text-muted">Relación Gastos/Ingresos</small>
                              </div>
                            </CCol>
                            <CCol md={4}>
                              <div className="text-center p-3">
                                <h5 className="mb-1">
                                  {balanceMensual.saldoFinal >= 0 ? '+' : ''}{balanceMensual.saldoFinal.toLocaleString()}
                                </h5>
                                <small className="text-muted">Resultado del Período</small>
                              </div>
                            </CCol>
                            <CCol md={4}>
                              <div className="text-center p-3">
                                <h5 className="mb-1">
                                  {balanceMensual.saldoInicial > 0 
                                    ? (((balanceMensual.saldoFinal - balanceMensual.saldoInicial) / balanceMensual.saldoInicial) * 100).toFixed(1)
                                    : '0'}%
                                </h5>
                                <small className="text-muted">Crecimiento Patrimonial</small>
                              </div>
                            </CCol>
                          </CRow>
                        </CCardBody>
                      </CCard>
                    </CCol>
                  </CRow>
                </>
              ) : (
                <CAlert color="info" className="text-center">
                  <CIcon icon={cilCalculator} className="me-2" />
                  Selecciona un mes para calcular el balance financiero.
                </CAlert>
              )}

              {/* Historial de Balances */}
              <div className="mt-4">
                <h6 className="mb-3">Historial de Balances Mensuales</h6>
                <div className="table-responsive">
                  <CTable hover striped>
                    <CTableHead>
                      <CTableRow>
                        <CTableHeaderCell>Mes</CTableHeaderCell>
                        <CTableHeaderCell className="text-end">Ingresos</CTableHeaderCell>
                        <CTableHeaderCell className="text-end">Egresos</CTableHeaderCell>
                        <CTableHeaderCell className="text-end">Resultado</CTableHeaderCell>
                        <CTableHeaderCell>Estado</CTableHeaderCell>
                        <CTableHeaderCell>Fecha Cálculo</CTableHeaderCell>
                        <CTableHeaderCell>Acciones</CTableHeaderCell>
                      </CTableRow>
                    </CTableHead>
                    <CTableBody>
                      {balancesHistoricos.length === 0 ? (
                        <CTableRow>
                          <CTableDataCell colSpan={7} className="text-center text-muted py-4">
                            No hay balances históricos registrados
                          </CTableDataCell>
                        </CTableRow>
                      ) : (
                        balancesHistoricos.sort((a, b) => b.mes.localeCompare(a.mes)).map((b) => (
                          <CTableRow key={b.id || b.mes}>
                            <CTableDataCell className="fw-semibold">
                              {b.mes}
                              {mesesCerrados.includes(b.mes) && (
                                <CIcon icon={cilLockLocked} className="ms-2 text-muted" />
                              )}
                            </CTableDataCell>
                            <CTableDataCell className="text-end text-success">
                              ${b.ingresosMes.toLocaleString()}
                            </CTableDataCell>
                            <CTableDataCell className="text-end text-danger">
                              ${b.egresosMes.toLocaleString()}
                            </CTableDataCell>
                            <CTableDataCell className={`text-end fw-bold ${b.saldoFinal >= 0 ? 'text-primary' : 'text-danger'}`}>
                              ${b.saldoFinal.toLocaleString()}
                            </CTableDataCell>
                            <CTableDataCell>
                              <CBadge color={b.estado === 'cerrado' || mesesCerrados.includes(b.mes) ? 'secondary' : 'success'}>
                                {b.estado === 'cerrado' || mesesCerrados.includes(b.mes) ? 'Cerrado' : 'Abierto'}
                              </CBadge>
                            </CTableDataCell>
                            <CTableDataCell>
                              <small className="text-muted">{new Date(b.fechaRegistro).toLocaleDateString()}</small>
                            </CTableDataCell>
                            <CTableDataCell>
                              <CButton
                                size="sm"
                                color="primary"
                                variant="outline"
                                onClick={() => {
                                  setMesBalance(b.mes)
                                  calcularBalanceMensual(b.mes)
                                }}
                              >
                                Ver Detalle
                              </CButton>
                            </CTableDataCell>
                          </CTableRow>
                        ))
                      )}
                    </CTableBody>
                  </CTable>
                </div>
              </div>
            </CTabPane>

            {/* Pestaña: Proyecciones y Pronósticos */}
            <CTabPane visible={activeTab === 'proyecciones'}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h5 className="mb-0">
                    <CIcon icon={cilChart} className="me-2" />
                    Proyecciones Financieras y Pronósticos
                  </h5>
                  <p className="text-muted mb-0">Análisis predictivo y escenarios futuros</p>
                </div>
                <CButton 
                  color="primary" 
                  size="sm"
                  onClick={() => {
                    // Lógica para agregar proyección
                    const nuevaProyeccion = {
                      mes: prompt('Mes de la proyección:', 'Mayo'),
                      ingresos: Number(prompt('Ingresos proyectados:', '4200000')),
                      gastos: Number(prompt('Gastos proyectados:', '4000000')),
                      diferencia: 0
                    }
                    nuevaProyeccion.diferencia = nuevaProyeccion.ingresos - nuevaProyeccion.gastos
                    setProyecciones([...proyecciones, nuevaProyeccion])
                  }}
                >
                  <CIcon icon={cilPlus} className="me-2" />
                  Nueva Proyección
                </CButton>
              </div>

              <CRow>
                <CCol md={8}>
                  <CCard className="h-100">
                    <CCardHeader>
                      <h6 className="mb-0">Proyección Mensual de Ingresos vs Gastos</h6>
                    </CCardHeader>
                    <CCardBody>
                      <div className="table-responsive">
                        <CTable hover>
                          <CTableHead>
                            <CTableRow>
                              <CTableHeaderCell>Mes</CTableHeaderCell>
                              <CTableHeaderCell className="text-end">Proyección Ingresos</CTableHeaderCell>
                              <CTableHeaderCell className="text-end">Proyección Gastos</CTableHeaderCell>
                              <CTableHeaderCell className="text-end">Diferencia Esperada</CTableHeaderCell>
                              <CTableHeaderCell>Estado</CTableHeaderCell>
                            </CTableRow>
                          </CTableHead>
                          <CTableBody>
                            {proyecciones.map((p, index) => (
                              <CTableRow key={index}>
                                <CTableDataCell className="fw-semibold">{p.mes}</CTableDataCell>
                                <CTableDataCell className="text-end">
                                  ${p.ingresos.toLocaleString()}
                                </CTableDataCell>
                                <CTableDataCell className="text-end">
                                  ${p.gastos.toLocaleString()}
                                </CTableDataCell>
                                <CTableDataCell className={`text-end fw-bold ${p.diferencia >= 0 ? 'text-success' : 'text-danger'}`}>
                                  ${p.diferencia.toLocaleString()}
                                </CTableDataCell>
                                <CTableDataCell>
                                  <CBadge color={p.diferencia >= 0 ? 'success' : 'danger'}>
                                    {p.diferencia >= 0 ? 'Superávit' : 'Déficit'}
                                  </CBadge>
                                </CTableDataCell>
                              </CTableRow>
                            ))}
                          </CTableBody>
                        </CTable>
                      </div>
                    </CCardBody>
                  </CCard>
                </CCol>
                <CCol md={4}>
                  <CCard className="h-100">
                    <CCardHeader>
                      <h6 className="mb-0">Resumen de Proyecciones</h6>
                    </CCardHeader>
                    <CCardBody>
                      <div className="text-center mb-4">
                        <h3 className="fw-bold">
                          ${proyecciones.reduce((a, b) => a + b.diferencia, 0).toLocaleString()}
                        </h3>
                        <small className="text-muted">Diferencia acumulada proyectada</small>
                      </div>
                      <CListGroup flush>
                        <CListGroupItem className="d-flex justify-content-between align-items-center">
                          <span>Meses con Superávit</span>
                          <CBadge color="success">
                            {proyecciones.filter(p => p.diferencia >= 0).length}
                          </CBadge>
                        </CListGroupItem>
                        <CListGroupItem className="d-flex justify-content-between align-items-center">
                          <span>Ingresos Totales Proyectados</span>
                          <span className="fw-semibold">
                            ${proyecciones.reduce((a, b) => a + b.ingresos, 0).toLocaleString()}
                          </span>
                        </CListGroupItem>
                        <CListGroupItem className="d-flex justify-content-between align-items-center">
                          <span>Gastos Totales Proyectados</span>
                          <span className="fw-semibold">
                            ${proyecciones.reduce((a, b) => a + b.gastos, 0).toLocaleString()}
                          </span>
                        </CListGroupItem>
                      </CListGroup>
                    </CCardBody>
                  </CCard>
                </CCol>
              </CRow>

              <CCard className="mt-4">
                <CCardHeader>
                  <h6 className="mb-0">Análisis de Escenarios</h6>
                </CCardHeader>
                <CCardBody>
                  <CRow>
                    <CCol md={4}>
                      <CCard className="border-success">
                        <CCardBody>
                          <h6 className="text-success">Escenario Optimista</h6>
                          <ul className="list-unstyled mt-3">
                            <li className="mb-2">+15% en ingresos propios</li>
                            <li className="mb-2">-5% en gastos operativos</li>
                            <li className="mb-2">Superávit acumulado: $2,500,000</li>
                          </ul>
                        </CCardBody>
                      </CCard>
                    </CCol>
                    <CCol md={4}>
                      <CCard className="border-warning">
                        <CCardBody>
                          <h6 className="text-warning">Escenario Realista</h6>
                          <ul className="list-unstyled mt-3">
                            <li className="mb-2">+5% en ingresos propios</li>
                            <li className="mb-2">+2% en gastos operativos</li>
                            <li className="mb-2">Superávit acumulado: $1,200,000</li>
                          </ul>
                        </CCardBody>
                      </CCard>
                    </CCol>
                    <CCol md={4}>
                      <CCard className="border-danger">
                        <CCardBody>
                          <h6 className="text-danger">Escenario Pesimista</h6>
                          <ul className="list-unstyled mt-3">
                            <li className="mb-2">-10% en ingresos propios</li>
                            <li className="mb-2">+10% en gastos operativos</li>
                            <li className="mb-2">Déficit acumulado: $800,000</li>
                          </ul>
                        </CCardBody>
                      </CCard>
                    </CCol>
                  </CRow>
                </CCardBody>
              </CCard>
            </CTabPane>

            {/* Pestaña: Historial y Auditoría */}
            <CTabPane visible={activeTab === 'historial'}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h5 className="mb-0">
                    <CIcon icon={cilFilter} className="me-2" />
                    Historial de Operaciones y Auditoría
                  </h5>
                  <p className="text-muted mb-0">Registro completo de transacciones y modificaciones</p>
                </div>
                <small className="text-muted">{ajustes.length + ingresos.length} registros totales</small>
              </div>

              {ajustes.length === 0 ? (
                <CAlert color="info" className="text-center">
                  <CIcon icon={cilFilter} className="me-2" />
                  No hay registros de ajustes presupuestarios.
                </CAlert>
              ) : (
                <div className="table-responsive">
                  <CTable hover responsive>
                    <CTableHead>
                      <CTableRow>
                        <CTableHeaderCell>Fecha y Hora</CTableHeaderCell>
                        <CTableHeaderCell>Área / Responsable</CTableHeaderCell>
                        <CTableHeaderCell>Tipo de Operación</CTableHeaderCell>
                        <CTableHeaderCell className="text-end">Montos</CTableHeaderCell>
                        <CTableHeaderCell>Detalle / Motivo</CTableHeaderCell>
                        <CTableHeaderCell>Usuario</CTableHeaderCell>
                      </CTableRow>
                    </CTableHead>
                    <CTableBody>
                      {ajustes.map((a) => (
                        <CTableRow key={a.id}>
                          <CTableDataCell>
                            <div>{new Date(a.fecha).toLocaleDateString()}</div>
                            <small className="text-muted">
                              {new Date(a.fecha).toLocaleTimeString()}
                            </small>
                          </CTableDataCell>
                          <CTableDataCell>
                            <div className="fw-semibold">{a.area}</div>
                            <small className="text-muted">{a.categoria}</small>
                          </CTableDataCell>
                          <CTableDataCell>
                            <CBadge color={a.tipo === 'incremento' ? 'success' : 'warning'}>
                              {a.tipo === 'incremento' ? '▲ Incremento' : '▼ Reducción'}
                            </CBadge>
                          </CTableDataCell>
                          <CTableDataCell className="text-end">
                            <div className="fw-bold">${a.monto.toLocaleString()}</div>
                            <div className="small text-muted">
                              Ant: ${a.asignadoAnterior.toLocaleString()} → Nue: ${a.asignadoNuevo.toLocaleString()}
                            </div>
                          </CTableDataCell>
                          <CTableDataCell>
                            <div>{a.motivo}</div>
                          </CTableDataCell>
                          <CTableDataCell>
                            <small className="text-muted">{a.usuario}</small>
                          </CTableDataCell>
                        </CTableRow>
                      ))}
                    </CTableBody>
                  </CTable>
                </div>
              )}

              {/* Resumen de Auditoría */}
              <CCard className="mt-4">
                <CCardHeader>
                  <h6 className="mb-0">Resumen de Actividad</h6>
                </CCardHeader>
                <CCardBody>
                  <CRow>
                    <CCol md={3}>
                      <div className="text-center p-3">
                        <h4 className="fw-bold">{ajustes.length}</h4>
                        <small className="text-muted">Ajustes Realizados</small>
                      </div>
                    </CCol>
                    <CCol md={3}>
                      <div className="text-center p-3">
                        <h4 className="fw-bold">{ingresos.length}</h4>
                        <small className="text-muted">Ingresos Registrados</small>
                      </div>
                    </CCol>
                    <CCol md={3}>
                      <div className="text-center p-3">
                        <h4 className="fw-bold">{mesesCerrados.length}</h4>
                        <small className="text-muted">Meses Cerrados</small>
                      </div>
                    </CCol>
                    <CCol md={3}>
                      <div className="text-center p-3">
                        <h4 className="fw-bold">{balancesHistoricos.length}</h4>
                        <small className="text-muted">Balances Generados</small>
                      </div>
                    </CCol>
                  </CRow>
                </CCardBody>
              </CCard>
            </CTabPane>
          </CTabContent>
        </CCardBody>
      </CCard>

      {/* Modales Mejorados */}
      <CModal 
        visible={visibleModal} 
        onClose={handleCloseModal}
        size={modalType === 'ajuste' || modalType === 'nuevaArea' ? 'lg' : 'md'}
      >
        <CModalHeader closeButton>
          <CModalTitle>
            {modalType === 'ajuste' && '🔧 Ajuste Presupuestario Detallado'}
            {modalType === 'ingreso' && '💰 Registro de Nuevo Ingreso'}
            {modalType === 'nuevaArea' && '🏢 Nueva Área Presupuestaria'}
            {modalType === 'balance' && '⚖️ Cálculo de Balance Financiero'}
          </CModalTitle>
        </CModalHeader>

        <CModalBody>
          {modalType === 'ajuste' && areaSeleccionada && (
            <CForm onSubmit={registrarAjuste}>
              {areaSeleccionada.ejecutado >= areaSeleccionada.asignado && (
                <CAlert color="danger" className="mb-3">
                  <CIcon icon={cilWarning} className="me-2" />
                  <strong>¡ATENCIÓN!</strong> Esta área ha excedido su presupuesto asignado. 
                  Solo se permiten incrementos hasta regularizar la situación.
                </CAlert>
              )}

              <div className="mb-3">
                <CFormLabel>Área a Ajustar</CFormLabel>
                <CFormInput 
                  value={areaSeleccionada.area} 
                  disabled 
                  className=" fw-bold"
                />
                <small className="text-muted">Responsable: {areaSeleccionada.responsable}</small>
              </div>

              <div className="mb-3">
                <CFormLabel>Estado Actual del Presupuesto</CFormLabel>
                <CRow className="g-2">
                  <CCol md={4}>
                    <CInputGroup size="sm">
                      <CInputGroupText>Asignado</CInputGroupText>
                      <CFormInput value={`$${areaSeleccionada.asignado.toLocaleString()}`} disabled />
                    </CInputGroup>
                  </CCol>
                  <CCol md={4}>
                    <CInputGroup size="sm">
                      <CInputGroupText>Ejecutado</CInputGroupText>
                      <CFormInput value={`$${areaSeleccionada.ejecutado.toLocaleString()}`} disabled />
                    </CInputGroup>
                  </CCol>
                  <CCol md={4}>
                    <CInputGroup size="sm">
                      <CInputGroupText>Disponible</CInputGroupText>
                      <CFormInput 
                        value={`$${(areaSeleccionada.asignado - areaSeleccionada.ejecutado).toLocaleString()}`} 
                        disabled 
                      />
                    </CInputGroup>
                  </CCol>
                </CRow>
              </div>

              <div className="mb-3">
                <CFormLabel>Tipo de Ajuste Presupuestario</CFormLabel>
                <CFormSelect
                  value={formAjuste.tipo}
                  onChange={(e) => setFormAjuste({ ...formAjuste, tipo: e.target.value })}
                  disabled={areaSeleccionada.ejecutado >= areaSeleccionada.asignado}
                  className="fw-semibold"
                >
                  <option value="incremento">▲ Incrementar Presupuesto (Aumentar asignación)</option>
                  <option value="reduccion">▼ Reducir Presupuesto (Disminuir asignación)</option>
                </CFormSelect>
              </div>

              <div className="mb-3">
                <CFormLabel>Categoría del Ajuste</CFormLabel>
                <CFormSelect
                  value={formAjuste.categoria}
                  onChange={(e) => setFormAjuste({ ...formAjuste, categoria: e.target.value })}
                >
                  <option value="operativo">Operativo (Gastos corrientes)</option>
                  <option value="inversion">Inversión (Activos y mejoras)</option>
                  <option value="contingencia">Contingencia (Imprevistos)</option>
                  <option value="reestructuracion">Reestructuración (Cambios organizativos)</option>
                </CFormSelect>
              </div>

              <div className="mb-3">
                <CFormLabel>Monto del Ajuste</CFormLabel>
                <CInputGroup>
                  <CInputGroupText>$</CInputGroupText>
                  <CFormInput
                    type="number"
                    value={formAjuste.monto}
                    onChange={(e) => setFormAjuste({ ...formAjuste, monto: e.target.value })}
                    placeholder="0.00"
                    min="1"
                    required
                  />
                </CInputGroup>
                <small className="text-muted">
                  Monto máximo disponible para reducción: ${(areaSeleccionada.asignado - areaSeleccionada.ejecutado).toLocaleString()}
                </small>
              </div>

              <div className="mb-3">
                <CFormLabel>Motivo y Justificación Detallada</CFormLabel>
                <CFormTextarea
                  rows={4}
                  value={formAjuste.motivo}
                  onChange={(e) => setFormAjuste({ ...formAjuste, motivo: e.target.value })}
                  placeholder="Describa detalladamente la justificación para este ajuste presupuestario..."
                  required
                />
                <small className="text-muted">Este motivo quedará registrado en el historial de auditoría.</small>
              </div>

              <div className="mb-3 p-3  rounded">
                <h6 className="fw-bold">Resumen del Cambio:</h6>
                <ul className="mb-0">
                  <li>
                    <strong>Asignado anterior:</strong> ${areaSeleccionada.asignado.toLocaleString()}
                  </li>
                  <li>
                    <strong>Asignado nuevo:</strong> $
                    {formAjuste.tipo === 'incremento'
                      ? (areaSeleccionada.asignado + Number(formAjuste.monto || 0)).toLocaleString()
                      : (areaSeleccionada.asignado - Number(formAjuste.monto || 0)).toLocaleString()}
                  </li>
                  <li>
                    <strong>Cambio:</strong> 
                    <span className={formAjuste.tipo === 'incremento' ? 'text-success' : 'text-danger'}>
                      {formAjuste.tipo === 'incremento' ? ' +' : ' -'}${(formAjuste.monto || 0).toLocaleString()}
                    </span>
                  </li>
                </ul>
              </div>

              <CModalFooter>
                <CButton color="secondary" onClick={handleCloseModal}>
                  Cancelar
                </CButton>
                <CButton type="submit" color="warning" className="fw-bold">
                  <CIcon icon={cilCheckCircle} className="me-2" />
                  Confirmar Ajuste Presupuestario
                </CButton>
              </CModalFooter>
            </CForm>
          )}

          {modalType === 'ingreso' && (
            <CForm onSubmit={registrarIngreso}>
              <CRow className="g-3">
                <CCol md={6}>
                  <CFormLabel>Mes del Ingreso</CFormLabel>
                  <CFormInput
                    type="month"
                    value={formIngreso.mes}
                    onChange={(e) => setFormIngreso({ ...formIngreso, mes: e.target.value })}
                    required
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Año Fiscal</CFormLabel>
                  <CFormInput
                    type="number"
                    value={formIngreso.año}
                    onChange={(e) => setFormIngreso({ ...formIngreso, año: e.target.value })}
                    min="2020"
                    max="2030"
                    required
                  />
                </CCol>
                <CCol md={12}>
                  <CFormLabel>Concepto del Ingreso</CFormLabel>
                  <CFormInput
                    value={formIngreso.concepto}
                    onChange={(e) => setFormIngreso({ ...formIngreso, concepto: e.target.value })}
                    placeholder="Ej: Transferencia del Ministerio de Educación, Recaudación de matrículas, Donación..."
                    required
                  />
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Tipo de Ingreso</CFormLabel>
                  <CFormSelect
                    value={formIngreso.tipoIngreso}
                    onChange={(e) => setFormIngreso({ ...formIngreso, tipoIngreso: e.target.value })}
                  >
                    <option value="ordinario">Ordinario (Recurrente)</option>
                    <option value="propio">Propio (Autogenerado)</option>
                    <option value="extraordinario">Extraordinario (Eventual)</option>
                    <option value="donacion">Donación o Subvención</option>
                  </CFormSelect>
                </CCol>
                <CCol md={6}>
                  <CFormLabel>Fuente o Procedencia</CFormLabel>
                  <CFormInput
                    value={formIngreso.fuente}
                    onChange={(e) => setFormIngreso({ ...formIngreso, fuente: e.target.value })}
                    placeholder="Ej: Ministerio de Educación, Tesorería General..."
                    required
                  />
                </CCol>
                <CCol md={12}>
                  <CFormLabel>Número de Documento</CFormLabel>
                  <CFormInput
                    value={formIngreso.numeroDocumento}
                    onChange={(e) => setFormIngreso({ ...formIngreso, numeroDocumento: e.target.value })}
                    placeholder="Ej: TRF-2025-001, FACT-12345, REC-789..."
                  />
                </CCol>
                <CCol md={12}>
                  <CFormLabel>Monto</CFormLabel>
                  <CInputGroup>
                    <CInputGroupText>$</CInputGroupText>
                    <CFormInput
                      type="number"
                      value={formIngreso.monto}
                      onChange={(e) => setFormIngreso({ ...formIngreso, monto: e.target.value })}
                      placeholder="0.00"
                      step="0.01"
                      min="0.01"
                      required
                    />
                  </CInputGroup>
                </CCol>
              </CRow>

              <CModalFooter>
                <CButton color="secondary" onClick={handleCloseModal}>
                  Cancelar
                </CButton>
                <CButton type="submit" color="success" className="fw-bold">
                  <CIcon icon={cilCheckCircle} className="me-2" />
                  Registrar Ingreso
                </CButton>
              </CModalFooter>
            </CForm>
          )}

          {modalType === 'nuevaArea' && (
            <CForm onSubmit={agregarNuevaArea}>
              <div className="mb-3">
                <CFormLabel>Nombre del Área o Departamento</CFormLabel>
                <CFormInput
                  value={formPresupuestoArea.area}
                  onChange={(e) => setFormPresupuestoArea({ ...formPresupuestoArea, area: e.target.value })}
                  placeholder="Ej: Departamento de Tecnología, Unidad de Investigación..."
                  required
                />
              </div>

              <div className="mb-3">
                <CFormLabel>Responsable del Área</CFormLabel>
                <CFormInput
                  value={formPresupuestoArea.responsable}
                  onChange={(e) => setFormPresupuestoArea({ ...formPresupuestoArea, responsable: e.target.value })}
                  placeholder="Nombre del director o responsable"
                  required
                />
              </div>

              <div className="mb-3">
                <CFormLabel>Categoría Presupuestaria</CFormLabel>
                <CFormSelect
                  value={formPresupuestoArea.categoria}
                  onChange={(e) => setFormPresupuestoArea({ ...formPresupuestoArea, categoria: e.target.value })}
                  required
                >
                  <option value="operativo">Operativo (Gastos corrientes)</option>
                  <option value="academico">Académico (Docencia e investigación)</option>
                  <option value="servicios">Servicios (Mantenimiento y soporte)</option>
                  <option value="administrativo">Administrativo (Gestión y administración)</option>
                  <option value="inversion">Inversión (Activos y mejoras)</option>
                </CFormSelect>
              </div>

              <div className="mb-3">
                <CFormLabel>Presupuesto Inicial Asignado</CFormLabel>
                <CInputGroup>
                  <CInputGroupText>$</CInputGroupText>
                  <CFormInput
                    type="number"
                    value={formPresupuestoArea.asignado}
                    onChange={(e) => setFormPresupuestoArea({ ...formPresupuestoArea, asignado: e.target.value })}
                    placeholder="0.00"
                    step="0.01"
                    min="0.01"
                    required
                  />
                </CInputGroup>
                <small className="text-muted">
                  Presupuesto disponible para asignar: ${resumen.disponible.toLocaleString()}
                </small>
              </div>

              <CModalFooter>
                <CButton color="secondary" onClick={handleCloseModal}>
                  Cancelar
                </CButton>
                <CButton type="submit" color="warning" className="fw-bold">
                  <CIcon icon={cilCheckCircle} className="me-2" />
                  Crear Área Presupuestaria
                </CButton>
              </CModalFooter>
            </CForm>
          )}

          {modalType === 'balance' && (
            <div className="text-center py-4">
              <CIcon icon={cilCalculator} size="xl" className="text-primary mb-3" />
              <h5 className="fw-bold mb-3">Cálculo de Balance Financiero</h5>
              <p className="text-muted mb-4">
                Selecciona un mes para calcular automáticamente el balance contable 
                incluyendo todos los ingresos registrados y la ejecución presupuestaria.
              </p>
              
              <div className="mb-4">
                <CFormLabel>Seleccionar Mes para Balance</CFormLabel>
                <CFormInput
                  type="month"
                  className="form-control-lg"
                  value={mesBalance}
                  onChange={(e) => {
                    setMesBalance(e.target.value)
                    if (e.target.value) {
                      calcularBalanceMensual(e.target.value)
                    }
                    handleCloseModal()
                  }}
                />
              </div>
              
              <div className="alert alert-info">
                <CIcon icon={cilInfo} className="me-2" />
                <small>
                  El cálculo incluirá: ingresos del mes seleccionado, ejecución presupuestaria 
                  acumulada, y saldo inicial del mes anterior si está disponible.
                </small>
              </div>
              
              <CButton color="secondary" className="w-100 mt-3" onClick={handleCloseModal}>
                Cancelar
              </CButton>
            </div>
          )}
        </CModalBody>
      </CModal>

      {/* CSS Inline Mejorado */}
      <style jsx>{`
        .planificacion-presupuesto {
          min-height: 100vh;
          padding: 20px;
        }
        
        .text-gradient-primary {
          background: linear-gradient(135deg, #17a2b8 0%, #20c997 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .bg-gradient-primary {
          background: linear-gradient(135deg, #17a2b8 0%, #20c997 100%) !important;
        }
        
        .table-danger-light {
          background-color: rgba(220, 53, 69, 0.05);
        }
        
        .border-start {
          border-left-width: 5px !important;
        }
        
        .nav-tabs .nav-link {
          border: none;
          color: #6c757d;
          font-weight: 500;
          padding: 0.75rem 1.5rem;
          transition: all 0.3s;
        }
        
        .nav-tabs .nav-link.active {
          color: #17a2b8;
          border-bottom: 3px solid #17a2b8;
          background: transparent;
        }
        
        .nav-tabs .nav-link:hover {
          color: #20c997;
          background: rgba(23, 162, 184, 0.1);
        }
        
        .card {
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #e9ecef;
        }
        
        .card-header {
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }
        
        .progress {
          height: 8px;
          border-radius: 4px;
        }
        
        .alert {
          border-radius: 10px;
          border: none;
        }
        
        .btn-group-sm .btn {
          padding: 0.25rem 0.5rem;
          font-size: 0.75rem;
        }
        
        .table th {
          font-weight: 600;
          color: #495057;
          border-top: none;
        }
        
        .table td {
          vertical-align: middle;
        }
        
        .list-group-item {
          border: none;
          border-bottom: 1px solid rgba(0,0,0,0.05);
          padding: 1rem 1.25rem;
        }
        
        .list-group-item:last-child {
          border-bottom: none;
        }
        
        .widget-stats-f {
          transition: transform 0.3s;
        }
        
        .widget-stats-f:hover {
          transform: translateY(-2px);
        }
        
        .modal-content {
          border-radius: 15px;
          border: none;
        }
      `}</style>
    </div>
  )
}

export default PlanificacionPresupuesto