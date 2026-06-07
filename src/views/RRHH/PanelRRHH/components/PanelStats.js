import React from 'react'
import { CRow, CCol } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPeople, cilCalendar, cilGroup, cilInbox } from '@coreui/icons'

const PanelStats = ({ stats }) => {
  const { empleadosActivos = 0, permisosPendientes = 0, cuadrillasActivas = 0, solicitudesMes = 0 } = stats || {}

  const cards = [
    {
      label: 'Empleados Activos',
      value: empleadosActivos,
      icon: cilPeople,
      color: 'eco',
      bg: 'bg-eco-soft',
      sub: 'Total en nómina',
    },
    {
      label: 'Permisos Pendientes',
      value: permisosPendientes,
      icon: cilCalendar,
      color: 'warning',
      bg: 'bg-warning bg-opacity-10',
      sub: 'Por aprobar',
    },
    {
      label: 'Cuadrillas Activas',
      value: cuadrillasActivas,
      icon: cilGroup,
      color: 'success',
      bg: 'bg-success bg-opacity-10',
      sub: 'Equipos de campo',
    },
    {
      label: 'Solicitudes del Mes',
      value: solicitudesMes,
      icon: cilInbox,
      color: 'info',
      bg: 'bg-info bg-opacity-10',
      sub: 'Este mes',
    },
  ]

  return (
    <CRow className="mb-4 g-3">
      {cards.map((card, i) => (
        <CCol xs={6} md={3} key={i}>
          <div className="eco-card p-3">
            <div className="d-flex align-items-center mb-2">
              <div className={`${card.bg} rounded-circle p-2 me-2`}>
                <CIcon icon={card.icon} className={`text-${card.color}`} size="sm" />
              </div>
              <div>
                <h3 className="fw-bold text-eco mb-0" style={{ fontSize: '1.5rem' }}>{card.value}</h3>
                <small className="text-muted">{card.label}</small>
              </div>
            </div>
            <small className="text-muted">{card.sub}</small>
          </div>
        </CCol>
      ))}
    </CRow>
  )
}

export default PanelStats
