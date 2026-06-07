import React, { useState, useCallback } from 'react'
import {
  CContainer,
  CButton,
  CTabs,
  CNav,
  CNavItem,
  CNavLink,
  CTabContent,
  CTabPane,
  CAlert,
  CBadge,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilMap, cilChart, cilList, cilWarning, cilSync, cilArrowBottom } from '@coreui/icons'
import useToast from '../../usuarios/_shared/useToast'

import MapaCalor from './components/mapaCalor'
import DashboardEstadisticas from './components/dashBoardEstadisticas'
import GestionUnificada from './components/GestionUnificada'
import DetallesGestionModal from './components/detallesGestionModal'
import useGestionDenuncias from './hooks/useGestionDenuncias'

const GestionDenuncias = () => {
  const { showToast } = useToast()

  const [activeTab, setActiveTab] = useState('gestion')
  const [denunciaSeleccionada, setDenunciaSeleccionada] = useState(null)
  const [modalVisible, setModalVisible] = useState(false)

  const {
    denuncias,
    estadisticas,
    cuadrillas,
    loading,
    error,
    actualizarEstadoDenuncia,
    asignarDenuncia,
    exportarReporte,
    refreshData,
    obtenerCuadrillasDisponibles,
    obtenerCuadrillaOptima,
    agregarComentario,
    resolverDenuncia,
    exportarDenunciaIndividual,
  } = useGestionDenuncias({})

  const handleSelectDenuncia = useCallback((denuncia) => {
    setDenunciaSeleccionada(denuncia)
    setModalVisible(true)
  }, [])

  const handleEstadoChange = useCallback(
    async (id, nuevoEstado) => {
      const resultado = await actualizarEstadoDenuncia(id, nuevoEstado)
      if (resultado) {
        showToast(`Estado actualizado a: ${nuevoEstado}`, 'success')
      }
    },
    [actualizarEstadoDenuncia, showToast],
  )

  const handleAsignar = useCallback(
    async (id, cuadrillaId) => {
      const resultado = await asignarDenuncia(id, cuadrillaId)
      if (resultado) {
        showToast(`Denuncia asignada a cuadrilla ${cuadrillaId}`, 'success')
      }
    },
    [asignarDenuncia, showToast],
  )

  const handleExportar = useCallback(async () => {
    const resultado = await exportarReporte({})
    if (resultado) {
      showToast('Reporte exportado exitosamente', 'success')
    }
  }, [exportarReporte, showToast])

  const handleAgregarComentario = useCallback(
    async (id, texto) => {
      const resultado = await agregarComentario(id, texto)
      if (resultado) {
        showToast('Comentario agregado exitosamente', 'success')
      }
    },
    [agregarComentario, showToast],
  )

  const handleResolver = useCallback(
    async (id, datosResolucion) => {
      const resultado = await resolverDenuncia(id, datosResolucion)
      if (resultado) {
        showToast('La denuncia ha sido marcada como resuelta', 'success')
      }
    },
    [resolverDenuncia, showToast],
  )

  const handleExportarIndividual = useCallback(
    (denuncia) => {
      exportarDenunciaIndividual(denuncia)
      showToast(`Denuncia ${denuncia.id} exportada`, 'success')
    },
    [exportarDenunciaIndividual, showToast],
  )

  if (error) {
    return (
      <CContainer fluid className="py-5">
        <CAlert color="danger" className="text-center">
          <h4>Error al cargar datos</h4>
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
    <CContainer fluid className="animate-fade-eco px-3 px-md-4 py-4">
      {/* Header compacto */}
      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
        <div className="d-flex align-items-center gap-2">
          <div className="bg-eco-soft rounded-circle p-2">
            <CIcon icon={cilWarning} className="text-eco" />
          </div>
          <div>
            <h5 className="fw-bold text-montserrat mb-0">Gestión de Denuncias</h5>
            <small className="text-minec-muted">Panel administrativo ECOGEST-MINEC</small>
          </div>
        </div>
        <div className="d-flex gap-2">
          <CButton
            size="sm"
            color="secondary"
            variant="outline"
            onClick={refreshData}
            disabled={loading}
          >
            <CIcon icon={cilSync} className={`me-1 ${loading ? 'spin' : ''}`} />
            {loading ? '...' : 'Actualizar'}
          </CButton>
          <CButton size="sm" color="primary" onClick={handleExportar}>
            <CIcon icon={cilArrowBottom} className="me-1" />
            Exportar
          </CButton>
        </div>
      </div>

      {/* Tabs */}
      <CTabs activeKey={activeTab} onActiveKeyChange={(key) => setActiveTab(key)}>
        <CNav variant="tabs" className="border-0 mb-3 nav-pills">
          <CNavItem>
            <CNavLink
              className="fw-semibold text-montserrat"
              onClick={() => setActiveTab('gestion')}
              active={activeTab === 'gestion'}
            >
              <CIcon icon={cilList} className="me-2" />
              Gestión
              <CBadge color="warning" className="badge-eco ms-2">
                {estadisticas.pendientes || 0}
              </CBadge>
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink
              className="fw-semibold text-montserrat"
              onClick={() => setActiveTab('mapa')}
              active={activeTab === 'mapa'}
            >
              <CIcon icon={cilMap} className="me-2" />
              Mapa
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink
              className="fw-semibold text-montserrat"
              onClick={() => setActiveTab('estadisticas')}
              active={activeTab === 'estadisticas'}
            >
              <CIcon icon={cilChart} className="me-2" />
              Estadísticas
              <CBadge color="primary" className="badge-eco ms-2">
                {estadisticas.total || 0}
              </CBadge>
            </CNavLink>
          </CNavItem>
        </CNav>

        <CTabContent>
          <CTabPane visible={activeTab === 'gestion'}>
            <GestionUnificada
              denuncias={denuncias}
              estadisticas={estadisticas}
              cuadrillas={cuadrillas}
              loading={loading}
              onSelectDenuncia={handleSelectDenuncia}
              onEstadoChange={handleEstadoChange}
              onAsignar={handleAsignar}
            />
          </CTabPane>

          <CTabPane visible={activeTab === 'mapa'}>
            <MapaCalor denuncias={denuncias} onSelectDenuncia={handleSelectDenuncia} filtros={{}} />
          </CTabPane>

          <CTabPane visible={activeTab === 'estadisticas'}>
            <DashboardEstadisticas estadisticas={estadisticas} denuncias={denuncias} filtros={{}} />
          </CTabPane>
        </CTabContent>
      </CTabs>

      <DetallesGestionModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        denuncia={denunciaSeleccionada}
        onEstadoChange={handleEstadoChange}
        onAsignar={handleAsignar}
        onAgregarComentario={handleAgregarComentario}
        onResolver={handleResolver}
        onExportarIndividual={handleExportarIndividual}
        denuncias={denuncias}
        cuadrillasDisponibles={obtenerCuadrillasDisponibles()}
        obtenerCuadrillaOptima={obtenerCuadrillaOptima}
      />
    </CContainer>
  )
}

export default GestionDenuncias
