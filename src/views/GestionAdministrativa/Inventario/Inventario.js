import React, { useEffect } from 'react'
import { CContainer, CTabContent, CTabPane } from '@coreui/react'
import useInventario from './hooks/useInventario'
import InventarioActivos from './components/InventarioActivos'
import InventarioMovimientos from './components/InventarioMovimientos'
import InventarioReportes from './components/InventarioReportes'
import InventarioModals from './components/InventarioModals'
import InventarioFooter from './components/InventarioFooter'
import InventarioTabs from './components/InventarioTabs'
import InventarioDashboard from './components/InventarioDashboard'
import InventarioAlertas from './components/InventarioAlertas'
import useToast from '../../usuarios/_shared/useToast'

const Inventario = () => {
  const { showToast } = useToast()

  const {
    loading,
    activeTab,
    setActiveTab,
    visibleModal,
    modalType,
    selectedItem,
    filtros,
    activos,
    todosActivos,
    movimientos,
    alertas,
    metricas,
    formActivo,
    setFormActivo,
    formMovimiento,
    setFormMovimiento,
    proveedores,
    cuadrillas,
    handleFiltroChange,
    limpiarFiltros,
    refreshData,
    handleOpenModal,
    handleCloseModal,
    agregarActivo,
    registrarMovimiento,
    generarReporte,
  } = useInventario()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <CContainer fluid className="px-3 px-md-4 py-4 animate-fade-eco">
      <div className="eco-card mb-4 p-4">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
          <div className="d-flex align-items-center">
            <h1 className="h2 fw-bold mb-0 me-3">Sistema de Gestión de Activos</h1>
          </div>
          <div className="d-flex gap-2 flex-wrap">
            <button
              className="btn btn-outline-success btn-sm"
              onClick={refreshData}
              disabled={loading}
            >
              <i className="cil-sync me-1"></i>
              {loading ? 'Actualizando...' : 'Actualizar'}
            </button>
            <button className="btn btn-success btn-sm" onClick={() => handleOpenModal('activo')}>
              <i className="cil-plus me-1"></i>
              Nuevo Activo
            </button>
          </div>
        </div>
      </div>

      <div className="eco-card mb-4">
        <div className="px-3 pt-3">
          <InventarioTabs activeTab={activeTab} setActiveTab={setActiveTab} metricas={metricas} />
        </div>
        <div className="p-3">
          <CTabContent>
            <CTabPane visible={activeTab === 'dashboard'}>
              <InventarioDashboard
                metricas={metricas}
                activos={todosActivos}
                movimientos={movimientos}
              />
            </CTabPane>

            <CTabPane visible={activeTab === 'activos'}>
              <InventarioActivos
                activos={activos}
                totalActivos={todosActivos.length}
                filtros={filtros}
                onFiltroChange={handleFiltroChange}
                onLimpiar={limpiarFiltros}
                onOpenModal={handleOpenModal}
              />
            </CTabPane>

            <CTabPane visible={activeTab === 'movimientos'}>
              <InventarioMovimientos movimientos={movimientos} onOpenModal={handleOpenModal} />
            </CTabPane>

            <CTabPane visible={activeTab === 'reportes'}>
              <InventarioReportes
                activos={todosActivos}
                movimientos={movimientos}
                metricas={metricas}
              />
            </CTabPane>
          </CTabContent>
        </div>
      </div>

      <InventarioModals
        visible={visibleModal}
        modalType={modalType}
        selectedItem={selectedItem}
        onClose={handleCloseModal}
        formActivo={formActivo}
        setFormActivo={setFormActivo}
        formMovimiento={formMovimiento}
        setFormMovimiento={setFormMovimiento}
        proveedores={proveedores}
        cuadrillas={cuadrillas}
        onAgregarActivo={(e) => {
          agregarActivo(e)
          showToast('Activo registrado exitosamente', 'success')
        }}
        onRegistrarMovimiento={(movimientoData) => {
          registrarMovimiento(movimientoData)
          showToast(
            'Solicitud de movimiento creada. Pendiente de aprobación en Solicitudes.',
            'info',
          )
        }}
        activos={todosActivos}
      />

      <InventarioFooter metricas={metricas} />
    </CContainer>
  )
}

export default Inventario
