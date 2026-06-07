import React from 'react'
import { CRow, CCol, CFormInput, CInputGroup, CFormSelect, CInputGroupText } from '@coreui/react'

const StepDatosPersonales = ({ data, onChange }) => {
  const handleChange = (e) => {
    onChange('datosPersonales', e.target.name, e.target.value)
  }

  // --- Lógica Cédula ---
  // Si no hay valor o no tiene el guión, asumimos V- por defecto
  const cedulaParts = (data.cedula && data.cedula.includes('-')) ? data.cedula.split('-') : ['V', data.cedula || '']
  const cedulaTipo = cedulaParts[0]
  const cedulaNumero = cedulaParts[1]

  const handleCedulaTipoChange = (e) => {
    const tipo = e.target.value
    onChange('datosPersonales', 'cedula', `${tipo}-${cedulaNumero}`)
  }

  const handleCedulaNumeroChange = (e) => {
    // Eliminar cualquier caracter que no sea número
    const val = e.target.value.replace(/\D/g, '')
    onChange('datosPersonales', 'cedula', `${cedulaTipo}-${val}`)
  }

  // --- Lógica Teléfono ---
  const telParts = (data.telefono && data.telefono.includes('-')) ? data.telefono.split('-') : ['0412', data.telefono || '']
  const telPrefix = telParts[0]
  const telNumero = telParts[1]

  const handleTelPrefixChange = (e) => {
    const prefix = e.target.value
    onChange('datosPersonales', 'telefono', `${prefix}-${telNumero}`)
  }

  const handleTelNumeroChange = (e) => {
    // Eliminar cualquier caracter que no sea número, y máximo 7 dígitos
    let val = e.target.value.replace(/\D/g, '')
    if (val.length > 7) val = val.substring(0, 7)
    onChange('datosPersonales', 'telefono', `${telPrefix}-${val}`)
  }

  return (
    <div className="fade-in">
      <h5 className="mb-4 text-eco">Datos Personales y Contacto</h5>
      <CRow className="g-3">
        <CCol md={6}>
          <CFormInput
            type="text"
            name="nombre"
            label="Nombre(s)"
            value={data.nombre}
            onChange={handleChange}
            placeholder="Ej. Juan Carlos"
            required
          />
        </CCol>
        <CCol md={6}>
          <CFormInput
            type="text"
            name="apellido"
            label="Apellido(s)"
            value={data.apellido}
            onChange={handleChange}
            placeholder="Ej. Pérez"
            required
          />
        </CCol>
        <CCol md={4}>
          <label className="form-label">Cédula de Identidad</label>
          <CInputGroup>
            <CFormSelect style={{ maxWidth: '70px' }} value={cedulaTipo} onChange={handleCedulaTipoChange}>
              <option value="V">V</option>
              <option value="E">E</option>
            </CFormSelect>
            <CInputGroupText>-</CInputGroupText>
            <CFormInput
              type="text"
              placeholder="12345678"
              value={cedulaNumero}
              onChange={handleCedulaNumeroChange}
              pattern="^[0-9]{7,8}$"
              title="Debe contener 7 u 8 números sin letras"
              maxLength="8"
              required
            />
          </CInputGroup>
        </CCol>
        <CCol md={4}>
          <CFormInput
            type="email"
            name="correo"
            label="Correo Electrónico"
            value={data.correo}
            onChange={handleChange}
            placeholder="ejemplo@correo.com"
            required
          />
        </CCol>
        <CCol md={4}>
          <label className="form-label">Teléfono</label>
          <CInputGroup>
            <CFormSelect style={{ maxWidth: '90px' }} value={telPrefix} onChange={handleTelPrefixChange}>
              <option value="0412">0412</option>
              <option value="0414">0414</option>
              <option value="0424">0424</option>
              <option value="0416">0416</option>
              <option value="0426">0426</option>
              <option value="0212">0212</option>
            </CFormSelect>
            <CInputGroupText>-</CInputGroupText>
            <CFormInput
              type="text"
              placeholder="1234567"
              value={telNumero}
              onChange={handleTelNumeroChange}
              pattern="^[0-9]{7}$"
              title="Debe contener exactamente 7 números"
              maxLength="7"
              required
            />
          </CInputGroup>
        </CCol>
      </CRow>
    </div>
  )
}

export default StepDatosPersonales
