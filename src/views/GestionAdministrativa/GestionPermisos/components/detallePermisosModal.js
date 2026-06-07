import React, { useState } from 'react';
import {
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CButton,
  CRow,
  CCol,
  CBadge,
  CCard,
  CCardBody,
  CFormSelect,
  CAlert,
  CProgress,
  CProgressBar,
  CTabs,
  CNav,
  CNavItem,
  CNavLink,
  CTabContent,
  CTabPane,
  CListGroup,
  CListGroupItem,
  CForm,
  CFormTextarea,
  CFormInput,
  CInputGroup,
  CInputGroupText
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import {
  cilX,
  cilPencil,
  cilCheckCircle,
  cilClock,
  cilWarning,
  cilLocationPin,
  cilCalendar,
  cilUser,
  cilFile,
  cilBuilding,
  cilCircle,
  cilSend,
  cilTrash,
  cilInfo,
  cilArrowRight,
  cilTag,
  cilList,
  cilNotes,
  cilShieldAlt,
  cilArrowBottom,
  cilArrowTop,
} from '@coreui/icons';
import { 
  formatearFecha, 
  getTipoLabel, 
  getEstadoLabel,
  calcularDiasRestantes,
  formatearRUC
} from '../utils/permisosUtils';

const DetallePermisoModal = ({ 
  visible, 
  onClose, 
  permiso, 
  onEstadoChange,
  onAsignar 
}) => {
  const [comentario, setComentario] = useState('');
  const [activeTab, setActiveTab] = useState('general');
  const [revisorSeleccionado, setRevisorSeleccionado] = useState('');

  if (!permiso) return null;

  const revisores = [
    { id: 'TEC-001', nombre: 'Ing. Carlos Rodríguez', especialidad: 'Forestal', disponible: true },
    { id: 'TEC-002', nombre: 'Ing. María González', especialidad: 'Hídrico', disponible: true },
    { id: 'TEC-003', nombre: 'Ing. José Martínez', especialidad: 'Residuos', disponible: true },
    { id: 'TEC-004', nombre: 'Ing. Ana López', especialidad: 'Emisiones', disponible: false },
    { id: 'TEC-005', nombre: 'Ing. Pedro Sánchez', especialidad: 'Construcción', disponible: true }
  ];

  const getPrioridadBadge = (prioridad) => {
    const config = {
      alta: { color: 'danger', icon: '🚨', text: 'Alta' },
      media: { color: 'warning', icon: '⚠️', text: 'Media' },
      baja: { color: 'success', icon: '📄', text: 'Baja' }
    };
    const item = config[prioridad] || { color: 'secondary', icon: '📊', text: prioridad };
    return (
      <CBadge color={item.color} className="px-3 py-2 d-flex align-items-center">
        <span className="me-2">{item.icon}</span>
        {item.text}
      </CBadge>
    );
  };

  const getEstadoBadge = (estado) => {
    const config = {
      pendiente: { color: 'warning', icon: cilClock, text: 'Pendiente' },
      revision: { color: 'info', icon: cilPencil, text: 'En Revisión' },
      aprobado: { color: 'success', icon: cilCheckCircle, text: 'Aprobado' },
      rechazado: { color: 'danger', icon: cilWarning, text: 'Rechazado' },
      vencido: { color: 'secondary', icon: cilCalendar, text: 'Vencido' }
    };
    const item = config[estado] || { color: 'secondary', icon: cilInfo, text: estado };
    return (
      <CBadge color={item.color} className="px-3 py-2 d-flex align-items-center">
        <CIcon icon={item.icon} className="me-2" />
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

  const getProgresoEstado = () => {
    const progreso = {
      pendiente: 25,
      revision: 50,
      aprobado: 100,
      rechazado: 100,
      vencido: 100
    };
    return progreso[permiso.estado] || 25;
  };

  const handleCambiarEstado = (nuevoEstado) => {
    if (window.confirm(`¿Cambiar estado a "${getEstadoLabel(nuevoEstado)}"?`)) {
      onEstadoChange(permiso.id, nuevoEstado);
    }
  };

  const handleAsignarRevisor = () => {
    if (!revisorSeleccionado) {
      alert('Selecciona un revisor primero');
      return;
    }
    
    const revisor = revisores.find(r => r.id === revisorSeleccionado);
    
    if (window.confirm(`¿Asignar este permiso a ${revisor.nombre}?`)) {
      onAsignar(permiso.id, revisorSeleccionado);
      onClose();
    }
  };

  const handleGenerarCertificado = () => {
    if (window.confirm('¿Generar certificado de aprobación?')) {
      alert('✅ Certificado generado exitosamente');
      // Aquí iría la lógica para generar el PDF
    }
  };

  const handleRenovarPermiso = () => {
    if (window.confirm('¿Renovar este permiso por un año más?')) {
      const nuevaFecha = new Date(permiso.fechaVencimiento);
      nuevaFecha.setFullYear(nuevaFecha.getFullYear() + 1);
      
      alert(`✅ Permiso renovado hasta ${nuevaFecha.toLocaleDateString('es-VE')}`);
      // Aquí iría la lógica para actualizar la fecha de vencimiento
    }
  };

  const renderDocumentos = () => {
    if (!permiso.documentos || permiso.documentos.length === 0) {
      return (
        <div className="text-center py-5">
          <div className="eco-surface rounded-circle p-4 d-inline-block mb-3">
            <CIcon icon={cilFile} size="xl" className="text-muted" />
          </div>
          <h6 className="text-muted mb-3">No hay documentos adjuntos</h6>
          <p className="text-muted">
            Esta solicitud de permiso no tiene documentos asociados
          </p>
          <CButton color="primary">
            <CIcon icon={cilArrowTop} className="me-2" />
            Subir Documentos
          </CButton>
        </div>
      );
    }

    return (
      <CCard className="border-0 shadow-sm">
        <CCardBody>
          <h6 className="fw-bold mb-3">📄 Documentación Adjunta</h6>
          
          <CAlert color={permiso.documentos.length >= 3 ? 'success' : 'warning'} className="border-0 rounded-3 mb-4">
            <div className="d-flex align-items-center">
              <CIcon icon={permiso.documentos.length >= 3 ? cilCheckCircle : cilWarning} className="me-2" />
              <div>
                <small>
                  <strong>{permiso.documentos.length} documentos</strong> adjuntos
                  {permiso.documentos.length >= 3 
                    ? ' - Documentación completa ✓' 
                    : ' - Documentación incompleta'}
                </small>
              </div>
            </div>
          </CAlert>

          <CRow className="g-3">
            {permiso.documentos.map((documento, index) => (
              <CCol xs={12} md={6} key={index}>
                <div className="rounded-3 p-3 h-100">
                  <div className="d-flex align-items-center mb-2">
                    <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3">
                      <CIcon icon={cilFile} className="text-primary" />
                    </div>
                    <div className="flex-grow-1">
                      <div className="fw-semibold">{documento}</div>
                      <small className="text-muted">PDF • 2.4 MB</small>
                    </div>
                  </div>
                  <div className="d-flex gap-2">
                    <CButton 
                      size="sm" 
                      color="outline-primary" 
                      className="flex-grow-1"
                    >
                      <CIcon icon={cilArrowBottom} className="me-1" />
                      Descargar
                    </CButton>
                    <CButton 
                      size="sm" 
                      color="outline-info"
                    >
                      <CIcon icon={cilFile} className="me-1" />
                      Ver
                    </CButton>
                  </div>
                </div>
              </CCol>
            ))}
          </CRow>

          <div className="mt-4">
            <h6 className="fw-bold mb-3">📤 Subir nuevo documento</h6>
            <CInputGroup>
              <CFormInput type="file" />
              <CButton color="primary">
                <CIcon icon={cilArrowTop} className="me-2" />
                Subir
              </CButton>
            </CInputGroup>
            <small className="text-muted mt-2">
              Formatos aceptados: PDF, DOC, DOCX, JPG, PNG (Máx. 10MB)
            </small>
          </div>
        </CCardBody>
      </CCard>
    );
  };

  const renderCondiciones = () => {
    if (!permiso.condiciones || permiso.condiciones.length === 0) {
      return (
        <div className="text-center py-4">
          <div className="eco-surface rounded-circle p-3 d-inline-block mb-2">
            <CIcon icon={cilNotes} size="xl" className="text-muted" />
          </div>
          <p className="text-muted mb-0">No hay condiciones especiales</p>
        </div>
      );
    }

    return (
      <CCard className="border-0 shadow-sm">
        <CCardBody>
          <h6 className="fw-bold mb-3">📝 Condiciones del Permiso</h6>
          <CListGroup flush>
            {permiso.condiciones.map((condicion, index) => (
              <CListGroupItem key={index} className="border-0 px-0 py-2">
                <div className="d-flex align-items-start">
                  <CBadge color="primary" className="me-2 mt-1">✓</CBadge>
                  <span>{condicion}</span>
                </div>
              </CListGroupItem>
            ))}
          </CListGroup>
        </CCardBody>
      </CCard>
    );
  };

  const diasRestantes = calcularDiasRestantes(permiso.fechaVencimiento);

  return (
    <CModal 
      visible={visible} 
      onClose={onClose} 
      size="xl"
      backdrop="static"
      scrollable
    >
      <CModalHeader className="bg-primary text-white border-0">
        <div className="d-flex align-items-center w-100">
          <div className="bg-white bg-opacity-25 rounded-circle p-2 me-3">
            <CIcon icon={cilCircle} className="text-white" />
          </div>
          <div className="flex-grow-1">
            <CModalTitle className="h4 fw-bold mb-1">
              {permiso.id} - {getTipoLabel(permiso.tipo)}
            </CModalTitle>
            <small className="opacity-75">
              {permiso.subTipo} • {formatearFecha(permiso.fechaSolicitud)}
            </small>
          </div>

        </div>
      </CModalHeader>

      <CModalBody className="pt-4">
        {/* Header del permiso */}
        <div className="text-center mb-4">
          <div className="d-flex justify-content-center align-items-center gap-3 mb-3">
            {getPrioridadBadge(permiso.prioridad)}
            {getEstadoBadge(permiso.estado)}
          </div>
          
          <div className="mb-4">
            <small className="text-muted d-block mb-1">Progreso de la solicitud</small>
            <CProgress style={{ height: '8px' }}>
              <CProgressBar 
                color={permiso.estado === 'aprobado' ? 'success' : 'primary'} 
                value={getProgresoEstado()}
              />
            </CProgress>
            <small className="text-muted mt-2">{getProgresoEstado()}% completado</small>
          </div>
        </div>

        {/* Navegación por tabs */}
        {/* CORREGIDO: Usar onActiveTabChange en lugar de data-tab */}
        <CTabs activeTab={activeTab} onActiveTabChange={(tabId) => setActiveTab(tabId)}>
          <CNav variant="underline" className="mb-4">
            <CNavItem>
              <CNavLink 
                onClick={() => setActiveTab('general')}
                active={activeTab === 'general'}
              >
                <CIcon icon={cilInfo} className="me-2" />
                General
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink 
                onClick={() => setActiveTab('solicitante')}
                active={activeTab === 'solicitante'}
              >
                <CIcon icon={cilBuilding} className="me-2" />
                Solicitante
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink 
                onClick={() => setActiveTab('documentos')}
                active={activeTab === 'documentos'}
              >
                <CIcon icon={cilFile} className="me-2" />
                Documentos
                <CBadge color={permiso.documentos?.length >= 3 ? 'success' : 'warning'} className="ms-2">
                  {permiso.documentos?.length || 0}
                </CBadge>
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink 
                onClick={() => setActiveTab('condiciones')}
                active={activeTab === 'condiciones'}
              >
                <CIcon icon={cilNotes} className="me-2" />
                Condiciones
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink 
                onClick={() => setActiveTab('acciones')}
                active={activeTab === 'acciones'}
              >
                <CIcon icon={cilPencil} className="me-2" />
                Acciones
              </CNavLink>
            </CNavItem>
          </CNav>

          <CTabContent>
            {/* Tab General */}
            <CTabPane visible={activeTab === 'general'}>
              <CRow className="g-4">
                <CCol lg={6}>
                  <CCard className="border-0 shadow-sm h-100">
                    <CCardBody>
                      <h6 className="fw-bold mb-3">📋 Información del Permiso</h6>
                      
                      <CListGroup flush>
                        <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                          <div>
                            <small className="text-muted d-block">ID Permiso</small>
                            <span className="fw-semibold">{permiso.id}</span>
                          </div>
                          <CBadge color="primary">#</CBadge>
                        </CListGroupItem>
                        
                        <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                          <div>
                            <small className="text-muted d-block">Tipo de permiso</small>
                            <span className="fw-semibold">{getTipoLabel(permiso.tipo)}</span>
                          </div>
                          <div className="fs-4">{getTipoIcon(permiso.tipo)}</div>
                        </CListGroupItem>
                        
                        <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                          <div>
                            <small className="text-muted d-block">Sub-tipo</small>
                            <span className="fw-semibold">{permiso.subTipo}</span>
                          </div>
                          <CIcon icon={cilTag} className="text-secondary" />
                        </CListGroupItem>
                        
                        <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                          <div>
                            <small className="text-muted d-block">Fecha solicitud</small>
                            <span className="fw-semibold">{formatearFecha(permiso.fechaSolicitud)}</span>
                          </div>
                          <CIcon icon={cilCalendar} className="text-secondary" />
                        </CListGroupItem>
                        
                        {permiso.fechaVencimiento && (
                          <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                            <div>
                              <small className="text-muted d-block">Fecha vencimiento</small>
                              <span className="fw-semibold">
                                {formatearFecha(permiso.fechaVencimiento)}
                              </span>
                            </div>
                            <CBadge color={diasRestantes <= 30 ? 'warning' : 'success'}>
                              {diasRestantes > 0 ? `${diasRestantes} días` : 'Vencido'}
                            </CBadge>
                          </CListGroupItem>
                        )}
                        
                        {permiso.fechaAprobacion && (
                          <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                            <div>
                              <small className="text-muted d-block">Fecha aprobación</small>
                              <span className="fw-semibold">
                                {formatearFecha(permiso.fechaAprobacion)}
                              </span>
                            </div>
                            <CBadge color="success">✓</CBadge>
                          </CListGroupItem>
                        )}
                      </CListGroup>
                    </CCardBody>
                  </CCard>
                </CCol>

                <CCol lg={6}>
                  <CCard className="border-0 shadow-sm h-100">
                    <CCardBody>
                      <h6 className="fw-bold mb-3">📍 Ubicación y Actividad</h6>
                      
                      <CListGroup flush>
                        <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                          <div>
                            <small className="text-muted d-block">Estado</small>
                            <span className="fw-semibold">{permiso.estadoUbicacion}</span>
                          </div>
                          <CBadge color="primary">📍</CBadge>
                        </CListGroupItem>
                        
                        <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                          <div>
                            <small className="text-muted d-block">Municipio</small>
                            <span className="fw-semibold">{permiso.municipio}</span>
                          </div>
                          <CBadge color="info">🏙️</CBadge>
                        </CListGroupItem>
                        
                        {permiso.ubicacion && (
                          <CListGroupItem className="border-0 px-0 py-3">
                            <small className="text-muted d-block">Ubicación específica</small>
                            <div className="rounded-3 p-3 eco-surface mt-1">
                              <p className="mb-0">{permiso.ubicacion}</p>
                            </div>
                          </CListGroupItem>
                        )}
                        
                        {permiso.actividad && (
                          <CListGroupItem className="border-0 px-0 py-3">
                            <small className="text-muted d-block">Actividad</small>
                            <div className="rounded-3 p-3 eco-surface mt-1">
                              <p className="mb-0">{permiso.actividad}</p>
                            </div>
                          </CListGroupItem>
                        )}
                        
                        {permiso.superficie && (
                          <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                            <div>
                              <small className="text-muted d-block">Superficie</small>
                              <span className="fw-semibold">{permiso.superficie}</span>
                            </div>
                            <CBadge color="success">📏</CBadge>
                          </CListGroupItem>
                        )}
                        
                        {permiso.caudal && (
                          <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                            <div>
                              <small className="text-muted d-block">Caudal</small>
                              <span className="fw-semibold">{permiso.caudal}</span>
                            </div>
                            <CBadge color="info">💧</CBadge>
                          </CListGroupItem>
                        )}
                      </CListGroup>
                    </CCardBody>
                  </CCard>
                </CCol>
              </CRow>
            </CTabPane>

            {/* Tab Solicitante */}
            <CTabPane visible={activeTab === 'solicitante'}>
              <CRow className="g-4">
                <CCol lg={12}>
                  <CCard className="border-0 shadow-sm">
                    <CCardBody>
                      <h6 className="fw-bold mb-3">👤 Información del Solicitante</h6>
                      
                      <div className="mb-4">
                        <div className="d-flex align-items-center mb-3">
                          <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                            <CIcon icon={cilBuilding} size="xl" className="text-primary" />
                          </div>
                          <div>
                            <h4 className="fw-bold mb-0">{permiso.solicitante}</h4>
                            <p className="text-muted mb-0">RUC: {formatearRUC(permiso.ruc)}</p>
                          </div>
                        </div>
                        
                        <CAlert color="info" className="border-0 rounded-3">
                          <div className="d-flex align-items-center">
                            <CIcon icon={cilShieldAlt} className="me-2" />
                            <small>
                              <strong>Datos verificados:</strong> La información del solicitante ha sido validada
                            </small>
                          </div>
                        </CAlert>
                      </div>

                      <CRow>
                        <CCol md={6}>
                          <CCard className="border-0 shadow-sm mb-4">
                            <CCardBody>
                              <h6 className="fw-bold mb-3">📊 Historial de Permisos</h6>
                              <CListGroup flush>
                                <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-2">
                                  <span>Total de permisos solicitados</span>
                                  <CBadge color="primary">12</CBadge>
                                </CListGroupItem>
                                <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-2">
                                  <span>Permisos aprobados</span>
                                  <CBadge color="success">8</CBadge>
                                </CListGroupItem>
                                <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-2">
                                  <span>Permisos rechazados</span>
                                  <CBadge color="danger">2</CBadge>
                                </CListGroupItem>
                                <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-2">
                                  <span>Permisos vigentes</span>
                                  <CBadge color="info">4</CBadge>
                                </CListGroupItem>
                              </CListGroup>
                            </CCardBody>
                          </CCard>
                        </CCol>
                        
                        <CCol md={6}>
                          <CCard className="border-0 shadow-sm mb-4">
                            <CCardBody>
                              <h6 className="fw-bold mb-3">📞 Contacto</h6>
                              <CListGroup flush>
                                <CListGroupItem className="border-0 px-0 py-2">
                                  <small className="text-muted d-block">Correo electrónico</small>
                                  <span className="fw-semibold">contacto@empresa.com</span>
                                </CListGroupItem>
                                <CListGroupItem className="border-0 px-0 py-2">
                                  <small className="text-muted d-block">Teléfono</small>
                                  <span className="fw-semibold">+58 212-555-1234</span>
                                </CListGroupItem>
                                <CListGroupItem className="border-0 px-0 py-2">
                                  <small className="text-muted d-block">Dirección fiscal</small>
                                  <span className="fw-semibold">Av. Principal, Edificio Centro</span>
                                </CListGroupItem>
                                <CListGroupItem className="border-0 px-0 py-2">
                                  <small className="text-muted d-block">Representante legal</small>
                                  <span className="fw-semibold">Juan Pérez</span>
                                </CListGroupItem>
                              </CListGroup>
                            </CCardBody>
                          </CCard>
                        </CCol>
                      </CRow>
                      
                      {permiso.observaciones && (
                        <div className="mt-4">
                          <h6 className="fw-bold mb-3">📝 Observaciones del Caso</h6>
                          <div className="rounded-3 p-3 eco-surface">
                            <p className="mb-0">{permiso.observaciones}</p>
                          </div>
                        </div>
                      )}
                    </CCardBody>
                  </CCard>
                </CCol>
              </CRow>
            </CTabPane>

            {/* Tab Documentos */}
            <CTabPane visible={activeTab === 'documentos'}>
              {renderDocumentos()}
            </CTabPane>

            {/* Tab Condiciones */}
            <CTabPane visible={activeTab === 'condiciones'}>
              {renderCondiciones()}
            </CTabPane>

            {/* Tab Acciones */}
            <CTabPane visible={activeTab === 'acciones'}>
              <CRow className="g-4">
                <CCol lg={6}>
                  <CCard className="border-0 shadow-sm">
                    <CCardBody>
                      <h6 className="fw-bold mb-3">⚡ Cambiar Estado</h6>
                      
                      <div className="d-grid gap-2 mb-4">
                        {[
                          { estado: 'revision', label: 'Marcar como En Revisión', color: 'info', icon: cilPencil },
                          { estado: 'aprobado', label: 'Aprobar Permiso', color: 'success', icon: cilCheckCircle },
                          { estado: 'rechazado', label: 'Rechazar Permiso', color: 'danger', icon: cilWarning },
                          { estado: 'vencido', label: 'Marcar como Vencido', color: 'secondary', icon: cilCalendar }
                        ].map((accion) => (
                          <CButton 
                            key={accion.estado}
                            color={accion.color}
                            className="d-flex align-items-center justify-content-start py-3"
                            onClick={() => handleCambiarEstado(accion.estado)}
                          >
                            <CIcon icon={accion.icon} className="me-3" />
                            {accion.label}
                          </CButton>
                        ))}
                      </div>

                      <div className="mt-4">
                        <h6 className="fw-bold mb-3">📝 Comentario Interno</h6>
                        <CForm>
                          <CFormTextarea
                            placeholder="Agrega un comentario interno sobre este permiso..."
                            value={comentario}
                            onChange={(e) => setComentario(e.target.value)}
                            rows={4}
                          />
                          <CButton color="primary" className="mt-2">
                            <CIcon icon={cilPencil} className="me-2" />
                            Guardar Comentario
                          </CButton>
                        </CForm>
                      </div>
                    </CCardBody>
                  </CCard>
                </CCol>

                <CCol lg={6}>
                  <CCard className="border-0 shadow-sm">
                    <CCardBody>
                      <h6 className="fw-bold mb-3">👥 Asignar Revisor Técnico</h6>
                      
                      <div className="mb-4">
                        <CFormSelect
                          value={revisorSeleccionado}
                          onChange={(e) => setRevisorSeleccionado(e.target.value)}
                          className="mb-3"
                        >
                          <option value="">Seleccionar revisor...</option>
                          {revisores
                            .filter(r => r.disponible)
                            .map((revisor) => (
                              <option key={revisor.id} value={revisor.id}>
                                {revisor.nombre} - {revisor.especialidad}
                              </option>
                            ))}
                        </CFormSelect>

                        {revisorSeleccionado && (
                          <CAlert color="info" className="border-0 rounded-3">
                            <div className="d-flex align-items-center">
                              <CIcon icon={cilInfo} className="me-2" />
                              <div>
                                <small className="fw-bold d-block">
                                  {revisores.find(r => r.id === revisorSeleccionado)?.nombre}
                                </small>
                                <small className="text-muted">
                                  Especialidad: {revisores.find(r => r.id === revisorSeleccionado)?.especialidad}
                                </small>
                              </div>
                            </div>
                          </CAlert>
                        )}

                        <CButton 
                          color="primary" 
                          className="w-100 mt-3"
                          onClick={handleAsignarRevisor}
                          disabled={!revisorSeleccionado}
                        >
                          <CIcon icon={cilUser} className="me-2" />
                          Asignar Revisor Seleccionado
                        </CButton>
                      </div>

                      <div className="mt-4">
                        <h6 className="fw-bold mb-3">📄 Generar Certificado</h6>
                        <CAlert color="success" className="border-0 rounded-3">
                          <div className="d-flex align-items-start">
                            <CIcon icon={cilCircle} className="me-2 mt-1" />
                            <div>
                              <h6 className="alert-heading">Certificado de Aprobación</h6>
                              <p className="mb-2">
                                Genera un certificado oficial de aprobación del permiso.
                                El certificado incluye todos los detalles y condiciones.
                              </p>
                            </div>
                          </div>
                        </CAlert>
                        
                        <CButton 
                          color="success" 
                          className="w-100 mb-3"
                          onClick={handleGenerarCertificado}
                          disabled={permiso.estado !== 'aprobado'}
                        >
                          <CIcon icon={cilCircle} className="me-2" />
                          Generar Certificado
                        </CButton>
                        
                        {permiso.fechaVencimiento && diasRestantes <= 60 && (
                          <>
                            <h6 className="fw-bold mb-3 mt-4">🔄 Renovar Permiso</h6>
                            <CButton 
                              color="warning" 
                              className="w-100"
                              onClick={handleRenovarPermiso}
                            >
                              <CIcon icon={cilCalendar} className="me-2" />
                              Renovar por 1 año más
                            </CButton>
                          </>
                        )}
                      </div>
                    </CCardBody>
                  </CCard>
                </CCol>
              </CRow>
            </CTabPane>
          </CTabContent>
        </CTabs>
      </CModalBody>

      <CModalFooter className="border-top-0 eco-surface">
        <div className="d-flex justify-content-between w-100">
          <div>
            <CButton 
              color="outline-secondary" 
              onClick={onClose}
            >
              Cerrar
            </CButton>
          </div>
          
          <div className="d-flex gap-3">
            <CButton 
              color="outline-danger"
              onClick={() => {
                if (window.confirm('¿Estás seguro de eliminar este permiso?\nEsta acción no se puede deshacer.')) {
                  alert('Permiso eliminado');
                  onClose();
                }
              }}
            >
              <CIcon icon={cilTrash} className="me-2" />
              Eliminar
            </CButton>
            
            <CButton 
              color="primary"
              onClick={() => {
                // Lógica para generar reporte
                alert('Reporte generado exitosamente');
              }}
            >
              <CIcon icon={cilFile} className="me-2" />
              Generar Reporte
            </CButton>
          </div>
        </div>
      </CModalFooter>
    </CModal>
  );
};

export default DetallePermisoModal;