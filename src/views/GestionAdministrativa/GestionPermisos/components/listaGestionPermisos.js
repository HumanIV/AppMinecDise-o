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

import { formatearFecha, getTipoLabel } from '../utils/permisosUtils';

const ListaGestionPermisos = ({ 
  permisos, 
  loading, 
  onSelectPermiso, 
  onEstadoChange, 
  onAsignar 
}) => {
  const [asignandoId, setAsignandoId] = useState(null);
  const [revisorSeleccionado, setRevisorSeleccionado] = useState('');
  const [modalAsignacion, setModalAsignacion] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const revisores = [
    { id: 'TEC-001', nombre: 'Ing. Carlos Rodríguez', especialidad: 'Forestal' },
    { id: 'TEC-002', nombre: 'Ing. María González', especialidad: 'Hídrico' },
    { id: 'TEC-003', nombre: 'Ing. José Martínez', especialidad: 'Residuos' },
    { id: 'TEC-004', nombre: 'Ing. Ana López', especialidad: 'Emisiones' },
    { id: 'TEC-005', nombre: 'Ing. Pedro Sánchez', especialidad: 'Construcción' }
  ];

  const getPrioridadBadge = (prioridad) => {
    const config = {
      alta: { color: 'danger', icon: '🚨', text: 'Alta' },
      media: { color: 'warning', icon: '⚠️', text: 'Media' },
      baja: { color: 'success', icon: '📄', text: 'Baja' }
    };
    const item = config[prioridad] || { color: 'secondary', icon: '📊', text: prioridad };
    return (
      <CBadge color={item.color} className="px-2 py-1 d-inline-flex align-items-center">
        <span className="me-1">{item.icon}</span>
        {item.text}
      </CBadge>
    );
  };

  const getEstadoBadge = (estado) => {
    const config = {
      pendiente: { color: 'warning', icon: cilClock, text: 'Pendiente' },
      revision: { color: 'info', icon: cilCircle, text: 'En revisión' },
      aprobado: { color: 'success', icon: cilCheckCircle, text: 'Aprobado' },
      rechazado: { color: 'danger', icon: cilWarning, text: 'Rechazado' },
      vencido: { color: 'secondary', icon: cilCalendar, text: 'Vencido' }
    };
    const item = config[estado] || { color: 'secondary', icon: cilInfo, text: estado };
    return (
      <CBadge color={item.color} className="px-2 py-1 d-inline-flex align-items-center">
        <CIcon icon={item.icon} className="me-1" size="sm" />
        {item.text}
      </CBadge>
    );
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

  const handleAsignarClick = (permisoId, e) => {
    if (e) e.stopPropagation();
    setAsignandoId(permisoId);
    setModalAsignacion(true);
  };

  const confirmarAsignacion = () => {
    if (revisorSeleccionado && asignandoId) {
      onAsignar(asignandoId, revisorSeleccionado);
      setModalAsignacion(false);
      setAsignandoId(null);
      setRevisorSeleccionado('');
    }
  };

  const cambiarEstadoRapido = (permisoId, nuevoEstado, e) => {
    if (e) e.stopPropagation();
    if (window.confirm(`¿Cambiar estado a "${nuevoEstado}"?`)) {
      onEstadoChange(permisoId, nuevoEstado);
    }
  };

  const handleDelete = (permisoId, e) => {
    if (e) e.stopPropagation();
    if (window.confirm('¿Estás seguro de eliminar este permiso?\nEsta acción no se puede deshacer.')) {
      setDeleting(true);
      setTimeout(() => {
        alert('Permiso eliminado (simulación)');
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

  const handleRowClick = (permiso, e) => {
    // Solo abrir modal si no se hizo clic en un botón
    if (!e.target.closest('button') && !e.target.closest('.dropdown')) {
      onSelectPermiso(permiso);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <CSpinner color="primary" />
        <p className="text-muted mt-3">Cargando permisos...</p>
      </div>
    );
  }

  if (!permisos || permisos.length === 0) {
    return (
      <div className="text-center py-5">
        <div className="eco-surface rounded-circle p-4 d-inline-block mb-3">
          <CIcon icon={cilInfo} size="xl" className="text-muted" />
        </div>
        <h4 className="text-muted">No hay permisos disponibles</h4>
        <p className="text-muted">Prueba con otros filtros de búsqueda</p>
        <CButton 
          color="primary" 
          className="mt-3"
          onClick={() => alert('Aquí iría la creación de nuevo permiso')}
        >
          Crear primer permiso
        </CButton>
      </div>
    );
  }

  return (
    <>
      <div className="table-responsive">
        <CTable hover responsive className="align-middle" style={{ minWidth: '1200px' }}>
          <CTableHead style={{ backgroundColor: '#f8f9fa' }}>
            <CTableRow>
              <CTableHeaderCell className="fw-semibold">ID Permiso</CTableHeaderCell>
              <CTableHeaderCell className="fw-semibold">Solicitante</CTableHeaderCell>
              <CTableHeaderCell className="fw-semibold">Tipo</CTableHeaderCell>
              <CTableHeaderCell className="fw-semibold">Ubicación</CTableHeaderCell>
              <CTableHeaderCell className="fw-semibold">Prioridad</CTableHeaderCell>
              <CTableHeaderCell className="fw-semibold">Estado</CTableHeaderCell>
              <CTableHeaderCell className="fw-semibold">Fecha/Vencimiento</CTableHeaderCell>
              <CTableHeaderCell className="fw-semibold text-end">Acciones</CTableHeaderCell>
            </CTableRow>
          </CTableHead>

          <CTableBody>
            {permisos.map((permiso) => {
              const diasRestantes = calcularDiasRestantes(permiso.fechaVencimiento);
              
              return (
                <CTableRow 
                  key={permiso.id} 
                  className="border-bottom cursor-pointer hover-row"
                  onClick={(e) => handleRowClick(permiso, e)}
                >
                  <CTableDataCell>
                    <div className="fw-bold text-primary">{permiso.id}</div>
                    <small className="text-muted">RUC: {permiso.ruc}</small>
                  </CTableDataCell>
                  
                  <CTableDataCell>
                    <div className="d-flex align-items-center">
                      <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-2">
                        <CIcon icon={cilBuilding} className="text-primary" />
                      </div>
                      <div>
                        <div className="fw-semibold mb-1" style={{ maxWidth: '200px' }}>
                          {permiso.solicitante}
                        </div>
                        <small className="text-muted">
                          {permiso.subTipo}
                        </small>
                      </div>
                    </div>
                  </CTableDataCell>
                  
                  <CTableDataCell>
                    <div className="d-flex align-items-center">
                      <div className={`bg-${getTipoColor(permiso.tipo)} bg-opacity-10 rounded-circle p-2 me-2`}>
                        <span className="fs-5">{getTipoIcon(permiso.tipo)}</span>
                      </div>
                      <div>
                        <div className="small fw-semibold">{getTipoLabel(permiso.tipo)}</div>
                      </div>
                    </div>
                  </CTableDataCell>
                  
                  <CTableDataCell>
                    <div className="d-flex align-items-center">
                      <div className="bg-info bg-opacity-10 rounded-circle p-2 me-2">
                        <CIcon icon={cilLocationPin} className="text-info" />
                      </div>
                      <div>
                        <div className="small fw-semibold">{permiso.municipio}</div>
                        <small className="text-muted">{permiso.estadoUbicacion}</small>
                      </div>
                    </div>
                  </CTableDataCell>
                  
                  <CTableDataCell>
                    {getPrioridadBadge(permiso.prioridad)}
                  </CTableDataCell>
                  
                  <CTableDataCell>
                    {getEstadoBadge(permiso.estado)}
                    {permiso.revisorAsignado && (
                      <div className="mt-1">
                        <small className="text-muted">
                          Revisor: {permiso.revisorAsignado}
                        </small>
                      </div>
                    )}
                  </CTableDataCell>
                  
                  <CTableDataCell>
                    <div>
                      <div className="small fw-semibold">
                        <CIcon icon={cilCalendar} className="me-1" />
                        {formatearFecha(permiso.fechaSolicitud)}
                      </div>
                      {permiso.fechaVencimiento && (
                        <div className="mt-1">
                          <small className={diasRestantes <= 30 ? 'text-danger fw-bold' : 'text-muted'}>
                            Vence: {formatearFecha(permiso.fechaVencimiento)}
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
                          onClick={() => onSelectPermiso(permiso)}
                          className="rounded-circle"
                        >
                          <CIcon icon={cilCircle} />
                        </CButton>
                      </CTooltip>
                      
                      <CDropdown>
                        <CDropdownToggle 
                          color="outline-secondary" 
                          size="sm" 
                          className="rounded-circle"
                        >
                          <CIcon icon={cilPencil} />
                        </CDropdownToggle>
                        <CDropdownMenu>
                          {permiso.estado === 'pendiente' && (
                            <CDropdownItem 
                              onClick={(e) => cambiarEstadoRapido(permiso.id, 'revision', e)}
                            >
                              <CIcon icon={cilCircle} className="me-2" />
                              Marcar como En Revisión
                            </CDropdownItem>
                          )}
                          <CDropdownItem 
                            onClick={(e) => cambiarEstadoRapido(permiso.id, 'aprobado', e)}
                          >
                            <CIcon icon={cilCheckCircle} className="me-2" />
                            Aprobar Permiso
                          </CDropdownItem>
                          <CDropdownItem 
                            onClick={(e) => cambiarEstadoRapido(permiso.id, 'rechazado', e)}
                          >
                            <CIcon icon={cilWarning} className="me-2" />
                            Rechazar Permiso
                          </CDropdownItem>
                          
                          {/* Divider sin prop boolean */}
                          <hr className="dropdown-divider" />
                          
                          <CDropdownItem 
                            onClick={(e) => handleAsignarClick(permiso.id, e)}
                          >
                            <CIcon icon={cilUser} className="me-2" />
                            Asignar Revisor
                          </CDropdownItem>
                          
                          {/* Divider sin prop boolean */}
                          <hr className="dropdown-divider" />
                          
                          <CDropdownItem>
                            <CIcon icon={cilShare} className="me-2" />
                            Generar Certificado
                          </CDropdownItem>
                        </CDropdownMenu>
                      </CDropdown>
                      
                      <CTooltip content="Eliminar">
                        <CButton 
                          color="outline-danger" 
                          size="sm" 
                          onClick={(e) => handleDelete(permiso.id, e)}
                          disabled={deleting}
                          className="rounded-circle"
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
      <CModal visible={modalAsignacion} onClose={() => setModalAsignacion(false)}>
        <CModalHeader>
          <CModalTitle>Asignar Permiso a Revisor Técnico</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CAlert color="info" className="border-0 rounded-3">
            <div className="d-flex">
              <CIcon icon={cilInfo} className="me-2" />
              <div>
                <h6 className="alert-heading">Asignación de Revisor</h6>
                <p className="mb-0">
                  Selecciona el revisor técnico que evaluará este permiso.
                  El revisor recibirá una notificación automática.
                </p>
              </div>
            </div>
          </CAlert>

          <div className="mb-3">
            <label className="form-label fw-semibold">Seleccionar Revisor:</label>
            <CFormSelect 
              value={revisorSeleccionado}
              onChange={(e) => setRevisorSeleccionado(e.target.value)}
            >
              <option value="">Selecciona un revisor...</option>
              {revisores.map((revisor) => (
                <option key={revisor.id} value={revisor.id}>
                  {revisor.nombre} - {revisor.especialidad}
                </option>
              ))}
            </CFormSelect>
          </div>

          {revisorSeleccionado && (
            <div className="rounded-3 p-3 eco-surface">
              <h6 className="fw-bold mb-2">Información del revisor:</h6>
              <p className="mb-1">
                <small className="text-muted">ID:</small> {revisorSeleccionado}
              </p>
              <p className="mb-1">
                <small className="text-muted">Nombre:</small> {
                  revisores.find(r => r.id === revisorSeleccionado)?.nombre
                }
              </p>
              <p className="mb-0">
                <small className="text-muted">Especialidad:</small> {
                  revisores.find(r => r.id === revisorSeleccionado)?.especialidad
                }
              </p>
            </div>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton 
            color="secondary" 
            onClick={() => setModalAsignacion(false)}
          >
            Cancelar
          </CButton>
          <CButton 
            color="primary" 
            onClick={confirmarAsignacion}
            disabled={!revisorSeleccionado}
          >
            <CIcon icon={cilCheckCircle} className="me-2" />
            Asignar Revisor
          </CButton>
        </CModalFooter>
      </CModal>

      {/* CORREGIDO: Estilos sin prop jsx */}
      <style>{`
        .hover-row:hover {
          background-color: rgba(0, 123, 255, 0.05) !important;
          cursor: pointer;
        }
        .cursor-pointer {
          cursor: pointer;
        }
      `}</style>
    </>
  );
};

export default ListaGestionPermisos;