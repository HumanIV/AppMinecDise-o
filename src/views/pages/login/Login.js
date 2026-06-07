import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
  CSpinner,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLockLocked, cilUser, cilMagnifyingGlass, cilReload } from '@coreui/icons'
import logoPersonalizado from '../../../assets/images/Minect.JPG'
import logoUnefa from '../../../assets/images/unefa.png'

const Login = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 2000)
  }

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={6} lg={5} xl={4} className="login-col">
            <CCard className="login-card">
              <div className="login-logos-container">
                <div className="login-logo-wrapper">
                  <img
                    src={logoPersonalizado}
                    alt="Logo Minect"
                    className="login-logo"
                  />
                </div>
                <div className="login-logo-wrapper">
                  <img
                    src={logoUnefa}
                    alt="Logo Unefa"
                    className="login-logo"
                  />
                </div>
              </div>
              <CCardBody className="p-4">
                <CForm>
                  <h1 className="text-center mb-3">Inicio de Sesión</h1>
                  <p className="text-body-secondary text-center mb-4">Ingresa a tu cuenta</p>

                  <CInputGroup className="mb-3">
                    <CInputGroupText>
                      <CIcon icon={cilUser} />
                    </CInputGroupText>
                    <CFormInput 
                      placeholder="Usuario" 
                      autoComplete="username"
                      className="login-input"
                    />
                  </CInputGroup>

                  <CInputGroup className="mb-4">
                    <CInputGroupText>
                      <CIcon icon={cilLockLocked} />
                    </CInputGroupText>
                    <CFormInput
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Contraseña"
                      autoComplete="current-password"
                      className="login-input"
                    />
                    <CButton
                      color="secondary"
                      variant="outline"
                      onClick={() => setShowPassword(!showPassword)}
                      className="password-toggle"
                    >
                      <CIcon icon={showPassword ? cilReload : cilMagnifyingGlass} />
                    </CButton>
                  </CInputGroup>

                  <CRow className="align-items-center">
                    <CCol xs={6}>
                      <CButton 
                        color="primary" 
                        className="px-4 login-btn"
                        onClick={handleLogin}
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <CSpinner size="sm" className="me-2" />
                            Entrando...
                          </>
                        ) : (
                          'Iniciar Sesión'
                        )}
                      </CButton>
                    </CCol>
                    <CCol xs={6} className="text-end">
                      <CButton 
                        color="link" 
                        className="forgot-password-link"
                      >
                        <CIcon icon={cilLockLocked} className="me-1" />
                        ¿Olvidaste tu contraseña?
                      </CButton>
                    </CCol>
                  </CRow>
                </CForm>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Login