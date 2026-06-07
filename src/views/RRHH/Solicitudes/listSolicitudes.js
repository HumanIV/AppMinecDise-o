import React, { useState, useEffect } from 'react'
import { CContainer, CNav, CNavItem, CNavLink, CPagination, CPaginationItem, CButton, CBadge } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPlus, cilReload, cilListRich, cilCheckCircle, cilXCircle, cilClock } from '@coreui/icons'

import useToast from '../../usuarios/_shared/useToast'
import useSolicitudes from './hooks/useSolicitudes'
import { TIPOS_SOLICITUD, ESTADOS_SOLICITUD } from './constants/solicitudesConstants'

import RrhhPageHeader from '../_shared/RrhhPageHeader'
import SolicitudesStats from './components/SolicitudesStats'
import SolicitudesFilters from './components/SolicitudesFilters'
import SolicitudesTable from './components/SolicitudesTable'
import SolicitudesModalCrear from './components/SolicitudesModalCrear'
import SolicitudesModalDetalle from './components/SolicitudesModalDetalle'
import RrhhEmptyState from '../_shared/RrhhEmptyState'

const ListSolicitudes = () => {
  const { showToast, ToastContainer } = useToast()
  const { solicitudes, loading, error, cargarSolicitudes, crearSolicitud, enviarARevision, calcularStats } = useSolicitudes()

  const [searchTerm, setSearchTerm] = useState('')
  const [filterTipo, setFilterTipo] = useState('')
  const [filterEstado, setFilterEstado] = useState('')
  const [activeTab, setActiveTab] = useState('todos')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 8

  const [detailVisible, setDetailVisible] = useState(false)
  const [createVisible, setCreateVisible] = useState(false)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, filterTipo, filterEstado, activeTab])

  const dataFiltered = solicitudes
    .filter((s) => {
      const match =
        s.empleado?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.descripcion?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.tipo?.toLowerCase().includes(searchTerm.toLowerCase())
      const tipoMatch = !filterTipo || s.tipo === filterTipo
      const estadoMatch = !filterEstado || s.estado === filterEstado
      const tabMatch =
        activeTab === 'todos' ||
        (activeTab === 'pendientes' && s.estado === 'Pendiente') ||
        (activeTab === 'revision' && s.estado === 'En revisión') ||
        (activeTab === 'aprobadas' && s.estado === 'Aprobada') ||
        (activeTab === 'rechazadas' && s.estado === 'Rechazada')
      return match && tipoMatch && estadoMatch && tabMatch
    })

  const totalPages = Math.ceil(dataFiltered.length / itemsPerPage) || 1
  const paginatedData = dataFiltered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const stats = calcularStats()

  const handleView = (item) => { setSelected(item); setDetailVisible(true) }

  const handleCreate = async (form) => {
    const data = {
      ...form,
      fechaSolicitud: new Date().toISOString().split('T')[0],
      estado: 'Pendiente',
    }
    const res = await crearSolicitud(data)
    showToast(res.success ? 'Solicitud creada exitosamente' : res.error, res.success ? 'success' : 'danger')
    if (res.success) setCreateVisible(false)
  }

  const clearFilters = () => {
    setSearchTerm('')
    setFilterTipo('')
    setFilterEstado('')
    setActiveTab('todos')
  }

  if (loading) {
    return (
      <CContainer fluid className="d-flex justify-content-center align-items-center" style={{ height: '70vh' }}>
        <div className="text-center">
          <div className="spinner-border text-success mb-3" role="status" />
          <p className="text-muted">Cargando solicitudes...</p>
        </div>
      </CContainer>
    )
  }

  if (error) {
    return (
      <CContainer fluid className="py-5">
        <div className="text-center">
          <h5 className="text-danger">Error al cargar solicitudes</h5>
          <p className="text-muted">{error}</p>
          <CButton color="danger" onClick={cargarSolicitudes}>Reintentar</CButton>
        </div>
      </CContainer>
    )
  }

  return (
    <>
      <CContainer fluid className="px-0 px-md-4">
        <RrhhPageHeader
          icon={cilListRich}
          title="Gestión de Solicitudes"
          subtitle="Administra vacaciones, permisos, constancias y licencias del personal"
          badge={stats.total}
          actions={[
            { label: 'Actualizar', icon: cilReload, color: 'outline-secondary', onClick: cargarSolicitudes },
            { label: 'Nueva Solicitud', icon: cilPlus, color: 'success', onClick: () => setCreateVisible(true) },
          ]}
        />

        <SolicitudesStats estadisticas={stats} />

        <CNav variant="pills" className="mb-3">
          <CNavItem>
            <CNavLink active={activeTab === 'todos'} onClick={() => setActiveTab('todos')}>
              Todas ({stats.total})
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink active={activeTab === 'pendientes'} onClick={() => setActiveTab('pendientes')}>
              <CIcon icon={cilClock} className="me-1" size="sm" />
              Pendientes ({stats.pendientes})
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink active={activeTab === 'revision'} onClick={() => setActiveTab('revision')}>
              En Revisión ({stats.enRevision})
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink active={activeTab === 'aprobadas'} onClick={() => setActiveTab('aprobadas')}>
              <CIcon icon={cilCheckCircle} className="me-1" size="sm" />
              Aprobadas ({stats.aprobadas})
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink active={activeTab === 'rechazadas'} onClick={() => setActiveTab('rechazadas')}>
              <CIcon icon={cilXCircle} className="me-1" size="sm" />
              Rechazadas ({stats.rechazadas})
            </CNavLink>
          </CNavItem>
        </CNav>

        <SolicitudesFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filterTipo={filterTipo}
          onFilterTipoChange={setFilterTipo}
          filterEstado={filterEstado}
          onFilterEstadoChange={setFilterEstado}
          onClearFilters={clearFilters}
          totalResults={dataFiltered.length}
          totalSolicitudes={solicitudes.length}
          tipos={TIPOS_SOLICITUD}
          estados={ESTADOS_SOLICITUD}
        />

        {dataFiltered.length === 0 ? (
          <RrhhEmptyState
            icon={cilListRich}
            title="No se encontraron solicitudes"
            message="Intenta con otros filtros o crea una nueva solicitud"
            actionLabel="Nueva Solicitud"
            onAction={() => setCreateVisible(true)}
          />
        ) : (
          <SolicitudesTable
            data={paginatedData}
            onView={handleView}
          />
        )}

        {totalPages > 1 && (
          <div className="d-flex justify-content-between align-items-center mt-4 py-3 eco-surface rounded-3 px-3">
            <small className="text-muted">Página {currentPage} de {totalPages}</small>
            <CPagination>
              <CPaginationItem disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)}>Anterior</CPaginationItem>
              {[...Array(totalPages)].map((_, i) => (
                <CPaginationItem key={i} active={i + 1 === currentPage} onClick={() => setCurrentPage(i + 1)}>{i + 1}</CPaginationItem>
              ))}
              <CPaginationItem disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => p + 1)}>Siguiente</CPaginationItem>
            </CPagination>
          </div>
        )}
      </CContainer>

      <SolicitudesModalDetalle
        visible={detailVisible}
        onClose={() => setDetailVisible(false)}
        solicitud={selected}
      />

      <SolicitudesModalCrear
        visible={createVisible}
        onClose={() => setCreateVisible(false)}
        onSubmit={handleCreate}
      />

      <ToastContainer />
    </>
  )
}

export default ListSolicitudes
