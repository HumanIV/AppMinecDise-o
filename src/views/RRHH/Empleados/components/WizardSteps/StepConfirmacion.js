import React from 'react'
import { CAlert, CListGroup, CListGroupItem } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilCheckCircle, cilWarning } from '@coreui/icons'

const StepConfirmacion = ({ estadoWizard }) => {
  const { datosPersonales, datosLaborales, datosDocumentales } = estadoWizard

  return (
    <div className="fade-in">
      <h5 className="mb-4 text-eco">Confirmación de Datos</h5>
      
      <CAlert color="info" className="mb-4 d-flex align-items-center">
        <CIcon icon={cilWarning} className="me-3" size="xl" />
        <div>
          <strong>¡Atención!</strong> Revise los datos antes de finalizar. Esta acción creará el registro del empleado y aperturará su Expediente Digital de forma atómica.
        </div>
      </CAlert>

      <div className="mb-4">
        <h6 className="fw-bold border-bottom pb-2">Resumen Personal</h6>
        <CListGroup flush>
          <CListGroupItem><strong>Nombre Completo:</strong> {datosPersonales.nombre} {datosPersonales.apellido}</CListGroupItem>
          <CListGroupItem><strong>Cédula:</strong> {datosPersonales.cedula}</CListGroupItem>
          <CListGroupItem><strong>Contacto:</strong> {datosPersonales.correo} | {datosPersonales.telefono}</CListGroupItem>
        </CListGroup>
      </div>

      <div className="mb-4">
        <h6 className="fw-bold border-bottom pb-2">Resumen Organizacional</h6>
        <CListGroup flush>
          <CListGroupItem><strong>Departamento:</strong> {datosLaborales.departamento || 'No asignado'}</CListGroupItem>
          <CListGroupItem><strong>Nivel Jerárquico:</strong> {datosLaborales.nivelJerarquico || 'No asignado'}</CListGroupItem>
          <CListGroupItem><strong>Cargo Nominal:</strong> {datosLaborales.cargo}</CListGroupItem>
          <CListGroupItem><strong>Contrato:</strong> {datosLaborales.tipoContrato}</CListGroupItem>
        </CListGroup>
      </div>

      <div className="mb-4">
        <h6 className="fw-bold border-bottom pb-2">Expediente Digital</h6>
        <CListGroup flush>
          <CListGroupItem>
            <CIcon icon={cilCheckCircle} className="text-success me-2" />
            Se adjuntarán <strong>{datosDocumentales.length}</strong> documentos PDF a su expediente inicial.
          </CListGroupItem>
        </CListGroup>
      </div>
    </div>
  )
}

export default StepConfirmacion
