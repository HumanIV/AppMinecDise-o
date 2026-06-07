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
import { formatearFecha } from '../utils/permisosUtils';

const PanelGestionPermisos = ({ estadisticas, permisos, onSelectPermiso }) => {
  // Permisos urgentes (alta prioridad + pendientes)
  const permisosUrgentes = permisos.filter(p => 
    p.prioridad === 'alta' && p.estado === 'pendiente'
  ).slice(0, 3);

  // Permisos sin revisor asignado
  const permisosSinRevisor = permisos.filter(p => 
    p.estado === 'pendiente' && !p.revisorAsignado
  ).slice(0, 3);

  // Últimas actualizaciones
  const ultimasActualizaciones = [
    { id: 1, texto: 'Nueva solicitud de permiso forestal', tiempo: 'Hace 2 horas' },
    { id: 2, texto: '3 permisos aprobados esta semana', tiempo: 'Hace 1 día' },
    { id: 3, texto: 'Recordatorio: 5 permisos próximos a vencer', tiempo: 'Hace 2 días' },
    { id: 4, texto: 'Nuevo revisor técnico asignado', tiempo: 'Hace 3 días' }
  ];

  // Calcular eficiencia de tramitación
  const eficiencia = estadisticas.total ? 
    Math.round((estadisticas.aprobados / estadisticas.total) * 100) : 0;

  // Función para manejar clic en el item de la lista
  const handleItemClick = (permiso, e) => {
    e.stopPropagation();
    if (onSelectPermiso) {
      onSelectPermiso(permiso);
    }
  };

  return (
    <>
      {/* Resumen de Actividad */}
      <CCard className="border-0 shadow-sm mb-4">
        <CCardHeader className="bg-white border-bottom-0">
          <h5 className="fw-bold mb-0 d-flex align-items-center">
            <CIcon icon={cilChart} className="me-2 text-primary" />
            Resumen de Tramitación
          </h5>
        </CCardHeader>
        <CCardBody>
          <div className="mb-3">
            <div className="d-flex justify-content-between mb-1">
              <small className="text-muted">Permisos aprobados</small>
              <small className="fw-semibold">{estadisticas.aprobados || 0}/{estadisticas.total || 0}</small>
            </div>
            <CProgress className="mb-3">
              <CProgressBar 
                value={eficiencia}
                color={eficiencia > 70 ? 'success' : eficiencia > 40 ? 'warning' : 'danger'}
              />
            </CProgress>
          </div>

          <div className="mb-3">
            <div className="d-flex justify-content-between mb-1">
              <small className="text-muted">Permisos en revisión</small>
              <small className="fw-semibold">
                {estadisticas.revision || 0}
              </small>
            </div>
            <CProgress className="mb-3">
              <CProgressBar 
                value={((estadisticas.revision || 0) / (estadisticas.total || 1)) * 100}
                color="info"
              />
            </CProgress>
          </div>

          <div className="mb-3">
            <div className="d-flex justify-content-between mb-1">
              <small className="text-muted">Permisos pendientes de asignación</small>
              <small className="fw-semibold">
                {permisosSinRevisor.length}
              </small>
            </div>
            <CProgress className="mb-3">
              <CProgressBar 
                value={(permisosSinRevisor.length / (estadisticas.total || 1)) * 100}
                color="warning"
              />
            </CProgress>
          </div>

          <div className="text-center">
            <CBadge color="info" className="px-3 py-2">
              <CIcon icon={cilCalendar} className="me-1" />
              {estadisticas.pendientes || 0} pendientes de revisión
            </CBadge>
          </div>
        </CCardBody>
      </CCard>

      {/* Permisos Urgentes */}
      <CCard className="border-0 shadow-sm mb-4">
        <CCardHeader className="bg-white border-bottom-0">
          <h5 className="fw-bold mb-0 d-flex align-items-center">
            <CIcon icon={cilWarning} className="me-2 text-danger" />
            Permisos Urgentes
            <CBadge color="danger" className="ms-2">
              {permisosUrgentes.length}
            </CBadge>
          </h5>
        </CCardHeader>
        <CCardBody className="p-0">
          {permisosUrgentes.length > 0 ? (
            <CListGroup flush>
              {permisosUrgentes.map((permiso, index) => (
                <CListGroupItem 
                  key={index} 
                  className="border-bottom px-3 py-3 cursor-pointer hover-eco-surface"
                  onClick={(e) => handleItemClick(permiso, e)}
                >
                  <div className="d-flex justify-content-between align-items-start mb-1">
                    <div className="fw-semibold" style={{ fontSize: '0.9rem' }}>
                      {permiso.id}
                    </div>
                    <CBadge color="danger" shape="rounded-pill">
                      🔥
                    </CBadge>
                  </div>
                  <div className="mb-2">
                    <small>{permiso.solicitante}</small>
                  </div>
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      <CIcon icon={cilLocationPin} className="me-1" />
                      {permiso.municipio}
                    </small>
                    <small className="text-muted">
                      <CIcon icon={cilCalendar} className="me-1" />
                      {formatearFecha(permiso.fechaSolicitud)}
                    </small>
                  </div>
                  <div className="mt-2">
                    <CButton 
                      size="sm" 
                      color="outline-danger" 
                      className="w-100"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleItemClick(permiso, e);
                      }}
                    >
                      <CIcon icon={cilCircle} className="me-1" />
                      Ver detalles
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
              <p className="text-muted mb-0">No hay permisos urgentes</p>
              <small className="text-muted">¡Todo bajo control!</small>
            </div>
          )}
        </CCardBody>
      </CCard>

      {/* Permisos sin revisor */}
      <CCard className="border-0 shadow-sm mb-4">
        <CCardHeader className="bg-white border-bottom-0">
          <h5 className="fw-bold mb-0 d-flex align-items-center">
            <CIcon icon={cilCircle} className="me-2 text-warning" />
            Pendientes de Asignación
            <CBadge color="warning" className="ms-2">
              {permisosSinRevisor.length}
            </CBadge>
          </h5>
        </CCardHeader>
        <CCardBody className="p-0">
          {permisosSinRevisor.length > 0 ? (
            <CListGroup flush>
              {permisosSinRevisor.map((permiso, index) => (
                <CListGroupItem 
                  key={index} 
                  className="border-bottom px-3 py-3 cursor-pointer hover-eco-surface"
                  onClick={(e) => handleItemClick(permiso, e)}
                >
                  <div className="d-flex justify-content-between align-items-start mb-1">
                    <div className="fw-semibold" style={{ fontSize: '0.9rem' }}>
                      {permiso.id}
                    </div>
                    <CBadge color="warning" shape="rounded-pill">
                      👤
                    </CBadge>
                  </div>
                  <div className="mb-1">
                    <small className="text-muted">{permiso.tipo}</small>
                  </div>
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      <CIcon icon={cilBuilding} className="me-1" />
                      {permiso.solicitante.substring(0, 20)}...
                    </small>
                    <CButton 
                      size="sm" 
                      color="outline-primary"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleItemClick(permiso, e);
                      }}
                    >
                      <CIcon icon={cilCircle} className="me-1" />
                      Ver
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
              <p className="text-muted mb-0">Todos los permisos tienen revisor asignado</p>
            </div>
          )}
        </CCardBody>
      </CCard>

      {/* Últimas Actualizaciones */}
      <CCard className="border-0 shadow-sm">
        <CCardHeader className="bg-white border-bottom-0">
          <h5 className="fw-bold mb-0 d-flex align-items-center">
            <CIcon icon={cilBell} className="me-2 text-info" />
            Últimas Actualizaciones
          </h5>
        </CCardHeader>
        <CCardBody className="p-0">
          <CListGroup flush>
            {ultimasActualizaciones.map((actualizacion, index) => (
              <CListGroupItem key={index} className="border-bottom px-3 py-3">
                <div className="d-flex">
                  <div className="flex-shrink-0">
                    <div className="bg-primary bg-opacity-10 rounded-circle p-2">
                      <CIcon icon={cilCircle} className="text-primary" />
                    </div>
                  </div>
                  <div className="flex-grow-1 ms-3">
                    <p className="mb-1" style={{ fontSize: '0.9rem' }}>
                      {actualizacion.texto}
                    </p>
                    <small className="text-muted">{actualizacion.tiempo}</small>
                  </div>
                </div>
              </CListGroupItem>
            ))}
          </CListGroup>
          
          <div className="text-center p-3 border-top">
            <CButton color="outline-primary" size="sm">
              Ver todas las notificaciones
            </CButton>
          </div>
        </CCardBody>
      </CCard>

      {/* Estilos CSS para hover */}
      <style jsx>{`
        .cursor-pointer {
          cursor: pointer;
        }
        .hover-eco-surface:hover {
          background-color: rgba(0, 123, 255, 0.05) !important;
        }
      `}</style>
    </>
  );
};

export default PanelGestionPermisos;