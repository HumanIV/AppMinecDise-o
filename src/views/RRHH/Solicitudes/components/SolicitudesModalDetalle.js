import React from 'react'
import { CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter, CButton, CRow, CCol, CBadge, CListGroup, CListGroupItem } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilUser, cilCalendar, cilFile, cilClock, cilInbox, cilCheckCircle, cilX } from '@coreui/icons'
import RrhhBadgeEstado from '../../_shared/RrhhBadgeEstado'

const SolicitudesModalDetalle = ({ visible, onClose, solicitud }) => {
  if (!solicitud) return null

  const getPrioridadBadge = (prioridad) => {
    const map = { Baja: 'secondary', Media: 'info', Alta: 'warning', Urgente: 'danger' }
    return map[prioridad] || 'secondary'
  }

  return (
    <CModal visible={visible} onClose={onClose} size="lg" className="eco-modal">
      <CModalHeader closeButton>
        <CModalTitle className="fw-bold text-eco">
          <CIcon icon={cilFile} className="me-2" />
          Detalle de Solicitud
        </CModalTitle>
      </CModalHeader>
      <CModalBody className="px-4">
        <div className="d-flex gap-2 mb-4 flex-wrap">
          <RrhhBadgeEstado estado={solicitud.estado} />
          <CBadge color={getPrioridadBadge(solicitud.prioridad)} className="fw-medium px-2 py-1">{solicitud.prioridad}</CBadge>
          <CBadge color="primary" className="badge-eco px-2 py-1">{solicitud.tipo}</CBadge>
        </div>

        <CRow className="g-3 mb-4">
          <CCol md={6}>
            <small className="text-muted d-block">
              <CIcon icon={cilUser} className="me-1" size="sm" />Empleado
            </small>
            <p className="fw-bold text-eco mb-1">{solicitud.empleado}</p>
            <small className="text-muted">{solicitud.departamento}</small>
          </CCol>
          <CCol md={6}>
            <small className="text-muted d-block">
              <CIcon icon={cilCalendar} className="me-1" size="sm" />Fecha de Solicitud
            </small>
            <p className="fw-bold mb-1">{solicitud.fechaSolicitud || solicitud.fecha}</p>
          </CCol>
        </CRow>

        {solicitud.fechaInicio && solicitud.fechaFin && (
          <CRow className="g-3 mb-4">
            <CCol md={4}>
              <small className="text-muted d-block">Fecha Inicio</small>
              <p className="fw-semibold mb-0">{solicitud.fechaInicio}</p>
            </CCol>
            <CCol md={4}>
              <small className="text-muted d-block">Fecha Fin</small>
              <p className="fw-semibold mb-0">{solicitud.fechaFin}</p>
            </CCol>
            <CCol md={4}>
              <small className="text-muted d-block">
                <CIcon icon={cilClock} className="me-1" size="sm" />Días Solicitados
              </small>
              <p className="fw-semibold mb-0">{solicitud.diasSolicitados} días</p>
            </CCol>
          </CRow>
        )}

        <div className="mb-4">
          <small className="text-muted d-block mb-1">Descripción</small>
          <div className="p-3 bg-body-tertiary rounded">{solicitud.descripcion}</div>
        </div>

        {solicitud.motivo && (
          <div className="mb-4">
            <small className="text-muted d-block mb-1">Motivo</small>
            <div className="p-3 bg-body-tertiary rounded">{solicitud.motivo}</div>
          </div>
        )}

        {solicitud.comentarios && (
          <div className="mb-4">
            <small className="text-muted d-block mb-1">Comentarios de RRHH</small>
            <div className="p-3 bg-body-tertiary rounded border-start border-3 border-primary">{solicitud.comentarios}</div>
          </div>
        )}

        <div className="mb-4">
          <small className="text-muted d-block mb-2">Flujo de la Solicitud</small>
          <div className="border-start border-3 border-success ps-3">
            <div className="mb-2">
              <div className="d-flex align-items-center gap-2">
                <CIcon icon={cilFile} className="text-success" size="sm" />
                <strong className="small">Solicitud creada por RRHH</strong>
              </div>
              <small className="text-muted ms-4">{solicitud.fechaSolicitud || solicitud.fecha}</small>
            </div>
            <div className="mb-2">
              <div className="d-flex align-items-center gap-2">
                <CIcon icon={cilInbox} className="text-warning" size="sm" />
                <strong className="small">Enviada a Bandeja Administrativa</strong>
              </div>
              <small className="text-muted ms-4">Pendiente de revisión</small>
            </div>
            {solicitud.estado === 'Aprobada' && (
              <div className="mb-2">
                <div className="d-flex align-items-center gap-2">
                  <CIcon icon={cilCheckCircle} className="text-success" size="sm" />
                  <strong className="small">Aprobada por Gestión Administrativa</strong>
                </div>
                <small className="text-muted ms-4">{solicitud.fechaRespuesta || '—'}</small>
              </div>
            )}
            {solicitud.estado === 'Aprobada' && solicitud.tipo === 'Solicitud de Contratación' && (
              <div className="mb-2">
                <div className="d-flex align-items-center gap-2">
                  <CIcon icon={cilUser} className="text-eco" size="sm" />
                  <strong className="small">Empleado creado en el sistema</strong>
                </div>
                <small className="text-muted ms-4">Disponible en Empleados y Cuadrillas</small>
              </div>
            )}
            {solicitud.estado === 'Rechazada' && (
              <div className="mb-2">
                <div className="d-flex align-items-center gap-2">
                  <CIcon icon={cilX} className="text-danger" size="sm" />
                  <strong className="small">Rechazada por Gestión Administrativa</strong>
                </div>
                <small className="text-muted ms-4">{solicitud.fechaRespuesta || '—'}</small>
              </div>
            )}
            {solicitud.estado === 'En revisión' && (
              <div className="mb-2">
                <div className="d-flex align-items-center gap-2">
                  <CIcon icon={cilClock} className="text-info" size="sm" />
                  <strong className="small">En revisión por Gestión Administrativa</strong>
                </div>
              </div>
            )}
            {solicitud.estado === 'Pendiente' && (
              <div className="mb-2">
                <div className="d-flex align-items-center gap-2">
                  <CIcon icon={cilClock} className="text-warning" size="sm" />
                  <strong className="small">Esperando decisión de Bandeja Administrativa</strong>
                </div>
              </div>
            )}
          </div>
        </div>

        {solicitud.documentos && solicitud.documentos.length > 0 && (
          <div className="mb-3">
            <small className="text-muted d-block mb-2">Documentos Adjuntos</small>
            <CListGroup>
              {solicitud.documentos.map((doc, i) => (
                <CListGroupItem key={i} className="d-flex align-items-center">
                  <CIcon icon={cilFile} className="me-2 text-primary" size="sm" />
                  {doc}
                </CListGroupItem>
              ))}
            </CListGroup>
          </div>
        )}
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" onClick={onClose}>Cerrar</CButton>
      </CModalFooter>
    </CModal>
  )
}

export default SolicitudesModalDetalle
