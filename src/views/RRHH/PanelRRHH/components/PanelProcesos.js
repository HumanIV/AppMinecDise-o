import React, { useState } from 'react'
import {
  CCard, CCardBody, CTable, CTableHead, CTableRow, CTableHeaderCell,
  CTableBody, CTableDataCell, CButton, CButtonGroup, CBadge, CProgress,
  CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter, CRow, CCol,
  CFormInput, CFormSelect, CInputGroup, CInputGroupText,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cilSearch, cilSync, cilZoom, cilCalendar, cilUser, cilDescription,
} from '@coreui/icons'
import RrhhBadgeEstado from '../../_shared/RrhhBadgeEstado'

const PRIORIDAD_COLORS = {
  Baja: 'secondary',
  Media: 'info',
  Alta: 'warning',
  Urgente: 'danger',
}

const PanelProcesos = ({ solicitudes, empleados }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [tipoFilter, setTipoFilter] = useState('')
  const [selectedSol, setSelectedSol] = useState(null)
  const [showDetail, setShowDetail] = useState(false)

  const getEmpleado = (nombre) => empleados.find((e) => e.nombre === nombre)

  const tipos = [...new Set(solicitudes.map((s) => s.tipo).filter(Boolean))].sort()

  const filtered = solicitudes.filter((s) => {
    const matchesSearch =
      !searchTerm ||
      s.empleado?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.tipo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.departamento?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = !statusFilter || s.estado === statusFilter
    const matchesTipo = !tipoFilter || s.tipo === tipoFilter
    return matchesSearch && matchesStatus && matchesTipo
  })

  const handleViewDetail = (sol) => {
    setSelectedSol(sol)
    setShowDetail(true)
  }

  const getEmpleadoName = (sol) => {
    const emp = getEmpleado(sol.empleado)
    return emp ? emp.nombre : sol.empleado || 'Sin asignar'
  }

  const getEmpleadoCargo = (sol) => {
    const emp = getEmpleado(sol.empleado)
    return emp?.cargo || ''
  }

  return (
    <>
      <CCard className="eco-card">
        <CCardBody>
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <h5 className="fw-bold text-eco d-flex align-items-center mb-0">
              <CIcon icon={cilDescription} className="me-2" />
              Procesos de RRHH
            </h5>
            <CBadge color="primary" className="badge-eco px-2 py-1">
              {filtered.length} de {solicitudes.length} solicitudes
            </CBadge>
          </div>

          <CRow className="g-2 mb-4">
            <CCol xs={12} md={5}>
              <CInputGroup>
                <CInputGroupText className="bg-eco-soft border-end-0">
                  <CIcon icon={cilSearch} />
                </CInputGroupText>
                <CFormInput
                  placeholder="Buscar por empleado, tipo o departamento..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-minec border-start-0"
                />
              </CInputGroup>
            </CCol>
            <CCol xs={6} md={3}>
              <CFormSelect
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="input-minec"
              >
                <option value="">Todos los estados</option>
                <option value="Pendiente">Pendiente</option>
                <option value="En revisión">En revisión</option>
                <option value="Aprobada">Aprobada</option>
                <option value="Rechazada">Rechazada</option>
              </CFormSelect>
            </CCol>
            <CCol xs={6} md={2}>
              <CFormSelect
                value={tipoFilter}
                onChange={(e) => setTipoFilter(e.target.value)}
                className="input-minec"
              >
                <option value="">Todos los tipos</option>
                {tipos.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </CFormSelect>
            </CCol>
            <CCol xs={6} md={2}>
              <CButton
                color="outline-secondary"
                className="w-100"
                size="sm"
                onClick={() => { setSearchTerm(''); setStatusFilter(''); setTipoFilter('') }}
                disabled={!searchTerm && !statusFilter && !tipoFilter}
              >
                <CIcon icon={cilSync} className="me-1" /> Limpiar
              </CButton>
            </CCol>
          </CRow>

          {filtered.length === 0 ? (
            <div className="text-center py-5">
              <div className="bg-eco-soft rounded-circle p-4 d-inline-flex align-items-center justify-content-center mb-3">
                <CIcon icon={cilDescription} size="xl" className="text-eco" />
              </div>
              <h5 className="text-eco mb-2">No se encontraron procesos</h5>
              <p className="text-muted">
                {searchTerm || statusFilter || tipoFilter
                  ? 'Intenta con otros filtros'
                  : 'No hay solicitudes registradas'}
              </p>
            </div>
          ) : (
            <CTable hover responsive align="middle" className="table-minec mb-0">
              <CTableHead>
                <CTableRow style={{ background: 'linear-gradient(135deg, var(--eco-50), var(--eco-100))' }}>
                  <CTableHeaderCell className="text-eco fw-semibold">Empleado</CTableHeaderCell>
                  <CTableHeaderCell className="text-eco fw-semibold">Tipo</CTableHeaderCell>
                  <CTableHeaderCell className="text-eco fw-semibold">Fechas</CTableHeaderCell>
                  <CTableHeaderCell className="text-eco fw-semibold">Prioridad</CTableHeaderCell>
                  <CTableHeaderCell className="text-eco fw-semibold">Estado</CTableHeaderCell>
                  <CTableHeaderCell className="text-eco fw-semibold text-end pe-4">Acciones</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {filtered.map((sol) => (
                  <CTableRow key={sol.id} className="hover-lift">
                    <CTableDataCell>
                      <div className="d-flex align-items-center">
                        <div className="bg-eco-soft rounded-circle p-2 me-2 d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px' }}>
                          <CIcon icon={cilUser} className="text-eco" size="sm" />
                        </div>
                        <div>
                          <div className="fw-semibold text-eco">{getEmpleadoName(sol)}</div>
                          <small className="text-muted">{getEmpleadoCargo(sol)}</small>
                        </div>
                      </div>
                    </CTableDataCell>
                    <CTableDataCell>
                      <CBadge color="primary" className="badge-eco">{sol.tipo}</CBadge>
                    </CTableDataCell>
                    <CTableDataCell>
                      <div className="d-flex align-items-center">
                        <CIcon icon={cilCalendar} className="text-muted me-1" size="sm" />
                        <div>
                          <div className="fw-medium small">
                            {sol.fechaInicio ? `${sol.fechaInicio} → ${sol.fechaFin}` : sol.fechaSolicitud || sol.fecha}
                          </div>
                          {sol.diasSolicitados > 0 && (
                            <small className="text-muted">{sol.diasSolicitados} días</small>
                          )}
                        </div>
                      </div>
                    </CTableDataCell>
                    <CTableDataCell>
                      <CBadge color={PRIORIDAD_COLORS[sol.prioridad] || 'secondary'} className="badge-eco">
                        {sol.prioridad || 'Media'}
                      </CBadge>
                    </CTableDataCell>
                    <CTableDataCell>
                      <RrhhBadgeEstado estado={sol.estado} />
                    </CTableDataCell>
                    <CTableDataCell className="text-end pe-4">
                      <CButtonGroup size="sm">
                        <CButton
                          color="outline-primary"
                          onClick={() => handleViewDetail(sol)}
                          className="btn-icon-minec"
                        >
                          <CIcon icon={cilZoom} />
                        </CButton>
                      </CButtonGroup>
                    </CTableDataCell>
                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
          )}
        </CCardBody>
      </CCard>

      <CModal visible={showDetail} onClose={() => { setShowDetail(false); setSelectedSol(null) }} size="lg" className="eco-modal">
        <CModalHeader closeButton>
          <CModalTitle className="fw-bold text-eco d-flex align-items-center">
            <CIcon icon={cilDescription} className="me-2" />
            Detalle de Solicitud
          </CModalTitle>
        </CModalHeader>
        <CModalBody className="px-4">
          {selectedSol && (
            <>
              <div className="d-flex gap-2 mb-4 flex-wrap">
                <RrhhBadgeEstado estado={selectedSol.estado} />
                <CBadge color="primary" className="badge-eco px-2 py-1">{selectedSol.tipo}</CBadge>
                <CBadge color={PRIORIDAD_COLORS[selectedSol.prioridad] || 'secondary'} className="px-2 py-1">
                  {selectedSol.prioridad || 'Media'}
                </CBadge>
              </div>

              <CRow className="g-3 mb-4">
                <CCol md={6}>
                  <small className="text-muted d-block">Empleado</small>
                  <p className="fw-semibold mb-0">{getEmpleadoName(selectedSol)}</p>
                </CCol>
                <CCol md={6}>
                  <small className="text-muted d-block">Departamento</small>
                  <p className="fw-semibold mb-0">{selectedSol.departamento || 'N/A'}</p>
                </CCol>
                <CCol md={6}>
                  <small className="text-muted d-block">Fecha de Solicitud</small>
                  <p className="fw-semibold mb-0">{selectedSol.fechaSolicitud || selectedSol.fecha}</p>
                </CCol>
                <CCol md={6}>
                  <small className="text-muted d-block">Período</small>
                  <p className="fw-semibold mb-0">
                    {selectedSol.fechaInicio && selectedSol.fechaFin
                      ? `${selectedSol.fechaInicio} → ${selectedSol.fechaFin}`
                      : 'N/A'}
                  </p>
                </CCol>
                {selectedSol.diasSolicitados > 0 && (
                  <CCol md={6}>
                    <small className="text-muted d-block">Días Solicitados</small>
                    <p className="fw-semibold mb-0">{selectedSol.diasSolicitados}</p>
                  </CCol>
                )}
                {selectedSol.fechaRespuesta && (
                  <CCol md={6}>
                    <small className="text-muted d-block">Fecha de Respuesta</small>
                    <p className="fw-semibold mb-0">{selectedSol.fechaRespuesta}</p>
                  </CCol>
                )}
              </CRow>

              {selectedSol.descripcion && (
                <div className="mb-3">
                  <small className="text-muted d-block mb-1">Descripción</small>
                  <div className="p-3 rounded-3 bg-eco-soft border border-eco">
                    <p className="mb-0 small">{selectedSol.descripcion}</p>
                  </div>
                </div>
              )}

              {selectedSol.comentarios && (
                <div className="mb-3">
                  <small className="text-muted d-block mb-1">Comentarios</small>
                  <div className="p-3 rounded-3 bg-body-tertiary">
                    <p className="mb-0 small">{selectedSol.comentarios}</p>
                  </div>
                </div>
              )}

              {selectedSol.adjunto && (
                <div className="mb-3">
                  <small className="text-muted d-block mb-1">Adjunto</small>
                  <CBadge color="info" className="px-2 py-1">{selectedSol.adjunto}</CBadge>
                </div>
              )}
            </>
          )}
        </CModalBody>
        <CModalFooter className="border-top-0 pt-0">
          <CButton color="secondary" onClick={() => { setShowDetail(false); setSelectedSol(null) }}>
            Cerrar
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}

export default PanelProcesos
