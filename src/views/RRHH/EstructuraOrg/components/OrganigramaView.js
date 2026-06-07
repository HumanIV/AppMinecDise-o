import React from 'react'
import { CRow, CCol, CCard, CCardBody, CBadge, CButton } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPlus, cilUser, cilBriefcase } from '@coreui/icons'
import { DEPARTAMENTOS_OFICIALES } from '../constants/estructuraConstants'

const OrganigramaView = ({ plazas, onNewPlaza }) => {
  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <h5 className="fw-bold text-eco d-flex align-items-center mb-0">
          <CIcon icon={cilBriefcase} className="me-2" />
          Organigrama por Departamento
        </h5>
        <CButton color="success" size="sm" onClick={onNewPlaza}>
          <CIcon icon={cilPlus} className="me-1" />
          Nueva Plaza
        </CButton>
      </div>

      <CRow className="g-3">
        {DEPARTAMENTOS_OFICIALES.map((depto) => {
          const plazasDepto = plazas.filter((p) => p.departamento === depto.id)
          const ocupadas = plazasDepto.filter((p) => p.estado === 'ocupada').length
          const vacantes = plazasDepto.filter((p) => p.estado === 'vacante').length

          return (
            <CCol xs={12} md={6} xl={4} key={depto.id}>
              <CCard className="eco-card h-100">
                <CCardBody>
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <h6 className="fw-bold text-eco mb-0">{depto.nombre}</h6>
                      <small className="text-muted">Nivel {depto.nivel}</small>
                    </div>
                    <CBadge color="primary" className="badge-eco px-2 py-1">
                      {plazasDepto.length} plazas
                    </CBadge>
                  </div>

                  <div className="d-flex gap-2 mb-3">
                    <CBadge color="success" className="badge-eco">{ocupadas} ocupadas</CBadge>
                    <CBadge color="warning" className="badge-eco">{vacantes} vacantes</CBadge>
                  </div>

                  {plazasDepto.length === 0 ? (
                    <p className="text-muted text-center py-3 mb-0 small">Sin plazas definidas</p>
                  ) : (
                    <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                      {plazasDepto.map((p) => (
                        <div
                          key={p.id}
                          className="d-flex justify-content-between align-items-center py-2 border-bottom"
                        >
                          <div>
                            <div className="fw-semibold small">{p.cargo}</div>
                            <div className="text-muted small">{p.codigo}</div>
                            {p.empleadoNombre && (
                              <div className="small text-eco d-flex align-items-center gap-1">
                                <CIcon icon={cilUser} size="sm" /> {p.empleadoNombre}
                              </div>
                            )}
                          </div>
                          <CBadge
                            color={p.estado === 'ocupada' ? 'success' : 'warning'}
                            className="badge-eco"
                          >
                            {p.estado === 'ocupada' ? 'Ocupada' : 'Vacante'}
                          </CBadge>
                        </div>
                      ))}
                    </div>
                  )}
                </CCardBody>
              </CCard>
            </CCol>
          )
        })}
      </CRow>
    </>
  )
}

export default OrganigramaView
