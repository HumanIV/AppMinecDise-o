import React, { useState, useEffect, useCallback } from 'react'
import { CContainer, CButton, CNav, CNavItem, CNavLink } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilBuilding, cilPlus, cilBriefcase, cilChart } from '@coreui/icons'
import estructuraOrgService from './services/estructuraOrgService'
import useToast from '../../usuarios/_shared/useToast'
import useConfirmModal from '../../usuarios/_shared/useConfirmModal'
import RrhhPageHeader from '../_shared/RrhhPageHeader'
import OrganigramaView from './components/OrganigramaView'
import PlazasTable from './components/PlazasTable'
import EstadisticasTab from './components/EstadisticasTab'
import PlazasModal from './components/PlazasModal'

const EstructuraOrg = () => {
  const { showToast, ToastContainer } = useToast()
  const { confirm, ConfirmModal } = useConfirmModal()

  const [activeTab, setActiveTab] = useState('organigrama')
  const [plazas, setPlazas] = useState([])
  const [estadisticas, setEstadisticas] = useState(null)
  const [loading, setLoading] = useState(true)
  const [modalVisible, setModalVisible] = useState(false)
  const [editingPlaza, setEditingPlaza] = useState(null)

  const tabs = [
    { key: 'organigrama', label: 'Organigrama', icon: cilBuilding },
    { key: 'plazas', label: 'Plazas', icon: cilBriefcase },
    { key: 'estadisticas', label: 'Estadísticas', icon: cilChart },
  ]

  const cargarDatos = useCallback(() => {
    setLoading(true)
    const resPlazas = estructuraOrgService.obtenerPlazas()
    const resStats = estructuraOrgService.obtenerEstadisticas()
    if (resPlazas.success) setPlazas(resPlazas.data)
    if (resStats.success) setEstadisticas(resStats.data)
    setLoading(false)
  }, [])

  useEffect(() => {
    cargarDatos()
  }, [cargarDatos])

  const handleNewPlaza = () => {
    setEditingPlaza(null)
    setModalVisible(true)
  }

  const handleEditPlaza = (plaza) => {
    setEditingPlaza(plaza)
    setModalVisible(true)
  }

  const handleSavePlaza = (formData) => {
    if (editingPlaza) {
      const res = estructuraOrgService.actualizarPlaza(editingPlaza.id, formData)
      if (res.success) {
        showToast('Plaza actualizada exitosamente', 'success')
        setModalVisible(false)
        cargarDatos()
      } else {
        showToast(res.error, 'danger')
      }
    } else {
      const res = estructuraOrgService.crearPlaza(formData)
      if (res.success) {
        showToast('Plaza creada exitosamente', 'success')
        setModalVisible(false)
        cargarDatos()
      } else {
        showToast(res.error, 'danger')
      }
    }
  }

  const handleDeletePlaza = async (plaza) => {
    const ok = await confirm(
      '¿Eliminar plaza?',
      `¿Está seguro de eliminar la plaza ${plaza.codigo} (${plaza.cargo})?`,
      { confirmLabel: 'Eliminar', variant: 'danger' },
    )
    if (!ok) return
    const res = estructuraOrgService.eliminarPlaza(plaza.id)
    if (res.success) {
      showToast('Plaza eliminada', 'success')
      cargarDatos()
    } else {
      showToast(res.error, 'danger')
    }
  }

  const handleDesocuparPlaza = async (plaza) => {
    const ok = await confirm(
      '¿Desocupar plaza?',
      `¿Desocupar la plaza ${plaza.codigo}? El empleado ${plaza.empleadoNombre} quedará sin plaza asignada.`,
      { confirmLabel: 'Desocupar', variant: 'warning' },
    )
    if (!ok) return
    const res = estructuraOrgService.desocuparPlaza(plaza.id)
    if (res.success) {
      showToast(res.message, 'success')
      cargarDatos()
    } else {
      showToast(res.error, 'danger')
    }
  }

  if (loading) {
    return (
      <CContainer fluid className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <div className="spinner-border text-eco" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <span className="ms-3">Cargando estructura organizativa...</span>
      </CContainer>
    )
  }

  return (
    <CContainer fluid className="px-0 px-md-4 fade-in">
      <RrhhPageHeader
        icon={cilBuilding}
        title="Estructura Organizativa"
        subtitle="Organigrama, plazas presupuestadas y asignación de personal"
        badge={estadisticas?.total}
        actions={[
          {
            label: 'Nueva Plaza',
            icon: cilPlus,
            color: 'success',
            onClick: handleNewPlaza,
          },
        ]}
      />

      <div className="mb-4">
        <CNav variant="pills" className="mb-3">
          {tabs.map((tab) => (
            <CNavItem key={tab.key}>
              <CNavLink
                active={activeTab === tab.key}
                onClick={() => setActiveTab(tab.key)}
                className="d-flex align-items-center gap-2"
              >
                <CIcon icon={tab.icon} size="sm" />
                {tab.label}
              </CNavLink>
            </CNavItem>
          ))}
        </CNav>
      </div>

      {activeTab === 'organigrama' && (
        <OrganigramaView plazas={plazas} onNewPlaza={handleNewPlaza} />
      )}

      {activeTab === 'plazas' && (
        <PlazasTable
          plazas={plazas}
          estadisticas={estadisticas}
          onEdit={handleEditPlaza}
          onDelete={handleDeletePlaza}
          onDesocupar={handleDesocuparPlaza}
        />
      )}

      {activeTab === 'estadisticas' && (
        <EstadisticasTab estadisticas={estadisticas} />
      )}

      <PlazasModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSavePlaza}
        editingPlaza={editingPlaza}
      />

      <ConfirmModal />
      <ToastContainer />
    </CContainer>
  )
}

export default EstructuraOrg
