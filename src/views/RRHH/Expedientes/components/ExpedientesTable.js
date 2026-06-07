import React from 'react'
import { CCard, CCardBody, CTable, CTableHead, CTableRow, CTableHeaderCell, CTableBody, CTableDataCell, CButton, CButtonGroup, CBadge, CProgress, CAvatar, CTooltip, CFormCheck } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilZoom, cilCloudUpload, cilTrash, cilFolder } from '@coreui/icons'
import RrhhBadgeEstado from '../../_shared/RrhhBadgeEstado'

const ExpedientesTable = ({
  data,
  empleados,
  selectedIds,
  onSelectAll,
  onSelectItem,
  onView,
  onUpload,
  onDelete,
}) => {
  const getEmpleado = (empleadoId) => empleados.find((e) => e.id === empleadoId)

  if (data.length === 0) return null

  return (
    <CCard className="eco-card">
      <CCardBody className="p-0">
        <CTable hover responsive align="middle" className="table-minec mb-0">
          <CTableHead>
            <CTableRow style={{ background: 'linear-gradient(135deg, var(--eco-50), var(--eco-100))' }}>
              <CTableHeaderCell className="text-eco fw-semibold ps-4" style={{ width: '40px' }}>
                <CFormCheck
                  checked={selectedIds.length === data.length && data.length > 0}
                  onChange={onSelectAll}
                />
              </CTableHeaderCell>
              <CTableHeaderCell className="text-eco fw-semibold">Empleado</CTableHeaderCell>
              <CTableHeaderCell className="text-eco fw-semibold">Departamento</CTableHeaderCell>
              <CTableHeaderCell className="text-eco fw-semibold">Documentos</CTableHeaderCell>
              <CTableHeaderCell className="text-eco fw-semibold">Completado</CTableHeaderCell>
              <CTableHeaderCell className="text-eco fw-semibold">Estado</CTableHeaderCell>
              <CTableHeaderCell className="text-eco fw-semibold">Últ. Actualización</CTableHeaderCell>
              <CTableHeaderCell className="text-eco fw-semibold text-end pe-4">Acciones</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {data.map((item) => {
              const emp = getEmpleado(item.empleadoId)
              return (
                <CTableRow key={item.id} className="hover-lift">
                  <CTableDataCell className="ps-4">
                    <CFormCheck
                      checked={selectedIds.includes(item.id)}
                      onChange={() => onSelectItem(item.id)}
                    />
                  </CTableDataCell>

                  <CTableDataCell>
                    <div className="d-flex align-items-center">
                      <CAvatar size="md" src={emp?.foto} color="primary" textColor="white" className="me-3">
                        {emp?.nombre?.charAt(0) || '?'}
                      </CAvatar>
                      <div>
                        <div className="fw-semibold text-eco">{emp?.nombre || 'Sin empleado'}</div>
                        <div className="small text-muted">{emp?.cargo}</div>
                      </div>
                    </div>
                  </CTableDataCell>

                  <CTableDataCell>
                    <CBadge color="primary" className="badge-eco">{emp?.departamento || 'N/A'}</CBadge>
                  </CTableDataCell>

                  <CTableDataCell>
                    <div className="d-flex align-items-center gap-1">
                      <CIcon icon={cilFolder} className="text-muted" size="sm" />
                      <span className="fw-medium">{item.documentos?.length || 0}</span>
                    </div>
                  </CTableDataCell>

                  <CTableDataCell>
                    <div className="d-flex align-items-center">
                      <div className="flex-grow-1 me-2">
                        <CProgress
                          value={item.porcentajeCompletado || 0}
                          color={item.porcentajeCompletado >= 80 ? 'success' : item.porcentajeCompletado >= 50 ? 'warning' : 'danger'}
                          style={{ height: '6px', borderRadius: '3px' }}
                        />
                      </div>
                      <span className="fw-semibold small">{item.porcentajeCompletado || 0}%</span>
                    </div>
                  </CTableDataCell>

                  <CTableDataCell>
                    <RrhhBadgeEstado estado={item.estadoExp} />
                  </CTableDataCell>

                  <CTableDataCell>
                    <div className="fw-medium">{item.ultimaActualizacion}</div>
                  </CTableDataCell>

                  <CTableDataCell className="text-end pe-4">
                    <CButtonGroup size="sm">
                      <CTooltip content="Ver expediente">
                        <CButton color="outline-primary" onClick={() => onView(item)} className="btn-icon-minec">
                          <CIcon icon={cilZoom} />
                        </CButton>
                      </CTooltip>
                      <CTooltip content="Subir documento">
                        <CButton color="outline-success" onClick={() => onUpload(item)} className="btn-icon-minec">
                          <CIcon icon={cilCloudUpload} />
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
              )
            })}
          </CTableBody>
        </CTable>
      </CCardBody>
    </CCard>
  )
}

export default ExpedientesTable
