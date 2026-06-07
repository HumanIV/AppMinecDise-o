import React, { useState, useEffect } from 'react'
import {
  CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter,
  CButton, CRow, CCol, CFormInput, CFormSelect, CFormTextarea, CFormLabel, CAlert,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPlus, cilPencil, cilCheckCircle } from '@coreui/icons'
import {
  DEPARTAMENTOS_OFICIALES,
  CARGOS_POR_DEPTO,
  ESTADOS_PLAZA,
  NIVELES_JERARQUICOS,
} from '../constants/estructuraConstants'

const PlazasModal = ({ visible, onClose, onSave, editingPlaza }) => {
  const [formData, setFormData] = useState({
    codigo: '',
    departamento: '',
    cargo: '',
    nivel: 4,
    salario: 0,
    estado: 'vacante',
    descripcion: '',
    requisitos: '',
    empleadoNombre: '',
  })
  const [formError, setFormError] = useState(null)

  useEffect(() => {
    if (visible) {
      if (editingPlaza) {
        setFormData({ ...editingPlaza })
      } else {
        setFormData({
          codigo: '',
          departamento: '',
          cargo: '',
          nivel: 4,
          salario: 0,
          estado: 'vacante',
          descripcion: '',
          requisitos: '',
          empleadoNombre: '',
        })
      }
      setFormError(null)
    }
  }, [visible, editingPlaza])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    if (!formData.codigo || !formData.departamento || !formData.cargo) {
      setFormError('Complete los campos obligatorios: Código, Departamento y Cargo.')
      return
    }
    onSave(formData)
  }

  const cargos = formData.departamento ? (CARGOS_POR_DEPTO[formData.departamento] || []) : []

  return (
    <CModal visible={visible} onClose={onClose} size="lg" className="eco-modal">
      <CModalHeader closeButton>
        <CModalTitle className="fw-bold text-eco d-flex align-items-center">
          <CIcon icon={editingPlaza ? cilPencil : cilPlus} className="me-2" />
          {editingPlaza ? 'Editar Plaza' : 'Nueva Plaza'}
        </CModalTitle>
      </CModalHeader>
      <CModalBody className="px-4">
        {formError && (
          <CAlert color="danger" className="mb-3 py-2">
            <small>{formError}</small>
          </CAlert>
        )}

        <CRow className="g-3">
          <CCol md={4}>
            <CFormLabel className="fw-semibold small">Código *</CFormLabel>
            <CFormInput
              name="codigo"
              value={formData.codigo}
              onChange={handleChange}
              placeholder="Ej: RRHH-005"
              className="input-minec"
            />
          </CCol>
          <CCol md={4}>
            <CFormLabel className="fw-semibold small">Departamento *</CFormLabel>
            <CFormSelect
              name="departamento"
              value={formData.departamento}
              onChange={handleChange}
              className="input-minec"
            >
              <option value="">Seleccionar...</option>
              {DEPARTAMENTOS_OFICIALES.map((d) => (
                <option key={d.id} value={d.id}>{d.nombre}</option>
              ))}
            </CFormSelect>
          </CCol>
          <CCol md={4}>
            <CFormLabel className="fw-semibold small">Cargo *</CFormLabel>
            <CFormSelect
              name="cargo"
              value={formData.cargo}
              onChange={handleChange}
              className="input-minec"
              disabled={!formData.departamento}
            >
              <option value="">Seleccionar...</option>
              {cargos.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </CFormSelect>
          </CCol>
          <CCol md={4}>
            <CFormLabel className="fw-semibold small">Nivel Jerárquico</CFormLabel>
            <CFormSelect
              name="nivel"
              value={formData.nivel}
              onChange={handleChange}
              className="input-minec"
            >
              {NIVELES_JERARQUICOS.map((n) => (
                <option key={n.value} value={n.value}>{n.label}</option>
              ))}
            </CFormSelect>
          </CCol>
          <CCol md={4}>
            <CFormLabel className="fw-semibold small">Salario</CFormLabel>
            <CFormInput
              type="number"
              name="salario"
              value={formData.salario}
              onChange={handleChange}
              placeholder="0"
              className="input-minec"
            />
          </CCol>
          <CCol md={4}>
            <CFormLabel className="fw-semibold small">Estado</CFormLabel>
            <CFormSelect
              name="estado"
              value={formData.estado}
              onChange={handleChange}
              className="input-minec"
            >
              {ESTADOS_PLAZA.map((e) => (
                <option key={e.value} value={e.value}>{e.label}</option>
              ))}
            </CFormSelect>
          </CCol>
          <CCol md={12}>
            <CFormLabel className="fw-semibold small">Descripción</CFormLabel>
            <CFormTextarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              rows={2}
              placeholder="Funciones principales..."
              className="input-minec"
            />
          </CCol>
          <CCol md={12}>
            <CFormLabel className="fw-semibold small">Requisitos</CFormLabel>
            <CFormTextarea
              name="requisitos"
              value={formData.requisitos}
              onChange={handleChange}
              rows={2}
              placeholder="Requisitos mínimos..."
              className="input-minec"
            />
          </CCol>
        </CRow>
      </CModalBody>
      <CModalFooter className="border-top-0 pt-0">
        <CButton color="secondary" onClick={onClose}>Cancelar</CButton>
        <CButton color="success" onClick={handleSave}>
          <CIcon icon={cilCheckCircle} className="me-1" />
          {editingPlaza ? 'Actualizar' : 'Crear'}
        </CButton>
      </CModalFooter>
    </CModal>
  )
}

export default PlazasModal
