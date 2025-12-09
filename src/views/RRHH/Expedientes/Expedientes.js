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
    CRow,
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
    CModal,
    CModalBody,
    CModalHeader,
    CModalFooter,
    CModalTitle,
    CBadge,
    CNav,
    CNavItem,
    CNavLink,
    CTabContent,
    CTabPane,
    } from '@coreui/react'

    import CIcon from '@coreui/icons-react'
    import { cilCloudUpload, cilTrash, cilUser } from '@coreui/icons'
    import { Link } from 'react-router-dom'

    const ListExpedientes = () => {
    // ======================= EXPEDIENTES DEMO =======================
    const [expedientes, setExpedientes] = useState([
        {
        id: 1,
        nombre: 'Carlos Méndez',
        cargo: 'Analista Administrativo',
        departamento: 'RRHH',
        estadoExp: 'Completo',
        documentos: [
            { nombre: 'Contrato Laboral.pdf', fecha: '2022-01-02', tipo: 'Contrato' },
            { nombre: 'Copia de cédula.pdf', fecha: '2022-01-02', tipo: 'Cédula' },
        ],
        foto: 'https://i.pravatar.cc/150?img=1',
        historial: ['Ingreso al sistema 2022', 'Actualización de documentos 2023'],
        },
        {
        id: 2,
        nombre: 'Lorena Ruiz',
        cargo: 'Asistente de Dirección',
        departamento: 'Administración',
        estadoExp: 'Incompleto',
        documentos: [{ nombre: 'Contrato Laboral.pdf', fecha: '2021-07-10', tipo: 'Contrato' }],
        foto: 'https://i.pravatar.cc/150?img=3',
        historial: ['Creación de expediente 2021'],
        },
        {
        id: 3,
        nombre: 'José García',
        cargo: 'Supervisor Logístico',
        departamento: 'Operaciones',
        estadoExp: 'En revisión',
        documentos: [],
        foto: 'https://i.pravatar.cc/150?img=5',
        historial: [],
        },
    ])

    // ======================= FILTROS =======================
    const [searchTerm, setSearchTerm] = useState('')
    const [filterDept, setFilterDept] = useState('')
    const [filterStatus, setFilterStatus] = useState('')

    const dataFiltered = expedientes
        .filter((exp) => exp.nombre.toLowerCase().includes(searchTerm.toLowerCase()))
        .filter((exp) => (filterDept ? exp.departamento === filterDept : true))
        .filter((exp) => (filterStatus ? exp.estadoExp === filterStatus : true))

    // ======================= MODALES =======================
    const [modalPerfil, setModalPerfil] = useState(false)
    const [modalSubir, setModalSubir] = useState(false)
    const [modalDelete, setModalDelete] = useState(false)

    const [selected, setSelected] = useState(null)
    const [activeTab, setActiveTab] = useState(1)

    // ======================= SUBIDA DE DOCUMENTOS =======================
    const [fileUpload, setFileUpload] = useState(null)
    const [tipoDoc, setTipoDoc] = useState('')
    const [isUploading, setIsUploading] = useState(false)

    const handleFileSelect = (e) => {
        setFileUpload(e.target.files[0])
    }

    const agregarDocumento = () => {
        if (!fileUpload || !tipoDoc || !selected) return

        setIsUploading(true)

        setTimeout(() => {
        const nuevoDoc = {
            nombre: fileUpload.name,
            fecha: new Date().toISOString().split('T')[0],
            tipo: tipoDoc,
        }

        setExpedientes((prev) =>
            prev.map((ex) =>
            ex.id === selected.id
                ? {
                    ...ex,
                    documentos: [...ex.documentos, nuevoDoc],
                    estadoExp: 'En revisión',
                }
                : ex
            )
        )

        setIsUploading(false)
        setModalSubir(false)
        setFileUpload(null)
        setTipoDoc('')
        }, 800)
    }

    // ======================= ELIMINAR =======================
    const confirmarDelete = () => {
        setExpedientes((prev) => prev.filter((ex) => ex.id !== selected.id))
        setModalDelete(false)
    }

    return (
        <>
        <h1 className="mb-4 fw-bold" style={{ fontSize: '2rem' }}>
            Expedientes de Empleados
        </h1>

        <CContainer>
            {/* ======================= BOTÓN NUEVO EXPEDIENTE ======================= */}
            <Link to="/nuevoExpediente">
            <CButton color="primary" className="mb-3">
                Nuevo expediente
            </CButton>
            </Link>

            {/* ======================= FILTROS ======================= */}
            <CCard className="shadow border-0 mb-3">
            <CCardBody>
                <h4 className="fw-bold mb-3">Filtros</h4>

                <CRow className="g-3">
                <CCol md={4}>
                    <CFormInput
                    placeholder="Buscar por nombre..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </CCol>

                <CCol md={4}>
                    <CDropdown className="w-100">
                    <CDropdownToggle color="secondary" className="w-100">
                        Departamento: {filterDept || 'Todos'}
                    </CDropdownToggle>
                    <CDropdownMenu className="w-100">
                        <CDropdownItem onClick={() => setFilterDept('')}>Todos</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterDept('RRHH')}>RRHH</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterDept('Administración')}>Administración</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterDept('Operaciones')}>Operaciones</CDropdownItem>
                    </CDropdownMenu>
                    </CDropdown>
                </CCol>

                <CCol md={4}>
                    <CDropdown className="w-100">
                    <CDropdownToggle color="secondary" className="w-100">
                        Estado: {filterStatus || 'Todos'}
                    </CDropdownToggle>
                    <CDropdownMenu className="w-100">
                        <CDropdownItem onClick={() => setFilterStatus('')}>Todos</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterStatus('Completo')}>Completo</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterStatus('Incompleto')}>Incompleto</CDropdownItem>
                        <CDropdownItem onClick={() => setFilterStatus('En revisión')}>En revisión</CDropdownItem>
                    </CDropdownMenu>
                    </CDropdown>
                </CCol>
                </CRow>
            </CCardBody>
            </CCard>

            {/* ======================= TABLA ======================= */}
            <CCard className="shadow border-0">
            <CCardBody>
                <CTable hover responsive align="middle">
                <CTableHead color="light">
                    <CTableRow>
                    <CTableHeaderCell>Empleado</CTableHeaderCell>
                    <CTableHeaderCell>Cargo</CTableHeaderCell>
                    <CTableHeaderCell>Departamento</CTableHeaderCell>
                    <CTableHeaderCell>Estado</CTableHeaderCell>
                    <CTableHeaderCell>Docs</CTableHeaderCell>
                    <CTableHeaderCell>Acciones</CTableHeaderCell>
                    </CTableRow>
                </CTableHead>

                <CTableBody>
                    {dataFiltered.map((item) => (
                    <CTableRow key={item.id}>
                        <CTableDataCell>
                        <div className="d-flex align-items-center">
                            <CAvatar size="md" src={item.foto} className="me-3" />
                            <strong>{item.nombre}</strong>
                        </div>
                        </CTableDataCell>

                        <CTableDataCell>{item.cargo}</CTableDataCell>
                        <CTableDataCell>{item.departamento}</CTableDataCell>

                        <CTableDataCell>
                        <CBadge
                            color={
                            item.estadoExp === 'Completo'
                                ? 'success'
                                : item.estadoExp === 'En revisión'
                                ? 'warning'
                                : 'danger'
                            }
                        >
                            {item.estadoExp}
                        </CBadge>
                        </CTableDataCell>

                        <CTableDataCell>{item.documentos.length}</CTableDataCell>

                        <CTableDataCell>
                        <CButtonGroup>
                        <Link to={`/verExpediente/${item.id}`}>
                        <CButton color="info" size="sm" className="text-white">
                            Ver expediente <CIcon icon={cilUser} className="ms-1" />
                        </CButton>
                        </Link>

                            <CButton
                            color="primary"
                            size="sm"
                            onClick={() => {
                                setSelected(item)
                                setModalSubir(true)
                            }}
                            >
                            Subir <CIcon icon={cilCloudUpload} className="ms-1" />
                            </CButton>

                            <CButton
                            color="danger"
                            size="sm"
                            onClick={() => {
                                setSelected(item)
                                setModalDelete(true)
                            }}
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
                </CPagination>
                </div>
            </CCardFooter>
            </CCard>
        </CContainer>


        {/* ======================= MODAL SUBIR DOCUMENTO (PULIDO) ======================= */}
        <CModal
        visible={modalSubir}
        onClose={() => {
            setModalSubir(false)
            setFileUpload(null)
            setTipoDoc('')
        }}
        >
        <CModalHeader className="bg-primary text-white">
            <CModalTitle>
            <CIcon icon={cilCloudUpload} className="me-2" />
            Subir documento a {selected?.nombre}
            </CModalTitle>
        </CModalHeader>

        <CModalBody>

            {/* SELECT TIPO DE DOCUMENTO */}
            <label className="fw-bold mb-1">📄 Tipo de documento</label>
            <select
            className="form-select mb-4 shadow-sm"
            value={tipoDoc}
            onChange={(e) => setTipoDoc(e.target.value)}
            >
            <option value="">Seleccione...</option>
            <option value="Contrato">Contrato</option>
            <option value="Cédula">Cédula</option>
            <option value="Constancia">Constancia</option>
            <option value="Reporte Médico">Reporte Médico</option>
            <option value="Otro">Otro</option>
            </select>

            {/* DRAG & DROP */}
            <div
            className="border rounded p-4 text-center  mb-3 shadow-sm"
            style={{ cursor: "pointer" }}
            onClick={() => document.getElementById("fileInputUpload").click()}
            >
            <CIcon icon={cilCloudUpload} size="xl" className="mb-2 text-primary" />

            <div className="fw-bold">Arrastra tu archivo o haz clic para seleccionar</div>
            <div className="text-muted small mt-1">
                Archivos permitidos: PDF, PNG, JPG, JPEG
            </div>

            <CFormInput
                type="file"
                id="fileInputUpload"
                accept=".pdf,.png,.jpg,.jpeg"
                style={{ display: "none" }}
                onChange={handleFileSelect}
            />
            </div>

            {/* PREVIEW DEL ARCHIVO */}
            {fileUpload && (
            <div className="p-3 border rounded bg-white shadow-sm">
                <div className="d-flex align-items-center">
                {/* ICONO SEGÚN TIPO */}
                <CAvatar
                    color="primary"
                    className="text-white me-3"
                    size="lg"
                >
                    {fileUpload.type.includes("pdf") ? "PDF" : "IMG"}
                </CAvatar>

                <div>
                    <strong>{fileUpload.name}</strong>
                    <div className="text-muted small">
                    Tamaño: {(fileUpload.size / 1024).toFixed(1)} KB
                    </div>
                    <div className="text-muted small">
                    Tipo: {fileUpload.type}
                    </div>
                </div>
                </div>
            </div>
            )}

        </CModalBody>

        <CModalFooter className="d-flex justify-content-between">
            <CButton
            color="secondary"
            onClick={() => {
                setModalSubir(false)
                setFileUpload(null)
                setTipoDoc('')
            }}
            >
            Cancelar
            </CButton>

            <CButton
            color="success"
            disabled={!fileUpload || !tipoDoc || isUploading}
            onClick={agregarDocumento}
            >
            {isUploading ? 'Subiendo...' : 'Subir documento'}
            </CButton>
        </CModalFooter>
        </CModal>


        {/* ======================= MODAL ELIMINAR ======================= */}
        <CModal visible={modalDelete} onClose={() => setModalDelete(false)}>
            <CModalHeader>
            <CModalTitle className="text-danger">Eliminar expediente</CModalTitle>
            </CModalHeader>

            <CModalBody>
            {selected && (
                <p>
                ¿Deseas eliminar el expediente de <strong>{selected.nombre}</strong>?
                </p>
            )}
            </CModalBody>

            <CModalFooter>
            <CButton color="secondary" onClick={() => setModalDelete(false)}>
                Cancelar
            </CButton>

            <CButton color="danger" onClick={confirmarDelete}>
                Eliminar
            </CButton>
            </CModalFooter>
        </CModal>
        </>
    )
    }

    export default ListExpedientes
