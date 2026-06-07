import React, { useState } from 'react'
import {
  CContainer, CButton, CProgress, CBadge,
  CModal, CModalBody, CModalHeader, CModalTitle, CModalFooter,
  CAlert
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cilUserPlus, cilArrowLeft, cilArrowRight, cilCheckCircle,
  cilSave, cilWarning, cilUser, cilBriefcase, cilFile
} from '@coreui/icons'

import useToast from '../../usuarios/_shared/useToast'
import RrhhPageHeader from '../_shared/RrhhPageHeader'

// Componentes Reales
import StepDatosPersonales from './components/WizardSteps/StepDatosPersonales'
import StepLaboral from './components/WizardSteps/StepLaboral'
import StepDocumentacion from './components/WizardSteps/StepDocumentacion'
import StepConfirmacion from './components/WizardSteps/StepConfirmacion'

import { solicitudService } from '../Solicitudes/services/solicitudService'

const STEPS = [
  { label: 'Datos Básicos', icon: cilUser },
  { label: 'Información Laboral', icon: cilBriefcase },
  { label: 'Documentación (PDF)', icon: cilFile },
  { label: 'Confirmación', icon: cilCheckCircle },
]

const NuevoEmpleadoWizardContainer = () => {
  const { showToast, ToastContainer } = useToast()
  
  const [activeTab, setActiveTab] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [visibleModal, setVisibleModal] = useState(false)

  // 1. ESTADO DE ARQUITECTURA LIMPIA (Aislado por dominios)
  const [estadoWizard, setEstadoWizard] = useState({
    datosPersonales: {
      nombre: '', apellido: '', cedula: '', 
      correo: '', telefono: ''
    },
    datosLaborales: {
      departamento: '', nivelJerarquico: '', cargo: '', tipoContrato: '', plazaId: ''
    },
    datosDocumentales: [] // Archivos PDF (Expediente)
  })

  // Simulador de manejador de cambios para hijos
  const updateWizardState = (domain, field, value) => {
    setEstadoWizard(prev => ({
      ...prev,
      [domain]: {
        ...prev[domain],
        [field]: value
      }
    }))
  }

  const updateDocumentos = (newDocs) => {
    setEstadoWizard(prev => ({
      ...prev,
      datosDocumentales: newDocs
    }))
  }

  const handleNext = () => {
    if (!validateStep(activeTab)) return
    if (activeTab < STEPS.length - 1) setActiveTab(prev => prev + 1)
  }

  const validateStep = (step) => {
    const { datosPersonales, datosLaborales } = estadoWizard
    if (step === 0) {
      if (!datosPersonales.nombre?.trim() || !datosPersonales.apellido?.trim() || !datosPersonales.cedula?.trim()) {
        showToast('Complete nombre, apellido y cédula para continuar', 'warning')
        return false
      }
    }
    if (step === 1) {
      if (!datosLaborales.departamento || !datosLaborales.cargo) {
        showToast('Seleccione departamento y cargo para continuar', 'warning')
        return false
      }
    }
    return true
  }

  const handlePrev = () => {
    if (activeTab > 0) setActiveTab(prev => prev - 1)
  }

  // 2. ORQUESTACIÓN TRANSACCIONAL — Envía solicitud a Bandeja Administrativa
  const confirmarRegistro = async () => {
    setIsSubmitting(true)

    try {
      const { nombre, apellido, cedula, correo, telefono } = estadoWizard.datosPersonales || {}
      const empleadoFullName = [nombre, apellido].filter(Boolean).join(' ')

      const solicitudPayload = {
        tipo: 'Solicitud de Contratación',
        empleado: empleadoFullName,
        usuario: empleadoFullName,
        fecha: new Date().toISOString().split('T')[0],
        fechaSolicitud: new Date().toISOString().split('T')[0],
        estado: 'Pendiente',
        prioridad: 'Alta',
        departamento: estadoWizard.datosLaborales?.departamento || '',
        descripcion: `Contratación de ${empleadoFullName} para el cargo de ${estadoWizard.datosLaborales?.cargo || 'N/A'}`,
        motivo: `Solicitud de contratación para ${estadoWizard.datosLaborales?.cargo || 'N/A'} en ${estadoWizard.datosLaborales?.departamento || 'N/A'}`,
        detalles: JSON.stringify({
          datosPersonales: estadoWizard.datosPersonales,
          datosLaborales: estadoWizard.datosLaborales,
          datosDocumentales: estadoWizard.datosDocumentales,
        }),
        documentos: (estadoWizard.datosDocumentales || []).map((d) => d.nombreArchivo).filter(Boolean),
      }

      const res = await solicitudService.crearSolicitud(solicitudPayload)
      if (!res.success) throw new Error(res.error)

      showToast('Solicitud de contratación enviada a Bandeja Administrativa para aprobación', 'success')
      setVisibleModal(false)

      // Reset
      setActiveTab(0)
      setEstadoWizard({
        datosPersonales: { nombre: '', apellido: '', cedula: '', correo: '', telefono: '' },
        datosLaborales: { departamento: '', nivelJerarquico: '', cargo: '', tipoContrato: '', plazaId: '' },
        datosDocumentales: [],
      })
    } catch (error) {
      showToast(error.message || 'Error al enviar la solicitud de contratación.', 'danger')
    } finally {
      setIsSubmitting(false)
    }
  }

  const progress = Math.round(((activeTab + 1) / STEPS.length) * 100)

  return (
    <>
      <CContainer fluid className="px-0 px-md-4">
        <RrhhPageHeader
          icon={cilUserPlus}
          title="Nuevo Empleado"
          subtitle="Proceso de contratación y apertura de expediente"
        />

        <div className="eco-card p-4">
          {/* Header de Pasos */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="d-flex gap-2">
              {STEPS.map((step, i) => (
                <div key={i} className="d-flex align-items-center gap-1">
                  <div
                    className={`rounded-circle d-flex align-items-center justify-content-center ${
                      i < activeTab ? 'bg-success text-white' :
                      i === activeTab ? 'bg-eco-soft text-eco' : 'bg-secondary bg-opacity-10 text-muted'
                    }`}
                    style={{ width: '32px', height: '32px' }}
                  >
                    {i < activeTab ? <CIcon icon={cilCheckCircle} size="sm" /> : <CIcon icon={step.icon} size="sm" />}
                  </div>
                  <span className={`small fw-semibold d-none d-md-inline ${
                    i === activeTab ? 'text-eco' : 'text-muted'
                  }`}>
                    {step.label}
                  </span>
                  {i < STEPS.length - 1 && (
                    <div className={`d-none d-md-block mx-1`} style={{ width: '40px', height: '2px', background: i < activeTab ? 'var(--cui-success)' : 'var(--cui-border-color)' }} />
                  )}
                </div>
              ))}
            </div>
            <CBadge color="success" className="px-2 py-1">{progress}%</CBadge>
          </div>

          <CProgress className="mb-4" color="success" value={progress} style={{ height: '4px' }} />

          {/* Área de Renders (Submódulos de pasos reales) */}
          <div className="p-4 bg-body border rounded-3 mb-4 shadow-sm">
            {activeTab === 0 && <StepDatosPersonales data={estadoWizard.datosPersonales} onChange={updateWizardState} />}
            {activeTab === 1 && <StepLaboral data={estadoWizard.datosLaborales} onChange={updateWizardState} />}
            {activeTab === 2 && <StepDocumentacion data={estadoWizard.datosDocumentales} onChange={updateDocumentos} />}
            {activeTab === 3 && <StepConfirmacion estadoWizard={estadoWizard} />}
          </div>

          {/* Controles del Wizard */}
          <div className="d-flex justify-content-between mt-4 pt-3 border-top">
            <CButton color="outline-secondary" onClick={handlePrev} disabled={activeTab === 0}>
              <CIcon icon={cilArrowLeft} className="me-1" /> Anterior
            </CButton>

            {activeTab < STEPS.length - 1 ? (
              <CButton color="success" onClick={handleNext}>
                Siguiente <CIcon icon={cilArrowRight} className="ms-1" />
              </CButton>
            ) : (
              <CButton color="success" onClick={() => setVisibleModal(true)} disabled={isSubmitting}>
                <CIcon icon={cilSave} className="me-1" /> Finalizar Contratación
              </CButton>
            )}
          </div>
        </div>
      </CContainer>

      {/* Modal de Confirmación Atómica */}
      <CModal visible={visibleModal} onClose={() => setVisibleModal(false)} className="eco-modal">
        <CModalHeader closeButton>
          <CModalTitle className="fw-bold text-eco">Confirmar Contratación Atómica</CModalTitle>
        </CModalHeader>
        <CModalBody>
            <CAlert color="info">
            <CIcon icon={cilWarning} className="me-2" />
            Esta acción enviará una <strong>Solicitud de Contratación</strong> a la Bandeja Administrativa para aprobación del Director.
            El empleado será creado una vez aprobada la solicitud.
          </CAlert>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setVisibleModal(false)}>Cancelar</CButton>
          <CButton color="success" onClick={confirmarRegistro} disabled={isSubmitting}>
            {isSubmitting ? 'Procesando Transacción...' : 'Confirmar Todo'}
          </CButton>
        </CModalFooter>
      </CModal>

      <ToastContainer />
    </>
  )
}

export default NuevoEmpleadoWizardContainer
