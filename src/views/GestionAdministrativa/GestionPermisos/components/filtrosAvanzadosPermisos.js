import React, { useState } from 'react';
import {
  CButton,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CForm,
  CFormLabel,
  CFormSelect,
  CFormInput,
  CFormCheck,
  CRow,
  CCol,
  CInputGroup,
  CInputGroupText
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import {
  cilFilter,
  cilSearch,
  cilLocationPin,
  cilCalendar,
  cilX,
  cilCheckCircle,
  cilBuilding,
  cilTags
} from '@coreui/icons';

const FiltrosAvanzadosPermisos = ({ filtros, onChange }) => {
  const [visible, setVisible] = useState(false);
  const [filtrosLocales, setFiltrosLocales] = useState(filtros);

  const tiposPermiso = [
    { value: 'forestal', label: 'Forestal' },
    { value: 'hidrico', label: 'Hídrico' },
    { value: 'residuos', label: 'Manejo de Residuos' },
    { value: 'emisiones', label: 'Emisiones' },
    { value: 'construccion', label: 'Construcción' }
  ];

  const subTiposForestal = [
    'Aprovechamiento forestal',
    'Reforestación',
    'Manejo forestal',
    'Transporte de madera'
  ];

  const subTiposHidrico = [
    'Vertimiento controlado',
    'Uso de agua',
    'Descarga de aguas residuales',
    'Captación de agua'
  ];

  const categorias = [
    'Pyme',
    'Grande empresa',
    'Comunidad',
    'Organización',
    'Gobierno'
  ];

  const estadosVenezuela = [
    'Amazonas', 'Anzoátegui', 'Apure', 'Aragua', 'Barinas', 'Bolívar',
    'Carabobo', 'Cojedes', 'Delta Amacuro', 'Falcón', 'Guárico', 'Lara',
    'Mérida', 'Miranda', 'Monagas', 'Nueva Esparta', 'Portuguesa',
    'Sucre', 'Táchira', 'Trujillo', 'Vargas', 'Yaracuy', 'Zulia'
  ];

  const handleChange = (name, value) => {
    setFiltrosLocales(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const aplicarFiltros = () => {
    onChange(filtrosLocales);
    setVisible(false);
  };

  const limpiarFiltros = () => {
    const filtrosLimpios = {
      tipo: 'todos',
      estado: 'todos',
      solicitante: '',
      fechaDesde: '',
      fechaHasta: '',
      municipio: '',
      categoria: 'todas',
      subTipo: '',
      busqueda: ''
    };
    setFiltrosLocales(filtrosLimpios);
    onChange(filtrosLimpios);
    setVisible(false);
  };

  const getSubTipos = () => {
    switch(filtrosLocales.tipo) {
      case 'forestal': return subTiposForestal;
      case 'hidrico': return subTiposHidrico;
      default: return [];
    }
  };

  return (
    <>
      <CButton 
        color="outline-primary" 
        size="sm" 
        onClick={() => setVisible(true)}
        className="w-100"
      >
        <CIcon icon={cilFilter} className="me-1" />
        Avanzados
      </CButton>

      <CModal 
        visible={visible} 
        onClose={() => setVisible(false)}
        size="lg"
        backdrop="static"
      >
        <CModalHeader className="border-bottom-0">
          <div className="d-flex align-items-center w-100">
            <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3">
              <CIcon icon={cilFilter} className="text-primary" />
            </div>
            <div>
              <CModalTitle className="h5 fw-bold">Filtros Avanzados de Permisos</CModalTitle>
              <small className="text-muted">Filtra los permisos con criterios específicos</small>
            </div>
          </div>
        </CModalHeader>

        <CModalBody>
          <CForm>
            <CRow className="g-3">
              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold">Tipo de Permiso</CFormLabel>
                  <CFormSelect
                    value={filtrosLocales.tipo || 'todos'}
                    onChange={(e) => {
                      handleChange('tipo', e.target.value);
                      handleChange('subTipo', ''); // Reset subTipo al cambiar tipo
                    }}
                  >
                    <option value="todos">Todos los tipos</option>
                    {tiposPermiso.map(tipo => (
                      <option key={tipo.value} value={tipo.value}>
                        {tipo.label}
                      </option>
                    ))}
                  </CFormSelect>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold">Sub-tipo</CFormLabel>
                  <CFormSelect
                    value={filtrosLocales.subTipo || ''}
                    onChange={(e) => handleChange('subTipo', e.target.value)}
                    disabled={!filtrosLocales.tipo || filtrosLocales.tipo === 'todos'}
                  >
                    <option value="">Todos los sub-tipos</option>
                    {getSubTipos().map(subTipo => (
                      <option key={subTipo} value={subTipo}>{subTipo}</option>
                    ))}
                  </CFormSelect>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold">Estado del Permiso</CFormLabel>
                  <CFormSelect
                    value={filtrosLocales.estado || 'todos'}
                    onChange={(e) => handleChange('estado', e.target.value)}
                  >
                    <option value="todos">Todos los estados</option>
                    <option value="pendiente">Pendiente</option>
                    <option value="revision">En revisión</option>
                    <option value="aprobado">Aprobado</option>
                    <option value="rechazado">Rechazado</option>
                    <option value="vencido">Vencido</option>
                  </CFormSelect>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold">Categoría del Solicitante</CFormLabel>
                  <CFormSelect
                    value={filtrosLocales.categoria || 'todas'}
                    onChange={(e) => handleChange('categoria', e.target.value)}
                  >
                    <option value="todas">Todas las categorías</option>
                    {categorias.map(categoria => (
                      <option key={categoria} value={categoria}>{categoria}</option>
                    ))}
                  </CFormSelect>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold">Estado (Ubicación)</CFormLabel>
                  <CFormSelect
                    value={filtrosLocales.estadoUbicacion || ''}
                    onChange={(e) => handleChange('estadoUbicacion', e.target.value)}
                  >
                    <option value="">Todos los estados</option>
                    {estadosVenezuela.map(estado => (
                      <option key={estado} value={estado}>{estado}</option>
                    ))}
                  </CFormSelect>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold">Municipio</CFormLabel>
                  <CInputGroup>
                    <CInputGroupText>
                      <CIcon icon={cilLocationPin} />
                    </CInputGroupText>
                    <CFormInput
                      placeholder="Ej: Municipio Libertador"
                      value={filtrosLocales.municipio || ''}
                      onChange={(e) => handleChange('municipio', e.target.value)}
                    />
                  </CInputGroup>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold">Solicitante</CFormLabel>
                  <CInputGroup>
                    <CInputGroupText>
                      <CIcon icon={cilBuilding} />
                    </CInputGroupText>
                    <CFormInput
                      placeholder="Nombre o RUC del solicitante"
                      value={filtrosLocales.solicitante || ''}
                      onChange={(e) => handleChange('solicitante', e.target.value)}
                    />
                  </CInputGroup>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold">RUC</CFormLabel>
                  <CInputGroup>
                    <CInputGroupText>
                      <CIcon icon={cilTags} />
                    </CInputGroupText>
                    <CFormInput
                      placeholder="J-XXXXXXXX-X"
                      value={filtrosLocales.ruc || ''}
                      onChange={(e) => handleChange('ruc', e.target.value)}
                    />
                  </CInputGroup>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold">Fecha Desde</CFormLabel>
                  <CInputGroup>
                    <CInputGroupText>
                      <CIcon icon={cilCalendar} />
                    </CInputGroupText>
                    <CFormInput
                      type="date"
                      value={filtrosLocales.fechaDesde || ''}
                      onChange={(e) => handleChange('fechaDesde', e.target.value)}
                    />
                  </CInputGroup>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold">Fecha Hasta</CFormLabel>
                  <CInputGroup>
                    <CInputGroupText>
                      <CIcon icon={cilCalendar} />
                    </CInputGroupText>
                    <CFormInput
                      type="date"
                      value={filtrosLocales.fechaHasta || ''}
                      onChange={(e) => handleChange('fechaHasta', e.target.value)}
                    />
                  </CInputGroup>
                </div>
              </CCol>

              <CCol xs={12}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold">Documentación Completa</CFormLabel>
                  <div className="d-flex gap-2">
                    <CFormCheck
                      type="radio"
                      id="doc-completa-todas"
                      name="documentacion"
                      label="Todos"
                      checked={!filtrosLocales.documentacionCompleta}
                      onChange={() => handleChange('documentacionCompleta', '')}
                      className="form-check-inline"
                    />
                    <CFormCheck
                      type="radio"
                      id="doc-completa-si"
                      name="documentacion"
                      label="Completa"
                      checked={filtrosLocales.documentacionCompleta === 'si'}
                      onChange={() => handleChange('documentacionCompleta', 'si')}
                      className="form-check-inline"
                    />
                    <CFormCheck
                      type="radio"
                      id="doc-completa-no"
                      name="documentacion"
                      label="Incompleta"
                      checked={filtrosLocales.documentacionCompleta === 'no'}
                      onChange={() => handleChange('documentacionCompleta', 'no')}
                      className="form-check-inline"
                    />
                  </div>
                </div>
              </CCol>
            </CRow>
          </CForm>
        </CModalBody>

        <CModalFooter className="border-top-0">
          <div className="d-flex justify-content-between w-100">
            <CButton 
              color="outline-secondary" 
              onClick={limpiarFiltros}
            >
              <CIcon icon={cilX} className="me-2" />
              Limpiar Filtros
            </CButton>
            <div className="d-flex gap-3">
              <CButton 
                color="secondary" 
                onClick={() => setVisible(false)}
              >
                Cancelar
              </CButton>
              <CButton 
                color="primary" 
                onClick={aplicarFiltros}
              >
                <CIcon icon={cilCheckCircle} className="me-2" />
                Aplicar Filtros
              </CButton>
            </div>
          </div>
        </CModalFooter>
      </CModal>
    </>
  );
};

export default FiltrosAvanzadosPermisos;