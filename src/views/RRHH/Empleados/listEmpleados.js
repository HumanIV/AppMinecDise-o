import React, { useState, useEffect } from 'react'
import { CContainer, CNav, CNavItem, CNavLink, CPagination, CPaginationItem, CButton } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPlus, cilReload, cilCloudDownload, cilList, cilGrid } from '@coreui/icons'
import { useNavigate } from 'react-router-dom'

import useToast from '../../usuarios/_shared/useToast'
import useConfirmModal from '../../usuarios/_shared/useConfirmModal'
import useEmpleados from './hooks/useEmpleados'

import RrhhPageHeader from '../_shared/RrhhPageHeader'
import EmpleadosStats from './components/EmpleadosStats'
import EmpleadosFilters from './components/EmpleadosFilters'
import EmpleadosTable from './components/EmpleadosTable'
import EmpleadosGrid from './components/EmpleadosGrid'
import EmpleadosEmptyState from './components/EmpleadosEmptyState'
import EmpleadosModalDetalle from './components/EmpleadosModalDetalle'
import EmpleadosModalEditar from './components/EmpleadosModalEditar'

import { DEPARTAMENTOS, ESTADOS_EMPLEADO, TIPOS_CONTRATO } from './constants/empleadosConstants'

const ListEmpleados = () => {
  const navigate = useNavigate()
  const { showToast, ToastContainer } = useToast()
  const { confirm, ConfirmModal } = useConfirmModal()
  const { empleados, loading, error, cargarEmpleados, actualizarEmpleado, eliminarEmpleado, exportarCSV } = useEmpleados()

  const [searchTerm, setSearchTerm] = useState('')
  const [filterDept, setFilterDept] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [sortBy, setSortBy] = useState('nombre')
  const [activeTab, setActiveTab] = useState('todos')
  const [viewMode, setViewMode] = useState('table')

  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 8

  const [detailVisible, setDetailVisible] = useState(false)
  const [editVisible, setEditVisible] = useState(false)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, filterDept, filterStatus, activeTab])

  const dataFiltered = empleados
    .filter((emp) => {
      const match =
        emp.nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.cargo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email?.toLowerCase().includes(searchTerm.toLowerCase())
      const deptMatch = !filterDept || emp.departamento === filterDept
      const statusMatch = !filterStatus || emp.estado === filterStatus
      const tabMatch =
        activeTab === 'todos' ||
        (activeTab === 'activos' && emp.estado === 'Activo') ||
        (activeTab === 'vacaciones' && emp.estado === 'Vacaciones') ||
        (activeTab === 'suspendidos' && emp.estado === 'Suspendido')
      return match && deptMatch && statusMatch && tabMatch
    })
    .sort((a, b) => {
      if (sortBy === 'nombre') return a.nombre?.localeCompare(b.nombre || '')
      if (sortBy === 'ingreso') return new Date(a.ingreso) - new Date(b.ingreso)
      return 0
    })

  const totalPages = Math.ceil(dataFiltered.length / itemsPerPage) || 1
  const paginatedData = dataFiltered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const estadisticas = {
    total: empleados.length,
    activos: empleados.filter((e) => e.estado === 'Activo').length,
    vacaciones: empleados.filter((e) => e.estado === 'Vacaciones').length,
    suspendidos: empleados.filter((e) => e.estado === 'Suspendido').length,
    promedioRendimiento: empleados.length > 0
      ? empleados.reduce((acc, e) => acc + (e.rendimiento || 0), 0) / empleados.length
      : 0,
  }

  const handleView = (item) => {
    navigate(`/perfilEmpleado/${item.id}`)
  }

  const handleEdit = (item) => { setSelected({ ...item }); setEditVisible(true) }

  const handleDelete = async (item) => {
    const ok = await confirm('¿Eliminar empleado?', `¿Está seguro de eliminar a ${item.nombre}?`, {
      confirmLabel: 'Eliminar',
      variant: 'danger',
    })
    if (ok) {
      const result = await eliminarEmpleado(item.id)
      showToast(result.success ? result.message : result.error, result.success ? 'success' : 'danger')
    }
  }

  const handleSaveEdit = async () => {
    const result = await actualizarEmpleado(selected.id, selected)
    showToast(result.success ? result.message : result.error, result.success ? 'success' : 'danger')
    if (result.success) setEditVisible(false)
  }

  const handleExport = () => {
    exportarCSV()
    showToast('Datos exportados exitosamente', 'success')
  }

  const handleRefresh = () => {
    cargarEmpleados()
    showToast('Datos actualizados', 'info')
  }

  const clearFilters = () => {
    setSearchTerm('')
    setFilterDept('')
    setFilterStatus('')
    setActiveTab('todos')
  }

  return (
    <>
      <CContainer fluid className="px-0 px-md-4">
        <RrhhPageHeader
          icon={cilList}
          title="Gestión de Empleados"
          subtitle="Administra y visualiza toda la información del personal"
          badge={estadisticas.total}
          actions={[
            { label: 'Actualizar', icon: cilReload, color: 'outline-secondary', onClick: handleRefresh, disabled: loading },
            { label: 'Exportar', icon: cilCloudDownload, color: 'outline-success', onClick: handleExport },
            { label: 'Nuevo Empleado', icon: cilPlus, color: 'success', onClick: () => navigate('/nuevoEmpleado') },
          ]}
        />

        <EmpleadosStats estadisticas={estadisticas} />

        <CNav variant="pills" className="mb-3">
          <CNavItem>
            <CNavLink active={activeTab === 'todos'} onClick={() => setActiveTab('todos')}>
              Todos ({estadisticas.total})
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink active={activeTab === 'activos'} onClick={() => setActiveTab('activos')}>
              Activos ({estadisticas.activos})
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink active={activeTab === 'vacaciones'} onClick={() => setActiveTab('vacaciones')}>
              Vacaciones ({estadisticas.vacaciones})
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink active={activeTab === 'suspendidos'} onClick={() => setActiveTab('suspendidos')}>
              Suspendidos ({estadisticas.suspendidos})
            </CNavLink>
          </CNavItem>
        </CNav>

        <EmpleadosFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filterDept={filterDept}
          onFilterDeptChange={setFilterDept}
          filterStatus={filterStatus}
          onFilterStatusChange={setFilterStatus}
          sortBy={sortBy}
          onSortByChange={setSortBy}
          onClearFilters={clearFilters}
          totalResults={dataFiltered.length}
          totalEmpleados={empleados.length}
          departamentos={DEPARTAMENTOS}
          estados={ESTADOS_EMPLEADO}
        />

        <div className="d-flex justify-content-between align-items-center mb-3">
          <small className="text-muted">
            {paginatedData.length > 0
              ? `Mostrando ${(currentPage - 1) * itemsPerPage + 1}-${Math.min(currentPage * itemsPerPage, dataFiltered.length)} de ${dataFiltered.length}`
              : 'Sin resultados'}
          </small>
          <CButton
            size="sm"
            color="outline-secondary"
            onClick={() => setViewMode(viewMode === 'table' ? 'grid' : 'table')}
          >
            <CIcon icon={viewMode === 'table' ? cilGrid : cilList} className="me-1" />
            {viewMode === 'table' ? 'Tarjetas' : 'Tabla'}
          </CButton>
        </div>

        {dataFiltered.length === 0 ? (
          <EmpleadosEmptyState onCrear={() => navigate('/nuevoEmpleado')} />
        ) : viewMode === 'table' ? (
          <EmpleadosTable data={paginatedData} onView={handleView} onEdit={handleEdit} onDelete={handleDelete} />
        ) : (
          <EmpleadosGrid data={paginatedData} onView={handleView} onEdit={handleEdit} onDelete={handleDelete} />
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

      <EmpleadosModalDetalle
        visible={detailVisible}
        onClose={() => setDetailVisible(false)}
        empleado={selected}
        onEdit={handleEdit}
      />

      <EmpleadosModalEditar
        visible={editVisible}
        onClose={() => setEditVisible(false)}
        empleado={selected}
        onChange={(field, value) => setSelected((prev) => ({ ...prev, [field]: value }))}
        onSave={handleSaveEdit}
        departamentos={DEPARTAMENTOS}
        estados={ESTADOS_EMPLEADO}
        tiposContrato={TIPOS_CONTRATO}
      />

      <ToastContainer />
      <ConfirmModal />
    </>
  )
}

export default ListEmpleados
