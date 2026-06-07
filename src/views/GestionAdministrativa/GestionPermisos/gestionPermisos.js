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

import DashboardEstadisticasPermisos from './components/dashboardEstadisticas'
import PanelGestionPermisos from './components/panelGestionPermisos'
import ListaGestionPermisos from './components/listaGestionPermisos'
import FiltrosAvanzadosPermisos from './components/filtrosAvanzadosPermisos'
import DetallePermisoModal from './components/detallePermisosModal'
import useGestionPermisos from './hooks/useGestionPermisos'
import useToast from '../../usuarios/_shared/useToast'

const GestionPermisos = () => {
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

  const [permisoSeleccionado, setPermisoSeleccionado] = useState(null)
  const [modalDetalleVisible, setModalDetalleVisible] = useState(false)

  const {
    permisos,
    estadisticas,
    loading,
    error,
    actualizarEstadoPermiso,
    asignarRevisor,
    exportarReporte,
    refreshData,
  } = useGestionPermisos(filtros)

  const handleFiltroChange = useCallback((nuevosFiltros) => {
    setFiltros((prev) => ({ ...prev, ...nuevosFiltros }))
  }, [])

  const handleSelectPermiso = useCallback((permiso) => {
    setPermisoSeleccionado(permiso)
    setModalDetalleVisible(true)
  }, [])

  const handleEstadoChange = useCallback(
    async (id, nuevoEstado) => {
      const resultado = await actualizarEstadoPermiso(id, nuevoEstado)
      if (resultado) {
        showToast(`Estado actualizado a: ${nuevoEstado}`, 'success')
        if (modalDetalleVisible) {
          setModalDetalleVisible(false)
          setPermisoSeleccionado(null)
        }
      }
    },
    [actualizarEstadoPermiso, modalDetalleVisible],
  )

  const handleAsignar = useCallback(
    async (id, revisorId) => {
      const resultado = await asignarRevisor(id, revisorId)
      if (resultado) {
        showToast(`Permiso asignado al revisor ${revisorId}`, 'success')
        if (modalDetalleVisible) {
          setModalDetalleVisible(false)
          setPermisoSeleccionado(null)
        }
      }
    },
    [asignarRevisor, modalDetalleVisible],
  )

  const handleExportar = useCallback(async () => {
    const resultado = await exportarReporte(filtros)
    if (resultado) {
      showToast('Reporte de permisos exportado exitosamente', 'success')
    }
  }, [exportarReporte, filtros])

  const handleCloseModal = useCallback(() => {
    setModalDetalleVisible(false)
    setPermisoSeleccionado(null)
  }, [])

  if (error) {
    return (
      <CContainer fluid className="py-5">
        <CAlert color="danger" className="text-center">
          <h4>Error al cargar permisos</h4>
          <p>{error.message}</p>
          <CButton color="danger" onClick={refreshData}>
            <CIcon icon={cilSync} className="me-2" />
            Reintentar
          </CButton>
        </CAlert>
      </CContainer>
    )
  }

  return (
    <CContainer fluid className="px-3 px-md-4">
      {/* Header del Módulo */}
      <CCard className="border-0 shadow-sm mb-4">
        <CCardHeader className="bg-primary text-white border-0 py-4">
          <CRow className="align-items-center">
            <CCol md={6}>
              <h1 className="h2 fw-bold mb-2">
                <CIcon icon={cilCircle} className="me-3" />
                Gestión de Permisos Ambientales
              </h1>
              <p className="mb-0 opacity-75">
                Panel administrativo para revisar, aprobar y gestionar permisos ambientales
              </p>
            </CCol>
            <CCol md={6} className="text-md-end">
              <div className="d-flex flex-wrap gap-2 justify-content-md-end">
                <CButton
                  color="light"
                  className="text-dark fw-semibold"
                  onClick={refreshData}
                  disabled={loading}
                >
                  <CIcon icon={cilSync} className={loading ? 'spin' : ''} />
                  {loading ? ' Actualizando...' : ' Actualizar'}
                </CButton>
                <CButton color="warning" className="fw-semibold" onClick={handleExportar}>
                  <CIcon icon={cilArrowBottom} className="me-2" />
                  Exportar Reporte
                </CButton>
              </div>
            </CCol>
          </CRow>
        </CCardHeader>
      </CCard>

      {/* Filtros Rápidos */}
      <CCard className="border-0 shadow-sm mb-4">
        <CCardBody className="p-3">
          <CRow className="g-3 align-items-center">
            <CCol xs={12} md={3}>
              <CInputGroup>
                <CInputGroupText>
                  <CIcon icon={cilSearch} />
                </CInputGroupText>
                <CFormInput
                  placeholder="Buscar permiso o solicitante..."
                  onChange={(e) => handleFiltroChange({ busqueda: e.target.value })}
                />
              </CInputGroup>
            </CCol>
            <CCol xs={6} md={2}>
              <CFormSelect
                value={filtros.estado}
                onChange={(e) => handleFiltroChange({ estado: e.target.value })}
              >
                <option value="todos">Todos los estados</option>
                <option value="pendiente">Pendientes</option>
                <option value="revision">En revisión</option>
                <option value="aprobado">Aprobados</option>
                <option value="rechazado">Rechazados</option>
                <option value="vencido">Vencidos</option>
              </CFormSelect>
            </CCol>
            <CCol xs={6} md={2}>
              <CFormSelect
                value={filtros.tipo}
                onChange={(e) => handleFiltroChange({ tipo: e.target.value })}
              >
                <option value="todos">Todos los tipos</option>
                <option value="forestal">Forestal</option>
                <option value="hidrico">Hídrico</option>
                <option value="residuos">Manejo de Residuos</option>
                <option value="emisiones">Emisiones</option>
                <option value="construccion">Construcción</option>
              </CFormSelect>
            </CCol>
            <CCol xs={6} md={2}>
              <CInputGroup>
                <CInputGroupText>
                  <CIcon icon={cilCalendar} />
                </CInputGroupText>
                <CFormInput
                  type="date"
                  value={filtros.fechaDesde}
                  onChange={(e) => handleFiltroChange({ fechaDesde: e.target.value })}
                />
              </CInputGroup>
            </CCol>
            <CCol xs={6} md={2}>
              <CInputGroup>
                <CInputGroupText>
                  <CIcon icon={cilCalendar} />
                </CInputGroupText>
                <CFormInput
                  type="date"
                  value={filtros.fechaHasta}
                  onChange={(e) => handleFiltroChange({ fechaHasta: e.target.value })}
                />
              </CInputGroup>
            </CCol>
            <CCol xs={12} md={1}>
              <FiltrosAvanzadosPermisos filtros={filtros} onChange={handleFiltroChange} />
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>

      {/* Tabs de Navegación - CORREGIDO */}
      {/* Usar activeKey y onActiveKeyChange en lugar de activeTab y onActiveTabChange */}
      <CTabs activeKey={activeTab} onActiveKeyChange={(key) => setActiveTab(key)}>
        <CNav variant="tabs" className="border-0 mb-4">
          <CNavItem>
            <CNavLink
              active={activeTab === 'panel'}
              onClick={() => setActiveTab('panel')}
              className="fw-semibold"
            >
              <CIcon icon={cilCircle} className="me-2" />
              Panel de Gestión
              <CBadge color="primary" className="ms-2">
                {estadisticas.pendientes || 0}
              </CBadge>
            </CNavLink>
          </CNavItem>

          <CNavItem>
            <CNavLink
              active={activeTab === 'estadisticas'}
              onClick={() => setActiveTab('estadisticas')}
              className="fw-semibold"
            >
              <CIcon icon={cilChart} className="me-2" />
              Estadísticas
              <CBadge color="success" className="ms-2">
                {estadisticas.total || 0}
              </CBadge>
            </CNavLink>
          </CNavItem>

          <CNavItem>
            <CNavLink
              active={activeTab === 'lista'}
              onClick={() => setActiveTab('lista')}
              className="fw-semibold"
            >
              <CIcon icon={cilList} className="me-2" />
              Lista de Permisos
              <CBadge color="info" className="ms-2">
                {estadisticas.total || 0}
              </CBadge>
            </CNavLink>
          </CNavItem>

          <CNavItem>
            <CNavLink
              active={activeTab === 'expedientes'}
              onClick={() => setActiveTab('expedientes')}
              className="fw-semibold"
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
            <PanelGestionPermisos
              estadisticas={estadisticas}
              permisos={permisos.slice(0, 5)}
              onSelectPermiso={handleSelectPermiso}
            />
          </CTabPane>

          <CTabPane visible={activeTab === 'estadisticas'}>
            <DashboardEstadisticasPermisos
              estadisticas={estadisticas}
              permisos={permisos}
              filtros={filtros}
            />
          </CTabPane>

          <CTabPane visible={activeTab === 'lista'}>
            <ListaGestionPermisos
              permisos={permisos}
              loading={loading}
              onSelectPermiso={handleSelectPermiso}
              onEstadoChange={handleEstadoChange}
              onAsignar={handleAsignar}
            />
          </CTabPane>

          <CTabPane visible={activeTab === 'expedientes'}>
            <div className="text-center py-5">
              <h4>Módulo de Expedientes Digitales</h4>
              <p className="text-muted">Documentación digital de permisos</p>
              <CButton
                color="primary"
                onClick={() => showToast('Módulo de expedientes en desarrollo', 'info')}
              >
                <CIcon icon={cilCircle} className="me-2" />
                Explorar Expedientes
              </CButton>
            </div>
          </CTabPane>
        </CTabContent>
      </CTabs>

      {/* Footer del Módulo */}
      <CCard className="border-0 shadow-sm mt-5">
        <CCardBody className="text-center p-4">
          <div className="d-flex justify-content-center flex-wrap gap-3 mb-3">
            <CBadge color="primary" className="px-3 py-2 rounded-pill">
              Total permisos: {estadisticas.total || 0}
            </CBadge>
            <CBadge color="success" className="px-3 py-2 rounded-pill">
              Aprobados: {estadisticas.aprobados || 0}
            </CBadge>
            <CBadge color="warning" className="px-3 py-2 rounded-pill">
              Pendientes: {estadisticas.pendientes || 0}
            </CBadge>
            <CBadge color="danger" className="px-3 py-2 rounded-pill">
              Vencidos: {estadisticas.vencidos || 0}
            </CBadge>
          </div>
          <p className="text-muted small mb-0">
            Ministerio del Ecosocialismo • Sistema de Gestión de Permisos Ambientales • Última
            actualización: {new Date().toLocaleDateString('es-VE')}
          </p>
        </CCardBody>
      </CCard>

      {/* Modal de Detalle del Permiso */}
      {permisoSeleccionado && (
        <DetallePermisoModal
          visible={modalDetalleVisible}
          onClose={handleCloseModal}
          permiso={permisoSeleccionado}
          onEstadoChange={handleEstadoChange}
          onAsignar={handleAsignar}
        />
      )}
    </CContainer>
  )
}

export default GestionPermisos
