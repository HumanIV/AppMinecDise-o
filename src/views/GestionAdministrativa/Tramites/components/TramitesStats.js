import React from 'react';
import { CRow, CCol } from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilTask, cilDescription, cilCheckCircle, cilWarning, cilClock } from '@coreui/icons';

const TramitesStats = ({ estadisticas }) => {
  const items = [
    { icon: cilTask, value: estadisticas.total || 0, label: 'Total Trámites', color: 'primary' },
    { icon: cilDescription, value: estadisticas.porTipo?.LICENCIA || 0, label: 'Licencias', color: 'info' },
    { icon: cilClock, value: estadisticas.pendientes || 0, label: 'Pendientes', color: 'warning' },
    { icon: cilCheckCircle, value: estadisticas.aprobados || 0, label: 'Aprobados', color: 'success' },
  ];

  return (
    <CRow className="g-3 mb-4">
      {items.map((item, idx) => (
        <CCol key={idx} xs={6} lg={3}>
          <div className="eco-card p-3 h-100 d-flex flex-column align-items-center justify-content-center text-center">
            <div className={`rounded-circle d-flex align-items-center justify-content-center mb-2 bg-${item.color} bg-opacity-10`} style={{ width: '48px', height: '48px' }}>
              <CIcon icon={item.icon} size="lg" className={`text-${item.color}`} />
            </div>
            <h3 className="mb-0 fw-bold">{item.value}</h3>
            <small className="text-muted fw-semibold">{item.label}</small>
          </div>
        </CCol>
      ))}
    </CRow>
  );
};

export default TramitesStats;
