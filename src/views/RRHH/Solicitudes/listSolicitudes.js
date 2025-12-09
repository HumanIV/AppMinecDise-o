    // LISTA DE SOLICITUDES — PANEL RRHH
    // Con modal para ver solicitud completa

    import React, { useState } from 'react'
    import {
    CButton,
    CCard,
    CCardBody,
    CCardFooter,
    CContainer,
    CCol,
    CRow,
    CTable,
    CTableHead,
    CTableRow,
    CTableHeaderCell,
    CTableBody,
    CTableDataCell,
    CPagination,
    CPaginationItem,
    CBadge,
    CFormInput,
    CDropdown,
    CDropdownToggle,
    CDropdownMenu,
    CDropdownItem,
    CModal,
    CModalHeader,
    CModalBody,
    CModalFooter,
    CModalTitle,
    } from '@coreui/react'

    import CIcon from '@coreui/icons-react'
    import { cilZoom } from '@coreui/icons'

    const ListSolicitudes = () => {
    // LISTA DEMO
    const [solicitudes, setSolicitudes] = useState([
        {
        id: 1,
        tipo: 'Vacaciones',
        empleado: 'Carlos Méndez',
        fecha: '2025-01-12',
        estado: 'Pendiente',
        motivo: 'Vacaciones anuales correspondientes',
        },
        {
        id: 2,
        tipo: 'Reposo médico',
        empleado: 'Lorena Ruiz',
        fecha: '2025-01-15',
        estado: 'Aprobada',
        motivo: 'Informe médico entregado',
        },
        {
        id: 3,
        tipo: 'Permiso especial',
        empleado: 'José García',
        fecha: '2025-02-01',
        estado: 'Rechazada',
        motivo: 'No cumple con la política de permisos',
        },
    ])

    // FILTROS
    const [searchTerm, setSearchTerm] = useState('')
    const [filterTipo, setFilterTipo] = useState('')
    const [filterEstado, setFilterEstado] = useState('')

    // MODAL "VER"
    const [viewVisible, setViewVisible] = useState(false)
    const [selected, setSelected] = useState(null)

    const openView = (sol) => {
        setSelected(sol)
        setViewVisible(true)
    }

    const dataFiltered = solicitudes
        .filter((sol) => sol.empleado.toLowerCase().includes(searchTerm.toLowerCase()))
        .filter((sol) => (filterTipo ? sol.tipo === filterTipo : true))
        .filter((sol) => (filterEstado ? sol.estado === filterEstado : true))

    return (
        <>
        <h1 className="mb-4 fw-bold" style={{ fontSize: '2rem' }}>
            Lista de Solicitudes
        </h1>

        <CContainer>
            {/* FILTROS */}
            <CCard className="shadow border-0 mb-3">
            <CCardBody>
                <h4 className="fw-bold mb-3">Filtros de Búsqueda</h4>

                <CRow className="g-3">
                <CCol xs={12} md={4}>
                    <CFormInput
                    placeholder="Buscar por empleado..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </CCol>

                <CCol xs={12} md={4}>
                    <CDropdown className="w-100">
                    <CDropdownToggle color="secondary" className="w-100">
                        Tipo: {filterTipo || 'Todos'}
                    </CDropdownToggle>
                    <CDropdownMenu>
                        <CDropdownItem onClick={() => setFilterTipo('')}>Todos</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterTipo('Vacaciones')}>
                        Vacaciones
                        </CDropdownItem>
                        <CDropdownItem onClick={() => setFilterTipo('Permiso especial')}>
                        Permiso especial
                        </CDropdownItem>
                        <CDropdownItem onClick={() => setFilterTipo('Reposo médico')}>
                        Reposo médico
                        </CDropdownItem>
                    </CDropdownMenu>
                    </CDropdown>
                </CCol>

                <CCol xs={12} md={4}>
                    <CDropdown className="w-100">
                    <CDropdownToggle color="secondary" className="w-100">
                        Estado: {filterEstado || 'Todos'}
                    </CDropdownToggle>
                    <CDropdownMenu>
                        <CDropdownItem onClick={() => setFilterEstado('')}>Todos</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterEstado('Pendiente')}>
                        Pendiente
                        </CDropdownItem>
                        <CDropdownItem onClick={() => setFilterEstado('Aprobada')}>
                        Aprobada
                        </CDropdownItem>
                        <CDropdownItem onClick={() => setFilterEstado('Rechazada')}>
                        Rechazada
                        </CDropdownItem>
                    </CDropdownMenu>
                    </CDropdown>
                </CCol>
                </CRow>
            </CCardBody>
            </CCard>

            {/* TABLA */}
            <CCard className="shadow border-0">
            <CCardBody>
                <CTable hover responsive align="middle">
                <CTableHead color="light">
                    <CTableRow>
                    <CTableHeaderCell>Tipo</CTableHeaderCell>
                    <CTableHeaderCell>Empleado</CTableHeaderCell>
                    <CTableHeaderCell>Fecha</CTableHeaderCell>
                    <CTableHeaderCell>Estado</CTableHeaderCell>
                    <CTableHeaderCell>Acciones</CTableHeaderCell>
                    </CTableRow>
                </CTableHead>

                <CTableBody>
                    {dataFiltered.map((item) => (
                    <CTableRow key={item.id}>
                        <CTableDataCell className="fw-bold">{item.tipo}</CTableDataCell>
                        <CTableDataCell>{item.empleado}</CTableDataCell>
                        <CTableDataCell>{item.fecha}</CTableDataCell>

                        <CTableDataCell>
                        <CBadge
                            color={
                            item.estado === 'Aprobada'
                                ? 'success'
                                : item.estado === 'Pendiente'
                                ? 'warning'
                                : 'danger'
                            }
                        >
                            {item.estado}
                        </CBadge>
                        </CTableDataCell>

                        <CTableDataCell>
                        <CButton
                            color="info"
                            size="sm"
                            className="text-white"
                            onClick={() => openView(item)}
                        >
                            Ver <CIcon icon={cilZoom} className="ms-1" />
                        </CButton>
                        </CTableDataCell>
                    </CTableRow>
                    ))}
                </CTableBody>
                </CTable>
            </CCardBody>

            <CCardFooter>
                <div className="d-flex justify-content-center">
                <CPagination>
                    <CPaginationItem active>1</CPaginationItem>
                    <CPaginationItem>2</CPaginationItem>
                    <CPaginationItem>3</CPaginationItem>
                </CPagination>
                </div>
            </CCardFooter>
            </CCard>
        </CContainer>

        {/* MODAL VER SOLICITUD */}
        <CModal visible={viewVisible} onClose={() => setViewVisible(false)}>
            <CModalHeader>
            <CModalTitle>Detalles de la Solicitud</CModalTitle>
            </CModalHeader>

            <CModalBody>
            {selected && (
                <>
                <p><strong>ID:</strong> {selected.id}</p>
                <p><strong>Tipo:</strong> {selected.tipo}</p>
                <p><strong>Empleado:</strong> {selected.empleado}</p>
                <p><strong>Fecha:</strong> {selected.fecha}</p>
                <p><strong>Estado:</strong> {selected.estado}</p>
                <p><strong>Motivo:</strong></p>
                <p>{selected.motivo}</p>
                </>
            )}
            </CModalBody>

            <CModalFooter>
            <CButton color="secondary" onClick={() => setViewVisible(false)}>
                Cerrar
            </CButton>
            </CModalFooter>
        </CModal>
        </>
    )
    }

    export default ListSolicitudes
