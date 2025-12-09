    /** ADMINISTRACIÓN FINANCIERA — OFICINA PÚBLICA */
    import React, { useState } from 'react'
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
    CForm,
    CFormInput,
    CFormLabel,
    CFormSelect,
    CButton,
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
    CInputGroup,
    CInputGroupText,
    CProgress,
    CAlert,
    CListGroup,
    CListGroupItem,
    CSpinner
    } from '@coreui/react'
    import CIcon from '@coreui/icons-react'
    import { 
    cilPlus, 
    cilFilter, 
    cilDollar, 
    cilArrowTop, 
    cilArrowBottom, 
    cilChartLine,
    cilCalendar,
    cilClock,
    cilCheckCircle,
    cilWarning,
    cilPencil,
    cilSave,
    cilTrash,
    cilInfo,
    cilX
    } from '@coreui/icons'

    const AdministracionFinanciera = () => {
    // Estados para navegación por pestañas
    const [activeTab, setActiveTab] = useState('movimientos')
    
    // Estados para modales
    const [showModal, setShowModal] = useState(false)
    const [modalConfig, setModalConfig] = useState({
        type: '',
        title: '',
        data: {},
        isEditing: false
    })
    
    // Estados para filtros
    const [filtros, setFiltros] = useState({
        busqueda: '',
        tipo: '',
        fechaDesde: '',
        fechaHasta: '',
        estado: ''
    })
    
    // Estados para carga
    const [loading, setLoading] = useState(false)
    
    // Datos financieros - Oficina Pública
    const [finanzas, setFinanzas] = useState({
        presupuestoAsignado: 1250000,
        ingresosPeriodo: 285000,
        egresosPeriodo: 210000,
        saldoDisponible: 1325000,
        porCobrarTotal: 35000,
        porPagarTotal: 42000
    })

    // Datos de muestra - Oficina Pública
    const [libroFinanciero, setLibroFinanciero] = useState([
        {
        id: 1,
        fecha: '2025-01-05',
        documento: 'FAC-00125',
        concepto: 'Pago de servicios públicos - Agua',
        tipo: 'Egreso',
        area: 'Administración',
        monto: 2500,
        estado: 'Completado',
        categoria: 'Servicios Públicos',
        observaciones: 'Pago realizado a través de transferencia bancaria',
        numeroComprobante: 'TRF-001245',
        creadoPor: 'Usuario Sistema',
        fechaCreacion: '2025-01-05 10:30:00'
        },
        {
        id: 2,
        fecha: '2025-01-08',
        documento: 'REC-00489',
        concepto: 'Recaudación por trámites administrativos',
        tipo: 'Ingreso',
        area: 'Tesorería',
        monto: 18500,
        estado: 'Completado',
        categoria: 'Tasas Administrativas',
        observaciones: 'Recaudación de día completo - ventanilla 3',
        numeroComprobante: 'RCB-001789',
        creadoPor: 'Usuario Sistema',
        fechaCreacion: '2025-01-08 16:45:00'
        },
        {
        id: 3,
        fecha: '2025-01-10',
        documento: 'FAC-00126',
        concepto: 'Adquisición de material de oficina',
        tipo: 'Egreso',
        area: 'Compras',
        monto: 8500,
        estado: 'Pendiente',
        categoria: 'Materiales',
        observaciones: 'Pedido pendiente de entrega',
        numeroComprobante: 'PED-004567',
        creadoPor: 'Usuario Sistema',
        fechaCreacion: '2025-01-10 09:15:00'
        },
        {
        id: 4,
        fecha: '2025-01-12',
        documento: 'REC-00490',
        concepto: 'Transferencia del gobierno central',
        tipo: 'Ingreso',
        area: 'Finanzas',
        monto: 250000,
        estado: 'Completado',
        categoria: 'Subvención Estatal',
        observaciones: 'Transferencia trimestral - programa municipal',
        numeroComprobante: 'TRF-001246',
        creadoPor: 'Usuario Sistema',
        fechaCreacion: '2025-01-12 11:20:00'
        },
        {
        id: 5,
        fecha: '2025-01-15',
        documento: 'FAC-00127',
        concepto: 'Mantenimiento de equipos de cómputo',
        tipo: 'Egreso',
        area: 'Tecnología',
        monto: 12000,
        estado: 'Completado',
        categoria: 'Mantenimiento',
        observaciones: 'Mantenimiento preventivo mensual',
        numeroComprobante: 'FAC-789012',
        creadoPor: 'Usuario Sistema',
        fechaCreacion: '2025-01-15 14:30:00'
        }
    ])

    const [cuentas, setCuentas] = useState([
        {
        id: 1,
        tipo: 'Por Pagar',
        referencia: 'FAC-00987',
        proveedorCliente: 'EMPRESA SERVICIOS S.A.',
        concepto: 'Servicio de limpieza mensual',
        fechaEmision: '2025-01-10',
        fechaVencimiento: '2025-01-30',
        monto: 8500,
        estado: 'Pendiente',
        diasVencimiento: 2,
        observaciones: 'Servicio correspondiente a enero 2025'
        },
        {
        id: 2,
        tipo: 'Por Cobrar',
        referencia: 'REC-00321',
        proveedorCliente: 'EMPRESA CONSTRUCTORA XYZ',
        concepto: 'Multa por retraso en entrega',
        fechaEmision: '2025-02-01',
        fechaVencimiento: '2025-02-10',
        monto: 12500,
        estado: 'Pendiente',
        diasVencimiento: 15,
        observaciones: 'Notificación enviada el 02/02/2025'
        },
        {
        id: 3,
        tipo: 'Por Cobrar',
        referencia: 'REC-00322',
        proveedorCliente: 'CIUDADANO JUAN PÉREZ',
        concepto: 'Multa administrativa',
        fechaEmision: '2025-01-28',
        fechaVencimiento: '2025-02-15',
        monto: 5000,
        estado: 'Vencido',
        diasVencimiento: -5,
        observaciones: 'Primera notificación de cobro'
        },
        {
        id: 4,
        tipo: 'Por Pagar',
        referencia: 'FAC-00988',
        proveedorCliente: 'PROVEEDOR TECNOLÓGICO',
        concepto: 'Licencias de software',
        fechaEmision: '2025-01-20',
        fechaVencimiento: '2025-02-05',
        monto: 32000,
        estado: 'Pendiente',
        diasVencimiento: 10,
        observaciones: 'Renovación anual de licencias'
        }
    ])

    const [cierresMensuales, setCierresMensuales] = useState([
        {
        id: 1,
        mes: 'Enero',
        anio: 2025,
        ingresos: 285000,
        egresos: 210000,
        saldoFinal: 1325000,
        estado: 'Cerrado',
        variacion: '+6%',
        observaciones: 'Cierre mensual normal'
        },
        {
        id: 2,
        mes: 'Febrero',
        anio: 2025,
        ingresos: 175000,
        egresos: 165000,
        saldoFinal: 1335000,
        estado: 'Abierto',
        variacion: '+2%',
        observaciones: 'Período en curso'
        }
    ])

    // Funciones para manejar modales - Versión unificada
    const openModal = (type, data = {}, editing = false) => {
        let title = ''
        switch(type) {
        case 'view':
            title = 'Ver Detalle del Movimiento'
            break
        case 'new_movement':
            title = 'Nuevo Movimiento Contable'
            break
        case 'edit_movement':
            title = 'Editar Movimiento'
            break
        case 'new_account':
            title = 'Nueva Cuenta por Pagar/Cobrar'
            break
        case 'new_closure':
            title = 'Nuevo Cierre Mensual'
            break
        }
        
        setModalConfig({
        type,
        title,
        data,
        isEditing: editing
        })
        setShowModal(true)
    }

    const closeModal = () => {
        setShowModal(false)
        setModalConfig({
        type: '',
        title: '',
        data: {},
        isEditing: false
        })
        setLoading(false)
    }

    // Funciones específicas para botones
    const handleViewMovement = (movimiento) => {
        openModal('view', movimiento)
    }

    const handleEditMovement = (movimiento) => {
        openModal('edit_movement', movimiento, true)
    }

    const handleNewMovement = () => {
        openModal('new_movement', {}, false)
    }

    const handleDeleteMovement = (id) => {
        if (window.confirm('¿Está seguro de eliminar este movimiento? Esta acción no se puede deshacer.')) {
        setLoading(true)
        setTimeout(() => {
            const updatedMovements = libroFinanciero.filter(mov => mov.id !== id)
            setLibroFinanciero(updatedMovements)
            setLoading(false)
        }, 300)
        }
    }

    // Función para guardar movimiento
    const saveMovement = (formData, isEditing) => {
        setLoading(true)
        
        setTimeout(() => {
        if (isEditing && modalConfig.data.id) {
            // Editar movimiento existente
            const movimientoEditado = {
            ...modalConfig.data,
            ...formData,
            monto: Number(formData.monto),
            fechaCreacion: new Date().toISOString()
            }

            const updatedMovements = libroFinanciero.map(mov => 
            mov.id === modalConfig.data.id ? movimientoEditado : mov
            )
            setLibroFinanciero(updatedMovements)
        } else {
            // Nuevo movimiento
            const nuevoMovimiento = {
            id: libroFinanciero.length > 0 ? Math.max(...libroFinanciero.map(m => m.id)) + 1 : 1,
            ...formData,
            monto: Number(formData.monto),
            creadoPor: 'Usuario Sistema',
            fechaCreacion: new Date().toISOString()
            }
            setLibroFinanciero([...libroFinanciero, nuevoMovimiento])
        }

        setLoading(false)
        closeModal()
        }, 500)
    }

    // Función para marcar cuenta como pagada/cobrada
    const handleMarkAsPaid = (id) => {
        setLoading(true)
        setTimeout(() => {
        const updatedCuentas = cuentas.map(cuenta => {
            if (cuenta.id === id) {
            return { ...cuenta, estado: 'Completado' }
            }
            return cuenta
        })
        setCuentas(updatedCuentas)
        setLoading(false)
        }, 300)
    }

    // Función para manejar envío de formulario
    const handleSubmit = (e) => {
        e.preventDefault()
        const form = e.target
        
        if (modalConfig.type === 'new_movement' || modalConfig.type === 'edit_movement') {
        const formData = {
            fecha: form.fecha.value,
            documento: form.documento.value,
            concepto: form.concepto.value,
            tipo: form.tipo.value,
            area: form.area.value,
            monto: form.monto.value,
            estado: form.estado.value,
            categoria: form.categoria.value,
            observaciones: form.observaciones.value,
            numeroComprobante: form.numeroComprobante.value
        }
        
        saveMovement(formData, modalConfig.isEditing)
        } else if (modalConfig.type === 'new_account') {
        // Lógica para guardar cuenta
        setLoading(true)
        setTimeout(() => {
            const nuevaCuenta = {
            id: cuentas.length + 1,
            tipo: form.tipoCuenta.value,
            referencia: form.referencia.value,
            proveedorCliente: form.tercero.value,
            concepto: form.concepto.value,
            fechaEmision: form.emision.value,
            fechaVencimiento: form.vencimiento.value,
            monto: Number(form.monto.value),
            estado: 'Pendiente',
            diasVencimiento: calcularDiasVencimiento(form.vencimiento.value),
            observaciones: ''
            }
            setCuentas([...cuentas, nuevaCuenta])
            setLoading(false)
            closeModal()
        }, 500)
        } else if (modalConfig.type === 'new_closure') {
        // Lógica para guardar cierre
        setLoading(true)
        setTimeout(() => {
            const nuevoCierre = {
            id: cierresMensuales.length + 1,
            mes: form.mes.value,
            anio: form.anio.value,
            ingresos: Number(form.ingresos.value),
            egresos: Number(form.egresos.value),
            saldoFinal: Number(form.saldo.value),
            estado: 'Cerrado',
            variacion: '+5%',
            observaciones: ''
            }
            setCierresMensuales([...cierresMensuales, nuevoCierre])
            setLoading(false)
            closeModal()
        }, 500)
        }
    }

    // Funciones auxiliares
    const calcularDiasVencimiento = (fechaVencimiento) => {
        const hoy = new Date()
        const vencimiento = new Date(fechaVencimiento)
        const diferencia = Math.ceil((vencimiento - hoy) / (1000 * 60 * 60 * 24))
        return diferencia
    }

    const getEstadoBadge = (estado) => {
        const estados = {
        'Completado': 'success',
        'Pendiente': 'warning',
        'Vencido': 'danger',
        'Cerrado': 'info',
        'Abierto': 'primary'
        }
        return estados[estado] || 'secondary'
    }

    const getTipoBadge = (tipo) => {
        const tipos = {
        'Ingreso': 'success',
        'Egreso': 'danger',
        'Por Cobrar': 'warning',
        'Por Pagar': 'info'
        }
        return tipos[tipo] || 'secondary'
    }

    // Filtrado de datos
    const filtrarMovimientos = () => {
        return libroFinanciero.filter(item => {
        return (
            (!filtros.busqueda || 
            item.concepto.toLowerCase().includes(filtros.busqueda.toLowerCase()) ||
            item.documento.toLowerCase().includes(filtros.busqueda.toLowerCase()) ||
            item.area.toLowerCase().includes(filtros.busqueda.toLowerCase())) &&
            (!filtros.tipo || item.tipo === filtros.tipo) &&
            (!filtros.estado || item.estado === filtros.estado) &&
            (!filtros.fechaDesde || item.fecha >= filtros.fechaDesde) &&
            (!filtros.fechaHasta || item.fecha <= filtros.fechaHasta)
        )
        })
    }

    // Limpiar filtros
    const handleClearFilters = () => {
        setFiltros({
        busqueda: '',
        tipo: '',
        fechaDesde: '',
        fechaHasta: '',
        estado: ''
        })
    }

    // Renderizar formulario según tipo de modal
    const renderForm = () => {
        const { type, data, isEditing } = modalConfig
        
        if (type === 'view') {
        return (
            <div className="movement-detail">
            <CRow className="mb-3">
                <CCol md={6}>
                <h6>Información General</h6>
                <dl className="row">
                    <dt className="col-sm-4">Documento:</dt>
                    <dd className="col-sm-8 fw-bold">{data.documento}</dd>
                    
                    <dt className="col-sm-4">Concepto:</dt>
                    <dd className="col-sm-8">{data.concepto}</dd>
                    
                    <dt className="col-sm-4">Fecha:</dt>
                    <dd className="col-sm-8">{data.fecha}</dd>
                    
                    <dt className="col-sm-4">Tipo:</dt>
                    <dd className="col-sm-8">
                    <CBadge color={getTipoBadge(data.tipo)}>
                        {data.tipo}
                    </CBadge>
                    </dd>
                </dl>
                </CCol>
                <CCol md={6}>
                <h6>Detalles Financieros</h6>
                <dl className="row">
                    <dt className="col-sm-4">Monto:</dt>
                    <dd className="col-sm-8 fw-bold fs-5">
                    <span className={data.tipo === 'Ingreso' ? 'text-success' : 'text-danger'}>
                        ${data.monto?.toLocaleString()}
                    </span>
                    </dd>
                    
                    <dt className="col-sm-4">Estado:</dt>
                    <dd className="col-sm-8">
                    <CBadge color={getEstadoBadge(data.estado)}>
                        {data.estado}
                    </CBadge>
                    </dd>
                    
                    <dt className="col-sm-4">Categoría:</dt>
                    <dd className="col-sm-8">{data.categoria}</dd>
                    
                    <dt className="col-sm-4">Área:</dt>
                    <dd className="col-sm-8">{data.area}</dd>
                </dl>
                </CCol>
            </CRow>
            
            <CRow className="mb-3">
                <CCol md={12}>
                <h6>Información Adicional</h6>
                <dl className="row">
                    <dt className="col-sm-3">N° Comprobante:</dt>
                    <dd className="col-sm-9">{data.numeroComprobante || 'N/A'}</dd>
                    
                    <dt className="col-sm-3">Observaciones:</dt>
                    <dd className="col-sm-9">{data.observaciones || 'Sin observaciones'}</dd>
                    
                    <dt className="col-sm-3">Creado por:</dt>
                    <dd className="col-sm-9">{data.creadoPor}</dd>
                    
                    <dt className="col-sm-3">Fecha creación:</dt>
                    <dd className="col-sm-9">{data.fechaCreacion || 'N/A'}</dd>
                </dl>
                </CCol>
            </CRow>
            </div>
        )
        }

        if (type === 'new_movement' || type === 'edit_movement') {
        return (
            <CForm onSubmit={handleSubmit}>
            <CRow className="g-3">
                <CCol md={6}>
                <CFormLabel>Fecha <span className="text-danger">*</span></CFormLabel>
                <CFormInput 
                    type="date" 
                    name="fecha" 
                    defaultValue={data.fecha || ''}
                    required 
                />
                </CCol>
                <CCol md={6}>
                <CFormLabel>Tipo <span className="text-danger">*</span></CFormLabel>
                <CFormSelect name="tipo" defaultValue={data.tipo || ''} required>
                    <option value="">Seleccionar tipo</option>
                    <option value="Ingreso">Ingreso</option>
                    <option value="Egreso">Egreso</option>
                </CFormSelect>
                </CCol>
                <CCol md={6}>
                <CFormLabel>Documento <span className="text-danger">*</span></CFormLabel>
                <CFormInput 
                    name="documento" 
                    placeholder="Ej: FACT-001" 
                    defaultValue={data.documento || ''}
                    required 
                />
                </CCol>
                <CCol md={6}>
                <CFormLabel>Categoría <span className="text-danger">*</span></CFormLabel>
                <CFormSelect name="categoria" defaultValue={data.categoria || ''} required>
                    <option value="">Seleccionar categoría</option>
                    <option value="Subvención Estatal">Subvención Estatal</option>
                    <option value="Tasas Administrativas">Tasas Administrativas</option>
                    <option value="Multas y Sanciones">Multas y Sanciones</option>
                    <option value="Servicios Públicos">Servicios Públicos</option>
                    <option value="Materiales">Materiales</option>
                    <option value="Mantenimiento">Mantenimiento</option>
                    <option value="Personal">Personal</option>
                    <option value="Otros">Otros</option>
                </CFormSelect>
                </CCol>
                <CCol md={12}>
                <CFormLabel>Concepto <span className="text-danger">*</span></CFormLabel>
                <CFormInput 
                    name="concepto" 
                    placeholder="Descripción del movimiento" 
                    defaultValue={data.concepto || ''}
                    required 
                />
                </CCol>
                <CCol md={6}>
                <CFormLabel>Área <span className="text-danger">*</span></CFormLabel>
                <CFormSelect name="area" defaultValue={data.area || ''} required>
                    <option value="">Seleccionar área</option>
                    <option value="Administración">Administración</option>
                    <option value="Tesorería">Tesorería</option>
                    <option value="Finanzas">Finanzas</option>
                    <option value="Compras">Compras</option>
                    <option value="Tecnología">Tecnología</option>
                    <option value="Recursos Humanos">Recursos Humanos</option>
                    <option value="Infraestructura">Infraestructura</option>
                </CFormSelect>
                </CCol>
                <CCol md={6}>
                <CFormLabel>Estado <span className="text-danger">*</span></CFormLabel>
                <CFormSelect name="estado" defaultValue={data.estado || 'Pendiente'} required>
                    <option value="Pendiente">Pendiente</option>
                    <option value="Completado">Completado</option>
                </CFormSelect>
                </CCol>
                <CCol md={6}>
                <CFormLabel>N° Comprobante</CFormLabel>
                <CFormInput 
                    name="numeroComprobante" 
                    placeholder="Ej: TRF-001245" 
                    defaultValue={data.numeroComprobante || ''}
                />
                </CCol>
                <CCol md={6}>
                <CFormLabel>Observaciones</CFormLabel>
                <CFormInput 
                    name="observaciones" 
                    placeholder="Notas adicionales" 
                    defaultValue={data.observaciones || ''}
                />
                </CCol>
                <CCol md={12}>
                <CFormLabel>Monto <span className="text-danger">*</span></CFormLabel>
                <CInputGroup>
                    <CInputGroupText>$</CInputGroupText>
                    <CFormInput 
                    type="number" 
                    name="monto" 
                    placeholder="0.00" 
                    step="0.01"
                    defaultValue={data.monto || ''}
                    required 
                    />
                </CInputGroup>
                </CCol>
            </CRow>

            <CModalFooter className="mt-4 pt-3 border-top">
                <CButton color="secondary" onClick={closeModal} disabled={loading}>
                <CIcon icon={cilX} className="me-1" />
                Cancelar
                </CButton>
                <CButton 
                type="submit" 
                color={isEditing ? "warning" : "primary"}
                disabled={loading}
                >
                {loading ? (
                    <>
                    <CSpinner size="sm" className="me-1" />
                    Guardando...
                    </>
                ) : (
                    <>
                    <CIcon icon={cilSave} className="me-1" />
                    {isEditing ? 'Actualizar' : 'Guardar'}
                    </>
                )}
                </CButton>
            </CModalFooter>
            </CForm>
        )
        }

        if (type === 'new_account') {
        return (
            <CForm onSubmit={handleSubmit}>
            <CFormSelect 
                name="tipoCuenta" 
                className="mb-3" 
                required
            >
                <option value="">Tipo de cuenta</option>
                <option value="Por Pagar">Por Pagar</option>
                <option value="Por Cobrar">Por Cobrar</option>
            </CFormSelect>
            <CFormInput 
                name="referencia" 
                placeholder="Referencia (Factura/Recibo)" 
                className="mb-3"
                required 
            />
            <CFormInput 
                name="tercero" 
                placeholder="Proveedor o Cliente" 
                className="mb-3"
                required 
            />
            <CFormInput 
                name="concepto" 
                placeholder="Concepto del pago" 
                className="mb-3"
                required 
            />
            <CRow className="g-3 mb-3">
                <CCol md={6}>
                <CFormLabel>Fecha Emisión</CFormLabel>
                <CFormInput type="date" name="emision" required />
                </CCol>
                <CCol md={6}>
                <CFormLabel>Fecha Vencimiento</CFormLabel>
                <CFormInput type="date" name="vencimiento" required />
                </CCol>
            </CRow>
            <CFormLabel>Monto</CFormLabel>
            <CInputGroup className="mb-3">
                <CInputGroupText>$</CInputGroupText>
                <CFormInput 
                type="number" 
                name="monto" 
                placeholder="0.00" 
                step="0.01"
                required 
                />
            </CInputGroup>
            
            <CModalFooter className="mt-4 pt-3 border-top">
                <CButton color="secondary" onClick={closeModal} disabled={loading}>
                Cancelar
                </CButton>
                <CButton type="submit" color="warning" disabled={loading}>
                {loading ? (
                    <>
                    <CSpinner size="sm" className="me-1" />
                    Guardando...
                    </>
                ) : (
                    'Guardar Cuenta'
                )}
                </CButton>
            </CModalFooter>
            </CForm>
        )
        }

        if (type === 'new_closure') {
        return (
            <CForm onSubmit={handleSubmit}>
            <CRow className="g-3">
                <CCol md={6}>
                <CFormLabel>Mes</CFormLabel>
                <CFormSelect name="mes" required>
                    <option value="">Seleccionar mes</option>
                    <option>Enero</option>
                    <option>Febrero</option>
                    <option>Marzo</option>
                    <option>Abril</option>
                    <option>Mayo</option>
                    <option>Junio</option>
                    <option>Julio</option>
                    <option>Agosto</option>
                    <option>Septiembre</option>
                    <option>Octubre</option>
                    <option>Noviembre</option>
                    <option>Diciembre</option>
                </CFormSelect>
                </CCol>
                <CCol md={6}>
                <CFormLabel>Año</CFormLabel>
                <CFormInput 
                    type="number" 
                    name="anio" 
                    placeholder="2025" 
                    min="2020" 
                    max="2030"
                    required 
                />
                </CCol>
                <CCol md={6}>
                <CFormLabel>Total Ingresos</CFormLabel>
                <CInputGroup>
                    <CInputGroupText>$</CInputGroupText>
                    <CFormInput 
                    type="number" 
                    name="ingresos" 
                    placeholder="0.00"
                    step="0.01"
                    required 
                    />
                </CInputGroup>
                </CCol>
                <CCol md={6}>
                <CFormLabel>Total Egresos</CFormLabel>
                <CInputGroup>
                    <CInputGroupText>$</CInputGroupText>
                    <CFormInput 
                    type="number" 
                    name="egresos" 
                    placeholder="0.00"
                    step="0.01"
                    required 
                    />
                </CInputGroup>
                </CCol>
                <CCol md={12}>
                <CFormLabel>Saldo Final</CFormLabel>
                <CInputGroup>
                    <CInputGroupText>$</CInputGroupText>
                    <CFormInput 
                    type="number" 
                    name="saldo" 
                    placeholder="0.00"
                    step="0.01"
                    required 
                    />
                </CInputGroup>
                </CCol>
            </CRow>

            <CModalFooter className="mt-4 pt-3 border-top">
                <CButton color="secondary" onClick={closeModal} disabled={loading}>
                Cancelar
                </CButton>
                <CButton type="submit" color="success" disabled={loading}>
                {loading ? (
                    <>
                    <CSpinner size="sm" className="me-1" />
                    Guardando...
                    </>
                ) : (
                    'Confirmar Cierre'
                )}
                </CButton>
            </CModalFooter>
            </CForm>
        )
        }

        return null
    }

    // Renderizar botones de acción del modal
    const renderModalActions = () => {
        if (modalConfig.type === 'view') {
        return (
            <>
            <CButton color="secondary" onClick={closeModal}>
                Cerrar
            </CButton>
            <CButton 
                color="warning"
                onClick={() => handleEditMovement(modalConfig.data)}
            >
                <CIcon icon={cilPencil} className="me-1" />
                Editar
            </CButton>
            </>
        )
        }
        return null
    }

    return (
        <div className="financial-admin">
        {/* Header Principal */}
        <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
            <h1 className="fw-bold mb-1 text-gradient-primary">
                Administración Financiera 
            </h1>
            <p className="text-muted mb-0">Gestión de recursos públicos y control presupuestario</p>
            </div>
            <div className="d-flex gap-2">
            <CButton color="success" variant="outline">
                <CIcon icon={cilDollar} className="me-2" />
                Generar Reporte
            </CButton>
            </div>
        </div>

        {/* KPI Cards - Dashboard */}
        <CRow className="mb-4 g-4">
            <CCol md={3}>
            <CWidgetStatsF
                color="success"
                icon={<CIcon icon={cilArrowTop} height={36} />}
                value={`$${finanzas.ingresosPeriodo.toLocaleString()}`}
                title="Ingresos del Período"
                footer="Últimos 30 días"
            />
            </CCol>
            <CCol md={3}>
            <CWidgetStatsF
                color="danger"
                icon={<CIcon icon={cilArrowBottom} height={36} />}
                value={`$${finanzas.egresosPeriodo.toLocaleString()}`}
                title="Egresos del Período"
                footer="Últimos 30 días"
            />
            </CCol>
            <CCol md={3}>
            <CWidgetStatsF
                color="warning"
                icon={<CIcon icon={cilClock} height={36} />}
                value={`$${finanzas.porCobrarTotal.toLocaleString()}`}
                title="Por Cobrar"
                footer={`${cuentas.filter(c => c.tipo === 'Por Cobrar').length} cuentas`}
            />
            </CCol>
            <CCol md={3}>
            <CWidgetStatsF
                color="info"
                icon={<CIcon icon={cilCalendar} height={36} />}
                value={`$${finanzas.porPagarTotal.toLocaleString()}`}
                title="Por Pagar"
                footer={`${cuentas.filter(c => c.tipo === 'Por Pagar').length} cuentas`}
            />
            </CCol>
        </CRow>

        {/* Balance Card */}
        <CCard className="mb-4 shadow-lg border-0 bg-gradient-primary">
            <CCardBody className="text-white">
            <CRow className="align-items-center">
                <CCol md={8}>
                <h5 className="mb-1">Presupuesto y Ejecución</h5>
                <p className="mb-0 opacity-75">Presupuesto asignado vs ejecutado</p>
                </CCol>
                <CCol md={4} className="text-end">
                <h2 className="mb-0 fw-bold">${finanzas.saldoDisponible.toLocaleString()}</h2>
                <small className="opacity-75">Saldo disponible</small>
                </CCol>
            </CRow>
            <CProgress className="mt-3" color="light" value={75} />
            </CCardBody>
        </CCard>

        {/* Navegación por pestañas */}
        <CCard className="shadow-sm border-0">
            <CCardHeader className="border-0 pt-3">
            <CNav variant="tabs" role="tablist" className="border-0">
                <CNavItem>
                <CNavLink
                    active={activeTab === 'movimientos'}
                    onClick={() => setActiveTab('movimientos')}
                    className="border-0"
                >
                    📋 Movimientos Contables
                </CNavLink>
                </CNavItem>
                <CNavItem>
                <CNavLink
                    active={activeTab === 'cuentas'}
                    onClick={() => setActiveTab('cuentas')}
                    className="border-0"
                >
                    🧾 Cuentas por Cobrar/Pagar
                </CNavLink>
                </CNavItem>
                <CNavItem>
                <CNavLink
                    active={activeTab === 'cierres'}
                    onClick={() => setActiveTab('cierres')}
                    className="border-0"
                >
                    📅 Cierres Mensuales
                </CNavLink>
                </CNavItem>
                <CNavItem>
                <CNavLink
                    active={activeTab === 'analisis'}
                    onClick={() => setActiveTab('analisis')}
                    className="border-0"
                >
                    📊 Análisis Financiero
                </CNavLink>
                </CNavItem>
            </CNav>
            </CCardHeader>
            
            <CCardBody className="pt-4">
            <CTabContent>
                {/* Pestaña: Movimientos */}
                <CTabPane visible={activeTab === 'movimientos'}>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="mb-0">Registro de Movimientos Contables</h5>
                    <div className="d-flex gap-2">
                    <CButton color="primary" size="sm" onClick={handleNewMovement}>
                        <CIcon icon={cilPlus} className="me-1" />
                        Nuevo Movimiento
                    </CButton>
                    </div>
                </div>

                {/* Filtros Rápidos */}
                <CRow className="g-3 mb-4">
                    <CCol md={3}>
                    <CFormInput
                        placeholder="Buscar..."
                        value={filtros.busqueda}
                        onChange={(e) => setFiltros({...filtros, busqueda: e.target.value})}
                    />
                    </CCol>
                    <CCol md={2}>
                    <CFormSelect
                        value={filtros.tipo}
                        onChange={(e) => setFiltros({...filtros, tipo: e.target.value})}
                    >
                        <option value="">Tipo</option>
                        <option value="Ingreso">Ingreso</option>
                        <option value="Egreso">Egreso</option>
                    </CFormSelect>
                    </CCol>
                    <CCol md={2}>
                    <CFormSelect
                        value={filtros.estado}
                        onChange={(e) => setFiltros({...filtros, estado: e.target.value})}
                    >
                        <option value="">Estado</option>
                        <option value="Completado">Completado</option>
                        <option value="Pendiente">Pendiente</option>
                    </CFormSelect>
                    </CCol>
                    <CCol md={2}>
                    <CFormInput
                        type="date"
                        placeholder="Desde"
                        value={filtros.fechaDesde}
                        onChange={(e) => setFiltros({...filtros, fechaDesde: e.target.value})}
                    />
                    </CCol>
                    <CCol md={2}>
                    <CFormInput
                        type="date"
                        placeholder="Hasta"
                        value={filtros.fechaHasta}
                        onChange={(e) => setFiltros({...filtros, fechaHasta: e.target.value})}
                    />
                    </CCol>
                    <CCol md={1}>
                    <CButton color="secondary" className="w-100" onClick={handleClearFilters}>
                        Limpiar
                    </CButton>
                    </CCol>
                </CRow>

                {/* Tabla de Movimientos */}
                <div className="table-responsive">
                    <CTable hover striped className="align-middle">
                    <CTableHead className="table-light">
                        <CTableRow>
                        <CTableHeaderCell>Fecha</CTableHeaderCell>
                        <CTableHeaderCell>Documento</CTableHeaderCell>
                        <CTableHeaderCell>Concepto</CTableHeaderCell>
                        <CTableHeaderCell>Tipo</CTableHeaderCell>
                        <CTableHeaderCell className="text-end">Monto</CTableHeaderCell>
                        <CTableHeaderCell>Estado</CTableHeaderCell>
                        <CTableHeaderCell>Acciones</CTableHeaderCell>
                        </CTableRow>
                    </CTableHead>
                    <CTableBody>
                        {filtrarMovimientos().map((movimiento) => (
                        <CTableRow key={movimiento.id}>
                            <CTableDataCell>
                            <div className="small text-muted">{movimiento.fecha}</div>
                            </CTableDataCell>
                            <CTableDataCell className="fw-semibold">
                            {movimiento.documento}
                            </CTableDataCell>
                            <CTableDataCell>
                            <div>{movimiento.concepto}</div>
                            <small className="text-muted">{movimiento.area}</small>
                            </CTableDataCell>
                            <CTableDataCell>
                            <CBadge color={getTipoBadge(movimiento.tipo)}>
                                {movimiento.tipo}
                            </CBadge>
                            </CTableDataCell>
                            <CTableDataCell className="text-end">
                            <div className={`fw-bold ${movimiento.tipo === 'Ingreso' ? 'text-success' : 'text-danger'}`}>
                                ${movimiento.monto.toLocaleString()}
                            </div>
                            </CTableDataCell>
                            <CTableDataCell>
                            <CBadge color={getEstadoBadge(movimiento.estado)}>
                                {movimiento.estado}
                            </CBadge>
                            </CTableDataCell>
                            <CTableDataCell>
                            <div className="btn-group btn-group-sm">
                                <CButton 
                                size="sm" 
                                color="info" 
                                variant="outline"
                                onClick={() => handleViewMovement(movimiento)}
                                title="Ver detalle"
                                >
                                </CButton>
                                <CButton 
                                size="sm" 
                                color="warning" 
                                variant="outline"
                                onClick={() => handleEditMovement(movimiento)}
                                title="Editar"
                                >
                                <CIcon icon={cilPencil} />
                                </CButton>
                                <CButton 
                                size="sm" 
                                color="danger" 
                                variant="outline"
                                onClick={() => handleDeleteMovement(movimiento.id)}
                                title="Eliminar"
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

                <CCardFooter className="bg-transparent border-top">
                    <div className="d-flex justify-content-between align-items-center">
                    <div className="small text-muted">
                        Mostrando {filtrarMovimientos().length} de {libroFinanciero.length} movimientos
                    </div>
                    <div className="small text-muted">
                        Total: ${filtrarMovimientos().reduce((sum, m) => sum + m.monto, 0).toLocaleString()}
                    </div>
                    </div>
                </CCardFooter>
                </CTabPane>

                {/* Pestaña: Cuentas */}
                <CTabPane visible={activeTab === 'cuentas'}>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="mb-0">Cuentas por Cobrar / Por Pagar</h5>
                    <CButton color="warning" onClick={() => openModal('new_account')}>
                    <CIcon icon={cilPlus} className="me-2" />
                    Nueva Cuenta
                    </CButton>
                </div>

                {/* Resumen de Cuentas */}
                <CRow className="mb-4">
                    <CCol md={6}>
                    <CAlert color="warning" className="d-flex align-items-center">
                        <CIcon icon={cilWarning} className="me-2" height={24} />
                        <div>
                        <strong>Cuentas Vencidas:</strong> {cuentas.filter(c => c.estado === 'Vencido').length}
                        <div className="small">Monto total: ${cuentas.filter(c => c.estado === 'Vencido').reduce((s, c) => s + c.monto, 0)}</div>
                        </div>
                    </CAlert>
                    </CCol>
                    <CCol md={6}>
                    <CAlert color="info" className="d-flex align-items-center">
                        <CIcon icon={cilClock} className="me-2" height={24} />
                        <div>
                        <strong>Próximos Vencimientos:</strong> {cuentas.filter(c => c.diasVencimiento > 0 && c.diasVencimiento <= 7).length}
                        <div className="small">Revisar esta semana</div>
                        </div>
                    </CAlert>
                    </CCol>
                </CRow>

                {/* Tabla de Cuentas */}
                <div className="table-responsive">
                    <CTable hover responsive>
                    <CTableHead>
                        <CTableRow>
                        <CTableHeaderCell>Tipo</CTableHeaderCell>
                        <CTableHeaderCell>Referencia</CTableHeaderCell>
                        <CTableHeaderCell>Tercero</CTableHeaderCell>
                        <CTableHeaderCell>Concepto</CTableHeaderCell>
                        <CTableHeaderCell>Vencimiento</CTableHeaderCell>
                        <CTableHeaderCell className="text-end">Monto</CTableHeaderCell>
                        <CTableHeaderCell>Estado</CTableHeaderCell>
                        <CTableHeaderCell>Acciones</CTableHeaderCell>
                        </CTableRow>
                    </CTableHead>
                    <CTableBody>
                        {cuentas.map((cuenta) => (
                        <CTableRow key={cuenta.id} className={cuenta.estado === 'Vencido' ? 'table-danger' : ''}>
                            <CTableDataCell>
                            <CBadge color={cuenta.tipo === 'Por Cobrar' ? 'warning' : 'info'}>
                                {cuenta.tipo}
                            </CBadge>
                            </CTableDataCell>
                            <CTableDataCell className="fw-semibold">
                            {cuenta.referencia}
                            </CTableDataCell>
                            <CTableDataCell>
                            <div>{cuenta.proveedorCliente}</div>
                            <small className="text-muted">Emitido: {cuenta.fechaEmision}</small>
                            </CTableDataCell>
                            <CTableDataCell>{cuenta.concepto}</CTableDataCell>
                            <CTableDataCell>
                            <div className={cuenta.diasVencimiento < 0 ? 'text-danger fw-bold' : ''}>
                                {cuenta.fechaVencimiento}
                            </div>
                            {cuenta.diasVencimiento >= 0 ? (
                                <small className="text-muted">En {cuenta.diasVencimiento} días</small>
                            ) : (
                                <small className="text-danger">Vencido hace {-cuenta.diasVencimiento} días</small>
                            )}
                            </CTableDataCell>
                            <CTableDataCell className="text-end fw-bold">
                            ${cuenta.monto.toLocaleString()}
                            </CTableDataCell>
                            <CTableDataCell>
                            <CBadge color={getEstadoBadge(cuenta.estado)}>
                                {cuenta.estado}
                            </CBadge>
                            </CTableDataCell>
                            <CTableDataCell>
                            <CButton 
                                size="sm" 
                                color="success"
                                onClick={() => handleMarkAsPaid(cuenta.id)}
                                disabled={cuenta.estado === 'Completado'}
                            >
                                Marcar {cuenta.tipo === 'Por Pagar' ? 'Pagado' : 'Cobrado'}
                            </CButton>
                            </CTableDataCell>
                        </CTableRow>
                        ))}
                    </CTableBody>
                    </CTable>
                </div>
                </CTabPane>

                {/* Pestaña: Cierres */}
                <CTabPane visible={activeTab === 'cierres'}>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                    <h5 className="mb-0">Cierres Mensuales Contables</h5>
                    <p className="text-muted mb-0">Control y registro de períodos presupuestarios</p>
                    </div>
                    <CButton color="success" onClick={() => openModal('new_closure')}>
                    <CIcon icon={cilCheckCircle} className="me-2" />
                    Registrar Cierre
                    </CButton>
                </div>

                <div className="table-responsive">
                    <CTable hover striped>
                    <CTableHead>
                        <CTableRow>
                        <CTableHeaderCell>Período</CTableHeaderCell>
                        <CTableHeaderCell className="text-end">Ingresos</CTableHeaderCell>
                        <CTableHeaderCell className="text-end">Egresos</CTableHeaderCell>
                        <CTableHeaderCell className="text-end">Neto</CTableHeaderCell>
                        <CTableHeaderCell className="text-end">Saldo Final</CTableHeaderCell>
                        <CTableHeaderCell>Variación</CTableHeaderCell>
                        <CTableHeaderCell>Estado</CTableHeaderCell>
                        </CTableRow>
                    </CTableHead>
                    <CTableBody>
                        {cierresMensuales.map((cierre) => (
                        <CTableRow key={cierre.id}>
                            <CTableDataCell>
                            <div className="fw-bold">{cierre.mes} {cierre.anio}</div>
                            </CTableDataCell>
                            <CTableDataCell className="text-end text-success">
                            ${cierre.ingresos.toLocaleString()}
                            </CTableDataCell>
                            <CTableDataCell className="text-end text-danger">
                            ${cierre.egresos.toLocaleString()}
                            </CTableDataCell>
                            <CTableDataCell className="text-end fw-bold">
                            ${(cierre.ingresos - cierre.egresos).toLocaleString()}
                            </CTableDataCell>
                            <CTableDataCell className="text-end fw-bold">
                            ${cierre.saldoFinal.toLocaleString()}
                            </CTableDataCell>
                            <CTableDataCell>
                            <CBadge color="success">{cierre.variacion}</CBadge>
                            </CTableDataCell>
                            <CTableDataCell>
                            <CBadge color={getEstadoBadge(cierre.estado)}>
                                {cierre.estado}
                            </CBadge>
                            </CTableDataCell>
                        </CTableRow>
                        ))}
                    </CTableBody>
                    </CTable>
                </div>
                </CTabPane>

                {/* Pestaña: Análisis */}
                <CTabPane visible={activeTab === 'analisis'}>
                <CRow>
                    <CCol md={6}>
                    <CCard className="h-100">
                        <CCardHeader>
                        <h6>📈 Distribución de Ingresos</h6>
                        </CCardHeader>
                        <CCardBody>
                        <CListGroup>
                            <CListGroupItem className="d-flex justify-content-between align-items-center">
                            <span>Subvenciones Estatales</span>
                            <CBadge color="success">$250,000</CBadge>
                            </CListGroupItem>
                            <CListGroupItem className="d-flex justify-content-between align-items-center">
                            <span>Tasas Administrativas</span>
                            <CBadge color="info">$18,500</CBadge>
                            </CListGroupItem>
                            <CListGroupItem className="d-flex justify-content-between align-items-center">
                            <span>Multas y Sanciones</span>
                            <CBadge color="warning">$12,500</CBadge>
                            </CListGroupItem>
                            <CListGroupItem className="d-flex justify-content-between align-items-center">
                            <span>Otros Ingresos</span>
                            <CBadge color="secondary">$4,000</CBadge>
                            </CListGroupItem>
                        </CListGroup>
                        </CCardBody>
                    </CCard>
                    </CCol>
                    <CCol md={6}>
                    <CCard className="h-100">
                        <CCardHeader>
                        <h6>📊 Ejecución Presupuestaria</h6>
                        </CCardHeader>
                        <CCardBody>
                        <div className="mb-3">
                            <div className="d-flex justify-content-between mb-1">
                            <small>Ejecución de Ingresos</small>
                            <small>85%</small>
                            </div>
                            <CProgress color="success" value={85} />
                        </div>
                        <div className="mb-3">
                            <div className="d-flex justify-content-between mb-1">
                            <small>Ejecución de Gastos</small>
                            <small>72%</small>
                            </div>
                            <CProgress color="info" value={72} />
                        </div>
                        <div>
                            <div className="d-flex justify-content-between mb-1">
                            <small>Eficiencia Presupuestaria</small>
                            <small>68%</small>
                            </div>
                            <CProgress color="warning" value={68} />
                        </div>
                        </CCardBody>
                    </CCard>
                    </CCol>
                </CRow>
                </CTabPane>
            </CTabContent>
            </CCardBody>
        </CCard>

        {/* ========== MODAL UNIFICADO ========== */}
        <CModal 
            visible={showModal} 
            onClose={closeModal}
            size={modalConfig.type === 'view' || modalConfig.type === 'new_movement' || modalConfig.type === 'edit_movement' ? 'lg' : 'md'}
        >
            <CModalHeader closeButton>
            <CModalTitle>
                {modalConfig.type === 'view' && <CIcon icon={cilInfo} className="me-2" />}
                {modalConfig.type === 'edit_movement' && <CIcon icon={cilPencil} className="me-2" />}
                {modalConfig.type === 'new_movement' && <CIcon icon={cilPlus} className="me-2" />}
                {modalConfig.title}
            </CModalTitle>
            </CModalHeader>
            
            <CModalBody>
            {renderForm()}
            </CModalBody>

            {modalConfig.type === 'view' && (
            <CModalFooter>
                {renderModalActions()}
            </CModalFooter>
            )}
        </CModal>

        {/* CSS Inline para mejoras visuales */}
        <style jsx>{`
            .financial-admin {
            min-height: 100vh;
            padding: 20px;
            }
            
            .text-gradient-primary {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            }
            
            .bg-gradient-primary {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }
            
            .table th {
            font-weight: 600;
            color: #495057;
            border-top: none;
            }
            
            .table td {
            vertical-align: middle;
            }
            
            .btn-group-sm .btn {
            padding: 0.25rem 0.5rem;
            font-size: 0.75rem;
            }
            
            .alert {
            border: none;
            border-radius: 10px;
            }
            
            .nav-tabs .nav-link {
            border: none;
            color: #6c757d;
            font-weight: 500;
            padding: 0.75rem 1.5rem;
            transition: all 0.3s;
            }
            
            .nav-tabs .nav-link.active {
            color: #667eea;
            border-bottom: 3px solid #667eea;
            background: transparent;
            }
            
            .nav-tabs .nav-link:hover {
            color: #764ba2;
            background: rgba(102, 126, 234, 0.1);
            }
            
            .card {
            border-radius: 15px;
            overflow: hidden;
            }
            
            .card-header {
            border-bottom: 1px solid rgba(0,0,0,0.05);
            }
            
            .progress {
            height: 10px;
            border-radius: 5px;
            }
            
            .list-group-item {
            border: none;
            border-bottom: 1px solid rgba(0,0,0,0.05);
            padding: 1rem 1.25rem;
            }
            
            .list-group-item:last-child {
            border-bottom: none;
            }
            
            .movement-detail dl {
            margin-bottom: 0.5rem;
            }
            
            .movement-detail dt {
            font-weight: 500;
            color: #6c757d;
            }
            
            .movement-detail dd {
            margin-bottom: 1rem;
            }
        `}</style>
        </div>
    )
    }

    export default AdministracionFinanciera