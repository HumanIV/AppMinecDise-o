    // COMPONENTE PREMIUM DE DOCUMENTOS — COMPLETO
    import React, { useState } from 'react'
    import {
    CButton,
    CCard,
    CCardBody,
    CCardHeader,
    CCardFooter,
    CRow,
    CCol,
    CFormInput,
    CModal,
    CModalHeader,
    CModalTitle,
    CModalBody,
    CModalFooter,
    CBadge,
    CListGroup,
    CListGroupItem,
    } from '@coreui/react'

    // ICONOS
    import { cilCloudUpload, cilDescription, cilImage, cilFile, cilCloudDownload } from '@coreui/icons'
    import CIcon from '@coreui/icons-react'

    const ModuloDocumentos = () => {
    const [modalSubir, setModalSubir] = useState(false)
    const [fileUpload, setFileUpload] = useState(null)
    const [tipoDoc, setTipoDoc] = useState('')
    const [isUploading, setIsUploading] = useState(false)

    const [selected, setSelected] = useState({
        nombre: 'Empleado de Prueba',
        documentos: [],
        historial: [],
    })

    const handleFileSelect = (e) => {
        const file = e.target.files[0]
        if (!file) return
        setFileUpload(file)
    }

    const agregarDocumento = () => {
        if (!fileUpload || !tipoDoc) return

        setIsUploading(true)

        setTimeout(() => {
        const nuevoDocumento = {
            nombre: fileUpload.name,
            tipo: tipoDoc,
            fecha: new Date().toLocaleDateString(),
            dataUrl: URL.createObjectURL(fileUpload),
            mime: fileUpload.type,
        }

        const historialEntry = `Se agregó el documento "${fileUpload.name}" el ${new Date().toLocaleString()}`

        setSelected((prev) => ({
            ...prev,
            documentos: [...prev.documentos, nuevoDocumento],
            historial: [...prev.historial, historialEntry],
        }))

        setFileUpload(null)
        setTipoDoc('')
        setModalSubir(false)
        setIsUploading(false)
        }, 1000)
    }

    const iconoPorTipo = (mime) => {
        if (mime.includes('pdf')) return <CIcon icon={cilDescription} size="lg" className="text-danger me-2" />
        if (mime.includes('image')) return <CIcon icon={cilImage} size="lg" className="text-success me-2" />
        return <CIcon icon={cilFile} size="lg" className="text-secondary me-2" />
    }

    return (
        <CCard className="shadow border-0 p-3">
        <CCardHeader className="fw-bold fs-4">Gestión de Documentos</CCardHeader>

        <CCardBody>
            {/* BOTÓN SUBIR */}
            <CButton color="primary" className="text-white mb-3" onClick={() => setModalSubir(true)}>
            <CIcon icon={cilCloudUpload} className="me-2" /> Subir documento
            </CButton>

            {/* LISTA DE DOCUMENTOS */}
            <h5 className="fw-bold mt-3 mb-2">Documentos</h5>

            {selected.documentos.length === 0 ? (
            <p className="text-muted">No hay documentos cargados.</p>
            ) : (
            <CListGroup>
                {selected.documentos.map((doc, index) => (
                <CListGroupItem key={index} className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                    {iconoPorTipo(doc.mime)}
                    <div>
                        <strong>{doc.nombre}</strong>
                        <div className="small text-muted">
                        Tipo: {doc.tipo} · Fecha: {doc.fecha}
                        </div>
                    </div>
                    </div>

                    <div>
                    <CButton
                        color="info"
                        size="sm"
                        className="text-white me-2"
                        onClick={() => window.open(doc.dataUrl, '_blank')}
                    >
                        Ver
                    </CButton>

                    <CButton
                        color="success"
                        size="sm"
                        className="text-white"
                        onClick={() => {
                        const a = document.createElement('a')
                        a.href = doc.dataUrl
                        a.download = doc.nombre
                        a.click()
                        }}
                    >
                        <CIcon icon={cilCloudDownload} className="me-1" /> Descargar
                    </CButton>
                    </div>
                </CListGroupItem>
                ))}
            </CListGroup>
            )}

            {/* HISTORIAL ANIMADO */}
            <h5 className="fw-bold mt-4">Historial de Actividad</h5>

            {selected.historial.length === 0 ? (
            <p className="text-muted">Sin actividad registrada.</p>
            ) : (
            <ul className="timeline mt-3">
                {selected.historial.map((h, i) => (
                <li key={i} className="timeline-item">
                    <span className="timeline-marker"></span>
                    <div className="timeline-content">{h}</div>
                </li>
                ))}
            </ul>
            )}
        </CCardBody>

        {/* MODAL SUBIR DOCUMENTO */}
        <CModal
            visible={modalSubir}
            onClose={() => {
            setModalSubir(false)
            setFileUpload(null)
            setTipoDoc('')
            }}
        >
            <CModalHeader>
            <CModalTitle>Subir documento a {selected.nombre}</CModalTitle>
            </CModalHeader>

            <CModalBody>
            <label className="fw-bold mb-1">Tipo de documento:</label>
            <select
                className="form-select mb-3"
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

            <label className="fw-bold mb-1">Archivo:</label>
            <CFormInput type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={handleFileSelect} />

            {fileUpload && (
                <div className="mt-3 p-3 border rounded bg-light">
                <strong className="d-block mb-1">Vista previa:</strong>

                {fileUpload.type === 'application/pdf' ? (
                    <iframe
                    src={URL.createObjectURL(fileUpload)}
                    title="preview"
                    className="w-100"
                    style={{ height: '250px' }}
                    ></iframe>
                ) : (
                    <img
                    src={URL.createObjectURL(fileUpload)}
                    alt="preview"
                    className="img-fluid rounded"
                    style={{ maxHeight: '250px' }}
                    />
                )}

                <div className="mt-2">
                    <strong>{fileUpload.name}</strong>
                    <div className="text-muted small">
                    {(fileUpload.size / 1024).toFixed(1)} KB
                    </div>
                </div>
                </div>
            )}
            </CModalBody>

            <CModalFooter>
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
                {isUploading ? 'Subiendo...' : 'Subir'}
            </CButton>
            </CModalFooter>
        </CModal>
        </CCard>
    )
    }

    export default ModuloDocumentos

    /* ========== ESTILOS TIMELINE ========== */
    const style = document.createElement('style')
    style.innerHTML = `
    .timeline {
    list-style: none;
    padding-left: 25px;
    position: relative;
    }
    .timeline::before {
    content: '';
    position: absolute;
    left: 8px;
    top: 0;
    bottom: 0;
    width: 3px;
    background: #0d6efd33;
    border-radius: 4px;
    }
    .timeline-item {
    position: relative;
    margin-bottom: 20px;
    }
    .timeline-marker {
    position: absolute;
    left: -2px;
    width: 14px;
    height: 14px;
    background: #0d6efd;
    border-radius: 50%;
    top: 3px;
    box-shadow: 0 0 6px #0d6efd;
    }
    .timeline-content {
    padding: 5px 10px;
    background: #f8f9fa;
    border-radius: 6px;
    border: 1px solid #dee2e6;
    animation: fadeIn 0.3s ease-in-out;
    }
    @keyframes fadeIn {
    from { opacity: 0; transform: translateY(5px); }
    to { opacity: 1; transform: translateY(0); }
    }
    `
    document.head.appendChild(style)
