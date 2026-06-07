import React from 'react'
import { CRow, CCol, CCard, CCardBody, CBadge, CProgress } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilBriefcase, cilCheckCircle, cilUser, cilMoney } from '@coreui/icons'
import { DEPARTAMENTOS_OFICIALES } from '../constants/estructuraConstants'

const EstadisticasTab = ({ estadisticas }) => {
  if (!estadisticas) return null

  const stats = [
    {
      label: 'Total Plazas',
      value: estadisticas.total,
      icon: cilBriefcase,
      color: 'eco',
      bg: 'bg-eco-soft',
    },
    {
      label: 'Vacantes',
      value: estadisticas.vacantes,
      icon: cilCheckCircle,
      color: 'success',
      bg: 'bg-success bg-opacity-10',
    },
    {
      label: 'Ocupadas',
      value: estadisticas.ocupadas,
      icon: cilUser,
      color: 'info',
      bg: 'bg-info bg-opacity-10',
    },
    {
      label: 'Presupuesto',
      value: `$${estadisticas.totalSalarioPresupuestado?.toLocaleString() || 0}`,
      icon: cilMoney,
      color: 'warning',
      bg: 'bg-warning bg-opacity-10',
    },
  ]

  return (
    <>
      <CRow className="mb-4 g-3">
        {stats.map((stat, i) => (
          <CCol xs={6} md={3} key={i}>
            <div className="eco-card p-3">
              <div className="d-flex align-items-center mb-2">
                <div className={`${stat.bg} rounded-circle p-2 me-2`}>
                  <CIcon icon={stat.icon} className={`text-${stat.color}`} size="sm" />
                </div>
                <div>
                  <h3 className="fw-bold text-eco mb-0" style={{ fontSize: '1.5rem' }}>{stat.value}</h3>
                  <small className="text-muted">{stat.label}</small>
                </div>
              </div>
            </div>
          </CCol>
        ))}
      </CRow>

      <CCard className="eco-card">
        <CCardBody>
          <h6 className="fw-bold text-eco mb-3">Plazas por Departamento</h6>
          <CRow className="g-3">
            {DEPARTAMENTOS_OFICIALES.map((depto) => {
              const total = estadisticas.porDepartamento?.[depto.id] || 0
              const pct = estadisticas.total > 0 ? Math.round((total / estadisticas.total) * 100) : 0
              return (
                <CCol xs={12} sm={6} md={4} lg={3} key={depto.id}>
                  <div className="p-3 rounded-3 bg-eco-soft border border-eco">
                    <div className="d-flex justify-content-between mb-2">
                      <strong className="small">{depto.nombre}</strong>
                      <CBadge color="primary" className="badge-eco">{total}</CBadge>
                    </div>
                    <CProgress
                      value={pct}
                      color="primary"
                      style={{ height: '6px', borderRadius: '3px' }}
                      className="mb-1"
                    />
                    <small className="text-muted">{pct}% del total</small>
                  </div>
                </CCol>
              )
            })}
          </CRow>
        </CCardBody>
      </CCard>
    </>
  )
}

export default EstadisticasTab
