// components/listaGestion.js - VERSIÓN CON ESTILOS MINEC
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
  CAlert,
  CCard,
  CCardBody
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
  cilSend,
  cilShare,
  cilArrowRight,
  cilInfo,
  cilSearch,
  cilFilter,
} from '@coreui/icons';

// Importar desde utils CORREGIDO
import { formatearFecha, getTipoLabel } from '../utils/gestionUtils';
import useConfirmModal from '../../../usuarios/_shared/useConfirmModal';
import useToast from '../../../usuarios/_shared/useToast';

const ListaGestion = ({ 
  denuncias, 
  cuadrillas = [],
  loading, 
  onSelectDenuncia, 
  onEstadoChange, 
  onAsignar 
}) => {
  const { confirm, ConfirmModal } = useConfirmModal();
  const { showToast } = useToast();
  
  const [asignandoId, setAsignandoId] = useState(null);
  const [cuadrillaSeleccionada, setCuadrillaSeleccionada] = useState('');
  const [modalAsignacion, setModalAsignacion] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [filtroEstado, setFiltroEstado] = useState('todos');

  const getPrioridadBadge = (prioridad) => {
    const config = {
      alta: { 
        color: 'danger', 
        icon: '🚨', 
        text: 'Alta',
        class: 'bg-danger bg-opacity-10 text-danger border-danger border'
      },
      media: { 
        color: 'warning', 
        icon: '⚠️', 
        text: 'Media',
        class: 'bg-warning bg-opacity-10 text-warning border-warning border'
      },
      baja: { 
        color: 'success', 
        icon: '🌿', 
        text: 'Baja',
        class: 'bg-success bg-opacity-10 text-success border-success border'
      }
    };
    const item = config[prioridad] || { 
      color: 'secondary', 
      icon: '📊', 
      text: prioridad,
      class: 'bg-secondary bg-opacity-10 text-secondary border-secondary border'
    };
    
    return (
      <div className={`badge ${item.class} px-3 py-2 rounded-pill fw-semibold d-inline-flex align-items-center gap-1`}>
        <span className="fs-6">{item.icon}</span>
        <span>{item.text}</span>
      </div>
    );
  };

  const getEstadoBadge = (estado) => {
    const config = {
      pendiente: { 
        color: 'warning', 
        icon: cilClock, 
        text: 'Pendiente',
        class: 'bg-warning bg-opacity-10 text-warning border-warning border'
      },
      investigando: { 
        color: 'info', 
        icon: cilSearch, 
        text: 'Investigando',
        class: 'bg-info bg-opacity-10 text-info border-info border'
      },
      asignada: { 
        color: 'primary', 
        icon: cilUser, 
        text: 'Asignada',
        class: 'bg-primary bg-opacity-10 text-primary border-primary border'
      },
      en_proceso: { 
        color: 'dark', 
        icon: cilPencil, 
        text: 'En Proceso',
        class: 'bg-dark bg-opacity-10 text-dark border-dark border'
      },
      resuelta: { 
        color: 'success', 
        icon: cilCheckCircle, 
        text: 'Resuelta',
        class: 'bg-success bg-opacity-10 text-success border-success border'
      }
    };
    const item = config[estado] || { 
      color: 'secondary', 
      icon: cilInfo, 
      text: estado,
      class: 'bg-secondary bg-opacity-10 text-secondary border-secondary border'
    };
    
    return (
      <div className={`badge ${item.class} px-3 py-2 rounded-pill fw-semibold d-inline-flex align-items-center gap-1`}>
        <CIcon icon={item.icon} size="sm" className="me-1" />
        <span>{item.text}</span>
      </div>
    );
  };

  const getTipoIcon = (tipo) => {
    const iconos = {
      deforestacion: '🌳',
      contaminacion_agua: '💧',
      contaminacion_aire: '💨',
      fauna_silvestre: '🐾',
      residuos_solidos: '🗑️',
      mineria_ilegal: '⛏️',
      urbanismo: '🏗️',
      otros: '📝'
    };
    return iconos[tipo] || '📋';
  };

  const getTipoColor = (tipo) => {
    const colores = {
      deforestacion: 'success',
      contaminacion_agua: 'info',
      contaminacion_aire: 'warning',
      fauna_silvestre: 'danger',
      residuos_solidos: 'secondary',
      mineria_ilegal: 'dark',
      urbanismo: 'primary',
      otros: 'light'
    };
    return colores[tipo] || 'primary';
  };

  const getTipoClass = (tipo) => {
    const classes = {
      deforestacion: 'bg-success bg-opacity-10 border-success',
      contaminacion_agua: 'bg-info bg-opacity-10 border-info',
      contaminacion_aire: 'bg-warning bg-opacity-10 border-warning',
      fauna_silvestre: 'bg-danger bg-opacity-10 border-danger',
      residuos_solidos: 'bg-secondary bg-opacity-10 border-secondary',
      mineria_ilegal: 'bg-dark bg-opacity-10 border-dark',
      urbanismo: 'bg-primary bg-opacity-10 border-primary',
      otros: 'eco-surface border'
    };
    return classes[tipo] || 'bg-primary bg-opacity-10 border-primary';
  };

  const denunciasFiltradas = filtroEstado === 'todos' 
    ? denuncias 
    : denuncias.filter(d => d.estado === filtroEstado);

  const handleAsignarClick = (denunciaId) => {
    setAsignandoId(denunciaId);
    setModalAsignacion(true);
  };

  const confirmarAsignacion = () => {
    if (cuadrillaSeleccionada && asignandoId) {
      onAsignar(asignandoId, cuadrillaSeleccionada);
      setModalAsignacion(false);
      setAsignandoId(null);
      setCuadrillaSeleccionada('');
      showToast('Cuadrilla asignada', `Denuncia asignada exitosamente. El estado cambió a "Asignada"`, 'success');
    }
  };

  const cambiarEstadoRapido = async (denunciaId, nuevoEstado) => {
    const ok = await confirm(
      'Cambiar estado',
      `¿Cambiar estado a "${nuevoEstado}"?`,
      { confirmLabel: 'Cambiar', cancelLabel: 'Cancelar', variant: 'warning', icon: cilPencil }
    );
    if (ok) {
      const estadoLabels = {
        investigando: 'Investigando',
        en_proceso: 'En Proceso',
        resuelta: 'Resuelta',
        eliminada: 'Eliminada'
      };
      onEstadoChange(denunciaId, nuevoEstado);
      showToast('Estado actualizado', `Denuncia cambiada a "${estadoLabels[nuevoEstado] || nuevoEstado}"`, 'success');
    }
  };

  const handleDelete = async (denunciaId) => {
    const ok = await confirm(
      'Eliminar denuncia',
      '¿Estás seguro de eliminar esta denuncia? Esta acción no se puede deshacer.',
      { confirmLabel: 'Eliminar', cancelLabel: 'Cancelar', variant: 'danger', icon: cilTrash }
    );
    if (ok) {
      onEstadoChange(denunciaId, 'eliminada');
    }
  };

  const getCuadrillaColor = (cuadrillaId) => {
    const colores = ['primary', 'success', 'warning', 'danger', 'info', 'secondary'];
    const idx = cuadrillas.findIndex(c => c.id === cuadrillaId);
    return idx >= 0 ? colores[idx % colores.length] : 'secondary';
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <CSpinner color="primary" />
        <p className="text-muted mt-3 fw-medium">Cargando denuncias...</p>
      </div>
    );
  }

  if (!denuncias || denuncias.length === 0) {
    return (
      <CCard className="eco-card border-0 shadow-sm">
        <CCardBody className="text-center py-5">
          <div className="bg-eco-soft rounded-circle p-4 d-inline-block mb-4">
            <CIcon icon={cilInfo} size="xxl" className="text-eco" />
          </div>
          <h4 className="text-muted fw-semibold mb-2">No hay denuncias disponibles</h4>
          <p className="text-minec-muted mb-4">Prueba con otros filtros de búsqueda o crea una nueva denuncia.</p>
          <CButton 
            color="primary" 
            className="btn-minec fw-semibold"
            onClick={() => showToast('Crear denuncia', 'Función de creación de denuncia en desarrollo', 'info')}
          >
            <CIcon icon={cilPencil} className="me-2" />
            Crear primera denuncia
          </CButton>
        </CCardBody>
      </CCard>
    );
  }

  return (
    <>
      <CCard className="eco-card border-0 shadow-sm">
        <CCardBody className="p-0">
          {/* Filtros rápidos */}
          <div className="eco-surface p-4 border-bottom">
            <div className="row align-items-center">
              <div className="col-md-8">
                <h5 className="fw-bold text-montserrat mb-0 d-flex align-items-center">
                  <CIcon icon={cilFilter} className="me-2 text-eco" />
                  Gestión de Denuncias
                  <CBadge color="primary" className="ms-2">
                    {denunciasFiltradas.length} registros
                  </CBadge>
                </h5>
                <small className="text-minec-muted">
                  Sistema de seguimiento y gestión ambiental
                </small>
              </div>
              <div className="col-md-4">
                <div className="input-group">
                  <span className="input-group-text bg-eco-soft border-0">
                    <CIcon icon={cilFilter} />
                  </span>
                  <CFormSelect 
                    value={filtroEstado}
                    onChange={(e) => setFiltroEstado(e.target.value)}
                    className="input-minec border-0"
                  >
                    <option value="todos">📋 Todos los estados</option>
                    <option value="pendiente">⏳ Pendientes</option>
                    <option value="investigando">🔍 Investigando</option>
                    <option value="asignada">👤 Asignadas</option>
                    <option value="en_proceso">⚙️ En Proceso</option>
                    <option value="resuelta">✅ Resueltas</option>
                  </CFormSelect>
                </div>
              </div>
            </div>
          </div>

          {/* Tabla */}
          <div className="table-responsive">
            <CTable hover responsive className="table-minec align-middle mb-0">
              <CTableHead className="bg-eco-soft">
                <CTableRow>
                  <CTableHeaderCell className="fw-bold text-uppercase text-eco border-0 py-3">
                    <div className="d-flex align-items-center">
                      <CIcon icon={cilCircle} className="me-2" />
                      ID Denuncia
                    </div>
                  </CTableHeaderCell>
                  <CTableHeaderCell className="fw-bold text-uppercase text-eco border-0 py-3">
                    Título / Descripción
                  </CTableHeaderCell>
                  <CTableHeaderCell className="fw-bold text-uppercase text-eco border-0 py-3">
                    Tipo
                  </CTableHeaderCell>
                  <CTableHeaderCell className="fw-bold text-uppercase text-eco border-0 py-3">
                    Ubicación
                  </CTableHeaderCell>
                  <CTableHeaderCell className="fw-bold text-uppercase text-eco border-0 py-3">
                    Prioridad
                  </CTableHeaderCell>
                  <CTableHeaderCell className="fw-bold text-uppercase text-eco border-0 py-3">
                    Cuadrilla
                  </CTableHeaderCell>
                  <CTableHeaderCell className="fw-bold text-uppercase text-eco border-0 py-3">
                    Estado
                  </CTableHeaderCell>
                  <CTableHeaderCell className="fw-bold text-uppercase text-eco border-0 py-3">
                    Fecha
                  </CTableHeaderCell>
                  <CTableHeaderCell className="fw-bold text-uppercase text-eco border-0 py-3 text-end">
                    Acciones
                  </CTableHeaderCell>
                </CTableRow>
              </CTableHead>

              <CTableBody>
                {denunciasFiltradas.map((denuncia, index) => (
                  <CTableRow 
                    key={denuncia.id} 
                    className={`border-bottom ${index % 2 === 0 ? 'eco-surface' : ''} hover-effect`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => onSelectDenuncia(denuncia)}
                  >
                    <CTableDataCell className="py-3">
                      <div className="d-flex align-items-center">
                        <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3">
                          <span className="text-primary fw-bold">#{denuncia.id.split('-')[1]}</span>
                        </div>
                        <div>
                          <div className="fw-bold text-primary">{denuncia.id}</div>
                          <small className="text-minec-muted">Código único</small>
                        </div>
                      </div>
                    </CTableDataCell>
                    
                    <CTableDataCell className="py-3">
                      <div className="fw-semibold mb-1" style={{ maxWidth: '200px' }}>
                        {denuncia.titulo}
                      </div>
                      <small className="text-minec-muted d-block" style={{ maxWidth: '200px' }}>
                        {denuncia.descripcion?.substring(0, 60)}...
                      </small>
                    </CTableDataCell>
                    
                    <CTableDataCell className="py-3">
                      <div className="d-flex align-items-center">
                        <div className={`${getTipoClass(denuncia.tipo)} rounded-circle p-2 me-3`}>
                          <span className="fs-5">{getTipoIcon(denuncia.tipo)}</span>
                        </div>
                        <div>
                          <div className="small fw-semibold">{getTipoLabel(denuncia.tipo)}</div>
                          <small className="text-minec-muted">Tipo ambiental</small>
                        </div>
                      </div>
                    </CTableDataCell>
                    
                    <CTableDataCell className="py-3">
                      <div className="d-flex align-items-center">
                        <div className="bg-info bg-opacity-10 rounded-circle p-2 me-3">
                          <CIcon icon={cilLocationPin} className="text-info" />
                        </div>
                        <div>
                          <div className="small fw-semibold">{denuncia.municipio}</div>
                          <small className="text-minec-muted">{denuncia.estadoUbicacion}</small>
                        </div>
                      </div>
                    </CTableDataCell>
                    
                    <CTableDataCell className="py-3">
                      {getPrioridadBadge(denuncia.prioridad)}
                    </CTableDataCell>
                    
                    <CTableDataCell className="py-3" onClick={(e) => e.stopPropagation()}>
                      {denuncia.cuadrillaId ? (
                        <div className="d-flex align-items-center gap-2">
                          <div className={`rounded-circle p-1`} style={{ width: '8px', height: '8px', backgroundColor: 'var(--cui-success, #1b9e3e)' }}></div>
                          <div>
                            <div className="small fw-semibold">{denuncia.cuadrillaId}</div>
                            <small className="text-minec-muted">
                              {(() => {
                                const c = cuadrillas.find(q => q.id === denuncia.cuadrillaId);
                                return c ? c.zona || c.nombre : '';
                              })()}
                            </small>
                          </div>
                        </div>
                      ) : (
                        <CButton
                          size="sm"
                          color="warning"
                          variant="outline"
                          className="py-0 px-2"
                          style={{ fontSize: '0.75rem' }}
                          onClick={() => handleAsignarClick(denuncia.id)}
                        >
                          <CIcon icon={cilUser} className="me-1" size="sm" />
                          Asignar
                        </CButton>
                      )}
                    </CTableDataCell>
                    
                    <CTableDataCell className="py-3">
                      <div className="d-flex flex-column gap-2">
                        {getEstadoBadge(denuncia.estado)}
                      </div>
                    </CTableDataCell>
                    
                    <CTableDataCell className="py-3">
                      <div className="d-flex align-items-center">
                        <div className="bg-secondary bg-opacity-10 rounded-circle p-2 me-3">
                          <CIcon icon={cilCalendar} className="text-secondary" />
                        </div>
                        <div>
                          <div className="small fw-semibold">{formatearFecha(denuncia.fecha)}</div>
                          <small className="text-minec-muted">Registro</small>
                        </div>
                      </div>
                    </CTableDataCell>
                    
                    <CTableDataCell className="py-3">
                      <div className="d-flex justify-content-end gap-2">
                        <CTooltip content="Ver detalles">
                          <CButton 
                            color="outline-primary" 
                            size="sm" 
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectDenuncia(denuncia);
                            }}
                            className="btn-icon-minec rounded-circle"
                          >
                            <CIcon icon={cilInfo} />
                          </CButton>
                        </CTooltip>
                        
                        <div onClick={(e) => e.stopPropagation()}>
                        <CDropdown placement="bottom-end">
                          <CDropdownToggle 
                            color="outline-secondary" 
                            size="sm" 
                            className="btn-icon-minec rounded-circle"
                          >
                            <CIcon icon={cilPencil} />
                          </CDropdownToggle>
                          <CDropdownMenu className="border-0 shadow-lg rounded-3">
                            <div className="px-3 py-2 border-bottom">
                              <small className="text-muted fw-bold">CAMBIAR ESTADO</small>
                            </div>
                            <CDropdownItem 
                              onClick={(e) => {
                                e.stopPropagation();
                                cambiarEstadoRapido(denuncia.id, 'investigando');
                              }}
                              className="py-2"
                            >
                              <CIcon icon={cilSearch} className="me-2 text-info" />
                              <span className="fw-medium">Marcar como Investigando</span>
                            </CDropdownItem>
                            <CDropdownItem 
                              onClick={(e) => {
                                e.stopPropagation();
                                cambiarEstadoRapido(denuncia.id, 'en_proceso');
                              }}
                              className="py-2"
                            >
                              <CIcon icon={cilPencil} className="me-2 text-dark" />
                              <span className="fw-medium">Marcar como En Proceso</span>
                            </CDropdownItem>
                            <CDropdownItem 
                              onClick={(e) => {
                                e.stopPropagation();
                                cambiarEstadoRapido(denuncia.id, 'resuelta');
                              }}
                              className="py-2"
                            >
                              <CIcon icon={cilCheckCircle} className="me-2 text-success" />
                              <span className="fw-medium">Marcar como Resuelta</span>
                            </CDropdownItem>
                            <div className="dropdown-divider"></div>
                            <CDropdownItem 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(denuncia.id);
                              }}
                              className="py-2 text-danger"
                            >
                              <CIcon icon={cilTrash} className="me-2" />
                              <span className="fw-medium">Eliminar Denuncia</span>
                            </CDropdownItem>
                          </CDropdownMenu>
                        </CDropdown>
                        </div>
                      </div>
                    </CTableDataCell>
                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
          </div>

          {/* Pie de tabla */}
          {denunciasFiltradas.length > 0 && (
            <div className="eco-surface p-3 border-top">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small className="text-minec-muted">
                    Mostrando {denunciasFiltradas.length} de {denuncias.length} denuncias
                  </small>
                </div>
                <div className="d-flex gap-2">
                  <CButton 
                    color="outline-primary" 
                    size="sm" 
                    className="btn-minec-outline fw-medium"
                  >
                    <CIcon icon={cilShare} className="me-1" />
                    Exportar
                  </CButton>
                  <CButton 
                    color="primary" 
                    size="sm"
                    className="btn-minec fw-medium"
                  >
                    <CIcon icon={cilSend} className="me-1" />
                    Generar Reporte
                  </CButton>
                </div>
              </div>
            </div>
          )}
        </CCardBody>
      </CCard>

      {/* Modal de Asignación */}
      <CModal 
        visible={modalAsignacion} 
        onClose={() => setModalAsignacion(false)}
        className="modal-minec"
      >
        <CModalHeader className="border-bottom-0 pb-0">
          <div className="d-flex align-items-center w-100">
            <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
              <CIcon icon={cilUser} className="text-primary" size="lg" />
            </div>
            <div>
              <CModalTitle className="h5 fw-bold text-montserrat">
                Asignar Denuncia a Cuadrilla
              </CModalTitle>
              <small className="text-minec-muted">
                Asignar denuncia #{asignandoId?.split('-')[1]} a una cuadrilla de trabajo
              </small>
            </div>
          </div>
        </CModalHeader>
        <CModalBody>
          <CAlert color="info" className="border-0 rounded-3 bg-info bg-opacity-10">
            <div className="d-flex">
              <CIcon icon={cilInfo} className="me-2 text-info" />
              <div>
                <h6 className="alert-heading fw-bold">Asignación de Cuadrilla</h6>
                <p className="mb-0">
                  Selecciona la cuadrilla que se encargará de esta denuncia.
                  Una vez asignada, se notificará al equipo correspondiente.
                </p>
              </div>
            </div>
          </CAlert>

          <div className="mb-4">
            <label className="form-label fw-semibold text-montserrat mb-2">
              Seleccionar Cuadrilla:
            </label>
            <CFormSelect 
              value={cuadrillaSeleccionada}
              onChange={(e) => setCuadrillaSeleccionada(e.target.value)}
              className="input-minec"
            >
              <option value="" className="fw-medium">Selecciona una cuadrilla...</option>
              {cuadrillas.map((cuadrilla) => (
                <option key={cuadrilla.id} value={cuadrilla.id} className="fw-medium">
                  {cuadrilla.nombre} - {cuadrilla.zona}
                </option>
              ))}
            </CFormSelect>
          </div>

          {cuadrillaSeleccionada && (
            <CCard className="border-0 shadow-sm">
              <CCardBody>
                <h6 className="fw-bold mb-3 d-flex align-items-center">
                  <CIcon icon={cilInfo} className="me-2 text-eco" />
                  Información de la cuadrilla seleccionada:
                </h6>
                {(() => {
                  const cuadrilla = cuadrillas.find(c => c.id === cuadrillaSeleccionada);
                  return cuadrilla ? (
                    <>
                      <div className="row">
                        <div className="col-6 mb-2">
                          <small className="text-muted d-block">ID Cuadrilla:</small>
                          <span className="fw-semibold">{cuadrilla.id}</span>
                        </div>
                        <div className="col-6 mb-2">
                          <small className="text-muted d-block">Nombre:</small>
                          <span className="fw-semibold">{cuadrilla.nombre}</span>
                        </div>
                        <div className="col-6 mb-2">
                          <small className="text-muted d-block">Zona:</small>
                          <span className="fw-semibold">{cuadrilla.zona}</span>
                        </div>
                        <div className="col-6 mb-2">
                          <small className="text-muted d-block">Estado:</small>
                          <span className="fw-semibold">{cuadrilla.estado}</span>
                        </div>
                        {cuadrilla.supervisor && (
                          <div className="col-12 mb-2">
                            <small className="text-muted d-block">Supervisor:</small>
                            <span className="fw-semibold">{cuadrilla.supervisor}</span>
                          </div>
                        )}
                        {cuadrilla.especialidad && cuadrilla.especialidad.length > 0 && (
                          <div className="col-12 mb-2">
                            <small className="text-muted d-block">Especialidad:</small>
                            <span className="fw-semibold">{cuadrilla.especialidad.join(', ')}</span>
                          </div>
                        )}
                      </div>
                    </>
                  ) : null;
                })()}
              </CCardBody>
            </CCard>
          )}
        </CModalBody>
        <CModalFooter className="border-top-0">
          <CButton 
            color="outline-secondary" 
            onClick={() => setModalAsignacion(false)}
            className="btn-minec-outline fw-semibold"
          >
            Cancelar
          </CButton>
          <CButton 
            color="primary" 
            onClick={confirmarAsignacion}
            disabled={!cuadrillaSeleccionada}
            className="btn-minec fw-semibold"
          >
            <CIcon icon={cilCheckCircle} className="me-2" />
            Asignar Cuadrilla
          </CButton>
        </CModalFooter>
      </CModal>

      {ConfirmModal()}
      </>
  );
};

export default ListaGestion;