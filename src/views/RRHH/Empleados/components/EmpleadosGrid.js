import React from 'react'
import { CRow, CCol, CCard, CCardBody, CBadge, CProgress, CAvatar, CButton } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPencil, cilTrash, cilZoom, cilLocationPin, cilBriefcase } from '@coreui/icons'
import RrhhBadgeEstado from '../../_shared/RrhhBadgeEstado'

const EmpleadosGrid = ({ data, onView, onEdit, onDelete }) => {
  const getPrioridadColor = (rendimiento) => {
    if (rendimiento >= 90) return 'success'
    if (rendimiento >= 80) return 'warning'
    return 'danger'
  }

  if (data.length === 0) return null

  return (
    <CRow className="g-3">
      {data.map((item) => (
        <CCol xs={12} sm={6} md={4} lg={3} key={item.id}>
          <CCard className="eco-card h-100">
            <CCardBody>
              <div className="text-center mb-3">
                <CAvatar size="lg" src={item.foto} color="primary" textColor="white" className="mb-2">
                  {item.nombre?.charAt(0) || '?'}
                </CAvatar>
                <h6 className="fw-bold text-eco mb-1">{item.nombre}</h6>
                <small className="text-muted">{item.email}</small>
              </div>

              <div className="mb-2">
                <CBadge color="primary" className="badge-eco">{item.departamento}</CBadge>
              </div>

              <div className="small mb-2">
                <CIcon icon={cilBriefcase} className="me-1 text-muted" size="sm" />
                {item.cargo}
              </div>

              <div className="small mb-2">
                <CIcon icon={cilLocationPin} className="me-1 text-muted" size="sm" />
                {item.ubicacion}
              </div>

              <div className="mb-3">
                <RrhhBadgeEstado estado={item.estado} />
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <small className="text-muted">Rendimiento</small>
                  <small className="fw-semibold">{item.rendimiento}%</small>
                </div>
                <CProgress
                  value={item.rendimiento}
                  color={getPrioridadColor(item.rendimiento)}
                  style={{ height: '4px' }}
                />
              </div>

              <div className="d-flex gap-2">
                <CButton color="outline-primary" size="sm" className="flex-grow-1" onClick={() => onView(item)}>
                  <CIcon icon={cilZoom} className="me-1" /> Ver
                </CButton>
                <CButton color="outline-warning" size="sm" onClick={() => onEdit(item)}>
                  <CIcon icon={cilPencil} />
                </CButton>
                <CButton color="outline-danger" size="sm" onClick={() => onDelete(item)}>
                  <CIcon icon={cilTrash} />
                </CButton>
              </div>
            </CCardBody>
          </CCard>
        </CCol>
      ))}
    </CRow>
  )
}

export default EmpleadosGrid
