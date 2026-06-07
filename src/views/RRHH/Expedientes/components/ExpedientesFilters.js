import React from 'react'
import { CRow, CCol, CFormInput, CFormSelect, CInputGroup, CInputGroupText, CButton } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilSearch, cilSync } from '@coreui/icons'

const ExpedientesFilters = ({
  searchTerm,
  onSearchChange,
  filterDept,
  onFilterDeptChange,
  filterStatus,
  onFilterStatusChange,
  onClearFilters,
  totalResults,
  totalExpedientes,
  departamentos = [],
  estados = [],
}) => {
  const hasFilters = searchTerm || filterDept || filterStatus

  return (
    <CRow className="g-2 mb-4">
      <CCol xs={12} md={5}>
        <CInputGroup>
          <CInputGroupText className="bg-eco-soft border-end-0">
            <CIcon icon={cilSearch} />
          </CInputGroupText>
          <CFormInput
            placeholder="Buscar por nombre, cargo o departamento..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="input-minec border-start-0"
          />
        </CInputGroup>
      </CCol>

      <CCol xs={6} md={3}>
        <CFormSelect
          value={filterDept}
          onChange={(e) => onFilterDeptChange(e.target.value)}
          className="input-minec"
        >
          <option value="">Todos los departamentos</option>
          {departamentos.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </CFormSelect>
      </CCol>

      <CCol xs={6} md={2}>
        <CFormSelect
          value={filterStatus}
          onChange={(e) => onFilterStatusChange(e.target.value)}
          className="input-minec"
        >
          <option value="">Todos los estados</option>
          {estados.map((e) => (
            <option key={e.value} value={e.value}>{e.label}</option>
          ))}
        </CFormSelect>
      </CCol>

      <CCol xs={6} md={2}>
        <CButton
          color="outline-secondary"
          className="w-100"
          size="sm"
          onClick={onClearFilters}
          disabled={!hasFilters}
        >
          <CIcon icon={cilSync} className="me-1" /> Limpiar
        </CButton>
      </CCol>

      {hasFilters && (
        <CCol xs={12}>
          <small className="text-muted">
            Mostrando {totalResults} de {totalExpedientes} expedientes
            {searchTerm && ` • Búsqueda: "${searchTerm}"`}
            {filterDept && ` • Departamento: ${filterDept}`}
            {filterStatus && ` • Estado: ${filterStatus}`}
          </small>
        </CCol>
      )}
    </CRow>
  )
}

export default ExpedientesFilters
