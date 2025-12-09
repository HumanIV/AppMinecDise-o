    // MÓDULO DE SOLICITUDES — MEZCLA A + B (CREAR, LISTAR, MIS SOLICITUDES)

    import React, { useState } from 'react'
    import {
    CButton,
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CRow,
    CForm,
    CFormInput,
    CFormTextarea,
    CBadge,
    CModal,
    CModalHeader,
    CModalBody,
    CModalFooter,
    CModalTitle,
    CListGroup,
    CListGroupItem,
    } from '@coreui/react'

    const Solicitudes = () => {
    // ESTADO GLOBAL DE SOLICITUDES
    const [solicitudes, setSolicitudes] = useState([])

    // MODAL CREAR
    const [visibleCrear, setVisibleCrear] = useState(false)

    // NUEVA SOLICITUD
    const [nueva, setNueva] = useState({
        tipo: '',
        descripcion: '',
        fecha: '',
        adjunto: null,
    })

    const tipos = [
        'Vacaciones',
        'Permiso Personal',
        'Constancia de Trabajo',
        'Reposo Médico',
        'Permiso Especial',
    ]

    // CREAR SOLICITUD
    const handleCrear = () => {
        const obj = {
        id: Date.now(),
        tipo: nueva.tipo,
        descripcion: nueva.descripcion,
        fecha: nueva.fecha || new Date().toISOString().split('T')[0],
        usuario: 'Mi Usuario',
        estado: 'Pendiente',
        adjunto: nueva.adjunto,
        }

        setSolicitudes((prev) => [...prev, obj])

        // LIMPIAR FORMULARIO
        setNueva({ tipo: '', descripcion: '', fecha: '', adjunto: null })
        setVisibleCrear(false)
    }

    return (
        <>
        <h1 className="fw-bold mb-4">Solicitudes</h1>

        {/* BOTÓN CREAR */}
        <CButton color="primary" onClick={() => setVisibleCrear(true)}>
            + Nueva Solicitud
        </CButton>

        <CRow className="mt-4">
            <CCol xs={12} md={6}>
            <CCard className="shadow-sm border-0">
                <CCardHeader>
                <h5 className="m-0 fw-bold">Mis Solicitudes</h5>
                </CCardHeader>
                <CCardBody>
                {solicitudes.length === 0 ? (
                    <p className="text-muted">No has creado solicitudes todavía.</p>
                ) : (
                    <CListGroup>
                    {solicitudes.map((s) => (
                        <CListGroupItem key={s.id} className="d-flex justify-content-between">
                        <div>
                            <strong>{s.tipo}</strong>
                            <br />
                            <small className="text-muted">{s.fecha}</small>
                            <br />
                            <small>{s.descripcion}</small>
                        </div>
                        <CBadge
                            color={
                            s.estado === 'Pendiente'
                                ? 'warning'
                                : s.estado === 'Aprobado'
                                ? 'success'
                                : 'danger'
                            }
                        >
                            {s.estado}
                        </CBadge>
                        </CListGroupItem>
                    ))}
                    </CListGroup>
                )}
                </CCardBody>
            </CCard>
            </CCol>

            {/* VISTA ESTILO TABLA CORTA */}
            <CCol xs={12} md={6}>
            <CCard className="shadow-sm border-0">
                <CCardHeader>
                <h5 className="m-0 fw-bold">Resumen General</h5>
                </CCardHeader>
                <CCardBody>
                <table className="table table-hover align-middle">
                    <thead>
                    <tr>
                        <th>Tipo</th>
                        <th>Fecha</th>
                        <th>Estado</th>
                    </tr>
                    </thead>
                    <tbody>
                    {solicitudes.length === 0 ? (
                        <tr>
                        <td colSpan={3} className="text-center text-muted">
                            Sin solicitudes
                        </td>
                        </tr>
                    ) : (
                        solicitudes.map((s) => (
                        <tr key={s.id}>
                            <td>{s.tipo}</td>
                            <td>{s.fecha}</td>
                            <td>
                            <CBadge
                                color={
                                s.estado === 'Pendiente'
                                    ? 'warning'
                                    : s.estado === 'Aprobado'
                                    ? 'success'
                                    : 'danger'
                                }
                            >
                                {s.estado}
                            </CBadge>
                            </td>
                        </tr>
                        ))
                    )}
                    </tbody>
                </table>
                </CCardBody>
            </CCard>
            </CCol>
        </CRow>

        {/* MODAL CREAR */}
        <CModal visible={visibleCrear} onClose={() => setVisibleCrear(false)}>
            <CModalHeader>
            <CModalTitle>Nueva Solicitud</CModalTitle>
            </CModalHeader>

            <CModalBody>
            <CForm>
                <label className="fw-bold">Tipo de Solicitud</label>
                <select
                className="form-select mb-3"
                value={nueva.tipo}
                onChange={(e) => setNueva({ ...nueva, tipo: e.target.value })}
                >
                <option value="">Seleccione</option>
                {tipos.map((t) => (
                    <option key={t} value={t}>
                    {t}
                    </option>
                ))}
                </select>

                <label className="fw-bold">Descripción / Motivo</label>
                <CFormTextarea
                className="mb-3"
                rows={4}
                value={nueva.descripcion}
                onChange={(e) => setNueva({ ...nueva, descripcion: e.target.value })}
                />

                <label className="fw-bold">Fecha</label>
                <CFormInput
                type="date"
                className="mb-3"
                value={nueva.fecha}
                onChange={(e) => setNueva({ ...nueva, fecha: e.target.value })}
                />

                <label className="fw-bold">Archivo adjunto</label>
                <CFormInput
                type="file"
                className="mb-3"
                onChange={(e) => setNueva({ ...nueva, adjunto: e.target.files[0] })}
                />
            </CForm>
            </CModalBody>

            <CModalFooter>
            <CButton color="secondary" onClick={() => setVisibleCrear(false)}>
                Cancelar
            </CButton>
            <CButton color="primary" onClick={handleCrear}>
                Guardar Solicitud
            </CButton>
            </CModalFooter>
        </CModal>
        </>
    )
    }

    export default Solicitudes;
