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

const FiltrosAvanzadosLicencias = ({ filtros, onChange }) => {
  const [visible, setVisible] = useState(false);
  const [filtrosLocales, setFiltrosLocales] = useState(filtros);

  const tiposLicencia = [
    { value: 'operacion', label: 'Operación' },
    { value: 'construccion', label: 'Construcción' },
    { value: 'modificacion', label: 'Modificación' },
    { value: 'renovacion', label: 'Renovación' },
    { value: 'ampliacion', label: 'Ampliación' }
  ];

  const subTiposOperacion = [
    'Operación continua',
    'Operación temporal',
    'Operación experimental',
    'Operación de prueba'
  ];

  const subTiposConstruccion = [
    'Construcción nueva',
    'Reconstrucción',
    'Remodelación',
    'Ampliación física'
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
      case 'operacion': return subTiposOperacion;
      case 'construccion': return subTiposConstruccion;
      default: return [];
    }
  };

  return (
    <>
      <CButton 
        color="outline-primary" 
        size="sm" 
        onClick={() => setVisible(true)}
        className="w-100 btn-minec-outline"
      >
        <CIcon icon={cilFilter} className="me-1" />
        Avanzados
      </CButton>

      <CModal 
        visible={visible} 
        onClose={() => setVisible(false)}
        size="lg"
        backdrop="static"
        className="modal-minec"
      >
        <CModalHeader className="eco-card-header border-bottom-0">
          <div className="d-flex align-items-center w-100">
            <div className="bg-eco-soft rounded-circle p-2 me-3">
              <CIcon icon={cilFilter} className="text-eco" />
            </div>
            <div>
              <CModalTitle className="h5 fw-bold text-inter">
                Filtros Avanzados de Licencias
              </CModalTitle>
              <small className="text-minec-muted text-inter">
                Filtra las licencias con criterios específicos
              </small>
            </div>
          </div>
        </CModalHeader>

        <CModalBody>
          <CForm>
            <CRow className="g-3">
              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold text-inter">Tipo de Licencia</CFormLabel>
                  <CFormSelect
                    value={filtrosLocales.tipo || 'todos'}
                    onChange={(e) => {
                      handleChange('tipo', e.target.value);
                      handleChange('subTipo', ''); // Reset subTipo al cambiar tipo
                    }}
                    className="input-minec"
                  >
                    <option value="todos" className="text-inter">Todos los tipos</option>
                    {tiposLicencia.map(tipo => (
                      <option key={tipo.value} value={tipo.value} className="text-inter">
                        {tipo.label}
                      </option>
                    ))}
                  </CFormSelect>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold text-inter">Sub-tipo</CFormLabel>
                  <CFormSelect
                    value={filtrosLocales.subTipo || ''}
                    onChange={(e) => handleChange('subTipo', e.target.value)}
                    disabled={!filtrosLocales.tipo || filtrosLocales.tipo === 'todos'}
                    className="input-minec"
                  >
                    <option value="" className="text-inter">Todos los sub-tipos</option>
                    {getSubTipos().map(subTipo => (
                      <option key={subTipo} value={subTipo} className="text-inter">{subTipo}</option>
                    ))}
                  </CFormSelect>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold text-inter">Estado de la Licencia</CFormLabel>
                  <CFormSelect
                    value={filtrosLocales.estado || 'todos'}
                    onChange={(e) => handleChange('estado', e.target.value)}
                    className="input-minec"
                  >
                    <option value="todos" className="text-inter">Todos los estados</option>
                    <option value="pendiente" className="text-inter">Pendiente</option>
                    <option value="revision" className="text-inter">En revisión</option>
                    <option value="aprobado" className="text-inter">Aprobada</option>
                    <option value="rechazado" className="text-inter">Rechazada</option>
                    <option value="vencido" className="text-inter">Vencida</option>
                  </CFormSelect>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold text-inter">Categoría del Solicitante</CFormLabel>
                  <CFormSelect
                    value={filtrosLocales.categoria || 'todas'}
                    onChange={(e) => handleChange('categoria', e.target.value)}
                    className="input-minec"
                  >
                    <option value="todas" className="text-inter">Todas las categorías</option>
                    {categorias.map(categoria => (
                      <option key={categoria} value={categoria} className="text-inter">
                        {categoria}
                      </option>
                    ))}
                  </CFormSelect>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold text-inter">Estado (Ubicación)</CFormLabel>
                  <CFormSelect
                    value={filtrosLocales.estadoUbicacion || ''}
                    onChange={(e) => handleChange('estadoUbicacion', e.target.value)}
                    className="input-minec"
                  >
                    <option value="" className="text-inter">Todos los estados</option>
                    {estadosVenezuela.map(estado => (
                      <option key={estado} value={estado} className="text-inter">
                        {estado}
                      </option>
                    ))}
                  </CFormSelect>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold text-inter">Municipio</CFormLabel>
                  <CInputGroup>
                    <CInputGroupText className="bg-eco-soft border-end-0">
                      <CIcon icon={cilLocationPin} className="text-eco" />
                    </CInputGroupText>
                    <CFormInput
                      placeholder="Ej: Municipio Libertador"
                      value={filtrosLocales.municipio || ''}
                      onChange={(e) => handleChange('municipio', e.target.value)}
                      className="input-minec border-start-0"
                    />
                  </CInputGroup>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold text-inter">Solicitante</CFormLabel>
                  <CInputGroup>
                    <CInputGroupText className="bg-eco-soft border-end-0">
                      <CIcon icon={cilBuilding} className="text-eco" />
                    </CInputGroupText>
                    <CFormInput
                      placeholder="Nombre o RUC del solicitante"
                      value={filtrosLocales.solicitante || ''}
                      onChange={(e) => handleChange('solicitante', e.target.value)}
                      className="input-minec border-start-0"
                    />
                  </CInputGroup>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold text-inter">RUC</CFormLabel>
                  <CInputGroup>
                    <CInputGroupText className="bg-eco-soft border-end-0">
                      <CIcon icon={cilTags} className="text-eco" />
                    </CInputGroupText>
                    <CFormInput
                      placeholder="J-XXXXXXXX-X"
                      value={filtrosLocales.ruc || ''}
                      onChange={(e) => handleChange('ruc', e.target.value)}
                      className="input-minec border-start-0"
                    />
                  </CInputGroup>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold text-inter">Fecha Desde</CFormLabel>
                  <CInputGroup>
                    <CInputGroupText className="bg-eco-soft border-end-0">
                      <CIcon icon={cilCalendar} className="text-eco" />
                    </CInputGroupText>
                    <CFormInput
                      type="date"
                      value={filtrosLocales.fechaDesde || ''}
                      onChange={(e) => handleChange('fechaDesde', e.target.value)}
                      className="input-minec border-start-0"
                    />
                  </CInputGroup>
                </div>
              </CCol>

              <CCol md={6}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold text-inter">Fecha Hasta</CFormLabel>
                  <CInputGroup>
                    <CInputGroupText className="bg-eco-soft border-end-0">
                      <CIcon icon={cilCalendar} className="text-eco" />
                    </CInputGroupText>
                    <CFormInput
                      type="date"
                      value={filtrosLocales.fechaHasta || ''}
                      onChange={(e) => handleChange('fechaHasta', e.target.value)}
                      className="input-minec border-start-0"
                    />
                  </CInputGroup>
                </div>
              </CCol>

              <CCol xs={12}>
                <div className="mb-3">
                  <CFormLabel className="fw-semibold text-inter">Documentación Completa</CFormLabel>
                  <div className="d-flex gap-2">
                    <CFormCheck
                      type="radio"
                      id="doc-completa-todas"
                      name="documentacion"
                      label="Todos"
                      checked={!filtrosLocales.documentacionCompleta}
                      onChange={() => handleChange('documentacionCompleta', '')}
                      className="form-check-inline text-inter"
                    />
                    <CFormCheck
                      type="radio"
                      id="doc-completa-si"
                      name="documentacion"
                      label="Completa"
                      checked={filtrosLocales.documentacionCompleta === 'si'}
                      onChange={() => handleChange('documentacionCompleta', 'si')}
                      className="form-check-inline text-inter"
                    />
                    <CFormCheck
                      type="radio"
                      id="doc-completa-no"
                      name="documentacion"
                      label="Incompleta"
                      checked={filtrosLocales.documentacionCompleta === 'no'}
                      onChange={() => handleChange('documentacionCompleta', 'no')}
                      className="form-check-inline text-inter"
                    />
                  </div>
                </div>
              </CCol>
            </CRow>
          </CForm>
        </CModalBody>

        <CModalFooter className="border-top-0 eco-surface">
          <div className="d-flex justify-content-between w-100">
            <CButton 
              color="outline-secondary" 
              onClick={limpiarFiltros}
              className="btn-minec-outline"
            >
              <CIcon icon={cilX} className="me-2" />
              <span className="text-inter">Limpiar Filtros</span>
            </CButton>
            <div className="d-flex gap-3">
              <CButton 
                color="secondary" 
                onClick={() => setVisible(false)}
                className="btn-minec-outline"
              >
                <span className="text-inter">Cancelar</span>
              </CButton>
              <CButton 
                color="primary" 
                onClick={aplicarFiltros}
                className="btn-minec"
              >
                <CIcon icon={cilCheckCircle} className="me-2" />
                <span className="text-inter">Aplicar Filtros</span>
              </CButton>
            </div>
          </div>
        </CModalFooter>
      </CModal>
    </>
  );
};

export default FiltrosAvanzadosLicencias;