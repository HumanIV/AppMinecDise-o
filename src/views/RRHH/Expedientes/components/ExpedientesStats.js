import React from 'react'
import { CRow, CCol, CProgress } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilFolder, cilCheckCircle, cilWarning, cilXCircle } from '@coreui/icons'

const ExpedientesStats = ({ expedientes, empleados }) => {
  const total = expedientes?.length || 0
  const completos = expedientes?.filter((e) => e.estadoExp === 'Completo').length || 0
  const enRevision = expedientes?.filter((e) => e.estadoExp === 'En Revisión').length || 0
  const incompletos = expedientes?.filter((e) => e.estadoExp === 'Incompleto').length || 0

  const stats = [
    { label: 'Total Expedientes', value: total, icon: cilFolder, color: 'eco' },
    { label: 'Completos', value: completos, icon: cilCheckCircle, color: 'success' },
    { label: 'En Revisión', value: enRevision, icon: cilWarning, color: 'warning' },
    { label: 'Incompletos', value: incompletos, icon: cilXCircle, color: 'danger' },
  ]

  return (
    <CRow className="mb-4 g-3">
      {stats.map((stat, i) => (
        <CCol xs={6} md={3} key={i}>
          <div className="eco-card p-3">
            <div className="d-flex align-items-center mb-2">
              <div className={`bg-${stat.color === 'eco' ? 'eco-soft' : `${stat.color}-subtle`} rounded-circle p-2 me-2`}>
                <CIcon icon={stat.icon} className={`text-${stat.color === 'eco' ? 'eco' : stat.color}`} size="sm" />
              </div>
              <div>
                <h3 className="fw-bold text-eco mb-0" style={{ fontSize: '1.5rem' }}>{stat.value}</h3>
                <small className="text-muted">{stat.label}</small>
              </div>
            </div>
            <CProgress
              className="mb-1"
              color={stat.color === 'eco' ? 'primary' : stat.color}
              value={total > 0 ? Math.round((stat.value / total) * 100) : 0}
              style={{ height: '4px' }}
            />
            <small className="text-muted" style={{ fontSize: '0.7rem' }}>
              {total > 0 ? `${Math.round((stat.value / total) * 100)}% del total` : 'Sin datos'}
            </small>
          </div>
        </CCol>
      ))}
    </CRow>
  )
}

export default ExpedientesStats
