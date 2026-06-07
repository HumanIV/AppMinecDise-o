import React from 'react';
import {
  CCard,
  CCardBody,
  CCardHeader,
  CRow,
  CCol,
  CProgress,
  CProgressBar,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CBadge,
  CWidgetStatsF,
  CButton
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import {
  cilCheckCircle,
  cilClock,
  cilChartLine,
  cilBuilding,
  cilWarning,
  cilCalendar,
  cilLocationPin,
  cilUser,
  cilCircle,    
} from '@coreui/icons';

const DashboardEstadisticasLicencias = ({ estadisticas, licencias, filtros }) => {
  // Datos para gráficos
  const datosTipos = [
    { tipo: 'operacion', cantidad: estadisticas.operacion || 0 },
    { tipo: 'construccion', cantidad: estadisticas.construccion || 0 },
    { tipo: 'modificacion', cantidad: estadisticas.modificacion || 0 },
    { tipo: 'renovacion', cantidad: estadisticas.renovacion || 0 },
    { tipo: 'ampliacion', cantidad: estadisticas.ampliacion || 0 }
  ];

  const datosEstados = [
    { estado: 'Pendientes', cantidad: estadisticas.pendientes || 0 },
    { estado: 'En revisión', cantidad: estadisticas.revision || 0 },
    { estado: 'Aprobadas', cantidad: estadisticas.aprobados || 0 },
    { estado: 'Rechazadas', cantidad: estadisticas.rechazados || 0 },
    { estado: 'Vencidas', cantidad: estadisticas.vencidos || 0 }
  ];

  // Top solicitantes
  const topSolicitantes = licencias.reduce((acc, p) => {
    const key = p.solicitante;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const top5Solicitantes = Object.entries(topSolicitantes)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // Licencias próximas a vencer (próximos 30 días)
  const hoy = new Date();
  const licenciasProximasVencer = licencias.filter(p => {
    if (!p.fechaVencimiento) return false;
    const fechaVencimiento = new Date(p.fechaVencimiento);
    const diasRestantes = Math.floor((fechaVencimiento - hoy) / (1000 * 60 * 60 * 24));
    return diasRestantes > 0 && diasRestantes <= 30;
  });

  return (
    <>
      {/* KPI Cards */}
      <CRow className="g-4 mb-4">
        <CCol xs={6} md={3}>
          <CWidgetStatsF
            className="stats-card-minec animate-fade-eco"
            icon={<CIcon icon={cilCircle} height={36} className="stats-icon-minec" />}
            title="Total Licencias"
            value={estadisticas.total || 0}
            color="primary"
            padding={true}
          />
        </CCol>
        <CCol xs={6} md={3}>
          <CWidgetStatsF
            className="stats-card-minec animate-fade-eco"
            icon={<CIcon icon={cilClock} height={36} className="stats-icon-minec" />}
            title="Pendientes"
            value={estadisticas.pendientes || 0}
            color="warning"
            padding={true}
          />
        </CCol>
        <CCol xs={6} md={3}>
          <CWidgetStatsF
            className="stats-card-minec animate-fade-eco"
            icon={<CIcon icon={cilWarning} height={36} className="stats-icon-minec" />}
            title="Próximas a vencer"
            value={licenciasProximasVencer.length}
            color="danger"
            padding={true}
          />
        </CCol>
        <CCol xs={6} md={3}>
          <CWidgetStatsF
            className="stats-card-minec animate-fade-eco"
            icon={<CIcon icon={cilCheckCircle} height={36} className="stats-icon-minec" />}
            title="Aprobadas"
            value={estadisticas.aprobados || 0}
            color="success"
            padding={true}
          />
        </CCol>
      </CRow>

      <CRow className="g-4">
        {/* Gráfico de Estados */}
        <CCol lg={6}>
          <CCard className="eco-card h-100">
            <CCardHeader className="eco-card-header">
              <h5 className="fw-bold mb-0 d-flex align-items-center text-inter">
                <CIcon icon={cilChartLine} className="me-2 text-eco" />
                Distribución por Estado
              </h5>
            </CCardHeader>
            <CCardBody className="p-4">
              <div className="mb-4">
                {datosEstados.map((item, index) => (
                  <div key={index} className="mb-3 animate-fade-eco" style={{ animationDelay: `${index * 100}ms` }}>
                    <div className="d-flex justify-content-between mb-1">
                      <span className="small text-inter fw-medium">{item.estado}</span>
                      <span className="fw-semibold text-inter fw-data">{item.cantidad}</span>
                    </div>
                    <CProgress className="mb-2">
                      <CProgressBar 
                        value={(item.cantidad / (estadisticas.total || 1)) * 100}
                        color={getColorEstado(item.estado)}
                        className="rounded-pill"
                        animated
                      />
                    </CProgress>
                  </div>
                ))}
              </div>
              <div className="text-center mt-4 pt-3 border-top border-eco-soft">
                <CBadge color="info" className="badge-eco px-3 py-2 fw-semibold">
                  <CIcon icon={cilCalendar} className="me-2" />
                  Tasa de aprobación: {estadisticas.total ? 
                    Math.round((estadisticas.aprobados / estadisticas.total) * 100) : 0}%
                </CBadge>
              </div>
            </CCardBody>
          </CCard>
        </CCol>

        {/* Top Solicitantes */}
        <CCol lg={6}>
          <CCard className="eco-card h-100">
            <CCardHeader className="eco-card-header">
              <h5 className="fw-bold mb-0 d-flex align-items-center text-inter">
                <CIcon icon={cilBuilding} className="me-2 text-nature" />
                Principales Solicitantes
              </h5>
            </CCardHeader>
            <CCardBody className="p-4">
              <CTable hover responsive className="align-middle table-minec">
                <CTableHead>
                  <CTableRow>
                    <CTableHeaderCell className="text-inter fw-semibold">Solicitante</CTableHeaderCell>
                    <CTableHeaderCell className="text-end text-inter fw-semibold">Licencias</CTableHeaderCell>
                    <CTableHeaderCell className="text-end text-inter fw-semibold">%</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {top5Solicitantes.map(([solicitante, cantidad], index) => (
                    <CTableRow key={index} className="animate-fade-eco" style={{ animationDelay: `${index * 100}ms` }}>
                      <CTableDataCell>
                        <div className="d-flex align-items-center">
                          <div className="bg-eco-soft rounded-circle p-2 me-3">
                            <CIcon icon={cilBuilding} className="text-eco" />
                          </div>
                          <div>
                            <div className="fw-semibold text-inter">{solicitante.substring(0, 25)}...</div>
                            <small className="text-minec-muted text-inter">
                              {licencias.find(p => p.solicitante === solicitante)?.ruc || 'Sin RUC'}
                            </small>
                          </div>
                        </div>
                      </CTableDataCell>
                      <CTableDataCell className="text-end fw-bold text-inter fw-data">{cantidad}</CTableDataCell>
                      <CTableDataCell className="text-end">
                        <CBadge color="primary" className="badge-eco">
                          {((cantidad / (estadisticas.total || 1)) * 100).toFixed(1)}%
                        </CBadge>
                      </CTableDataCell>
                    </CTableRow>
                  ))}
                </CTableBody>
              </CTable>
              <div className="text-center mt-3 pt-3 border-top border-eco-soft">
                <CBadge color="success" className="badge-nature px-3 py-2 fw-semibold">
                  <CIcon icon={cilUser} className="me-2" />
                  {Object.keys(topSolicitantes).length} solicitantes únicos
                </CBadge>
              </div>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Tabla de Tipos de Licencias */}
      <CCard className="eco-card mt-4">
        <CCardHeader className="eco-card-header">
          <h5 className="fw-bold mb-0 text-inter">
            <span className="text-eco">📊</span> Análisis por Tipo de Licencia
          </h5>
        </CCardHeader>
        <CCardBody className="p-4">
          <CRow className="g-4">
            {datosTipos.map((item, index) => (
              <CCol xs={6} md={4} lg={3} key={index}>
                <div className="stats-card-minec p-3 text-center h-100 animate-fade-eco" 
                     style={{ animationDelay: `${index * 150}ms` }}>
                  <div className={`bg-${getTipoColor(item.tipo)} bg-opacity-10 rounded-circle p-3 d-inline-block mb-3 animate-pulse-eco`}>
                    <span className="fs-4">{getTipoIcon(item.tipo)}</span>
                  </div>
                  <h6 className="fw-bold mb-2 text-inter">{getTipoLabel(item.tipo)}</h6>
                  <div className="fw-bold display-6 mb-2 text-eco" style={{ color: '#2E7D32' }}>
                    {item.cantidad}
                  </div>
                  <small className="text-minec-muted text-inter fw-info">
                    {estadisticas.total ? 
                      ((item.cantidad / estadisticas.total) * 100).toFixed(1) : 0}% del total
                  </small>
                </div>
              </CCol>
            ))}
          </CRow>
        </CCardBody>
      </CCard>

      {/* Licencias próximas a vencer */}
      {licenciasProximasVencer.length > 0 && (
        <CCard className="eco-card mt-4 border-danger border-opacity-25">
          <CCardHeader className="eco-card-header bg-danger bg-opacity-10">
            <h5 className="fw-bold mb-0 text-inter text-danger">
              <span className="me-2">⚠️</span> Licencias Próximas a Vencer (30 días)
            </h5>
          </CCardHeader>
          <CCardBody className="p-4">
            <CTable hover responsive className="table-minec">
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell className="text-inter fw-semibold">ID Licencia</CTableHeaderCell>
                  <CTableHeaderCell className="text-inter fw-semibold">Solicitante</CTableHeaderCell>
                  <CTableHeaderCell className="text-inter fw-semibold">Tipo</CTableHeaderCell>
                  <CTableHeaderCell className="text-inter fw-semibold">Fecha Vencimiento</CTableHeaderCell>
                  <CTableHeaderCell className="text-inter fw-semibold">Días Restantes</CTableHeaderCell>
                  <CTableHeaderCell className="text-inter fw-semibold">Acciones</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {licenciasProximasVencer.slice(0, 5).map((licencia, index) => {
                  const fechaVencimiento = new Date(licencia.fechaVencimiento);
                  const diasRestantes = Math.floor((fechaVencimiento - hoy) / (1000 * 60 * 60 * 24));
                  
                  return (
                    <CTableRow key={index} className="animate-fade-eco" style={{ animationDelay: `${index * 100}ms` }}>
                      <CTableDataCell className="fw-bold text-inter fw-data">{licencia.id}</CTableDataCell>
                      <CTableDataCell className="text-inter">{licencia.solicitante}</CTableDataCell>
                      <CTableDataCell>
                        <CBadge color={getTipoColor(licencia.tipo)} className="badge-eco">
                          {getTipoLabel(licencia.tipo)}
                        </CBadge>
                      </CTableDataCell>
                      <CTableDataCell className="text-inter">
                        {fechaVencimiento.toLocaleDateString('es-VE')}
                      </CTableDataCell>
                      <CTableDataCell>
                        <CBadge color={diasRestantes <= 7 ? 'danger' : 'warning'} 
                                className={diasRestantes <= 7 ? '' : 'bg-warning bg-opacity-10 text-warning border border-warning border-opacity-25'}>
                          {diasRestantes} días
                        </CBadge>
                      </CTableDataCell>
                      <CTableDataCell>
                        <CButton size="sm" color="outline-primary" className="btn-minec-outline">
                          Renovar
                        </CButton>
                      </CTableDataCell>
                    </CTableRow>
                  );
                })}
              </CTableBody>
            </CTable>
            {licenciasProximasVencer.length > 5 && (
              <div className="text-center mt-3 pt-3 border-top border-danger border-opacity-25">
                <span className="text-minec-muted text-inter fw-info">
                  Y {licenciasProximasVencer.length - 5} licencias más próximas a vencer...
                </span>
              </div>
            )}
          </CCardBody>
        </CCard>
      )}
    </>
  );
};

// Funciones auxiliares
const getColorEstado = (estado) => {
  const colores = {
    'Pendientes': 'warning',
    'En revisión': 'info',
    'Aprobadas': 'success',
    'Rechazadas': 'danger',
    'Vencidas': 'secondary'
  };
  return colores[estado] || 'secondary';
};

const getTipoIcon = (tipo) => {
  const iconos = {
    operacion: '⚙️',
    construccion: '🏗️',
    modificacion: '🔧',
    renovacion: '🔄',
    ampliacion: '📈'
  };
  return iconos[tipo] || '📄';
};

const getTipoColor = (tipo) => {
  const colores = {
    operacion: 'primary',
    construccion: 'warning',
    modificacion: 'info',
    renovacion: 'success',
    ampliacion: 'secondary'
  };
  return colores[tipo] || 'primary';
};

const getTipoLabel = (tipo) => {
  const labels = {
    operacion: 'Operación',
    construccion: 'Construcción',
    modificacion: 'Modificación',
    renovacion: 'Renovación',
    ampliacion: 'Ampliación'
  };
  return labels[tipo] || tipo;
};

export default DashboardEstadisticasLicencias;