import React from 'react'
import { CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter, CButton, CRow, CCol, CBadge, CProgress, CAvatar } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilUser, cilEnvelopeOpen, cilPhone, cilCalendar, cilBriefcase } from '@coreui/icons'
import RrhhBadgeEstado from '../../_shared/RrhhBadgeEstado'

const EmpleadosModalDetalle = ({ visible, onClose, empleado, onEdit }) => {
  if (!empleado) return null

  const getPrioridadColor = (rendimiento) => {
    if (rendimiento >= 90) return 'success'
    if (rendimiento >= 80) return 'warning'
    return 'danger'
  }

  return (
    <CModal visible={visible} onClose={onClose} size="lg" className="eco-modal">
      <CModalHeader closeButton>
        <CModalTitle className="fw-bold text-eco d-flex align-items-center">
          <CIcon icon={cilUser} className="me-2" />
          Detalles del Empleado
        </CModalTitle>
      </CModalHeader>
      <CModalBody>
        <CRow className="mb-4">
          <CCol md={4} className="text-center">
            <CAvatar size="xxl" src={empleado.foto} color="primary" textColor="white" className="mb-3" style={{ fontSize: '2.5rem' }}>
              {empleado.nombre?.charAt(0) || '?'}
            </CAvatar>
            <h4 className="text-eco mb-2">{empleado.nombre}</h4>
            <RrhhBadgeEstado estado={empleado.estado} />
          </CCol>
          <CCol md={8}>
            <CRow className="mb-3">
              <CCol xs={6}>
                <small className="text-muted d-block">
                  <CIcon icon={cilBriefcase} className="me-1" size="sm" />Cargo
                </small>
                <p className="fw-bold text-eco mb-0">{empleado.cargo}</p>
              </CCol>
              <CCol xs={6}>
                <small className="text-muted d-block">Departamento</small>
                <p className="fw-bold text-eco mb-0">{empleado.departamento}</p>
              </CCol>
            </CRow>
            <CRow className="mb-3">
              <CCol xs={6}>
                <small className="text-muted d-block">
                  <CIcon icon={cilEnvelopeOpen} className="me-1" size="sm" />Email
                </small>
                <p className="mb-0">{empleado.email}</p>
              </CCol>
              <CCol xs={6}>
                <small className="text-muted d-block">
                  <CIcon icon={cilPhone} className="me-1" size="sm" />Teléfono
                </small>
                <p className="mb-0">{empleado.telefono}</p>
              </CCol>
            </CRow>
            <CRow className="mb-3">
              <CCol xs={12}>
                <small className="text-muted d-block">
                  <CIcon icon={cilCalendar} className="me-1" size="sm" />Fecha de Ingreso
                </small>
                <p className="fw-bold text-eco mb-0">{empleado.ingreso}</p>
              </CCol>
            </CRow>

            {empleado.skills && empleado.skills.length > 0 && (
              <div className="mb-3">
                <small className="text-muted d-block mb-2">Habilidades</small>
                <div>
                  {empleado.skills.map((skill, idx) => (
                    <CBadge key={idx} color="secondary" className="me-2 mb-1 badge-eco">{skill}</CBadge>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4">
              <small className="text-muted d-block mb-2">Rendimiento</small>
              <div className="d-flex align-items-center">
                <div className="flex-grow-1 me-3">
                  <CProgress
                    value={empleado.rendimiento}
                    color={getPrioridadColor(empleado.rendimiento)}
                    style={{ height: '8px', borderRadius: '4px' }}
                  />
                </div>
                <h4 className="mb-0 text-eco">{empleado.rendimiento}%</h4>
              </div>
              <small className="text-muted mt-1 d-block">Última evaluación: {empleado.ultimaEvaluacion}</small>
            </div>
          </CCol>
        </CRow>
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" onClick={onClose}>Cerrar</CButton>
        <CButton color="primary" onClick={() => { onEdit(empleado); onClose(); }}>Editar Empleado</CButton>
      </CModalFooter>
    </CModal>
  )
}

export default EmpleadosModalDetalle
