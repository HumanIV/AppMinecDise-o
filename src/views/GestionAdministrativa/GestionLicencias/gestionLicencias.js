import React, { useState, useCallback } from 'react'
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardBody,
  CCardHeader,
  CButton,
  CTabs,
  CNav,
  CNavItem,
  CNavLink,
  CTabContent,
  CTabPane,
  CAlert,
  CBadge,
  CFormSelect,
  CInputGroup,
  CFormInput,
  CInputGroupText,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cilCircle,
  cilChart,
  cilList,
  cilFilter,
  cilSearch,
  cilCalendar,
  cilCheckCircle,
  cilWarning,
  cilSync,
  cilArrowBottom,
  cilUser,
  cilBuilding,
  cilTags,
} from '@coreui/icons'

import DashboardEstadisticasLicencias from './components/dashBoardEstadisticas'
import PanelGestionLicencias from './components/panelGestionLicencias'
import ListaGestionLicencias from './components/listaGestionLicencias'
import FiltrosAvanzadosLicencias from './components/filtrosAvanzadosLicencias'
import DetalleLicenciaModal from './components/detalleLicenciasModal'
import useGestionLicencias from './hooks/useGestionLicencias'
import useToast from '../../usuarios/_shared/useToast'

const GestionLicencias = () => {
  const { showToast } = useToast()

  const [activeTab, setActiveTab] = useState('panel')
  const [filtros, setFiltros] = useState({
    tipo: 'todos',
    estado: 'todos',
    solicitante: '',
    fechaDesde: '',
    fechaHasta: '',
    municipio: '',
    categoria: 'todas',
  })

  const [licenciaSeleccionada, setLicenciaSeleccionada] = useState(null)
  const [modalDetalleVisible, setModalDetalleVisible] = useState(false)

  const {
    licencias,
    estadisticas,
    loading,
    error,
    actualizarEstadoLicencia,
    asignarAnalista,
    exportarReporte,
    refreshData,
  } = useGestionLicencias(filtros)

  const handleFiltroChange = useCallback((nuevosFiltros) => {
    setFiltros((prev) => ({ ...prev, ...nuevosFiltros }))
  }, [])

  const handleSelectLicencia = useCallback((licencia) => {
    setLicenciaSeleccionada(licencia)
    setModalDetalleVisible(true)
  }, [])

  const handleEstadoChange = useCallback(
    async (id, nuevoEstado) => {
      const resultado = await actualizarEstadoLicencia(id, nuevoEstado)
      if (resultado) {
        showToast(`Estado actualizado a: ${nuevoEstado}`, 'success')
        if (modalDetalleVisible) {
          setModalDetalleVisible(false)
          setLicenciaSeleccionada(null)
        }
      }
    },
    [actualizarEstadoLicencia, modalDetalleVisible],
  )

  const handleAsignar = useCallback(
    async (id, analistaId) => {
      const resultado = await asignarAnalista(id, analistaId)
      if (resultado) {
        showToast(`Licencia asignada al analista ${analistaId}`, 'success')
        if (modalDetalleVisible) {
          setModalDetalleVisible(false)
          setLicenciaSeleccionada(null)
        }
      }
    },
    [asignarAnalista, modalDetalleVisible],
  )

  const handleExportar = useCallback(async () => {
    const resultado = await exportarReporte(filtros)
    if (resultado) {
      showToast('Reporte de licencias exportado exitosamente', 'success')
    }
  }, [exportarReporte, filtros])

  const handleCloseModal = useCallback(() => {
    setModalDetalleVisible(false)
    setLicenciaSeleccionada(null)
  }, [])

  if (error) {
    return (
      <CContainer fluid className="py-5">
        <CAlert color="danger" className="text-center border-0 shadow-lg rounded-xl">
          <h4 className="fw-bold text-inter">Error al cargar licencias</h4>
          <p className="text-minec-muted">{error.message}</p>
          <CButton color="danger" onClick={refreshData} className="btn-minec mt-3">
            <CIcon icon={cilSync} className="me-2" />
            Reintentar
          </CButton>
        </CAlert>
      </CContainer>
    )
  }

  return (
    <CContainer fluid className="px-3 px-md-4 py-4 animate-fade-eco">
      {/* Header del Módulo */}
      <CCard className="eco-card mb-4">
        <CCardHeader className="eco-card-header">
          <CRow className="align-items-center">
            <CCol md={6}>
              <h1 className="h2 fw-bold mb-2 text-inter">
                <CIcon icon={cilCircle} className="me-3" />
                Gestión de Licencias Ambientales
              </h1>
              <p className="mb-0 text-minec-muted fw-regular">
                Panel administrativo para revisar, aprobar y gestionar licencias ambientales
              </p>
            </CCol>
            <CCol md={6} className="text-md-end">
              <div className="d-flex flex-wrap gap-2 justify-content-md-end">
                <CButton
                  color="light"
                  className="btn-minec-outline fw-semibold"
                  onClick={refreshData}
                  disabled={loading}
                >
                  <CIcon icon={cilSync} className={loading ? 'spin me-2' : 'me-2'} />
                  {loading ? 'Actualizando...' : 'Actualizar'}
                </CButton>
                <CButton color="warning" className="btn-minec fw-semibold" onClick={handleExportar}>
                  <CIcon icon={cilArrowBottom} className="me-2" />
                  Exportar Reporte
                </CButton>
              </div>
            </CCol>
          </CRow>
        </CCardHeader>
      </CCard>

      {/* Filtros Rápidos */}
      <CCard className="eco-card mb-4">
        <CCardBody className="p-3">
          <CRow className="g-3 align-items-center">
            <CCol xs={12} md={3}>
              <CInputGroup>
                <CInputGroupText className="bg-eco-soft border-end-0">
                  <CIcon icon={cilSearch} className="text-eco" />
                </CInputGroupText>
                <CFormInput
                  placeholder="Buscar licencia o solicitante..."
                  onChange={(e) => handleFiltroChange({ busqueda: e.target.value })}
                  className="input-minec border-start-0"
                />
              </CInputGroup>
            </CCol>
            <CCol xs={6} md={2}>
              <CFormSelect
                value={filtros.estado}
                onChange={(e) => handleFiltroChange({ estado: e.target.value })}
                className="input-minec"
              >
                <option value="todos">Todos los estados</option>
                <option value="pendiente">Pendientes</option>
                <option value="revision">En revisión</option>
                <option value="aprobado">Aprobadas</option>
                <option value="rechazado">Rechazadas</option>
                <option value="vencido">Vencidas</option>
              </CFormSelect>
            </CCol>
            <CCol xs={6} md={2}>
              <CFormSelect
                value={filtros.tipo}
                onChange={(e) => handleFiltroChange({ tipo: e.target.value })}
                className="input-minec"
              >
                <option value="todos">Todos los tipos</option>
                <option value="operacion">Operación</option>
                <option value="construccion">Construcción</option>
                <option value="modificacion">Modificación</option>
                <option value="renovacion">Renovación</option>
                <option value="ampliacion">Ampliación</option>
              </CFormSelect>
            </CCol>
            <CCol xs={6} md={2}>
              <CInputGroup>
                <CInputGroupText className="bg-eco-soft border-end-0">
                  <CIcon icon={cilCalendar} className="text-eco" />
                </CInputGroupText>
                <CFormInput
                  type="date"
                  value={filtros.fechaDesde}
                  onChange={(e) => handleFiltroChange({ fechaDesde: e.target.value })}
                  className="input-minec border-start-0"
                />
              </CInputGroup>
            </CCol>
            <CCol xs={6} md={2}>
              <CInputGroup>
                <CInputGroupText className="bg-eco-soft border-end-0">
                  <CIcon icon={cilCalendar} className="text-eco" />
                </CInputGroupText>
                <CFormInput
                  type="date"
                  value={filtros.fechaHasta}
                  onChange={(e) => handleFiltroChange({ fechaHasta: e.target.value })}
                  className="input-minec border-start-0"
                />
              </CInputGroup>
            </CCol>
            <CCol xs={12} md={1}>
              <FiltrosAvanzadosLicencias filtros={filtros} onChange={handleFiltroChange} />
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>

      {/* Tabs de Navegación */}
      <CTabs activeKey={activeTab} onActiveKeyChange={(key) => setActiveTab(key)}>
        <CNav variant="pills" className="mb-4">
          <CNavItem>
            <CNavLink
              active={activeTab === 'panel'}
              onClick={() => setActiveTab('panel')}
              className="fw-semibold text-inter"
            >
              <CIcon icon={cilCircle} className="me-2" />
              Panel de Gestión
              <CBadge color="primary" className="ms-2 badge-eco">
                {estadisticas.pendientes || 0}
              </CBadge>
            </CNavLink>
          </CNavItem>

          <CNavItem>
            <CNavLink
              active={activeTab === 'estadisticas'}
              onClick={() => setActiveTab('estadisticas')}
              className="fw-semibold text-inter"
            >
              <CIcon icon={cilChart} className="me-2" />
              Estadísticas
              <CBadge color="success" className="ms-2 badge-nature">
                {estadisticas.total || 0}
              </CBadge>
            </CNavLink>
          </CNavItem>

          <CNavItem>
            <CNavLink
              active={activeTab === 'lista'}
              onClick={() => setActiveTab('lista')}
              className="fw-semibold text-inter"
            >
              <CIcon icon={cilList} className="me-2" />
              Lista de Licencias
              <CBadge color="info" className="ms-2 bg-eco-soft text-eco">
                {estadisticas.total || 0}
              </CBadge>
            </CNavLink>
          </CNavItem>

          <CNavItem>
            <CNavLink
              active={activeTab === 'expedientes'}
              onClick={() => setActiveTab('expedientes')}
              className="fw-semibold text-inter"
            >
              <CIcon icon={cilFilter} className="me-2" />
              Expedientes
              <CBadge color="warning" className="ms-2">
                {estadisticas.completos || 0}
              </CBadge>
            </CNavLink>
          </CNavItem>
        </CNav>

        <CTabContent>
          <CTabPane visible={activeTab === 'panel'}>
            <PanelGestionLicencias
              estadisticas={estadisticas}
              licencias={licencias.slice(0, 5)}
              onSelectLicencia={handleSelectLicencia}
            />
          </CTabPane>

          <CTabPane visible={activeTab === 'estadisticas'}>
            <DashboardEstadisticasLicencias
              estadisticas={estadisticas}
              licencias={licencias}
              filtros={filtros}
            />
          </CTabPane>

          <CTabPane visible={activeTab === 'lista'}>
            <ListaGestionLicencias
              licencias={licencias}
              loading={loading}
              onSelectLicencia={handleSelectLicencia}
              onEstadoChange={handleEstadoChange}
              onAsignar={handleAsignar}
            />
          </CTabPane>

          <CTabPane visible={activeTab === 'expedientes'}>
            <div className="text-center py-5">
              <h4 className="text-inter fw-bold mb-3">Módulo de Expedientes Digitales</h4>
              <p className="text-minec-muted mb-4">Documentación digital de licencias</p>
              <CButton
                color="primary"
                onClick={() => showToast('Módulo de expedientes en desarrollo', 'info')}
                className="btn-minec"
              >
                <CIcon icon={cilCircle} className="me-2" />
                Explorar Expedientes
              </CButton>
            </div>
          </CTabPane>
        </CTabContent>
      </CTabs>

      {/* Footer del Módulo */}
      <CCard className="eco-card mt-5">
        <CCardBody className="text-center p-4">
          <div className="d-flex justify-content-center flex-wrap gap-3 mb-3">
            <CBadge color="primary" className="px-3 py-2 rounded-pill badge-eco">
              Total licencias: {estadisticas.total || 0}
            </CBadge>
            <CBadge color="success" className="px-3 py-2 rounded-pill badge-nature">
              Aprobadas: {estadisticas.aprobados || 0}
            </CBadge>
            <CBadge
              color="warning"
              className="px-3 py-2 rounded-pill bg-warning bg-opacity-10 text-warning border border-warning border-opacity-25"
            >
              Pendientes: {estadisticas.pendientes || 0}
            </CBadge>
            <CBadge
              color="danger"
              className="px-3 py-2 rounded-pill bg-danger bg-opacity-10 text-danger border border-danger border-opacity-25"
            >
              Vencidas: {estadisticas.vencidos || 0}
            </CBadge>
          </div>
          <p className="text-minec-muted small mb-0 fw-regular">
            Ministerio del Ecosocialismo • Sistema de Gestión de Licencias Ambientales • Última
            actualización: {new Date().toLocaleDateString('es-VE')}
          </p>
        </CCardBody>
      </CCard>

      {/* Modal de Detalle de la Licencia */}
      {licenciaSeleccionada && (
        <DetalleLicenciaModal
          visible={modalDetalleVisible}
          onClose={handleCloseModal}
          licencia={licenciaSeleccionada}
          onEstadoChange={handleEstadoChange}
          onAsignar={handleAsignar}
        />
      )}
    </CContainer>
  )
}

export default GestionLicencias
