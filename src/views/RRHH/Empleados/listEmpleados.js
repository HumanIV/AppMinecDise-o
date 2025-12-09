    /** LISTA DE EMPLEADOS — PANEL RRHH (VERSIÓN ARREGLADA Y OPTIMIZADA) **/

    import React, { useState } from 'react'
    import {
    CButton,
    CButtonGroup,
    CCard,
    CCardBody,
    CCardFooter,
    CContainer,
    CCol,
    CFormInput,
    CForm,
    CRow,
    CWidgetStatsA,
    CDropdown,
    CDropdownToggle,
    CDropdownMenu,
    CDropdownItem,
    CTable,
    CTableHead,
    CTableRow,
    CTableHeaderCell,
    CTableBody,
    CTableDataCell,
    CAvatar,
    CPagination,
    CPaginationItem,
    CToast,
    CToaster,
    CToastHeader,
    CToastBody,
    CModal,
    CModalBody,
    CModalHeader,
    CModalFooter,
    CModalTitle,
    } from '@coreui/react'

    import { useNavigate } from 'react-router-dom'
    import CIcon from '@coreui/icons-react'
    import { cilPencil, cilTrash, cilZoom } from '@coreui/icons'
    import { Link } from 'react-router-dom'


    const ListEmpleados = () => {
    const navigate = useNavigate()

    // TOASTS
    const [toasts, setToasts] = useState([])
    const showToast = (type, message) => {
        setToasts((prev) => [...prev, { id: Date.now(), type, message }])
    }

    // MODALES
    const [editVisible, setEditVisible] = useState(false)
    const [deleteVisible, setDeleteVisible] = useState(false)

    // EMPLEADO SELECCIONADO
    const [selected, setSelected] = useState(null)

    // EMPLEADOS
    const [empleados, setEmpleados] = useState([
        {
        id: 1,
        nombre: 'Carlos Méndez',
        cargo: 'Analista Administrativo',
        departamento: 'RRHH',
        estado: 'Activo',
        ingreso: '2022-01-02',
        foto: 'https://i.pravatar.cc/150?img=1',
        },
        {
        id: 2,
        nombre: 'Lorena Ruiz',
        cargo: 'Asistente de Dirección',
        departamento: 'Administración',
        estado: 'Vacaciones',
        ingreso: '2021-07-10',
        foto: 'https://i.pravatar.cc/150?img=3',
        },
        {
        id: 3,
        nombre: 'José García',
        cargo: 'Supervisor Logístico',
        departamento: 'Operaciones',
        estado: 'Suspendido',
        ingreso: '2020-09-15',
        foto: 'https://i.pravatar.cc/150?img=5',
        },
    ])

    // FILTROS
    const [searchTerm, setSearchTerm] = useState('')
    const [filterDept, setFilterDept] = useState('')
    const [filterStatus, setFilterStatus] = useState('')
    const [order, setOrder] = useState('asc')

    // FILTRADO AVANZADO
    const dataFiltered = empleados
        .filter((emp) => emp.nombre.toLowerCase().includes(searchTerm.toLowerCase()))
        .filter((emp) => (filterDept ? emp.departamento === filterDept : true))
        .filter((emp) => (filterStatus ? emp.estado === filterStatus : true))
        .sort((a, b) =>
        order === 'asc'
            ? a.nombre.localeCompare(b.nombre)
            : b.nombre.localeCompare(a.nombre),
        )

    // ------------------ ACCIONES ------------------


    const handleEdit = (item) => {
        setSelected(item)
        setEditVisible(true)
    }

    const handleDelete = (item) => {
        setSelected(item)
        setDeleteVisible(true)
    }

    const confirmDelete = () => {
        setEmpleados((prev) => prev.filter((emp) => emp.id !== selected.id))
        showToast('danger', 'Empleado eliminado correctamente')
        setDeleteVisible(false)
    }

    const confirmEdit = () => {
        setEmpleados((prev) =>
        prev.map((emp) => (emp.id === selected.id ? selected : emp)),
        )
        showToast('success', 'Empleado actualizado correctamente')
        setEditVisible(false)
    }

    // ------------------ RENDER ------------------

    return (
        <>
        <h1 className="mb-4 fw-bold" style={{ fontSize: '2rem' }}>
            Lista de Empleados
        </h1>

        <CContainer>
            {/* ------------------ WIDGETS ------------------ */}
            <CRow className="mb-4">
            <CCol xs={12} md={4}>
                <CWidgetStatsA className="mb-3 shadow-sm" color="primary" title="Activos" value="124" />
            </CCol>

            <CCol xs={12} md={4}>
                <CWidgetStatsA className="mb-3 shadow-sm" color="warning" title="Con vacaciones" value="16" />
            </CCol>

            <CCol xs={12} md={4}>
                <CWidgetStatsA className="mb-3 shadow-sm" color="danger" title="Suspendidos" value="4" />
            </CCol>
            </CRow>

            {/* ------------------ FILTROS ------------------ */}
            <CCard className="shadow border-0 mb-3">
            <CCardBody>
                <h4 className="fw-bold mb-3">Filtros de Búsqueda</h4>

                <CRow className="g-3">
                <CCol xs={12} md={4}>
                    <CFormInput
                    placeholder="Buscar por nombre..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </CCol>

                <CCol xs={12} md={4}>
                    <CDropdown className="w-100">
                    <CDropdownToggle color="secondary" className="w-100">
                        Departamento: {filterDept || 'Todos'}
                    </CDropdownToggle>
                    <CDropdownMenu className="w-100">
                        <CDropdownItem onClick={() => setFilterDept('')}>Todos</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterDept('RRHH')}>RRHH</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterDept('Operaciones')}>Operaciones</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterDept('Administración')}>Administración</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterDept('Logística')}>Logística</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterDept('Finanzas')}>Finanzas</CDropdownItem>
                    </CDropdownMenu>
                    </CDropdown>
                </CCol>

                <CCol xs={12} md={4}>
                    <CDropdown className="w-100">
                    <CDropdownToggle color="secondary" className="w-100">
                        Estado: {filterStatus || 'Todos'}
                    </CDropdownToggle>
                    <CDropdownMenu className="w-100">
                        <CDropdownItem onClick={() => setFilterStatus('')}>Todos</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterStatus('Activo')}>Activo</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterStatus('Vacaciones')}>Vacaciones</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterStatus('Reposo médico')}>Reposo médico</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterStatus('Suspendido')}>Suspendido</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterStatus('Jubilado')}>Jubilado</CDropdownItem>
                    </CDropdownMenu>
                    </CDropdown>
                </CCol>
                </CRow>
            </CCardBody>
            </CCard>

            {/* ------------------ TABLA ------------------ */}
            <CCard className="shadow border-0">
            <CCardBody>
                <CTable hover responsive align="middle">
                <CTableHead color="light">
                    <CTableRow>
                    <CTableHeaderCell>Empleado</CTableHeaderCell>
                    <CTableHeaderCell>Cargo</CTableHeaderCell>
                    <CTableHeaderCell>Departamento</CTableHeaderCell>
                    <CTableHeaderCell>Estado</CTableHeaderCell>
                    <CTableHeaderCell>Ingreso</CTableHeaderCell>
                    <CTableHeaderCell>Acciones</CTableHeaderCell>
                    </CTableRow>
                </CTableHead>

                <CTableBody>
                    {dataFiltered.map((item) => (
                    <CTableRow key={item.id}>
                        <CTableDataCell>
                        <div className="d-flex align-items-center">
                            <CAvatar size="md" src={item.foto} className="me-3" />
                            <div>
                            <div className="fw-bold">{item.nombre}</div>
                            <div className="text-medium-emphasis small">ID: {item.id}</div>
                            </div>
                        </div>
                        </CTableDataCell>

                        <CTableDataCell>{item.cargo}</CTableDataCell>
                        <CTableDataCell>{item.departamento}</CTableDataCell>

                        <CTableDataCell>
                        <span
                            className={`badge ${
                            item.estado === 'Activo'
                                ? 'bg-success'
                                : item.estado === 'Vacaciones'
                                ? 'bg-warning text-dark'
                                : 'bg-danger'
                            }`}
                        >
                            {item.estado}
                        </span>
                        </CTableDataCell>

                        <CTableDataCell>{item.ingreso}</CTableDataCell>

                        <CTableDataCell>
                        <CButtonGroup>

                        {/* 🔵 LINK DIRECTO AL PERFIL DEL EMPLEADO */}
                        <Link
                            to="/perfilEmpleado"
                            className="btn btn-info btn-sm text-white"
                        >
                            Ver <CIcon icon={cilZoom} className="ms-1" />
                        </Link>

                        <CButton
                            color="primary"
                            size="sm"
                            onClick={() => handleEdit(item)}
                        >
                            Editar <CIcon icon={cilPencil} className="ms-1" />
                        </CButton>

                        <CButton
                            color="danger"
                            size="sm"
                            onClick={() => handleDelete(item)}
                        >
                            Eliminar <CIcon icon={cilTrash} className="ms-1" />
                        </CButton>

                        </CButtonGroup>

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

        {/* ------------------ TOASTS ------------------ */}
        <CToaster placement="top-end">
            {toasts.map((t) => (
            <CToast key={t.id} autohide delay={2500} color={t.type} visible>
                <CToastHeader closeButton>
                <strong className="me-auto">{t.message}</strong>
                </CToastHeader>
                <CToastBody>Operación realizada con éxito.</CToastBody>
            </CToast>
            ))}
        </CToaster>

        {/* ------------------ MODAL EDITAR ------------------ */}
        <CModal visible={editVisible} onClose={() => setEditVisible(false)}>
            <CModalHeader>
            <CModalTitle>Editar Empleado</CModalTitle>
            </CModalHeader>

            <CModalBody>
            {selected && (
                <CForm>
                <CFormInput
                    className="mb-3"
                    label="Nombre"
                    value={selected.nombre}
                    onChange={(e) => setSelected({ ...selected, nombre: e.target.value })}
                />

                <CFormInput
                    className="mb-3"
                    label="Cargo"
                    value={selected.cargo}
                    onChange={(e) => setSelected({ ...selected, cargo: e.target.value })}
                />
                </CForm>
            )}
            </CModalBody>

            <CModalFooter>
            <CButton color="secondary" onClick={() => setEditVisible(false)}>
                Cancelar
            </CButton>

            <CButton color="success" onClick={confirmEdit}>
                Guardar Cambios
            </CButton>
            </CModalFooter>
        </CModal>

        {/* ------------------ MODAL ELIMINAR ------------------ */}
        <CModal visible={deleteVisible} onClose={() => setDeleteVisible(false)}>
            <CModalHeader>
            <CModalTitle className="text-danger">Confirmar Eliminación</CModalTitle>
            </CModalHeader>

            <CModalBody>
            {selected && (
                <p>
                ¿Eliminar al empleado <strong>{selected.nombre}</strong>?
                </p>
            )}
            </CModalBody>

            <CModalFooter>
            <CButton color="secondary" onClick={() => setDeleteVisible(false)}>
                Cancelar
            </CButton>

            <CButton color="danger" onClick={confirmDelete}>
                Eliminar
            </CButton>
            </CModalFooter>
        </CModal>
        </>
    )
    }

    export default ListEmpleados
