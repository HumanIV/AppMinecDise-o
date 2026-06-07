import React from 'react'
import { CRow, CCol, CProgress } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilListRich, cilClock, cilCheckCircle, cilXCircle } from '@coreui/icons'

const SolicitudesStats = ({ estadisticas }) => {
  const { total = 0, pendientes = 0, aprobadas = 0, rechazadas = 0 } = estadisticas || {}

  const stats = [
    { label: 'Total Solicitudes', value: total, icon: cilListRich, color: 'eco' },
    { label: 'Pendientes', value: pendientes, icon: cilClock, color: 'warning' },
    { label: 'Aprobadas', value: aprobadas, icon: cilCheckCircle, color: 'success' },
    { label: 'Rechazadas', value: rechazadas, icon: cilXCircle, color: 'danger' },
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

export default SolicitudesStats
