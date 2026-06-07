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
} from '../utils/licenciasUtils';

const DetalleLicenciaModal = ({ 
  visible, 
  onClose, 
  licencia, 
  onEstadoChange,
  onAsignar 
}) => {
  const [comentario, setComentario] = useState('');
  const [activeTab, setActiveTab] = useState('general');
  const [analistaSeleccionado, setAnalistaSeleccionado] = useState('');

  if (!licencia) return null;

  const analistas = [
    { id: 'ANA-001', nombre: 'Ing. Carlos Rodríguez', especialidad: 'Operación', disponible: true },
    { id: 'ANA-002', nombre: 'Ing. María González', especialidad: 'Construcción', disponible: true },
    { id: 'ANA-003', nombre: 'Ing. José Martínez', especialidad: 'Modificación', disponible: true },
    { id: 'ANA-004', nombre: 'Ing. Ana López', especialidad: 'Renovación', disponible: false },
    { id: 'ANA-005', nombre: 'Ing. Pedro Sánchez', especialidad: 'Ampliación', disponible: true }
  ];

  const getPrioridadBadge = (prioridad) => {
    const config = {
      alta: { color: 'danger', icon: '🚨', text: 'Alta' },
      media: { color: 'warning', icon: '⚠️', text: 'Media' },
      baja: { color: 'success', icon: '📄', text: 'Baja' }
    };
    const item = config[prioridad] || { color: 'secondary', icon: '📊', text: prioridad };
    return (
      <CBadge color={item.color} className={`px-3 py-2 d-flex align-items-center badge-${item.color === 'success' ? 'nature' : item.color === 'primary' ? 'eco' : item.color}`}>
        <span className="me-2">{item.icon}</span>
        {item.text}
      </CBadge>
    );
  };

  const getEstadoBadge = (estado) => {
    const config = {
      pendiente: { color: 'warning', icon: cilClock, text: 'Pendiente' },
      revision: { color: 'info', icon: cilPencil, text: 'En Revisión' },
      aprobado: { color: 'success', icon: cilCheckCircle, text: 'Aprobada' },
      rechazado: { color: 'danger', icon: cilWarning, text: 'Rechazada' },
      vencido: { color: 'secondary', icon: cilCalendar, text: 'Vencida' }
    };
    const item = config[estado] || { color: 'secondary', icon: cilInfo, text: estado };
    const badgeClass = item.color === 'success' ? 'badge-nature' : 
                      item.color === 'primary' ? 'badge-eco' : 
                      `bg-${item.color} bg-opacity-10 text-${item.color}`;
    
    return (
      <CBadge className={`px-3 py-2 d-flex align-items-center ${badgeClass}`}>
        <CIcon icon={item.icon} className="me-2" />
        {item.text}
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

  const getProgresoEstado = () => {
    const progreso = {
      pendiente: 25,
      revision: 50,
      aprobado: 100,
      rechazado: 100,
      vencido: 100
    };
    return progreso[licencia.estado] || 25;
  };

  const handleCambiarEstado = (nuevoEstado) => {
    if (window.confirm(`¿Cambiar estado a "${getEstadoLabel(nuevoEstado)}"?`)) {
      onEstadoChange(licencia.id, nuevoEstado);
    }
  };

  const handleAsignarAnalista = () => {
    if (!analistaSeleccionado) {
      alert('Selecciona un analista primero');
      return;
    }
    
    const analista = analistas.find(r => r.id === analistaSeleccionado);
    
    if (window.confirm(`¿Asignar esta licencia a ${analista.nombre}?`)) {
      onAsignar(licencia.id, analistaSeleccionado);
      onClose();
    }
  };

  const handleGenerarCertificado = () => {
    if (window.confirm('¿Generar certificado de aprobación?')) {
      alert('✅ Certificado generado exitosamente');
      // Aquí iría la lógica para generar el PDF
    }
  };

  const handleRenovarLicencia = () => {
    if (window.confirm('¿Renovar esta licencia por un año más?')) {
      const nuevaFecha = new Date(licencia.fechaVencimiento);
      nuevaFecha.setFullYear(nuevaFecha.getFullYear() + 1);
      
      alert(`✅ Licencia renovada hasta ${nuevaFecha.toLocaleDateString('es-VE')}`);
      // Aquí iría la lógica para actualizar la fecha de vencimiento
    }
  };

  const renderDocumentos = () => {
    if (!licencia.documentos || licencia.documentos.length === 0) {
      return (
        <div className="text-center py-5">
          <div className="eco-surface rounded-circle p-4 d-inline-block mb-3">
            <CIcon icon={cilFile} size="xl" className="text-minec-muted" />
          </div>
          <h6 className="text-minec-muted mb-3 text-inter">No hay documentos adjuntos</h6>
          <p className="text-minec-muted text-inter">
            Esta solicitud de licencia no tiene documentos asociados
          </p>
          <CButton color="primary" className="btn-minec">
            <CIcon icon={cilArrowTop} className="me-2" />
            Subir Documentos
          </CButton>
        </div>
      );
    }

    return (
      <CCard className="eco-card">
        <CCardBody className="p-4">
          <h6 className="fw-bold mb-3 text-inter">📄 Documentación Adjunta</h6>
          
          <CAlert color={licencia.documentos.length >= 3 ? 'success' : 'warning'} className="border-0 rounded-3 mb-4">
            <div className="d-flex align-items-center">
              <CIcon icon={licencia.documentos.length >= 3 ? cilCheckCircle : cilWarning} className="me-2" />
              <div>
                <small className="text-inter">
                  <strong>{licencia.documentos.length} documentos</strong> adjuntos
                  {licencia.documentos.length >= 3 
                    ? ' - Documentación completa ✓' 
                    : ' - Documentación incompleta'}
                </small>
              </div>
            </div>
          </CAlert>

          <CRow className="g-3">
            {licencia.documentos.map((documento, index) => (
              <CCol xs={12} md={6} key={index}>
                <div className="rounded-3 p-3 h-100 eco-surface">
                  <div className="d-flex align-items-center mb-2">
                    <div className="bg-eco-soft rounded-circle p-2 me-3">
                      <CIcon icon={cilFile} className="text-eco" />
                    </div>
                    <div className="flex-grow-1">
                      <div className="fw-semibold text-inter">{documento}</div>
                      <small className="text-minec-muted text-inter">PDF • 2.4 MB</small>
                    </div>
                  </div>
                  <div className="d-flex gap-2">
                    <CButton 
                      size="sm" 
                      color="outline-primary" 
                      className="flex-grow-1 btn-minec-outline"
                    >
                      <CIcon icon={cilArrowBottom} className="me-1" />
                      Descargar
                    </CButton>
                    <CButton 
                      size="sm" 
                      color="outline-info"
                      className="btn-minec-outline"
                    >
                      <CIcon icon={cilFile} className="me-1" />
                      Ver
                    </CButton>
                  </div>
                </div>
              </CCol>
            ))}
          </CRow>

          <div className="mt-4 pt-4 border-top border-eco-soft">
            <h6 className="fw-bold mb-3 text-inter">📤 Subir nuevo documento</h6>
            <CInputGroup>
              <CFormInput type="file" className="input-minec" />
              <CButton color="primary" className="btn-minec">
                <CIcon icon={cilArrowTop} className="me-2" />
                Subir
              </CButton>
            </CInputGroup>
            <small className="text-minec-muted mt-2 text-inter">
              Formatos aceptados: PDF, DOC, DOCX, JPG, PNG (Máx. 10MB)
            </small>
          </div>
        </CCardBody>
      </CCard>
    );
  };

  const renderCondiciones = () => {
    if (!licencia.condiciones || licencia.condiciones.length === 0) {
      return (
        <div className="text-center py-4">
          <div className="eco-surface rounded-circle p-3 d-inline-block mb-2">
            <CIcon icon={cilNotes} size="xl" className="text-minec-muted" />
          </div>
          <p className="text-minec-muted mb-0 text-inter">No hay condiciones especiales</p>
        </div>
      );
    }

    return (
      <CCard className="eco-card">
        <CCardBody className="p-4">
          <h6 className="fw-bold mb-3 text-inter">📝 Condiciones de la Licencia</h6>
          <CListGroup flush>
            {licencia.condiciones.map((condicion, index) => (
              <CListGroupItem key={index} className="border-0 px-0 py-2">
                <div className="d-flex align-items-start">
                  <CBadge color="primary" className="me-2 mt-1 badge-eco">✓</CBadge>
                  <span className="text-inter">{condicion}</span>
                </div>
              </CListGroupItem>
            ))}
          </CListGroup>
        </CCardBody>
      </CCard>
    );
  };

  const diasRestantes = calcularDiasRestantes(licencia.fechaVencimiento);

  return (
    <CModal 
      visible={visible} 
      onClose={onClose} 
      size="xl"
      backdrop="static"
      scrollable
      className="modal-minec"
    >
      <CModalHeader className="eco-card-header border-0">
        <div className="d-flex align-items-center w-100">
          <div className="bg-eco-soft rounded-circle p-2 me-3">
            <CIcon icon={cilCircle} className="text-eco" />
          </div>
          <div className="flex-grow-1">
            <CModalTitle className="h4 fw-bold mb-1 text-inter">
              {licencia.id} - {getTipoLabel(licencia.tipo)}
            </CModalTitle>
            <small className="text-minec-muted text-inter">
              {licencia.subTipo} • {formatearFecha(licencia.fechaSolicitud)}
            </small>
          </div>
        </div>
      </CModalHeader>

      <CModalBody className="pt-4">
        {/* Header de la licencia */}
        <div className="text-center mb-4">
          <div className="d-flex justify-content-center align-items-center gap-3 mb-3">
            {getPrioridadBadge(licencia.prioridad)}
            {getEstadoBadge(licencia.estado)}
          </div>
          
          <div className="mb-4">
            <small className="text-minec-muted d-block mb-1 text-inter">Progreso de la solicitud</small>
            <CProgress style={{ height: '8px' }} className="rounded-pill">
              <CProgressBar 
                color={licencia.estado === 'aprobado' ? 'success' : 'primary'} 
                value={getProgresoEstado()}
                animated
              />
            </CProgress>
            <small className="text-minec-muted mt-2 text-inter">{getProgresoEstado()}% completado</small>
          </div>
        </div>

        {/* Navegación por tabs */}
        <CTabs activeTab={activeTab} onActiveTabChange={(tabId) => setActiveTab(tabId)}>
          <CNav variant="pills" className="mb-4">
            <CNavItem>
              <CNavLink 
                onClick={() => setActiveTab('general')}
                active={activeTab === 'general'}
                className="text-inter fw-medium"
              >
                <CIcon icon={cilInfo} className="me-2" />
                General
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink 
                onClick={() => setActiveTab('solicitante')}
                active={activeTab === 'solicitante'}
                className="text-inter fw-medium"
              >
                <CIcon icon={cilBuilding} className="me-2" />
                Solicitante
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink 
                onClick={() => setActiveTab('documentos')}
                active={activeTab === 'documentos'}
                className="text-inter fw-medium"
              >
                <CIcon icon={cilFile} className="me-2" />
                Documentos
                <CBadge color={licencia.documentos?.length >= 3 ? 'success' : 'warning'} 
                       className={`ms-2 ${licencia.documentos?.length >= 3 ? 'badge-nature' : ''}`}>
                  {licencia.documentos?.length || 0}
                </CBadge>
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink 
                onClick={() => setActiveTab('condiciones')}
                active={activeTab === 'condiciones'}
                className="text-inter fw-medium"
              >
                <CIcon icon={cilNotes} className="me-2" />
                Condiciones
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink 
                onClick={() => setActiveTab('acciones')}
                active={activeTab === 'acciones'}
                className="text-inter fw-medium"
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
                  <CCard className="eco-card h-100">
                    <CCardBody className="p-4">
                      <h6 className="fw-bold mb-3 text-inter">📋 Información de la Licencia</h6>
                      
                      <CListGroup flush>
                        <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                          <div>
                            <small className="text-minec-muted d-block text-inter">ID Licencia</small>
                            <span className="fw-semibold text-inter">{licencia.id}</span>
                          </div>
                          <CBadge color="primary" className="badge-eco">#</CBadge>
                        </CListGroupItem>
                        
                        <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                          <div>
                            <small className="text-minec-muted d-block text-inter">Tipo de licencia</small>
                            <span className="fw-semibold text-inter">{getTipoLabel(licencia.tipo)}</span>
                          </div>
                          <div className="fs-4">{getTipoIcon(licencia.tipo)}</div>
                        </CListGroupItem>
                        
                        <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                          <div>
                            <small className="text-minec-muted d-block text-inter">Sub-tipo</small>
                            <span className="fw-semibold text-inter">{licencia.subTipo}</span>
                          </div>
                          <CIcon icon={cilTag} className="text-secondary" />
                        </CListGroupItem>
                        
                        <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                          <div>
                            <small className="text-minec-muted d-block text-inter">Fecha solicitud</small>
                            <span className="fw-semibold text-inter">{formatearFecha(licencia.fechaSolicitud)}</span>
                          </div>
                          <CIcon icon={cilCalendar} className="text-secondary" />
                        </CListGroupItem>
                        
                        {licencia.fechaVencimiento && (
                          <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                            <div>
                              <small className="text-minec-muted d-block text-inter">Fecha vencimiento</small>
                              <span className="fw-semibold text-inter">
                                {formatearFecha(licencia.fechaVencimiento)}
                              </span>
                            </div>
                            <CBadge color={diasRestantes <= 30 ? 'warning' : 'success'} 
                                   className={diasRestantes <= 30 ? 'bg-warning bg-opacity-10 text-warning border border-warning border-opacity-25' : 'badge-nature'}>
                              {diasRestantes > 0 ? `${diasRestantes} días` : 'Vencida'}
                            </CBadge>
                          </CListGroupItem>
                        )}
                        
                        {licencia.fechaAprobacion && (
                          <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                            <div>
                              <small className="text-minec-muted d-block text-inter">Fecha aprobación</small>
                              <span className="fw-semibold text-inter">
                                {formatearFecha(licencia.fechaAprobacion)}
                              </span>
                            </div>
                            <CBadge color="success" className="badge-nature">✓</CBadge>
                          </CListGroupItem>
                        )}
                      </CListGroup>
                    </CCardBody>
                  </CCard>
                </CCol>

                <CCol lg={6}>
                  <CCard className="eco-card h-100">
                    <CCardBody className="p-4">
                      <h6 className="fw-bold mb-3 text-inter">📍 Ubicación y Actividad</h6>
                      
                      <CListGroup flush>
                        <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                          <div>
                            <small className="text-minec-muted d-block text-inter">Estado</small>
                            <span className="fw-semibold text-inter">{licencia.estadoUbicacion}</span>
                          </div>
                          <CBadge color="primary" className="badge-eco">📍</CBadge>
                        </CListGroupItem>
                        
                        <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                          <div>
                            <small className="text-minec-muted d-block text-inter">Municipio</small>
                            <span className="fw-semibold text-inter">{licencia.municipio}</span>
                          </div>
                          <CBadge color="info" className="bg-info bg-opacity-10 text-info">🏙️</CBadge>
                        </CListGroupItem>
                        
                        {licencia.ubicacion && (
                          <CListGroupItem className="border-0 px-0 py-3">
                            <small className="text-minec-muted d-block text-inter">Ubicación específica</small>
                            <div className="rounded-3 p-3 eco-surface mt-1">
                              <p className="mb-0 text-inter">{licencia.ubicacion}</p>
                            </div>
                          </CListGroupItem>
                        )}
                        
                        {licencia.actividad && (
                          <CListGroupItem className="border-0 px-0 py-3">
                            <small className="text-minec-muted d-block text-inter">Actividad</small>
                            <div className="rounded-3 p-3 eco-surface mt-1">
                              <p className="mb-0 text-inter">{licencia.actividad}</p>
                            </div>
                          </CListGroupItem>
                        )}
                        
                        {licencia.superficie && (
                          <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                            <div>
                              <small className="text-minec-muted d-block text-inter">Superficie</small>
                              <span className="fw-semibold text-inter">{licencia.superficie}</span>
                            </div>
                            <CBadge color="success" className="badge-nature">📏</CBadge>
                          </CListGroupItem>
                        )}
                        
                        {licencia.capacidad && (
                          <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-3">
                            <div>
                              <small className="text-minec-muted d-block text-inter">Capacidad</small>
                              <span className="fw-semibold text-inter">{licencia.capacidad}</span>
                            </div>
                            <CBadge color="info" className="bg-info bg-opacity-10 text-info">⚡</CBadge>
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
                  <CCard className="eco-card">
                    <CCardBody className="p-4">
                      <h6 className="fw-bold mb-3 text-inter">👤 Información del Solicitante</h6>
                      
                      <div className="mb-4">
                        <div className="d-flex align-items-center mb-3">
                          <div className="bg-eco-soft rounded-circle p-3 me-3">
                            <CIcon icon={cilBuilding} size="xl" className="text-eco" />
                          </div>
                          <div>
                            <h4 className="fw-bold mb-0 text-inter">{licencia.solicitante}</h4>
                            <p className="text-minec-muted mb-0 text-inter">RUC: {formatearRUC(licencia.ruc)}</p>
                          </div>
                        </div>
                        
                        <CAlert color="info" className="border-0 rounded-3">
                          <div className="d-flex align-items-center">
                            <CIcon icon={cilShieldAlt} className="me-2" />
                            <small className="text-inter">
                              <strong>Datos verificados:</strong> La información del solicitante ha sido validada
                            </small>
                          </div>
                        </CAlert>
                      </div>

                      <CRow>
                        <CCol md={6}>
                          <CCard className="eco-card mb-4">
                            <CCardBody className="p-3">
                              <h6 className="fw-bold mb-3 text-inter">📊 Historial de Licencias</h6>
                              <CListGroup flush>
                                <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-2">
                                  <span className="text-inter">Total de licencias solicitadas</span>
                                  <CBadge color="primary" className="badge-eco">12</CBadge>
                                </CListGroupItem>
                                <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-2">
                                  <span className="text-inter">Licencias aprobadas</span>
                                  <CBadge color="success" className="badge-nature">8</CBadge>
                                </CListGroupItem>
                                <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-2">
                                  <span className="text-inter">Licencias rechazadas</span>
                                  <CBadge color="danger" className="bg-danger bg-opacity-10 text-danger">2</CBadge>
                                </CListGroupItem>
                                <CListGroupItem className="d-flex justify-content-between align-items-center border-0 px-0 py-2">
                                  <span className="text-inter">Licencias vigentes</span>
                                  <CBadge color="info" className="bg-info bg-opacity-10 text-info">4</CBadge>
                                </CListGroupItem>
                              </CListGroup>
                            </CCardBody>
                          </CCard>
                        </CCol>
                        
                        <CCol md={6}>
                          <CCard className="eco-card mb-4">
                            <CCardBody className="p-3">
                              <h6 className="fw-bold mb-3 text-inter">📞 Contacto</h6>
                              <CListGroup flush>
                                <CListGroupItem className="border-0 px-0 py-2">
                                  <small className="text-minec-muted d-block text-inter">Correo electrónico</small>
                                  <span className="fw-semibold text-inter">contacto@empresa.com</span>
                                </CListGroupItem>
                                <CListGroupItem className="border-0 px-0 py-2">
                                  <small className="text-minec-muted d-block text-inter">Teléfono</small>
                                  <span className="fw-semibold text-inter">+58 212-555-1234</span>
                                </CListGroupItem>
                                <CListGroupItem className="border-0 px-0 py-2">
                                  <small className="text-minec-muted d-block text-inter">Dirección fiscal</small>
                                  <span className="fw-semibold text-inter">Av. Principal, Edificio Centro</span>
                                </CListGroupItem>
                                <CListGroupItem className="border-0 px-0 py-2">
                                  <small className="text-minec-muted d-block text-inter">Representante legal</small>
                                  <span className="fw-semibold text-inter">Juan Pérez</span>
                                </CListGroupItem>
                              </CListGroup>
                            </CCardBody>
                          </CCard>
                        </CCol>
                      </CRow>
                      
                      {licencia.observaciones && (
                        <div className="mt-4 pt-4 border-top border-eco-soft">
                          <h6 className="fw-bold mb-3 text-inter">📝 Observaciones del Caso</h6>
                          <div className="rounded-3 p-3 eco-surface">
                            <p className="mb-0 text-inter">{licencia.observaciones}</p>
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
                  <CCard className="eco-card">
                    <CCardBody className="p-4">
                      <h6 className="fw-bold mb-3 text-inter">⚡ Cambiar Estado</h6>
                      
                      <div className="d-grid gap-2 mb-4">
                        {[
                          { estado: 'revision', label: 'Marcar como En Revisión', color: 'info', icon: cilPencil },
                          { estado: 'aprobado', label: 'Aprobar Licencia', color: 'success', icon: cilCheckCircle },
                          { estado: 'rechazado', label: 'Rechazar Licencia', color: 'danger', icon: cilWarning },
                          { estado: 'vencido', label: 'Marcar como Vencida', color: 'secondary', icon: cilCalendar }
                        ].map((accion) => (
                          <CButton 
                            key={accion.estado}
                            color={accion.color}
                            className={`d-flex align-items-center justify-content-start py-3 btn-minec`}
                            onClick={() => handleCambiarEstado(accion.estado)}
                          >
                            <CIcon icon={accion.icon} className="me-3" />
                            <span className="text-inter">{accion.label}</span>
                          </CButton>
                        ))}
                      </div>

                      <div className="mt-4 pt-4 border-top border-eco-soft">
                        <h6 className="fw-bold mb-3 text-inter">📝 Comentario Interno</h6>
                        <CForm>
                          <CFormTextarea
                            placeholder="Agrega un comentario interno sobre esta licencia..."
                            value={comentario}
                            onChange={(e) => setComentario(e.target.value)}
                            rows={4}
                            className="input-minec"
                          />
                          <CButton color="primary" className="mt-2 btn-minec">
                            <CIcon icon={cilPencil} className="me-2" />
                            <span className="text-inter">Guardar Comentario</span>
                          </CButton>
                        </CForm>
                      </div>
                    </CCardBody>
                  </CCard>
                </CCol>

                <CCol lg={6}>
                  <CCard className="eco-card">
                    <CCardBody className="p-4">
                      <h6 className="fw-bold mb-3 text-inter">👥 Asignar Analista Técnico</h6>
                      
                      <div className="mb-4">
                        <CFormSelect
                          value={analistaSeleccionado}
                          onChange={(e) => setAnalistaSeleccionado(e.target.value)}
                          className="mb-3 input-minec"
                        >
                          <option value="">Seleccionar analista...</option>
                          {analistas
                            .filter(r => r.disponible)
                            .map((analista) => (
                              <option key={analista.id} value={analista.id}>
                                {analista.nombre} - {analista.especialidad}
                              </option>
                            ))}
                        </CFormSelect>

                        {analistaSeleccionado && (
                          <CAlert color="info" className="border-0 rounded-3 mb-3">
                            <div className="d-flex align-items-center">
                              <CIcon icon={cilInfo} className="me-2" />
                              <div>
                                <small className="fw-bold d-block text-inter">
                                  {analistas.find(r => r.id === analistaSeleccionado)?.nombre}
                                </small>
                                <small className="text-minec-muted text-inter">
                                  Especialidad: {analistas.find(r => r.id === analistaSeleccionado)?.especialidad}
                                </small>
                              </div>
                            </div>
                          </CAlert>
                        )}

                        <CButton 
                          color="primary" 
                          className="w-100 mt-3 btn-minec"
                          onClick={handleAsignarAnalista}
                          disabled={!analistaSeleccionado}
                        >
                          <CIcon icon={cilUser} className="me-2" />
                          <span className="text-inter">Asignar Analista Seleccionado</span>
                        </CButton>
                      </div>

                      <div className="mt-4 pt-4 border-top border-eco-soft">
                        <h6 className="fw-bold mb-3 text-inter">📄 Generar Certificado</h6>
                        <CAlert color="success" className="border-0 rounded-3">
                          <div className="d-flex align-items-start">
                            <CIcon icon={cilCircle} className="me-2 mt-1" />
                            <div>
                              <h6 className="alert-heading text-inter">Certificado de Aprobación</h6>
                              <p className="mb-2 text-inter">
                                Genera un certificado oficial de aprobación de la licencia.
                                El certificado incluye todos los detalles y condiciones.
                              </p>
                            </div>
                          </div>
                        </CAlert>
                        
                        <CButton 
                          color="success" 
                          className="w-100 mb-3 btn-minec"
                          onClick={handleGenerarCertificado}
                          disabled={licencia.estado !== 'aprobado'}
                        >
                          <CIcon icon={cilCircle} className="me-2" />
                          <span className="text-inter">Generar Certificado</span>
                        </CButton>
                        
                        {licencia.fechaVencimiento && diasRestantes <= 60 && (
                          <>
                            <h6 className="fw-bold mb-3 mt-4 text-inter">🔄 Renovar Licencia</h6>
                            <CButton 
                              color="warning" 
                              className="w-100 btn-minec"
                              onClick={handleRenovarLicencia}
                            >
                              <CIcon icon={cilCalendar} className="me-2" />
                              <span className="text-inter">Renovar por 1 año más</span>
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
              className="btn-minec-outline"
            >
              Cerrar
            </CButton>
          </div>
          
          <div className="d-flex gap-3">
            <CButton 
              color="outline-danger"
              className="btn-minec-outline"
              onClick={() => {
                if (window.confirm('¿Estás seguro de eliminar esta licencia?\nEsta acción no se puede deshacer.')) {
                  alert('Licencia eliminada');
                  onClose();
                }
              }}
            >
              <CIcon icon={cilTrash} className="me-2" />
              <span className="text-inter">Eliminar</span>
            </CButton>
            
            <CButton 
              color="primary"
              className="btn-minec"
              onClick={() => {
                // Lógica para generar reporte
                alert('Reporte generado exitosamente');
              }}
            >
              <CIcon icon={cilFile} className="me-2" />
              <span className="text-inter">Generar Reporte</span>
            </CButton>
          </div>
        </div>
      </CModalFooter>
    </CModal>
  );
};

export default DetalleLicenciaModal;