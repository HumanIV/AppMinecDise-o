import React, { useState, useEffect } from 'react'
import { CCard, CCardBody, CButton, CAlert } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPlus } from '@coreui/icons'
import expedienteService from './services/expedienteService'
import empleadoService from '../Empleados/services/empleadoService'
import { EXP_ESTADOS, EXP_ESTADOS_CONFIG } from './constants/expedientesConstants'
import ExpedientesStats from './components/ExpedientesStats'
import ExpedientesFilters from './components/ExpedientesFilters'
import ExpedientesTable from './components/ExpedientesTable'
import ExpedientesModalCrear from './components/ExpedientesModalCrear'
import ExpedientesModalUpload from './components/ExpedientesModalUpload'
import ExpedientesVisor from './components/ExpedientesVisor'
import RrhhPageHeader from '../_shared/RrhhPageHeader'
import RrhhEmptyState from '../_shared/RrhhEmptyState'
import useToast from '../../usuarios/_shared/useToast'
import useConfirmModal from '../../usuarios/_shared/useConfirmModal'

const Expedientes = () => {
  const { showToast, ToastContainer } = useToast()
  const { confirm, ConfirmModal } = useConfirmModal()
  const [expedientes, setExpedientes] = useState([])
  const [empleados, setEmpleados] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterDept, setFilterDept] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [selectedIds, setSelectedIds] = useState([])
  const [modalCrear, setModalCrear] = useState(false)
  const [modalUpload, setModalUpload] = useState(false)
  const [visor, setVisor] = useState(false)
  const [currentExp, setCurrentExp] = useState(null)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    setLoading(true)
    const expRes = expedienteService.obtenerExpedientes()
    const empRes = empleadoService.obtenerTodos()
    if (expRes.success && empRes.success) {
      setExpedientes(expRes.data)
      setEmpleados(empRes.data)
    }
    setLoading(false)
  }

  const handleCreate = (empleadoId) => {
    const res = expedienteService.crearExpediente({ empleadoId })
    if (res.success) {
      showToast(res.message, 'success')
      loadData()
      setModalCrear(false)
    } else {
      showToast(res.error, 'danger')
    }
  }

  const handleUpload = (expId, docData) => {
    const res = expedienteService.agregarDocumento(expId, docData)
    if (res.success) {
      showToast(res.message, 'success')
      loadData()
    } else {
      showToast(res.error, 'danger')
    }
  }

  const handleDelete = async (exp) => {
    const ok = await confirm(
      '¿Eliminar expediente?',
      `¿Está seguro de eliminar el expediente de ${getEmpleadoName(exp.empleadoId)}?`,
      { confirmLabel: 'Eliminar', variant: 'danger' },
    )
    if (!ok) return
    const res = expedienteService.eliminarExpediente(exp.id)
    if (res.success) {
      showToast(res.message, 'success')
      loadData()
    } else {
      showToast(res.error, 'danger')
    }
  }

  const getEmpleadoName = (id) => empleados.find((e) => e.id === id)?.nombre || 'Desconocido'

  const filtered = expedientes.filter((exp) => {
    const emp = empleados.find((e) => e.id === exp.empleadoId)
    const matchesSearch =
      !searchTerm ||
      emp?.nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp?.cargo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp?.departamento?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDept = !filterDept || emp?.departamento === filterDept
    const matchesStatus = !filterStatus || exp.estadoExp === filterStatus
    return matchesSearch && matchesDept && matchesStatus
  })

  const departamentos = [...new Set(empleados.map((e) => e.departamento).filter(Boolean))].sort()

  const handleSelectAll = (e) => {
    setSelectedIds(e.target.checked ? filtered.map((e) => e.id) : [])
  }

  const handleSelectItem = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  return (
    <div className="fade-in">
      <RrhhPageHeader
        title="Expedientes"
        subtitle="Gestión de expedientes y documentos del personal"
        breadcrumb={[{ label: 'RRHH', to: '#/rrhh' }, { label: 'Expedientes', active: true }]}
        action={
          <CButton color="success" onClick={() => setModalCrear(true)}>
            <CIcon icon={cilPlus} className="me-2" />
            Nuevo Expediente
          </CButton>
        }
      />

      <ExpedientesStats expedientes={expedientes} empleados={empleados} />

      <CCard className="eco-card mt-4">
        <CCardBody>
          <ExpedientesFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filterDept={filterDept}
            onFilterDeptChange={setFilterDept}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            onClearFilters={() => { setSearchTerm(''); setFilterDept(''); setFilterStatus('') }}
            totalResults={filtered.length}
            totalExpedientes={expedientes.length}
            departamentos={departamentos}
            estados={EXP_ESTADOS}
          />

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-eco" role="status">
                <span className="visually-hidden">Cargando...</span>
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <RrhhEmptyState
              title="No se encontraron expedientes"
              subtitle={expedientes.length === 0 ? 'Crea el primer expediente para comenzar' : 'Intenta ajustar los filtros de búsqueda'}
              actionLabel={expedientes.length === 0 ? 'Crear Expediente' : null}
              onAction={expedientes.length === 0 ? () => setModalCrear(true) : null}
            />
          ) : (
            <ExpedientesTable
              data={filtered}
              empleados={empleados}
              selectedIds={selectedIds}
              onSelectAll={handleSelectAll}
              onSelectItem={handleSelectItem}
              onView={(exp) => { setCurrentExp(exp); setVisor(true) }}
              onUpload={(exp) => { setCurrentExp(exp); setModalUpload(true) }}
              onDelete={handleDelete}
            />
          )}
        </CCardBody>
      </CCard>

      <ExpedientesModalCrear
        visible={modalCrear}
        onClose={() => setModalCrear(false)}
        onCreate={handleCreate}
      />

      {currentExp && (
        <>
          <ExpedientesModalUpload
            visible={modalUpload}
            onClose={() => { setModalUpload(false); setCurrentExp(null) }}
            onUpload={handleUpload}
            expediente={currentExp}
            empleado={empleados.find((e) => e.id === currentExp.empleadoId)}
          />
          <ExpedientesVisor
            visible={visor}
            onClose={() => { setVisor(false); setCurrentExp(null) }}
            expediente={currentExp}
            empleado={empleados.find((e) => e.id === currentExp.empleadoId)}
          />
        </>
      )}
      <ConfirmModal />
      <ToastContainer />
    </div>
  )
}

export default Expedientes
