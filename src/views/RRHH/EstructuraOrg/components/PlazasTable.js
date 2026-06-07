import React, { useState } from 'react'
import {
  CCard, CCardBody, CTable, CTableHead, CTableRow, CTableHeaderCell,
  CTableBody, CTableDataCell, CButton, CButtonGroup, CBadge,
  CRow, CCol, CFormSelect, CFormInput, CInputGroup, CInputGroupText,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cilSearch, cilSync, cilPencil, cilTrash, cilX, cilUser,
} from '@coreui/icons'
import { DEPARTAMENTOS_OFICIALES, ESTADOS_PLAZA, NIVELES_JERARQUICOS } from '../constants/estructuraConstants'
import RrhhBadgeEstado from '../../_shared/RrhhBadgeEstado'

const PlazasTable = ({ plazas, estadisticas, onEdit, onDelete, onDesocupar }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterDepto, setFilterDepto] = useState('')
  const [filterEstado, setFilterEstado] = useState('')

  const getDeptoNombre = (id) => {
    const depto = DEPARTAMENTOS_OFICIALES.find((d) => d.id === id)
    return depto ? depto.nombre : id
  }

  const getNivelLabel = (nivel) => {
    const niv = NIVELES_JERARQUICOS.find((n) => n.value === Number(nivel))
    return niv ? niv.label : nivel
  }

  const filtered = plazas.filter((p) => {
    const matchesSearch =
      !searchTerm ||
      p.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.cargo.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepto = !filterDepto || p.departamento === filterDepto
    const matchesEstado = !filterEstado || p.estado === filterEstado
    return matchesSearch && matchesDepto && matchesEstado
  })

  return (
    <>
      <CCard className="eco-card mb-4">
        <CCardBody>
          <CRow className="g-2">
            <CCol xs={12} md={5}>
              <CInputGroup>
                <CInputGroupText className="bg-eco-soft border-end-0">
                  <CIcon icon={cilSearch} />
                </CInputGroupText>
                <CFormInput
                  placeholder="Buscar por código o cargo..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-minec border-start-0"
                />
              </CInputGroup>
            </CCol>
            <CCol xs={6} md={3}>
              <CFormSelect
                value={filterDepto}
                onChange={(e) => setFilterDepto(e.target.value)}
                className="input-minec"
              >
                <option value="">Todos los departamentos</option>
                {DEPARTAMENTOS_OFICIALES.map((d) => (
                  <option key={d.id} value={d.id}>{d.nombre}</option>
                ))}
              </CFormSelect>
            </CCol>
            <CCol xs={6} md={2}>
              <CFormSelect
                value={filterEstado}
                onChange={(e) => setFilterEstado(e.target.value)}
                className="input-minec"
              >
                <option value="">Todos los estados</option>
                {ESTADOS_PLAZA.map((e) => (
                  <option key={e.value} value={e.value}>{e.label}</option>
                ))}
              </CFormSelect>
            </CCol>
            <CCol xs={6} md={2}>
              <CButton
                color="outline-secondary"
                className="w-100"
                size="sm"
                onClick={() => { setSearchTerm(''); setFilterDepto(''); setFilterEstado('') }}
                disabled={!searchTerm && !filterDepto && !filterEstado}
              >
                <CIcon icon={cilSync} className="me-1" /> Limpiar
              </CButton>
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>

      <CCard className="eco-card">
        <CCardBody className="p-0">
          <CTable hover responsive align="middle" className="table-minec mb-0">
            <CTableHead>
              <CTableRow style={{ background: 'linear-gradient(135deg, var(--eco-50), var(--eco-100))' }}>
                <CTableHeaderCell className="text-eco fw-semibold">Código</CTableHeaderCell>
                <CTableHeaderCell className="text-eco fw-semibold">Departamento</CTableHeaderCell>
                <CTableHeaderCell className="text-eco fw-semibold">Cargo</CTableHeaderCell>
                <CTableHeaderCell className="text-eco fw-semibold">Nivel</CTableHeaderCell>
                <CTableHeaderCell className="text-eco fw-semibold">Estado</CTableHeaderCell>
                <CTableHeaderCell className="text-eco fw-semibold">Empleado</CTableHeaderCell>
                <CTableHeaderCell className="text-eco fw-semibold text-end pe-4">Acciones</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {filtered.length === 0 ? (
                <CTableRow>
                  <CTableDataCell colSpan="7" className="text-center py-5 text-muted">
                    No se encontraron plazas
                  </CTableDataCell>
                </CTableRow>
              ) : (
                filtered.map((p) => (
                  <CTableRow key={p.id} className="hover-lift">
                    <CTableDataCell>
                      <strong className="text-eco">{p.codigo}</strong>
                    </CTableDataCell>
                    <CTableDataCell>
                      <CBadge color="primary" className="badge-eco">{getDeptoNombre(p.departamento)}</CBadge>
                    </CTableDataCell>
                    <CTableDataCell>{p.cargo}</CTableDataCell>
                    <CTableDataCell>
                      <small className="text-muted">{getNivelLabel(p.nivel)}</small>
                    </CTableDataCell>
                    <CTableDataCell>
                      <RrhhBadgeEstado estado={p.estado} />
                    </CTableDataCell>
                    <CTableDataCell>
                      {p.empleadoNombre ? (
                        <div className="d-flex align-items-center gap-2">
                          <CIcon icon={cilUser} size="sm" className="text-eco" />
                          <span>{p.empleadoNombre}</span>
                        </div>
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </CTableDataCell>
                    <CTableDataCell className="text-end pe-4">
                      <CButtonGroup size="sm">
                        <CButton
                          color="outline-warning"
                          onClick={() => onEdit(p)}
                          className="btn-icon-minec"
                        >
                          <CIcon icon={cilPencil} />
                        </CButton>
                        {p.estado === 'ocupada' && (
                          <CButton
                            color="outline-secondary"
                            onClick={() => onDesocupar(p)}
                            className="btn-icon-minec"
                          >
                            <CIcon icon={cilX} />
                          </CButton>
                        )}
                        {p.estado === 'vacante' && (
                          <CButton
                            color="outline-danger"
                            onClick={() => onDelete(p)}
                            className="btn-icon-minec"
                          >
                            <CIcon icon={cilTrash} />
                          </CButton>
                        )}
                      </CButtonGroup>
                    </CTableDataCell>
                  </CTableRow>
                ))
              )}
            </CTableBody>
          </CTable>
        </CCardBody>
      </CCard>

      <div className="d-flex justify-content-between align-items-center mt-3 px-2">
        <div className="d-flex gap-2">
          <CBadge color="success" className="badge-eco">
            Vacantes: {estadisticas?.vacantes || 0}
          </CBadge>
          <CBadge color="primary" className="badge-eco">
            Ocupadas: {estadisticas?.ocupadas || 0}
          </CBadge>
        </div>
        <span className="text-muted small">
          Total presupuestado: ${estadisticas?.totalSalarioPresupuestado?.toLocaleString() || 0}
        </span>
      </div>
    </>
  )
}

export default PlazasTable
