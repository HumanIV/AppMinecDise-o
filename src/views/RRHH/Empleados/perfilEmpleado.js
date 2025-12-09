    import React, { useState, useEffect } from "react"
    import {
    CCard,
    CCardBody,
    CCardHeader,
    CRow,
    CCol,
    CAvatar,
    CButton,
    CForm,
    CFormInput,
    CFormSelect,
    CListGroup,
    CListGroupItem,
    CBadge,
    CNav,
    CNavItem,
    CNavLink,
    CTabContent,
    CTabPane
    } from '@coreui/react'

    import CIcon from '@coreui/icons-react'
    import {
    cilPencil,
    cilSave,
    cilX,
    cilEnvelopeOpen,
    cilPhone,
    cilBriefcase,
    cilCalendar,
    cilLocationPin,
    cilSpreadsheet,
    cilTask,
    cilDollar,
    cilWallet
    } from '@coreui/icons'


    // ===============================
    // DATOS DE PRUEBA LOCAL
    // ===============================
    const empleadosData = [
    {
        id: 1,
        nombre: 'Carlos Méndez',
        cargo: 'Analista Administrativo',
        departamento: 'RRHH',
        estado: 'Activo',
        ingreso: '2022-01-02',
        foto: 'https://i.pravatar.cc/150?img=1',
        cedula: "12345678",
        email: "carlos@example.com",
        telefono: "0412-5555555",
        direccion: "Calle 1, Ciudad",

        // Datos nómina
        salarioBase: "450",
        bonoAlimentacion: "120",
        bonoProductividad: "80",
        deducciones: "50",

        // NUEVO: Solicitudes del empleado
        solicitudes: [
        { id: 1, tipo: "Vacaciones", fecha: "2024-01-02", estado: "Aprobada" },
        { id: 2, tipo: "Permiso médico", fecha: "2024-10-12", estado: "Pendiente" },
        { id: 3, tipo: "Adelanto nómina", fecha: "2024-09-01", estado: "Rechazada" }
        ]
    }
    ]


    const PerfilEmpleado = () => {

    const empleado = empleadosData[0]

    const [editMode, setEditMode] = useState(false)
    const [activeTab, setActiveTab] = useState(1)
    const [formData, setFormData] = useState(empleado)

    useEffect(() => {
        setFormData(empleado)
    }, [])


    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }



    return (
        <CRow className="p-4">

        {/* ====================================== */}
        {/*     COL IZQUIERDA - PERFIL RÁPIDO       */}
        {/* ====================================== */}
        <CCol md={4}>
            <CCard className="shadow-lg border-0 rounded-4">
            <CCardBody className="text-center">
                <CAvatar
                size="xl"
                src={formData.foto}
                className="mb-3 shadow"
                />

                <h4 className="fw-bold">{formData.nombre}</h4>
                <p className="text-medium-emphasis">{formData.cargo}</p>

                <CBadge color="primary" className="px-3 py-2">
                {formData.estado}
                </CBadge>

                <CRow className="text-center mt-4">
                <CCol>
                    <h5 className="fw-bold">32</h5>
                    <p className="text-muted small">Vacaciones usadas</p>
                </CCol>
                <CCol>
                    <h5 className="fw-bold">18</h5>
                    <p className="text-muted small">Disponibles</p>
                </CCol>
                <CCol>
                    <h5 className="fw-bold">5</h5>
                    <p className="text-muted small">Documentos</p>
                </CCol>
                </CRow>
            </CCardBody>
            </CCard>


            {/* INFO RÁPIDA */}
            <CCard className="shadow-sm border-0 mt-3 rounded-4">
            <CCardHeader className="fw-bold">Información rápida</CCardHeader>
            <CCardBody>
                <CListGroup>
                <CListGroupItem><CIcon icon={cilBriefcase} className="me-2" /> {formData.departamento}</CListGroupItem>
                <CListGroupItem><CIcon icon={cilCalendar} className="me-2" /> Ingreso: {formData.ingreso}</CListGroupItem>
                <CListGroupItem><CIcon icon={cilEnvelopeOpen} className="me-2" /> {formData.email}</CListGroupItem>
                <CListGroupItem><CIcon icon={cilPhone} className="me-2" /> {formData.telefono}</CListGroupItem>
                <CListGroupItem><CIcon icon={cilLocationPin} className="me-2" /> {formData.direccion}</CListGroupItem>
                </CListGroup>
            </CCardBody>
            </CCard>

        </CCol>






        {/* ===================================================== */}
        {/*       COLUMNA DERECHA - TABS DEL EXPEDIENTE           */}
        {/* ===================================================== */}
        <CCol md={8}>

            <CCard className="shadow-lg border-0 rounded-4 mb-3">
            <CCardBody>
                <CNav variant="tabs" role="tablist">

                <CNavItem><CNavLink active={activeTab === 1} onClick={() => setActiveTab(1)}>Información</CNavLink></CNavItem>
                <CNavItem><CNavLink active={activeTab === 2} onClick={() => setActiveTab(2)}>Vacaciones</CNavLink></CNavItem>

                {/* NUEVO TAB */}
                <CNavItem><CNavLink active={activeTab === 3} onClick={() => setActiveTab(3)}>Solicitudes</CNavLink></CNavItem>

                <CNavItem><CNavLink active={activeTab === 4} onClick={() => setActiveTab(4)}>Contratos</CNavLink></CNavItem>
                <CNavItem><CNavLink active={activeTab === 5} onClick={() => setActiveTab(5)}>Nómina</CNavLink></CNavItem>

                </CNav>
            </CCardBody>
            </CCard>

{/* ===================================================== */}
{/*                    TABS CONTENT                      */}
{/* ===================================================== */}
<CTabContent>


{/* ===================================== */}
{/*         TAB 1 — INFORMACIÓN           */}
{/* ===================================== */}
<CTabPane visible={activeTab === 1}>
    <CCard className="shadow-lg border-0 rounded-4">
        <CCardHeader className="d-flex justify-content-between align-items-center py-3 ">
            <h4 className="fw-bold m-0">Ficha del Empleado</h4>

            {!editMode ? (
                <CButton color="primary" className="rounded-3 px-3" onClick={() => setEditMode(true)}>
                    <CIcon icon={cilPencil} className="me-2" /> Editar
                </CButton>
            ) : (
                <div>
                    <CButton color="success" className="rounded-3 me-2 px-3">
                        <CIcon icon={cilSave} className="me-2" /> Guardar
                    </CButton>

                    <CButton color="danger" className="rounded-3 px-3" onClick={() => setEditMode(false)}>
                        <CIcon icon={cilX} className="me-2" /> Cancelar
                    </CButton>
                </div>
            )}
        </CCardHeader>

        <CCardBody className="p-4">
            {!editMode ? (
                <CListGroup className="rounded-4 border shadow-sm">
                    {[
                        ["Nombre", formData.nombre],
                        ["Cédula", formData.cedula],
                        ["Email", formData.email],
                        ["Teléfono", formData.telefono],
                        ["Dirección", formData.direccion],
                        ["Cargo", formData.cargo],
                        ["Departamento", formData.departamento],
                        ["Estado", formData.estado],
                    ].map(([label, value], i) => (
                        <CListGroupItem key={i} className="py-3">
                            <strong>{label}:</strong> {value}
                        </CListGroupItem>
                    ))}
                </CListGroup>
            ) : (
                <CForm className="row g-3">
                    {/* FORM INPUTS */}
                    <CCol md={6}><CFormInput label="Nombre" name="nombre" value={formData.nombre} onChange={handleChange} /></CCol>
                    <CCol md={6}><CFormInput label="Cédula" name="cedula" value={formData.cedula} onChange={handleChange} /></CCol>
                    <CCol md={6}><CFormInput label="Email" name="email" value={formData.email} onChange={handleChange} /></CCol>
                    <CCol md={6}><CFormInput label="Teléfono" name="telefono" value={formData.telefono} onChange={handleChange} /></CCol>
                    <CCol md={12}><CFormInput label="Dirección" name="direccion" value={formData.direccion} onChange={handleChange} /></CCol>
                    <CCol md={6}><CFormInput label="Cargo" name="cargo" value={formData.cargo} onChange={handleChange} /></CCol>

                    <CCol md={6}>
                        <CFormSelect label="Departamento" name="departamento" value={formData.departamento} onChange={handleChange}>
                            <option value="RRHH">RRHH</option>
                            <option value="Administración">Administración</option>
                            <option value="Operaciones">Operaciones</option>
                            <option value="Finanzas">Finanzas</option>
                        </CFormSelect>
                    </CCol>

                    <CCol md={6}>
                        <CFormSelect label="Estado" name="estado" value={formData.estado} onChange={handleChange}>
                            <option value="Activo">Activo</option>
                            <option value="Vacaciones">Vacaciones</option>
                            <option value="Suspendido">Suspendido</option>
                            <option value="Retirado">Retirado</option>
                        </CFormSelect>
                    </CCol>
                </CForm>
            )}
        </CCardBody>
    </CCard>
</CTabPane>






{/* ===================================== */}
{/*         TAB 2 — VACACIONES            */}
{/* ===================================== */}
<CTabPane visible={activeTab === 2}>
    <CCard className="shadow border-0 rounded-4">
        <CCardHeader className="fw-bold  py-3">Vacaciones</CCardHeader>
        <CCardBody className="p-4">

            <CRow className="g-4 text-center">
                {[
                    ["12", "Días Tomados", "primary"],
                    ["18", "Disponibles", "success"],
                    ["2024", "Último período", "warning"],
                ].map(([val, label, color], i) => (
                    <CCol md={4} key={i}>
                        <CCard className="border-0 shadow-sm rounded-4 p-3">
                            <h3 className={`fw-bold text-${color}`}>{val}</h3>
                            <p className="text-muted m-0">{label}</p>
                        </CCard>
                    </CCol>
                ))}
            </CRow>

            <hr className="my-4" />

            <h5 className="fw-bold mb-3">Historial de Vacaciones</h5>

            <ul className="mt-2">
                <li>2024 → 12 días</li>
                <li>2023 → 14 días</li>
                <li>2022 → 15 días</li>
            </ul>

        </CCardBody>
    </CCard>
</CTabPane>






{/* ===================================== */}
{/*        TAB 3 — SOLICITUDES            */}
{/* ===================================== */}
<CTabPane visible={activeTab === 3}>
    <CCard className="shadow border-0 rounded-4">
        <CCardHeader className="fw-bold d-flex justify-content-between align-items-center  py-3">
            Solicitudes del empleado

            <CButton size="sm" color="primary" className="rounded-3 px-3">
                Ver módulo completo
            </CButton>
        </CCardHeader>

        <CCardBody className="p-4">

            <CListGroup className="rounded-4 shadow-sm">
                {formData.solicitudes.map((s) => (
                    <CListGroupItem key={s.id} className="py-3 d-flex justify-content-between align-items-center">
                        <div>
                            <strong>{s.tipo}</strong>
                            <div className="text-muted small">{s.fecha}</div>
                        </div>

                        <CBadge color={
                            s.estado === "Aprobada" ? "success" :
                            s.estado === "Pendiente" ? "warning" : "danger"
                        } className="px-3 py-2 rounded-pill">
                            {s.estado}
                        </CBadge>
                    </CListGroupItem>
                ))}
            </CListGroup>

        </CCardBody>
    </CCard>
</CTabPane>






{/* ===================================== */}
{/*             TAB 4 — CONTRATOS         */}
{/* ===================================== */}
<CTabPane visible={activeTab === 4}>
    <CCard className="shadow border-0 rounded-4">
        <CCardHeader className="fw-bold py-3">Contratos</CCardHeader>
        <CCardBody className="p-4">

            <CRow className="g-4">
                {[
                    [cilSpreadsheet, "Contrato Fijo", "Firmado: 2022", "primary"],
                    [cilTask, "Indefinido", "Desde: 2023", "success"],
                ].map(([icon, title, desc, color], i) => (
                    <CCol md={6} key={i}>
                        <CCard className="border-0 shadow-sm rounded-4 text-center p-4">
                            <CIcon icon={icon} size="xl" className={`text-${color} mb-3`} />
                            <h5 className="fw-bold">{title}</h5>
                            <p className="text-muted">{desc}</p>
                        </CCard>
                    </CCol>
                ))}
            </CRow>

        </CCardBody>
    </CCard>
</CTabPane>






{/* ===================================== */}
{/*             TAB 5 — NÓMINA            */}
{/* ===================================== */}
<CTabPane visible={activeTab === 5}>
    <CCard className="shadow border-0 rounded-4">
        <CCardHeader className="fw-bold  py-3">Nómina del empleado</CCardHeader>

        <CCardBody className="p-4">
            <CRow className="text-center g-4">

                <CCol md={6}>
                    <CCard className="p-4 shadow-sm rounded-4">
                        <CIcon icon={cilDollar} size="xl" className="text-success mb-2" />
                        <h5 className="fw-bold">Salario Base</h5>
                        <h4 className="text-dark">${formData.salarioBase}</h4>
                    </CCard>
                </CCol>

                <CCol md={6}>
                    <CCard className="p-4 shadow-sm rounded-4">
                        <CIcon icon={cilWallet} size="xl" className="text-primary mb-2" />
                        <h5 className="fw-bold">Bonificaciones</h5>
                        <h4 className="text-dark">
                            ${parseFloat(formData.bonoAlimentacion) + parseFloat(formData.bonoProductividad)}
                        </h4>
                    </CCard>
                </CCol>

            </CRow>

            <hr className="my-4" />

            <h5 className="fw-bold mb-3">Desglose mensual</h5>

            <ul>
                <li>Salario base: ${formData.salarioBase}</li>
                <li>Bono alimentación: ${formData.bonoAlimentacion}</li>
                <li>Bono productividad: ${formData.bonoProductividad}</li>
                <li>Deducciones legales: ${formData.deducciones}</li>
                <li>
                    <strong>Total neto: </strong>
                    ${(
                        parseFloat(formData.salarioBase) +
                        parseFloat(formData.bonoAlimentacion) +
                        parseFloat(formData.bonoProductividad) -
                        parseFloat(formData.deducciones)
                    ).toFixed(2)}
                </li>
            </ul>

        </CCardBody>
    </CCard>
</CTabPane>

</CTabContent>

        </CCol>

        </CRow>
    )
    }

    export default PerfilEmpleado
