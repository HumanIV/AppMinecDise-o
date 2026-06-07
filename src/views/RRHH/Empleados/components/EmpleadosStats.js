import React from 'react'
import { CRow, CCol, CProgress } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilUser, cilCheckCircle, cilClock, cilChart } from '@coreui/icons'

const EmpleadosStats = ({ estadisticas }) => {
  const { total = 0, activos = 0, vacaciones = 0, promedioRendimiento = 0 } = estadisticas || {}

  const stats = [
    {
      label: 'Total Empleados',
      value: total,
      icon: cilUser,
      color: 'eco',
      progressValue: 100,
      progressLabel: 'Registros totales',
      progressPercent: '100%',
    },
    {
      label: 'Activos',
      value: activos,
      icon: cilCheckCircle,
      color: 'success',
      progressValue: total > 0 ? Math.round((activos / total) * 100) : 0,
      progressLabel: 'Disponibles',
      progressPercent: total > 0 ? `${Math.round((activos / total) * 100)}%` : '0%',
    },
    {
      label: 'Vacaciones',
      value: vacaciones,
      icon: cilClock,
      color: 'warning',
      progressValue: total > 0 ? Math.round((vacaciones / total) * 100) : 0,
      progressLabel: 'Fuera de oficina',
      progressPercent: total > 0 ? `${Math.round((vacaciones / total) * 100)}%` : '0%',
    },
    {
      label: 'Rendimiento Prom.',
      value: `${Math.round(promedioRendimiento)}%`,
      icon: cilChart,
      color: 'info',
      progressValue: promedioRendimiento,
      progressLabel: 'Evaluación general',
      progressPercent: `${Math.round(promedioRendimiento)}%`,
    },
  ]

  return (
    <CRow className="mb-4 g-3">
      {stats.map((stat, i) => (
        <CCol xs={6} md={3} key={i}>
          <div className="eco-card p-3">
            <div className="d-flex align-items-center mb-2">
              <div className={`bg-${stat.color === 'eco' ? 'eco-soft' : `${stat.color}`} ${stat.color !== 'eco' ? 'bg-opacity-10' : ''} rounded-circle p-2 me-2`}>
                <CIcon icon={stat.icon} className={`text-${stat.color === 'eco' ? 'eco' : stat.color}`} size="sm" />
              </div>
              <div>
                <h3 className="fw-bold text-eco mb-0" style={{ fontSize: '1.5rem' }}>{stat.value}</h3>
                <small className="text-muted">{stat.label}</small>
              </div>
            </div>
            <CProgress className="mb-1" color={stat.color === 'eco' ? 'primary' : stat.color} value={stat.progressValue} style={{ height: '4px' }} />
            <small className="text-muted d-flex justify-content-between" style={{ fontSize: '0.7rem' }}>
              <span>{stat.progressLabel}</span>
              <span className="fw-semibold">{stat.progressPercent}</span>
            </small>
          </div>
        </CCol>
      ))}
    </CRow>
  )
}

export default EmpleadosStats
