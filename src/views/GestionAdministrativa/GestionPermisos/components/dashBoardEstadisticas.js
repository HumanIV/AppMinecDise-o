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

const DashboardEstadisticasPermisos = ({ estadisticas, permisos, filtros }) => {
  // Datos para gráficos
  const datosTipos = [
    { tipo: 'forestal', cantidad: estadisticas.forestal || 0 },
    { tipo: 'hidrico', cantidad: estadisticas.hidrico || 0 },
    { tipo: 'residuos', cantidad: estadisticas.residuos || 0 },
    { tipo: 'emisiones', cantidad: estadisticas.emisiones || 0 },
    { tipo: 'construccion', cantidad: estadisticas.construccion || 0 }
  ];

  const datosEstados = [
    { estado: 'Pendientes', cantidad: estadisticas.pendientes || 0 },
    { estado: 'En revisión', cantidad: estadisticas.revision || 0 },
    { estado: 'Aprobados', cantidad: estadisticas.aprobados || 0 },
    { estado: 'Rechazados', cantidad: estadisticas.rechazados || 0 },
    { estado: 'Vencidos', cantidad: estadisticas.vencidos || 0 }
  ];

  // Top solicitantes
  const topSolicitantes = permisos.reduce((acc, p) => {
    const key = p.solicitante;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const top5Solicitantes = Object.entries(topSolicitantes)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // Permisos próximos a vencer (próximos 30 días)
  const hoy = new Date();
  const permisosProximosVencer = permisos.filter(p => {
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
            className="mb-3"
            icon={<CIcon icon={cilCircle} height={36} />}
            title="Total Permisos"
            value={estadisticas.total || 0}
            color="primary"
          />
        </CCol>
        <CCol xs={6} md={3}>
          <CWidgetStatsF
            className="mb-3"
            icon={<CIcon icon={cilClock} height={36} />}
            title="Pendientes"
            value={estadisticas.pendientes || 0}
            color="warning"
          />
        </CCol>
        <CCol xs={6} md={3}>
          <CWidgetStatsF
            className="mb-3"
            icon={<CIcon icon={cilWarning} height={36} />}
            title="Próximos a vencer"
            value={permisosProximosVencer.length}
            color="danger"
          />
        </CCol>
        <CCol xs={6} md={3}>
          <CWidgetStatsF
            className="mb-3"
            icon={<CIcon icon={cilCheckCircle} height={36} />}
            title="Aprobados"
            value={estadisticas.aprobados || 0}
            color="success"
          />
        </CCol>
      </CRow>

      <CRow className="g-4">
        {/* Gráfico de Estados */}
        <CCol lg={6}>
          <CCard className="border-0 shadow-sm h-100">
            <CCardHeader className="bg-white border-bottom-0">
              <h5 className="fw-bold mb-0 d-flex align-items-center">
                <CIcon icon={cilChartLine} className="me-2 text-primary" />
                Distribución por Estado
              </h5>
            </CCardHeader>
            <CCardBody>
              <div className="mb-4">
                {datosEstados.map((item, index) => (
                  <div key={index} className="mb-3">
                    <div className="d-flex justify-content-between mb-1">
                      <span className="small">{item.estado}</span>
                      <span className="fw-semibold">{item.cantidad}</span>
                    </div>
                    <CProgress className="mb-2">
                      <CProgressBar 
                        value={(item.cantidad / (estadisticas.total || 1)) * 100}
                        color={getColorEstado(item.estado)}
                      />
                    </CProgress>
                  </div>
                ))}
              </div>
              <div className="text-center">
                <CBadge color="info">
                  <CIcon icon={cilCalendar} className="me-1" />
                  Tasa de aprobación: {estadisticas.total ? 
                    Math.round((estadisticas.aprobados / estadisticas.total) * 100) : 0}%
                </CBadge>
              </div>
            </CCardBody>
          </CCard>
        </CCol>

        {/* Top Solicitantes */}
        <CCol lg={6}>
          <CCard className="border-0 shadow-sm h-100">
            <CCardHeader className="bg-white border-bottom-0">
              <h5 className="fw-bold mb-0 d-flex align-items-center">
                <CIcon icon={cilBuilding} className="me-2 text-success" />
                Principales Solicitantes
              </h5>
            </CCardHeader>
            <CCardBody>
              <CTable hover responsive className="align-middle">
                <CTableHead>
                  <CTableRow>
                    <CTableHeaderCell>Solicitante</CTableHeaderCell>
                    <CTableHeaderCell className="text-end">Permisos</CTableHeaderCell>
                    <CTableHeaderCell className="text-end">%</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {top5Solicitantes.map(([solicitante, cantidad], index) => (
                    <CTableRow key={index}>
                      <CTableDataCell>
                        <div className="d-flex align-items-center">
                          <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3">
                            <CIcon icon={cilBuilding} className="text-primary" />
                          </div>
                          <div>
                            <div className="fw-semibold">{solicitante.substring(0, 25)}...</div>
                            <small className="text-muted">
                              {permisos.find(p => p.solicitante === solicitante)?.ruc || 'Sin RUC'}
                            </small>
                          </div>
                        </div>
                      </CTableDataCell>
                      <CTableDataCell className="text-end fw-bold">{cantidad}</CTableDataCell>
                      <CTableDataCell className="text-end">
                        <CBadge color="primary">
                          {((cantidad / (estadisticas.total || 1)) * 100).toFixed(1)}%
                        </CBadge>
                      </CTableDataCell>
                    </CTableRow>
                  ))}
                </CTableBody>
              </CTable>
              <div className="text-center mt-3">
                <CBadge color="success">
                  <CIcon icon={cilUser} className="me-1" />
                  {Object.keys(topSolicitantes).length} solicitantes únicos
                </CBadge>
              </div>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Tabla de Tipos de Permisos */}
      <CCard className="border-0 shadow-sm mt-4">
        <CCardHeader className="bg-white border-bottom-0">
          <h5 className="fw-bold mb-0">
            📊 Análisis por Tipo de Permiso
          </h5>
        </CCardHeader>
        <CCardBody>
          <CRow className="g-4">
            {datosTipos.map((item, index) => (
              <CCol xs={6} md={4} lg={3} key={index}>
                <div className="border rounded-3 p-3 text-center h-100">
                  <div className={`bg-${getTipoColor(item.tipo)} bg-opacity-10 rounded-circle p-3 d-inline-block mb-2`}>
                    <span className="fs-4">{getTipoIcon(item.tipo)}</span>
                  </div>
                  <h6 className="fw-bold mb-1">{getTipoLabel(item.tipo)}</h6>
                  <div className="fw-bold display-6 mb-2" style={{ color: '#1a5c36' }}>
                    {item.cantidad}
                  </div>
                  <small className="text-muted">
                    {estadisticas.total ? 
                      ((item.cantidad / estadisticas.total) * 100).toFixed(1) : 0}% del total
                  </small>
                </div>
              </CCol>
            ))}
          </CRow>
        </CCardBody>
      </CCard>

      {/* Permisos próximos a vencer */}
      {permisosProximosVencer.length > 0 && (
        <CCard className="border-0 shadow-sm mt-4">
          <CCardHeader className="bg-white border-bottom-0">
            <h5 className="fw-bold mb-0 text-danger">
              ⚠️ Permisos Próximos a Vencer (30 días)
            </h5>
          </CCardHeader>
          <CCardBody>
            <CTable hover responsive>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>ID Permiso</CTableHeaderCell>
                  <CTableHeaderCell>Solicitante</CTableHeaderCell>
                  <CTableHeaderCell>Tipo</CTableHeaderCell>
                  <CTableHeaderCell>Fecha Vencimiento</CTableHeaderCell>
                  <CTableHeaderCell>Días Restantes</CTableHeaderCell>
                  <CTableHeaderCell>Acciones</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {permisosProximosVencer.slice(0, 5).map((permiso, index) => {
                  const fechaVencimiento = new Date(permiso.fechaVencimiento);
                  const diasRestantes = Math.floor((fechaVencimiento - hoy) / (1000 * 60 * 60 * 24));
                  
                  return (
                    <CTableRow key={index}>
                      <CTableDataCell className="fw-bold">{permiso.id}</CTableDataCell>
                      <CTableDataCell>{permiso.solicitante}</CTableDataCell>
                      <CTableDataCell>
                        <CBadge color={getTipoColor(permiso.tipo)}>
                          {getTipoLabel(permiso.tipo)}
                        </CBadge>
                      </CTableDataCell>
                      <CTableDataCell>
                        {fechaVencimiento.toLocaleDateString('es-VE')}
                      </CTableDataCell>
                      <CTableDataCell>
                        <CBadge color={diasRestantes <= 7 ? 'danger' : 'warning'}>
                          {diasRestantes} días
                        </CBadge>
                      </CTableDataCell>
                      <CTableDataCell>
                        <CButton size="sm" color="outline-primary">
                          Renovar
                        </CButton>
                      </CTableDataCell>
                    </CTableRow>
                  );
                })}
              </CTableBody>
            </CTable>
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
    'Aprobados': 'success',
    'Rechazados': 'danger',
    'Vencidos': 'secondary'
  };
  return colores[estado] || 'secondary';
};

const getTipoIcon = (tipo) => {
  const iconos = {
    forestal: '🌳',
    hidrico: '💧',
    residuos: '🗑️',
    emisiones: '💨',
    construccion: '🏗️'
  };
  return iconos[tipo] || '📄';
};

const getTipoColor = (tipo) => {
  const colores = {
    forestal: 'success',
    hidrico: 'info',
    residuos: 'warning',
    emisiones: 'secondary',
    construccion: 'primary'
  };
  return colores[tipo] || 'primary';
};

const getTipoLabel = (tipo) => {
  const labels = {
    forestal: 'Forestal',
    hidrico: 'Hídrico',
    residuos: 'Residuos',
    emisiones: 'Emisiones',
    construccion: 'Construcción'
  };
  return labels[tipo] || tipo;
};

export default DashboardEstadisticasPermisos;