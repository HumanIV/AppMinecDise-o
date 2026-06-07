import React, { useState } from 'react';
import {
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CBadge,
  CButton,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CFormSelect,
  CSpinner,
  CTooltip,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CAlert
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import {
  cilCircle,
  cilPencil,
  cilTrash,
  cilCheckCircle,
  cilClock,
  cilWarning,
  cilLocationPin,
  cilCalendar,
  cilUser,
  cilShare,
  cilInfo,
  cilBuilding,
} from '@coreui/icons';

import { formatearFecha, getTipoLabel } from '../utils/licenciasUtils';

const ListaGestionLicencias = ({ 
  licencias, 
  loading, 
  onSelectLicencia, 
  onEstadoChange, 
  onAsignar 
}) => {
  const [asignandoId, setAsignandoId] = useState(null);
  const [analistaSeleccionado, setAnalistaSeleccionado] = useState('');
  const [modalAsignacion, setModalAsignacion] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const analistas = [
    { id: 'ANA-001', nombre: 'Ing. Carlos Rodríguez', especialidad: 'Operación' },
    { id: 'ANA-002', nombre: 'Ing. María González', especialidad: 'Construcción' },
    { id: 'ANA-003', nombre: 'Ing. José Martínez', especialidad: 'Modificación' },
    { id: 'ANA-004', nombre: 'Ing. Ana López', especialidad: 'Renovación' },
    { id: 'ANA-005', nombre: 'Ing. Pedro Sánchez', especialidad: 'Ampliación' }
  ];

  const getPrioridadBadge = (prioridad) => {
    const config = {
      alta: { color: 'danger', icon: '🚨', text: 'Alta' },
      media: { color: 'warning', icon: '⚠️', text: 'Media' },
      baja: { color: 'success', icon: '📄', text: 'Baja' }
    };
    const item = config[prioridad] || { color: 'secondary', icon: '📊', text: prioridad };
    const badgeClass = item.color === 'success' ? 'badge-nature' : 
                      item.color === 'primary' ? 'badge-eco' : 
                      `bg-${item.color} bg-opacity-10 text-${item.color}`;
    
    return (
      <CBadge className={`px-2 py-1 d-inline-flex align-items-center ${badgeClass}`}>
        <span className="me-1">{item.icon}</span>
        <span className="text-inter">{item.text}</span>
      </CBadge>
    );
  };

  const getEstadoBadge = (estado) => {
    const config = {
      pendiente: { color: 'warning', icon: cilClock, text: 'Pendiente' },
      revision: { color: 'info', icon: cilCircle, text: 'En revisión' },
      aprobado: { color: 'success', icon: cilCheckCircle, text: 'Aprobada' },
      rechazado: { color: 'danger', icon: cilWarning, text: 'Rechazada' },
      vencido: { color: 'secondary', icon: cilCalendar, text: 'Vencida' }
    };
    const item = config[estado] || { color: 'secondary', icon: cilInfo, text: estado };
    const badgeClass = item.color === 'success' ? 'badge-nature' : 
                      item.color === 'primary' ? 'badge-eco' : 
                      `bg-${item.color} bg-opacity-10 text-${item.color}`;
    
    return (
      <CBadge className={`px-2 py-1 d-inline-flex align-items-center ${badgeClass}`}>
        <CIcon icon={item.icon} className="me-1" size="sm" />
        <span className="text-inter">{item.text}</span>
      </CBadge>
    );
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

  const handleAsignarClick = (licenciaId, e) => {
    if (e) e.stopPropagation();
    setAsignandoId(licenciaId);
    setModalAsignacion(true);
  };

  const confirmarAsignacion = () => {
    if (analistaSeleccionado && asignandoId) {
      onAsignar(asignandoId, analistaSeleccionado);
      setModalAsignacion(false);
      setAsignandoId(null);
      setAnalistaSeleccionado('');
    }
  };

  const cambiarEstadoRapido = (licenciaId, nuevoEstado, e) => {
    if (e) e.stopPropagation();
    if (window.confirm(`¿Cambiar estado a "${nuevoEstado}"?`)) {
      onEstadoChange(licenciaId, nuevoEstado);
    }
  };

  const handleDelete = (licenciaId, e) => {
    if (e) e.stopPropagation();
    if (window.confirm('¿Estás seguro de eliminar esta licencia?\nEsta acción no se puede deshacer.')) {
      setDeleting(true);
      setTimeout(() => {
        alert('Licencia eliminada (simulación)');
        setDeleting(false);
      }, 1000);
    }
  };

  // Calcular días restantes para vencimiento
  const calcularDiasRestantes = (fechaVencimiento) => {
    if (!fechaVencimiento) return null;
    const hoy = new Date();
    const vencimiento = new Date(fechaVencimiento);
    const diferencia = vencimiento - hoy;
    return Math.floor(diferencia / (1000 * 60 * 60 * 24));
  };

  const handleRowClick = (licencia, e) => {
    // Solo abrir modal si no se hizo clic en un botón
    if (!e.target.closest('button') && !e.target.closest('.dropdown')) {
      onSelectLicencia(licencia);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <CSpinner color="primary" className="animate-pulse-eco" />
        <p className="text-minec-muted mt-3 text-inter">Cargando licencias...</p>
      </div>
    );
  }

  if (!licencias || licencias.length === 0) {
    return (
      <div className="text-center py-5">
        <div className="eco-surface rounded-circle p-4 d-inline-block mb-3">
          <CIcon icon={cilInfo} size="xl" className="text-minec-muted" />
        </div>
        <h4 className="text-minec-muted text-inter">No hay licencias disponibles</h4>
        <p className="text-minec-muted text-inter">Prueba con otros filtros de búsqueda</p>
        <CButton 
          color="primary" 
          className="mt-3 btn-minec"
          onClick={() => alert('Aquí iría la creación de nueva licencia')}
        >
          Crear primera licencia
        </CButton>
      </div>
    );
  }

  return (
    <>
      <div className="table-responsive">
        <CTable hover responsive className="align-middle table-minec" style={{ minWidth: '1200px' }}>
          <CTableHead className="bg-eco-soft">
            <CTableRow>
              <CTableHeaderCell className="fw-semibold text-inter">ID Licencia</CTableHeaderCell>
              <CTableHeaderCell className="fw-semibold text-inter">Solicitante</CTableHeaderCell>
              <CTableHeaderCell className="fw-semibold text-inter">Tipo</CTableHeaderCell>
              <CTableHeaderCell className="fw-semibold text-inter">Ubicación</CTableHeaderCell>
              <CTableHeaderCell className="fw-semibold text-inter">Prioridad</CTableHeaderCell>
              <CTableHeaderCell className="fw-semibold text-inter">Estado</CTableHeaderCell>
              <CTableHeaderCell className="fw-semibold text-inter">Fecha/Vencimiento</CTableHeaderCell>
              <CTableHeaderCell className="fw-semibold text-end text-inter">Acciones</CTableHeaderCell>
            </CTableRow>
          </CTableHead>

          <CTableBody>
            {licencias.map((licencia, index) => {
              const diasRestantes = calcularDiasRestantes(licencia.fechaVencimiento);
              
              return (
                <CTableRow 
                  key={licencia.id} 
                  className={`border-bottom cursor-pointer animate-fade-eco ${index % 2 === 0 ? '' : 'table-light'}`}
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={(e) => handleRowClick(licencia, e)}
                >
                  <CTableDataCell>
                    <div className="fw-bold text-eco text-inter">{licencia.id}</div>
                    <small className="text-minec-muted text-inter">RUC: {licencia.ruc}</small>
                  </CTableDataCell>
                  
                  <CTableDataCell>
                    <div className="d-flex align-items-center">
                      <div className="bg-eco-soft rounded-circle p-2 me-2">
                        <CIcon icon={cilBuilding} className="text-eco" />
                      </div>
                      <div>
                        <div className="fw-semibold mb-1 text-inter" style={{ maxWidth: '200px' }}>
                          {licencia.solicitante}
                        </div>
                        <small className="text-minec-muted text-inter">
                          {licencia.subTipo}
                        </small>
                      </div>
                    </div>
                  </CTableDataCell>
                  
                  <CTableDataCell>
                    <div className="d-flex align-items-center">
                      <div className={`bg-${getTipoColor(licencia.tipo)} bg-opacity-10 rounded-circle p-2 me-2`}>
                        <span className="fs-5">{getTipoIcon(licencia.tipo)}</span>
                      </div>
                      <div>
                        <div className="small fw-semibold text-inter">{getTipoLabel(licencia.tipo)}</div>
                      </div>
                    </div>
                  </CTableDataCell>
                  
                  <CTableDataCell>
                    <div className="d-flex align-items-center">
                      <div className="bg-info bg-opacity-10 rounded-circle p-2 me-2">
                        <CIcon icon={cilLocationPin} className="text-info" />
                      </div>
                      <div>
                        <div className="small fw-semibold text-inter">{licencia.municipio}</div>
                        <small className="text-minec-muted text-inter">{licencia.estadoUbicacion}</small>
                      </div>
                    </div>
                  </CTableDataCell>
                  
                  <CTableDataCell>
                    {getPrioridadBadge(licencia.prioridad)}
                  </CTableDataCell>
                  
                  <CTableDataCell>
                    {getEstadoBadge(licencia.estado)}
                    {licencia.analistaAsignado && (
                      <div className="mt-1">
                        <small className="text-minec-muted text-inter">
                          Analista: {licencia.analistaAsignado}
                        </small>
                      </div>
                    )}
                  </CTableDataCell>
                  
                  <CTableDataCell>
                    <div>
                      <div className="small fw-semibold text-inter">
                        <CIcon icon={cilCalendar} className="me-1" />
                        {formatearFecha(licencia.fechaSolicitud)}
                      </div>
                      {licencia.fechaVencimiento && (
                        <div className="mt-1">
                          <small className={`text-inter ${diasRestantes <= 30 ? 'text-danger fw-bold' : 'text-minec-muted'}`}>
                            Vence: {formatearFecha(licencia.fechaVencimiento)}
                            {diasRestantes > 0 && ` (${diasRestantes} días)`}
                          </small>
                        </div>
                      )}
                    </div>
                  </CTableDataCell>
                  
                  <CTableDataCell>
                    <div className="d-flex justify-content-end gap-2" onClick={(e) => e.stopPropagation()}>
                      <CTooltip content="Ver detalles">
                        <CButton 
                          color="outline-primary" 
                          size="sm" 
                          onClick={() => onSelectLicencia(licencia)}
                          className="btn-icon-minec rounded-circle"
                        >
                          <CIcon icon={cilCircle} />
                        </CButton>
                      </CTooltip>
                      
                      <CDropdown>
                        <CDropdownToggle 
                          color="outline-secondary" 
                          size="sm" 
                          className="btn-icon-minec rounded-circle"
                        >
                          <CIcon icon={cilPencil} />
                        </CDropdownToggle>
                        <CDropdownMenu className="dropdown-menu-minec">
                          {licencia.estado === 'pendiente' && (
                            <CDropdownItem 
                              onClick={(e) => cambiarEstadoRapido(licencia.id, 'revision', e)}
                              className="text-inter"
                            >
                              <CIcon icon={cilCircle} className="me-2" />
                              Marcar como En Revisión
                            </CDropdownItem>
                          )}
                          <CDropdownItem 
                            onClick={(e) => cambiarEstadoRapido(licencia.id, 'aprobado', e)}
                            className="text-inter"
                          >
                            <CIcon icon={cilCheckCircle} className="me-2" />
                            Aprobar Licencia
                          </CDropdownItem>
                          <CDropdownItem 
                            onClick={(e) => cambiarEstadoRapido(licencia.id, 'rechazado', e)}
                            className="text-inter"
                          >
                            <CIcon icon={cilWarning} className="me-2" />
                            Rechazar Licencia
                          </CDropdownItem>
                          
                          <hr className="dropdown-divider" />
                          
                          <CDropdownItem 
                            onClick={(e) => handleAsignarClick(licencia.id, e)}
                            className="text-inter"
                          >
                            <CIcon icon={cilUser} className="me-2" />
                            Asignar Analista
                          </CDropdownItem>
                          
                          <hr className="dropdown-divider" />
                          
                          <CDropdownItem className="text-inter">
                            <CIcon icon={cilShare} className="me-2" />
                            Generar Certificado
                          </CDropdownItem>
                        </CDropdownMenu>
                      </CDropdown>
                      
                      <CTooltip content="Eliminar">
                        <CButton 
                          color="outline-danger" 
                          size="sm" 
                          onClick={(e) => handleDelete(licencia.id, e)}
                          disabled={deleting}
                          className="btn-icon-minec rounded-circle"
                        >
                          <CIcon icon={cilTrash} />
                        </CButton>
                      </CTooltip>
                    </div>
                  </CTableDataCell>
                </CTableRow>
              );
            })}
          </CTableBody>
        </CTable>
      </div>

      {/* Modal de Asignación */}
      <CModal 
        visible={modalAsignacion} 
        onClose={() => setModalAsignacion(false)}
        className="modal-minec"
      >
        <CModalHeader className="eco-card-header">
          <CModalTitle className="text-inter">Asignar Licencia a Analista Técnico</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CAlert color="info" className="border-0 rounded-3 bg-eco-soft">
            <div className="d-flex">
              <CIcon icon={cilInfo} className="me-2 text-eco" />
              <div>
                <h6 className="alert-heading text-inter">Asignación de Analista</h6>
                <p className="mb-0 text-inter">
                  Selecciona el analista técnico que evaluará esta licencia.
                  El analista recibirá una notificación automática.
                </p>
              </div>
            </div>
          </CAlert>

          <div className="mb-3">
            <label className="form-label fw-semibold text-inter">Seleccionar Analista:</label>
            <CFormSelect 
              value={analistaSeleccionado}
              onChange={(e) => setAnalistaSeleccionado(e.target.value)}
              className="input-minec"
            >
              <option value="" className="text-inter">Selecciona un analista...</option>
              {analistas.map((analista) => (
                <option key={analista.id} value={analista.id} className="text-inter">
                  {analista.nombre} - {analista.especialidad}
                </option>
              ))}
            </CFormSelect>
          </div>

          {analistaSeleccionado && (
            <div className="rounded-3 p-3 eco-surface">
              <h6 className="fw-bold mb-2 text-inter">Información del analista:</h6>
              <p className="mb-1 text-inter">
                <small className="text-minec-muted">ID:</small> {analistaSeleccionado}
              </p>
              <p className="mb-1 text-inter">
                <small className="text-minec-muted">Nombre:</small> {
                  analistas.find(r => r.id === analistaSeleccionado)?.nombre
                }
              </p>
              <p className="mb-0 text-inter">
                <small className="text-minec-muted">Especialidad:</small> {
                  analistas.find(r => r.id === analistaSeleccionado)?.especialidad
                }
              </p>
            </div>
          )}
        </CModalBody>
        <CModalFooter className="eco-surface">
          <CButton 
            color="secondary" 
            onClick={() => setModalAsignacion(false)}
            className="btn-minec-outline"
          >
            <span className="text-inter">Cancelar</span>
          </CButton>
          <CButton 
            color="primary" 
            onClick={confirmarAsignacion}
            disabled={!analistaSeleccionado}
            className="btn-minec"
          >
            <CIcon icon={cilCheckCircle} className="me-2" />
            <span className="text-inter">Asignar Analista</span>
          </CButton>
        </CModalFooter>
      </CModal>

      <style>{`
        .hover-row:hover {
          background-color: rgba(76, 175, 80, 0.05) !important;
          cursor: pointer;
          transform: translateY(-1px);
          transition: transform 0.2s ease;
        }
        .cursor-pointer {
          cursor: pointer;
        }
        .table-minec tbody tr {
          transition: all 0.2s ease;
        }
        .dropdown-menu-minec {
          border-radius: var(--radius-lg);
          border: 1px solid rgba(76, 175, 80, 0.1);
          box-shadow: var(--shadow-lg);
        }
        .dropdown-menu-minec .dropdown-item:hover {
          background-color: rgba(76, 175, 80, 0.1);
          color: var(--eco-700);
        }
      `}</style>
    </>
  );
};

export default ListaGestionLicencias;