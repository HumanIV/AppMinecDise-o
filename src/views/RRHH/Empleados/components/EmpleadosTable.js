import React from 'react'
import { CCard, CCardBody, CTable, CTableHead, CTableRow, CTableHeaderCell, CTableBody, CTableDataCell, CButton, CButtonGroup, CBadge, CProgress, CAvatar, CTooltip } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilZoom, cilPencil, cilTrash, cilEnvelopeOpen } from '@coreui/icons'
import RrhhBadgeEstado from '../../_shared/RrhhBadgeEstado'

const EmpleadosTable = ({ data, onView, onEdit, onDelete }) => {
  const getPrioridadColor = (rendimiento) => {
    if (rendimiento >= 90) return 'success'
    if (rendimiento >= 80) return 'warning'
    return 'danger'
  }

  if (data.length === 0) return null

  return (
    <CCard className="eco-card">
      <CCardBody className="p-0">
        <CTable hover responsive align="middle" className="table-minec mb-0">
          <CTableHead>
            <CTableRow style={{ background: 'linear-gradient(135deg, var(--eco-50), var(--eco-100))' }}>
              <CTableHeaderCell className="text-eco fw-semibold ps-4">Empleado</CTableHeaderCell>
              <CTableHeaderCell className="text-eco fw-semibold">Cargo</CTableHeaderCell>
              <CTableHeaderCell className="text-eco fw-semibold">Departamento</CTableHeaderCell>
              <CTableHeaderCell className="text-eco fw-semibold">Estado</CTableHeaderCell>
              <CTableHeaderCell className="text-eco fw-semibold">Cuadrilla</CTableHeaderCell>
              <CTableHeaderCell className="text-eco fw-semibold">Rendimiento</CTableHeaderCell>
              <CTableHeaderCell className="text-eco fw-semibold">Ingreso</CTableHeaderCell>
              <CTableHeaderCell className="text-eco fw-semibold text-end pe-4">Acciones</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {data.map((item) => (
              <CTableRow key={item.id} className="hover-lift">
                <CTableDataCell className="ps-4">
                  <div className="d-flex align-items-center">
                    <CAvatar size="md" src={item.foto} color="primary" textColor="white" className="me-3">
                      {item.nombre?.charAt(0) || '?'}
                    </CAvatar>
                    <div>
                      <div className="fw-semibold text-eco">{item.nombre}</div>
                      <div className="small text-muted d-flex align-items-center">
                        <CIcon icon={cilEnvelopeOpen} className="me-1" size="sm" />
                        {item.email}
                      </div>
                    </div>
                  </div>
                </CTableDataCell>

                <CTableDataCell>
                  <div className="fw-medium">{item.cargo}</div>
                  <small className="text-muted">{item.contratacion}</small>
                </CTableDataCell>

                <CTableDataCell>
                  <CBadge color="primary" className="badge-eco mb-1">{item.departamento}</CBadge>
                  <div className="small text-muted">{item.ubicacion}</div>
                </CTableDataCell>

                <CTableDataCell>
                  <RrhhBadgeEstado estado={item.estado} />
                  <div className="small text-muted mt-1">Edad: {item.edad} años</div>
                </CTableDataCell>

                <CTableDataCell>
                  {item.cuadrillaId ? (
                    <CBadge color="success" className="fw-medium">{item.cuadrillaNombre}</CBadge>
                  ) : (
                    <span className="small text-muted">Sin asignar</span>
                  )}
                </CTableDataCell>

                <CTableDataCell>
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 me-2">
                      <CProgress
                        value={item.rendimiento}
                        color={getPrioridadColor(item.rendimiento)}
                        style={{ height: '6px', borderRadius: '3px' }}
                      />
                    </div>
                    <span className="fw-semibold small">{item.rendimiento}%</span>
                  </div>
                  <small className="text-muted" style={{ fontSize: '0.65rem' }}>{item.ultimaEvaluacion}</small>
                </CTableDataCell>

                <CTableDataCell>
                  <div className="fw-medium">{item.ingreso}</div>
                  <small className="text-muted">
                    {Math.floor((new Date() - new Date(item.ingreso)) / (1000 * 60 * 60 * 24 * 365))} años
                  </small>
                </CTableDataCell>

                <CTableDataCell className="text-end pe-4">
                  <CButtonGroup size="sm">
                    <CTooltip content="Ver detalles">
                      <CButton color="outline-primary" onClick={() => onView(item)} className="btn-icon-minec">
                        <CIcon icon={cilZoom} />
                      </CButton>
                    </CTooltip>
                    <CTooltip content="Editar">
                      <CButton color="outline-warning" onClick={() => onEdit(item)} className="btn-icon-minec">
                        <CIcon icon={cilPencil} />
                      </CButton>
                    </CTooltip>
                    <CTooltip content="Eliminar">
                      <CButton color="outline-danger" onClick={() => onDelete(item)} className="btn-icon-minec">
                        <CIcon icon={cilTrash} />
                      </CButton>
                    </CTooltip>
                  </CButtonGroup>
                </CTableDataCell>
              </CTableRow>
            ))}
          </CTableBody>
        </CTable>
      </CCardBody>
    </CCard>
  )
}

export default EmpleadosTable
