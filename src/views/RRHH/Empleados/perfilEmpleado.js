import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import {
  CCard, CCardBody, CRow, CCol, CAvatar, CBadge, CNav, CNavItem, CNavLink,
  CTabContent, CTabPane, CButton, CSpinner
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilUser, cilFile, cilPencil, cilLockLocked, cilArrowLeft } from '@coreui/icons'
import { useNavigate } from 'react-router-dom'

import useToast from '../../usuarios/_shared/useToast'
import useEmpleados from './hooks/useEmpleados'

// IMPORTANTE: Los tabs deben ser componentes separados (ej. ./components/PerfilTabs/TabInfoPersonal.js)
// import TabInfoPersonal from './components/PerfilTabs/TabInfoPersonal'
// import TabExpedientes from './components/PerfilTabs/TabExpedientes'

const PerfilEmpleadoContainer = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { showToast, ToastContainer } = useToast()
  const { empleados } = useEmpleados()
  
  const [activeTab, setActiveTab] = useState(1)
  const [formData, setFormData] = useState(null)
  
  useEffect(() => {
    if (empleados.length > 0) {
      const emp = empleados.find((e) => e.id.toString() === id)
      if (emp) {
        setFormData(emp)
      } else {
        showToast('Empleado no encontrado', 'danger')
      }
    }
  }, [empleados, id, showToast])

  if (!formData) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
        <CSpinner color="success" />
        <span className="ms-3 text-muted">Cargando perfil puro...</span>
      </div>
    )
  }

  return (
    <>
      <ToastContainer />
      <CRow className="p-4 fade-in">
        
        {/* COLUMNA IZQUIERDA: Tarjeta Principal del Empleado */}
        <CCol md={4} className="d-flex flex-column gap-3">
          <CButton color="secondary" variant="ghost" onClick={() => navigate('/listEmpleados')} className="align-self-start mb-2">
            <CIcon icon={cilArrowLeft} className="me-2" /> Volver a la lista
          </CButton>
          <CCard className="eco-card shadow-sm border-0">
            <CCardBody className="text-center p-4">
              <CAvatar size="xl" src={formData.foto || ''} className="shadow-sm mb-3" style={{ border: '4px solid var(--eco-100)' }} />
              <h4 className="fw-bold text-montserrat mb-1">{formData.nombre} {formData.apellidos}</h4>
              <p className="text-muted mb-4">{formData.cargo}</p>

              {/* Estadísticas Visuales */}
              <div className="d-flex justify-content-around border-top border-bottom py-3 mb-4">
                <div className="text-center">
                  <div className="fw-bold h5 text-primary mb-1">{formData.habilidades?.length || 0}</div>
                  <div className="small text-muted">Habilidades</div>
                </div>
                <div className="text-center">
                  <div className="fw-bold h5 text-success mb-1">{formData.documentos?.length || 0}</div>
                  <div className="small text-muted">Docs. Expediente</div>
                </div>
              </div>

              <div className="d-grid gap-2">
                <CButton color="success" variant="outline">
                  <CIcon icon={cilPencil} className="me-2" /> Editar Demografía
                </CButton>
                <CButton color="secondary" variant="outline">
                  <CIcon icon={cilLockLocked} className="me-2" /> Cambiar Clave
                </CButton>
              </div>
            </CCardBody>
          </CCard>
        </CCol>

        {/* COLUMNA DERECHA: Tabs Desacoplados */}
        <CCol md={8}>
          <CCard className="eco-card mb-3 border-0 shadow-sm">
            <CCardBody className="p-3">
              <CNav variant="pills" role="tablist" className="justify-content-center">
                <CNavItem>
                  <CNavLink active={activeTab === 1} onClick={() => setActiveTab(1)} style={{ cursor: 'pointer' }}>
                    <CIcon icon={cilUser} className="me-2" /> Información
                  </CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink active={activeTab === 2} onClick={() => setActiveTab(2)} style={{ cursor: 'pointer' }}>
                    <CIcon icon={cilFile} className="me-2" /> Expediente
                  </CNavLink>
                </CNavItem>
              </CNav>
            </CCardBody>
          </CCard>

          <CCard className="eco-card border-0 shadow-sm">
            <CCardBody className="p-4">
              <CTabContent>
                <CTabPane visible={activeTab === 1}>
                  <h5 className="fw-bold text-montserrat border-bottom pb-2 mb-4">Datos Personales y Laborales</h5>
                  <p className="text-muted">Aquí se renderiza el componente <code>TabInfoPersonal</code> (Puros datos demográficos y de cargo, cero finanzas).</p>
                </CTabPane>
                
                <CTabPane visible={activeTab === 2}>
                  <h5 className="fw-bold text-montserrat border-bottom pb-2 mb-4">Expediente Documental</h5>
                  <p className="text-muted">Aquí se renderiza el acceso al Expediente Digital. Permite ver el estatus de los documentos (Ej. "Incompleto" o "Completo").</p>
                  <CButton color="eco" className="mt-2">Abrir Visor Digital de Expediente</CButton>
                </CTabPane>
              </CTabContent>
            </CCardBody>
          </CCard>
        </CCol>

      </CRow>
    </>
  )
}

export default PerfilEmpleadoContainer
