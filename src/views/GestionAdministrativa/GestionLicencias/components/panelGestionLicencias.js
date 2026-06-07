import React from 'react';
import {
  CCard,
  CCardBody,
  CCardHeader,
  CListGroup,
  CListGroupItem,
  CBadge,
  CProgress,
  CProgressBar,
  CButton,
  CAlert
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import {
  cilWarning,
  cilClock,
  cilCheckCircle,
  cilCircle,
  cilCalendar,
  cilLocationPin,
  cilArrowRight,
  cilBell,
  cilChart,
  cilBuilding,
} from '@coreui/icons';
import { formatearFecha } from '../utils/licenciasUtils';

const PanelGestionLicencias = ({ estadisticas, licencias, onSelectLicencia }) => {
  // Licencias urgentes (alta prioridad + pendientes)
  const licenciasUrgentes = licencias.filter(p => 
    p.prioridad === 'alta' && p.estado === 'pendiente'
  ).slice(0, 3);

  // Licencias sin analista asignado
  const licenciasSinAnalista = licencias.filter(p => 
    p.estado === 'pendiente' && !p.analistaAsignado
  ).slice(0, 3);

  // Últimas actualizaciones
  const ultimasActualizaciones = [
    { id: 1, texto: 'Nueva solicitud de licencia de operación', tiempo: 'Hace 2 horas' },
    { id: 2, texto: '3 licencias aprobadas esta semana', tiempo: 'Hace 1 día' },
    { id: 3, texto: 'Recordatorio: 5 licencias próximas a vencer', tiempo: 'Hace 2 días' },
    { id: 4, texto: 'Nuevo analista técnico asignado', tiempo: 'Hace 3 días' }
  ];

  // Calcular eficiencia de tramitación
  const eficiencia = estadisticas.total ? 
    Math.round((estadisticas.aprobados / estadisticas.total) * 100) : 0;

  // Función para manejar clic en el item de la lista
  const handleItemClick = (licencia, e) => {
    e.stopPropagation();
    if (onSelectLicencia) {
      onSelectLicencia(licencia);
    }
  };

  // Función auxiliar para obtener color de progreso
  const getProgresoColor = (valor) => {
    if (valor > 70) return 'success';
    if (valor > 40) return 'warning';
    return 'danger';
  };

  return (
    <>
      {/* Resumen de Actividad */}
      <CCard className="eco-card mb-4">
        <CCardHeader className="eco-card-header">
          <h5 className="fw-bold mb-0 d-flex align-items-center text-inter">
            <CIcon icon={cilChart} className="me-2 text-eco" />
            Resumen de Tramitación
          </h5>
        </CCardHeader>
        <CCardBody>
          <div className="mb-3">
            <div className="d-flex justify-content-between mb-1">
              <small className="text-minec-muted text-inter">Licencias aprobadas</small>
              <small className="fw-semibold text-inter fw-data">{estadisticas.aprobados || 0}/{estadisticas.total || 0}</small>
            </div>
            <CProgress className="mb-3 rounded-pill">
              <CProgressBar 
                value={eficiencia}
                color={getProgresoColor(eficiencia)}
                animated
              />
            </CProgress>
          </div>

          <div className="mb-3">
            <div className="d-flex justify-content-between mb-1">
              <small className="text-minec-muted text-inter">Licencias en revisión</small>
              <small className="fw-semibold text-inter fw-data">
                {estadisticas.revision || 0}
              </small>
            </div>
            <CProgress className="mb-3 rounded-pill">
              <CProgressBar 
                value={((estadisticas.revision || 0) / (estadisticas.total || 1)) * 100}
                color="info"
                animated
              />
            </CProgress>
          </div>

          <div className="mb-3">
            <div className="d-flex justify-content-between mb-1">
              <small className="text-minec-muted text-inter">Licencias pendientes de asignación</small>
              <small className="fw-semibold text-inter fw-data">
                {licenciasSinAnalista.length}
              </small>
            </div>
            <CProgress className="mb-3 rounded-pill">
              <CProgressBar 
                value={(licenciasSinAnalista.length / (estadisticas.total || 1)) * 100}
                color="warning"
                animated
              />
            </CProgress>
          </div>

          <div className="text-center pt-3 border-top border-eco-soft">
            <CBadge color="info" className="badge-eco px-3 py-2 fw-semibold">
              <CIcon icon={cilCalendar} className="me-1" />
              {estadisticas.pendientes || 0} pendientes de revisión
            </CBadge>
          </div>
        </CCardBody>
      </CCard>

      {/* Licencias Urgentes */}
      <CCard className="eco-card mb-4 border-danger border-opacity-25">
        <CCardHeader className="eco-card-header bg-danger bg-opacity-10">
          <h5 className="fw-bold mb-0 d-flex align-items-center text-inter">
            <CIcon icon={cilWarning} className="me-2 text-danger" />
            Licencias Urgentes
            <CBadge color="danger" className="ms-2 bg-danger bg-opacity-10 text-danger">
              {licenciasUrgentes.length}
            </CBadge>
          </h5>
        </CCardHeader>
        <CCardBody className="p-0">
          {licenciasUrgentes.length > 0 ? (
            <CListGroup flush>
              {licenciasUrgentes.map((licencia, index) => (
                <CListGroupItem 
                  key={index} 
                  className="border-bottom px-3 py-3 cursor-pointer animate-fade-eco"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={(e) => handleItemClick(licencia, e)}
                >
                  <div className="d-flex justify-content-between align-items-start mb-1">
                    <div className="fw-semibold text-inter" style={{ fontSize: '0.9rem' }}>
                      {licencia.id}
                    </div>
                    <CBadge color="danger" className="bg-danger bg-opacity-10 text-danger rounded-pill">
                      🔥
                    </CBadge>
                  </div>
                  <div className="mb-2">
                    <small className="text-inter">{licencia.solicitante}</small>
                  </div>
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-minec-muted text-inter">
                      <CIcon icon={cilLocationPin} className="me-1" />
                      {licencia.municipio}
                    </small>
                    <small className="text-minec-muted text-inter">
                      <CIcon icon={cilCalendar} className="me-1" />
                      {formatearFecha(licencia.fechaSolicitud)}
                    </small>
                  </div>
                  <div className="mt-2">
                    <CButton 
                      size="sm" 
                      color="outline-danger" 
                      className="w-100 btn-minec-outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleItemClick(licencia, e);
                      }}
                    >
                      <CIcon icon={cilCircle} className="me-1" />
                      <span className="text-inter">Ver detalles</span>
                    </CButton>
                  </div>
                </CListGroupItem>
              ))}
            </CListGroup>
          ) : (
            <div className="text-center py-4">
              <div className="eco-surface rounded-circle p-3 d-inline-block mb-2">
                <CIcon icon={cilCheckCircle} size="xl" className="text-success" />
              </div>
              <p className="text-minec-muted mb-0 text-inter">No hay licencias urgentes</p>
              <small className="text-minec-muted text-inter">¡Todo bajo control!</small>
            </div>
          )}
        </CCardBody>
      </CCard>

      {/* Licencias sin analista */}
      <CCard className="eco-card mb-4 border-warning border-opacity-25">
        <CCardHeader className="eco-card-header bg-warning bg-opacity-10">
          <h5 className="fw-bold mb-0 d-flex align-items-center text-inter">
            <CIcon icon={cilClock} className="me-2 text-warning" />
            Pendientes de Asignación
            <CBadge color="warning" className="ms-2 bg-warning bg-opacity-10 text-warning">
              {licenciasSinAnalista.length}
            </CBadge>
          </h5>
        </CCardHeader>
        <CCardBody className="p-0">
          {licenciasSinAnalista.length > 0 ? (
            <CListGroup flush>
              {licenciasSinAnalista.map((licencia, index) => (
                <CListGroupItem 
                  key={index} 
                  className="border-bottom px-3 py-3 cursor-pointer animate-fade-eco"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={(e) => handleItemClick(licencia, e)}
                >
                  <div className="d-flex justify-content-between align-items-start mb-1">
                    <div className="fw-semibold text-inter" style={{ fontSize: '0.9rem' }}>
                      {licencia.id}
                    </div>
                    <CBadge color="warning" className="bg-warning bg-opacity-10 text-warning rounded-pill">
                      👤
                    </CBadge>
                  </div>
                  <div className="mb-1">
                    <small className="text-minec-muted text-inter">{licencia.tipo}</small>
                  </div>
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-minec-muted text-inter">
                      <CIcon icon={cilBuilding} className="me-1" />
                      {licencia.solicitante.substring(0, 20)}...
                    </small>
                    <CButton 
                      size="sm" 
                      color="outline-primary"
                      className="btn-minec-outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleItemClick(licencia, e);
                      }}
                    >
                      <CIcon icon={cilCircle} className="me-1" />
                      <span className="text-inter">Ver</span>
                    </CButton>
                  </div>
                </CListGroupItem>
              ))}
            </CListGroup>
          ) : (
            <div className="text-center py-4">
              <div className="eco-surface rounded-circle p-3 d-inline-block mb-2">
                <CIcon icon={cilCheckCircle} size="xl" className="text-success" />
              </div>
              <p className="text-minec-muted mb-0 text-inter">Todas las licencias tienen analista asignado</p>
            </div>
          )}
        </CCardBody>
      </CCard>

      {/* Últimas Actualizaciones */}
      <CCard className="eco-card">
        <CCardHeader className="eco-card-header">
          <h5 className="fw-bold mb-0 d-flex align-items-center text-inter">
            <CIcon icon={cilBell} className="me-2 text-info" />
            Últimas Actualizaciones
          </h5>
        </CCardHeader>
        <CCardBody className="p-0">
          <CListGroup flush>
            {ultimasActualizaciones.map((actualizacion, index) => (
              <CListGroupItem 
                key={index} 
                className="border-bottom px-3 py-3 animate-fade-eco"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="d-flex">
                  <div className="flex-shrink-0">
                    <div className="bg-eco-soft rounded-circle p-2">
                      <CIcon icon={cilCircle} className="text-eco" />
                    </div>
                  </div>
                  <div className="flex-grow-1 ms-3">
                    <p className="mb-1 text-inter" style={{ fontSize: '0.9rem' }}>
                      {actualizacion.texto}
                    </p>
                    <small className="text-minec-muted text-inter">{actualizacion.tiempo}</small>
                  </div>
                </div>
              </CListGroupItem>
            ))}
          </CListGroup>
          
          <div className="text-center p-3 border-top border-eco-soft">
            <CButton color="outline-primary" size="sm" className="btn-minec-outline">
              <span className="text-inter">Ver todas las notificaciones</span>
              <CIcon icon={cilArrowRight} className="ms-1" />
            </CButton>
          </div>
        </CCardBody>
      </CCard>

      <style jsx>{`
        .cursor-pointer {
          cursor: pointer;
        }
        .cursor-pointer:hover {
          background-color: rgba(76, 175, 80, 0.05) !important;
        }
      `}</style>
    </>
  );
};

export default PanelGestionLicencias;