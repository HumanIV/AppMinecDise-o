import React, { useState } from 'react'
import { CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter, CButton, CRow, CCol, CListGroup, CListGroupItem, CBadge, CAlert } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilFile, cilDescription, cilImage, cilCloudDownload, cilX, cilFolder, cilCalendar } from '@coreui/icons'
import RrhhBadgeEstado from '../../_shared/RrhhBadgeEstado'

const ExpedientesVisor = ({ visible, onClose, expediente, empleado }) => {
  const [selectedDoc, setSelectedDoc] = useState(null)

  if (!expediente) return null

  const iconoPorTipo = (nombre) => {
    const n = nombre.toLowerCase()
    if (n.includes('pdf')) return <CIcon icon={cilDescription} className="text-danger" />
    if (n.includes('png') || n.includes('jpg') || n.includes('jpeg'))
      return <CIcon icon={cilImage} className="text-success" />
    return <CIcon icon={cilFile} className="text-secondary" />
  }

  const handleDownload = (doc) => {
    if (doc.dataUrl) {
      const a = document.createElement('a')
      a.href = doc.dataUrl
      a.download = doc.nombre
      a.click()
    }
  }

  return (
    <CModal visible={visible} onClose={onClose} size="xl" scrollable className="eco-modal">
      <CModalHeader closeButton>
        <CModalTitle className="fw-bold text-eco d-flex align-items-center">
          <CIcon icon={cilFolder} className="me-2" />
          Expediente — {empleado?.nombre || 'Sin empleado'}
        </CModalTitle>
      </CModalHeader>
      <CModalBody className="px-4">
        <div className="d-flex gap-2 mb-4 flex-wrap">
          <RrhhBadgeEstado estado={expediente.estadoExp} />
          <CBadge color="primary" className="badge-eco px-2 py-1">{empleado?.departamento}</CBadge>
          {empleado?.cargo && (
            <CBadge color="secondary" className="px-2 py-1">{empleado.cargo}</CBadge>
          )}
        </div>

        <CRow className="g-3 mb-4">
          <CCol md={3}>
            <small className="text-muted d-block">Fecha Creación</small>
            <p className="fw-semibold mb-0">
              <CIcon icon={cilCalendar} className="me-1" size="sm" />
              {expediente.fechaCreacion}
            </p>
          </CCol>
          <CCol md={3}>
            <small className="text-muted d-block">Últ. Actualización</small>
            <p className="fw-semibold mb-0">{expediente.ultimaActualizacion}</p>
          </CCol>
          <CCol md={3}>
            <small className="text-muted d-block">Documentos</small>
            <p className="fw-semibold mb-0">{expediente.documentos?.length || 0}</p>
          </CCol>
          <CCol md={3}>
            <small className="text-muted d-block">Completado</small>
            <p className="fw-semibold mb-0">{expediente.porcentajeCompletado || 0}%</p>
          </CCol>
        </CRow>

        {expediente.documentos && expediente.documentos.length > 0 ? (
          <CRow className="g-3">
            <CCol md={5}>
              <h6 className="fw-bold text-eco mb-3">Documentos</h6>
              <CListGroup>
                {expediente.documentos.map((doc) => (
                  <CListGroupItem
                    key={doc.id}
                    className={`d-flex align-items-center justify-content-between ${selectedDoc?.id === doc.id ? 'bg-eco-soft' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedDoc(doc)}
                  >
                    <div className="d-flex align-items-center gap-2">
                      {iconoPorTipo(doc.nombre)}
                      <div>
                        <strong className="small">{doc.nombre}</strong>
                        <div className="text-muted" style={{ fontSize: '0.7rem' }}>
                          {doc.tipo} · {doc.fecha} · {doc.tamaño}
                        </div>
                      </div>
                    </div>
                    <div className="d-flex gap-1">
                      {doc.dataUrl && (
                        <CButton
                          color="success"
                          size="sm"
                          variant="outline"
                          onClick={(e) => { e.stopPropagation(); handleDownload(doc) }}
                        >
                          <CIcon icon={cilCloudDownload} size="sm" />
                        </CButton>
                      )}
                    </div>
                  </CListGroupItem>
                ))}
              </CListGroup>
            </CCol>

            <CCol md={7}>
              {selectedDoc ? (
                <div>
                  <h6 className="fw-bold text-eco mb-3">Vista previa</h6>
                  {selectedDoc.dataUrl && selectedDoc.nombre.toLowerCase().includes('pdf') ? (
                    <iframe
                      src={selectedDoc.dataUrl}
                      title={selectedDoc.nombre}
                      className="w-100 border rounded"
                      style={{ height: '500px' }}
                    />
                  ) : selectedDoc.dataUrl ? (
                    <img
                      src={selectedDoc.dataUrl}
                      alt={selectedDoc.nombre}
                      className="img-fluid rounded border"
                      style={{ maxHeight: '500px' }}
                    />
                  ) : (
                    <div className="text-center py-5 bg-body-tertiary rounded">
                      <CIcon icon={cilFile} size="3xl" className="text-muted mb-3" />
                      <p className="text-muted">Vista previa no disponible</p>
                      <small className="text-muted">{selectedDoc.nombre}</small>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-5 bg-body-tertiary rounded">
                  <CIcon icon={cilFile} size="3xl" className="text-muted mb-3" />
                  <p className="text-muted">Selecciona un documento para ver la vista previa</p>
                </div>
              )}
            </CCol>
          </CRow>
        ) : (
          <div className="text-center py-5 bg-body-tertiary rounded">
            <CIcon icon={cilFolder} size="3xl" className="text-muted mb-3" />
            <h5 className="text-eco mb-2">Sin documentos</h5>
            <p className="text-muted">Este expediente aún no tiene documentos cargados</p>
          </div>
        )}

        {expediente.historial && expediente.historial.length > 0 && (
          <div className="mt-4">
            <h6 className="fw-bold text-eco mb-3">Historial</h6>
            <div className="border-start border-3 border-eco ps-3">
              {expediente.historial.map((h, i) => (
                <div key={i} className="mb-3 position-relative">
                  <div className="position-absolute" style={{ left: '-21px', top: '4px' }}>
                    <div className="rounded-circle bg-eco" style={{ width: '10px', height: '10px' }} />
                  </div>
                  <div className="d-flex justify-content-between">
                    <strong className="small">{h.evento}</strong>
                    <small className="text-muted">{h.fecha}</small>
                  </div>
                  <small className="text-muted">{h.usuario}</small>
                </div>
              ))}
            </div>
          </div>
        )}
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" onClick={onClose}>Cerrar</CButton>
      </CModalFooter>
    </CModal>
  )
}

export default ExpedientesVisor
