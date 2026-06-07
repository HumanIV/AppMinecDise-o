import React, { useState, useEffect } from 'react'
import { CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter, CButton, CRow, CCol, CFormInput, CFormSelect, CFormLabel, CFormTextarea, CAlert } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPlus, cilWarning } from '@coreui/icons'
import empleadoService from '../../Empleados/services/empleadoService'
import { TIPOS_SOLICITUD, PRIORIDADES_SOLICITUD } from '../constants/solicitudesConstants'

const SolicitudesModalCrear = ({ visible, onClose, onSubmit }) => {
  const [empleados, setEmpleados] = useState([])
  const [form, setForm] = useState({
    tipo: '',
    empleado: '',
    descripcion: '',
    prioridad: 'Media',
    fechaInicio: '',
    fechaFin: '',
    diasSolicitados: 0,
    motivo: '',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (visible) {
      const res = empleadoService.obtenerTodos()
      if (res.success) setEmpleados(res.data)
      setForm({ tipo: '', empleado: '', descripcion: '', prioridad: 'Media', fechaInicio: '', fechaFin: '', diasSolicitados: 0, motivo: '' })
      setErrors({})
    }
  }, [visible])

  useEffect(() => {
    if (form.fechaInicio && form.fechaFin) {
      const start = new Date(form.fechaInicio)
      const end = new Date(form.fechaFin)
      const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1
      setForm((prev) => ({ ...prev, diasSolicitados: diff > 0 ? diff : 0 }))
    }
  }, [form.fechaInicio, form.fechaFin])

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => { const n = { ...prev }; delete n[field]; return n })
  }

  const handleSubmit = () => {
    const newErrors = {}
    if (!form.tipo) newErrors.tipo = 'Seleccione un tipo'
    if (!form.empleado) newErrors.empleado = 'Seleccione un empleado'
    if (!form.descripcion?.trim()) newErrors.descripcion = 'Descripción requerida'
    if (!form.fechaInicio) newErrors.fechaInicio = 'Fecha inicio requerida'
    if (!form.fechaFin) newErrors.fechaFin = 'Fecha fin requerida'
    if (form.fechaInicio && form.fechaFin && new Date(form.fechaFin) < new Date(form.fechaInicio))
      newErrors.fechaFin = 'Debe ser posterior a la fecha inicio'
    if (form.fechaInicio && new Date(form.fechaInicio) < new Date())
      newErrors.fechaInicio = 'No puede ser anterior a hoy'
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      const emp = empleados.find((e) => e.nombre === form.empleado)
      onSubmit({
        ...form,
        empleadoId: emp?.id || null,
        departamento: emp?.departamento || '',
      })
    }
  }

  return (
    <CModal visible={visible} onClose={onClose} size="lg" className="eco-modal">
      <CModalHeader closeButton>
        <CModalTitle className="fw-bold text-eco d-flex align-items-center">
          <CIcon icon={cilPlus} className="me-2" />
          Nueva Solicitud
        </CModalTitle>
      </CModalHeader>
      <CModalBody className="px-4">
        <CRow className="g-3">
          <CCol md={6}>
            <CFormLabel className="fw-semibold small">Tipo de Solicitud *</CFormLabel>
            <CFormSelect
              value={form.tipo}
              onChange={(e) => handleChange('tipo', e.target.value)}
              invalid={!!errors.tipo}
              className="input-minec"
            >
              <option value="">Seleccionar tipo</option>
              {TIPOS_SOLICITUD.filter((t) => t !== 'Solicitud de Contratación').map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </CFormSelect>
            {errors.tipo && <small className="text-danger">{errors.tipo}</small>}
          </CCol>
          <CCol md={6}>
            <CFormLabel className="fw-semibold small">Empleado *</CFormLabel>
            <CFormSelect
              value={form.empleado}
              onChange={(e) => handleChange('empleado', e.target.value)}
              invalid={!!errors.empleado}
              className="input-minec"
            >
              <option value="">Seleccionar empleado</option>
              {empleados.map((e) => (
                <option key={e.id} value={e.nombre}>{e.nombre} — {e.departamento}</option>
              ))}
            </CFormSelect>
            {errors.empleado && <small className="text-danger">{errors.empleado}</small>}
          </CCol>

          <CCol md={6}>
            <CFormLabel className="fw-semibold small">Fecha Inicio *</CFormLabel>
            <CFormInput
              type="date"
              value={form.fechaInicio}
              onChange={(e) => handleChange('fechaInicio', e.target.value)}
              invalid={!!errors.fechaInicio}
              className="input-minec"
              min={new Date().toISOString().split('T')[0]}
            />
            {errors.fechaInicio && <small className="text-danger">{errors.fechaInicio}</small>}
          </CCol>
          <CCol md={6}>
            <CFormLabel className="fw-semibold small">Fecha Fin *</CFormLabel>
            <CFormInput
              type="date"
              value={form.fechaFin}
              onChange={(e) => handleChange('fechaFin', e.target.value)}
              invalid={!!errors.fechaFin}
              className="input-minec"
              min={form.fechaInicio || new Date().toISOString().split('T')[0]}
            />
            {errors.fechaFin && <small className="text-danger">{errors.fechaFin}</small>}
          </CCol>

          {form.diasSolicitados > 0 && (
            <CCol md={6}>
              <CAlert color="info" className="py-2 mt-4" style={{ fontSize: '0.8rem' }}>
                <CIcon icon={cilWarning} className="me-1" />
                <strong>{form.diasSolicitados} días</strong> solicitados
              </CAlert>
            </CCol>
          )}

          <CCol md={6}>
            <CFormLabel className="fw-semibold small">Prioridad</CFormLabel>
            <CFormSelect
              value={form.prioridad}
              onChange={(e) => handleChange('prioridad', e.target.value)}
              className="input-minec"
            >
              {PRIORIDADES_SOLICITUD.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </CFormSelect>
          </CCol>

          <CCol md={12}>
            <CFormLabel className="fw-semibold small">Descripción *</CFormLabel>
            <CFormTextarea
              value={form.descripcion}
              onChange={(e) => handleChange('descripcion', e.target.value)}
              invalid={!!errors.descripcion}
              className="input-minec"
              rows={3}
              placeholder="Motivo de la solicitud..."
            />
            {errors.descripcion && <small className="text-danger">{errors.descripcion}</small>}
          </CCol>

          <CCol md={12}>
            <CFormLabel className="fw-semibold small">Motivo / Detalles</CFormLabel>
            <CFormTextarea
              value={form.motivo}
              onChange={(e) => handleChange('motivo', e.target.value)}
              className="input-minec"
              rows={2}
              placeholder="Información adicional..."
            />
          </CCol>
        </CRow>

        <CAlert color="info" className="mt-3 py-2 d-flex align-items-center">
          <CIcon icon={cilWarning} className="me-2 flex-shrink-0" />
          <small>Esta solicitud será enviada a <strong>Bandeja Administrativa</strong> para su revisión y aprobación.</small>
        </CAlert>
      </CModalBody>
      <CModalFooter className="border-top-0 pt-0">
        <CButton color="secondary" onClick={onClose}>Cancelar</CButton>
        <CButton color="success" onClick={handleSubmit}>
          <CIcon icon={cilPlus} className="me-1" /> Crear Solicitud
        </CButton>
      </CModalFooter>
    </CModal>
  )
}

export default SolicitudesModalCrear
