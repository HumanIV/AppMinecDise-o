   import React, { useState } from "react"
import {
    CButton,
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CContainer,
    CForm,
    CFormInput,
    CFormSelect,
    CRow,
    CModal,
    CModalBody,
    CModalHeader,
    CModalTitle,
    CToast,
    CToastBody,
    CToastHeader,
    CToaster,
    CTabs,
    CTabList,
    CTabContent,
    CTabPanel,
    CTab,
} from "@coreui/react"

import CIcon from "@coreui/icons-react"
import { cilUser, cilSave, cilCheckCircle, cilArrowLeft, cilArrowRight } from "@coreui/icons"

const NuevoEmpleado = () => {
    const [activeTab, setActiveTab] = useState(0)

    const [formData, setFormData] = useState({
        nombre: "",
        apellido: "",
        cedula: "",
        fechaNacimiento: "",
        genero: "",
        correo: "",
        telefono: "",
        direccion: "",
        departamento: "",
        cargo: "",
        salario: "",
        tipoContrato: "",
    })

    const [errors, setErrors] = useState({})
    const [visibleModal, setVisibleModal] = useState(false)
    const [toast, setToast] = useState(false)

    // Funciones de navegación entre tabs
    const nextTab = () => {
        if (activeTab < 3) {
            setActiveTab(activeTab + 1)
        }
    }

    const prevTab = () => {
        if (activeTab > 0) {
            setActiveTab(activeTab - 1)
        }
    }

    // VALIDACIÓN GLOBAL
    const validate = () => {
        let newErrors = {}

        if (!formData.nombre.trim()) newErrors.nombre = "Ingresa el nombre"
        if (!formData.apellido.trim()) newErrors.apellido = "Ingresa el apellido"
        if (!formData.cedula.trim()) newErrors.cedula = "Ingresa la cédula"
        if (!formData.correo.includes("@")) newErrors.correo = "Correo inválido"
        if (formData.telefono.length < 7) newErrors.telefono = "Teléfono inválido"
        if (!formData.departamento) newErrors.departamento = "Selecciona departamento"
        if (!formData.cargo) newErrors.cargo = "Selecciona un cargo"
        if (!formData.tipoContrato) newErrors.tipoContrato = "Selecciona tipo de contrato"

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    // Validación por tab
    const validateCurrentTab = () => {
        let newErrors = {}
        
        switch(activeTab) {
            case 0: // Datos Personales
                if (!formData.nombre.trim()) newErrors.nombre = "Ingresa el nombre"
                if (!formData.apellido.trim()) newErrors.apellido = "Ingresa el apellido"
                if (!formData.cedula.trim()) newErrors.cedula = "Ingresa la cédula"
                break
            case 1: // Contacto
                if (!formData.correo.includes("@")) newErrors.correo = "Correo inválido"
                if (formData.telefono.length < 7) newErrors.telefono = "Teléfono inválido"
                break
            case 2: // Información Laboral
                if (!formData.departamento) newErrors.departamento = "Selecciona departamento"
                if (!formData.cargo) newErrors.cargo = "Selecciona un cargo"
                if (!formData.tipoContrato) newErrors.tipoContrato = "Selecciona tipo de contrato"
                break
            default:
                break
        }
        
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleNext = () => {
        if (validateCurrentTab()) {
            nextTab()
        }
    }

    const submitForm = (e) => {
        e.preventDefault()
        if (!validate()) return
        setVisibleModal(true)
    }

    const confirmarRegistro = (e) => {
        if (e) {
            e.preventDefault()
        }
        console.log("Confirmando registro...")
        setVisibleModal(true)
        console.log("Empleado registrado:", formData)
        setToast(true)

        // Reseteamos el formulario después de 2 segundos, cuando el toast se haya mostrado
        setTimeout(() => {
            setFormData({
                nombre: "",
                apellido: "",
                cedula: "",
                fechaNacimiento: "",
                genero: "",
                correo: "",
                telefono: "",
                direccion: "",
                departamento: "",
                cargo: "",
                salario: "",
                tipoContrato: "",
            })
            setActiveTab(0) // Regresar al primer tab
        }, 2000)
    }

    return (
        <CContainer className="mt-4 mb-5">
            <CRow className="justify-content-center">
                <CCol md={11} lg={9}>
                    <CCard className="shadow-sm border-0">
                        <CCardHeader className="bg-dark text-white">
                            <h4 className="m-0">
                                <CIcon icon={cilUser} className="me-2" />
                                Registro Completo de Empleado
                            </h4>
                        </CCardHeader>

                        <CCardBody>
                            <CTabs activeItemKey={activeTab} onActiveItemKeyChange={setActiveTab}>
                                {/* LISTA DE TABS */}
                                <CTabList variant="underline-border">
                                    <CTab itemKey={0}>Datos Personales</CTab>
                                    <CTab itemKey={1}>Contacto</CTab>
                                    <CTab itemKey={2}>Información Laboral</CTab>
                                    <CTab itemKey={3}>Confirmación</CTab>
                                </CTabList>

                                {/* CONTENIDO */}
                                <CTabContent>
                                    {/* TAB 1 - DATOS PERSONALES */}
                                    <CTabPanel itemKey={0}>
                                        <h5 className="mb-3">Datos Personales</h5>
                                        <CRow className="mb-3">
                                            <CCol md={6}>
                                                <CFormInput
                                                    label="Nombres"
                                                    value={formData.nombre}
                                                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                                                    invalid={!!errors.nombre}
                                                    feedback={errors.nombre}
                                                />
                                            </CCol>
                                            <CCol md={6}>
                                                <CFormInput
                                                    label="Apellidos"
                                                    value={formData.apellido}
                                                    onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
                                                    invalid={!!errors.apellido}
                                                    feedback={errors.apellido}
                                                />
                                            </CCol>
                                        </CRow>

                                        <CRow className="mb-3">
                                            <CCol md={6}>
                                                <CFormInput
                                                    label="Cédula"
                                                    type="number"
                                                    value={formData.cedula}
                                                    onChange={(e) => setFormData({ ...formData, cedula: e.target.value })}
                                                    invalid={!!errors.cedula}
                                                    feedback={errors.cedula}
                                                />
                                            </CCol>

                                            <CCol md={6}>
                                                <CFormInput
                                                    type="date"
                                                    label="Fecha de Nacimiento"
                                                    value={formData.fechaNacimiento}
                                                    onChange={(e) => setFormData({ ...formData, fechaNacimiento: e.target.value })}
                                                />
                                            </CCol>
                                        </CRow>

                                        <CRow className="mb-3">
                                            <CCol md={6}>
                                                <CFormSelect
                                                    label="Género"
                                                    value={formData.genero}
                                                    onChange={(e) => setFormData({ ...formData, genero: e.target.value })}
                                                >
                                                    <option value="">Seleccione...</option>
                                                    <option value="M">Masculino</option>
                                                    <option value="F">Femenino</option>
                                                    <option value="Otro">Otro</option>
                                                </CFormSelect>
                                            </CCol>
                                        </CRow>

                                        {/* Botones de navegación - Tab 1 */}
                                        <div className="d-flex justify-content-end mt-4">
                                            <CButton type="button" color="primary" onClick={handleNext}>
                                                Siguiente
                                                <CIcon icon={cilArrowRight} className="ms-2" />
                                            </CButton>
                                        </div>
                                    </CTabPanel>

                                    {/* TAB 2 - CONTACTO */}
                                    <CTabPanel itemKey={1}>
                                        <h5 className="mb-3">Datos de Contacto</h5>

                                        <CRow className="mb-3">
                                            <CCol md={6}>
                                                <CFormInput
                                                    label="Correo Electrónico"
                                                    type="email"
                                                    value={formData.correo}
                                                    onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                                                    invalid={!!errors.correo}
                                                    feedback={errors.correo}
                                                />
                                            </CCol>
                                            <CCol md={6}>
                                                <CFormInput
                                                    label="Teléfono"
                                                    value={formData.telefono}
                                                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                                                    invalid={!!errors.telefono}
                                                    feedback={errors.telefono}
                                                />
                                            </CCol>
                                        </CRow>

                                        <CFormInput
                                            label="Dirección"
                                            value={formData.direccion}
                                            onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                                        />

                                        {/* Botones de navegación - Tab 2 */}
                                        <div className="d-flex justify-content-between mt-4">
                                            <CButton type="button" color="secondary" onClick={prevTab}>
                                                <CIcon icon={cilArrowLeft} className="me-2" />
                                                Atrás
                                            </CButton>
                                            <CButton type="button" color="primary" onClick={handleNext}>
                                                Siguiente
                                                <CIcon icon={cilArrowRight} className="ms-2" />
                                            </CButton>
                                        </div>
                                    </CTabPanel>

                                    {/* TAB 3 - INFORMACIÓN LABORAL */}
                                    <CTabPanel itemKey={2}>
                                        <h5 className="mb-3">Información Laboral</h5>

                                        <CRow className="mb-3">
                                            <CCol md={6}>
                                                <CFormSelect
                                                    label="Departamento"
                                                    value={formData.departamento}
                                                    onChange={(e) => setFormData({ ...formData, departamento: e.target.value })}
                                                    invalid={!!errors.departamento}
                                                    feedback={errors.departamento}
                                                >
                                                    <option value="">Seleccione...</option>
                                                    <option value="RRHH">Recursos Humanos</option>
                                                    <option value="Sistemas">Sistemas</option>
                                                    <option value="Contabilidad">Contabilidad</option>
                                                    <option value="Administración">Administración</option>
                                                </CFormSelect>
                                            </CCol>

                                            <CCol md={6}>
                                                <CFormSelect
                                                    label="Cargo"
                                                    value={formData.cargo}
                                                    onChange={(e) => setFormData({ ...formData, cargo: e.target.value })}
                                                    invalid={!!errors.cargo}
                                                    feedback={errors.cargo}
                                                >
                                                    <option value="">Seleccione...</option>
                                                    <option value="Auxiliar">Auxiliar</option>
                                                    <option value="Analista">Analista</option>
                                                    <option value="Supervisor">Supervisor</option>
                                                    <option value="Gerente">Gerente</option>
                                                </CFormSelect>
                                            </CCol>
                                        </CRow>

                                        <CRow className="mb-3">
                                            <CCol md={6}>
                                                <CFormInput
                                                    label="Salario"
                                                    type="number"
                                                    value={formData.salario}
                                                    onChange={(e) => setFormData({ ...formData, salario: e.target.value })}
                                                />
                                            </CCol>

                                            <CCol md={6}>
                                                <CFormSelect
                                                    label="Tipo de Contrato"
                                                    value={formData.tipoContrato}
                                                    onChange={(e) => setFormData({ ...formData, tipoContrato: e.target.value })}
                                                    invalid={!!errors.tipoContrato}
                                                    feedback={errors.tipoContrato}
                                                >
                                                    <option value="">Seleccione...</option>
                                                    <option value="Fijo">Fijo</option>
                                                    <option value="Indefinido">Indefinido</option>
                                                    <option value="Temporal">Temporal</option>
                                                    <option value="Honorarios">Honorarios</option>
                                                </CFormSelect>
                                            </CCol>
                                        </CRow>

                                        {/* Botones de navegación - Tab 3 */}
                                        <div className="d-flex justify-content-between mt-4">
                                            <CButton type="button" color="secondary" onClick={prevTab}>
                                                <CIcon icon={cilArrowLeft} className="me-2" />
                                                Atrás
                                            </CButton>
                                            <CButton type="button" color="primary" onClick={nextTab}>
                                                Siguiente
                                                <CIcon icon={cilArrowRight} className="ms-2" />
                                            </CButton>
                                        </div>
                                    </CTabPanel>

                                    {/* TAB 4 - CONFIRMACIÓN */}
                                    <CTabPanel itemKey={3}>
                                        <h5 className="mb-3">Confirmación Final</h5>
                                        <p className="text-muted">Revisa que toda la información esté correcta antes de continuar.</p>

                                        {/* Resumen de datos */}
                                        <CCard className="mb-4">
                                            <CCardHeader>Resumen del Empleado</CCardHeader>
                                            <CCardBody>
                                                <CRow>
                                                    <CCol md={6}>
                                                        <p><strong>Nombre:</strong> {formData.nombre} {formData.apellido}</p>
                                                        <p><strong>Cédula:</strong> {formData.cedula}</p>
                                                        <p><strong>Correo:</strong> {formData.correo}</p>
                                                        <p><strong>Teléfono:</strong> {formData.telefono}</p>
                                                    </CCol>
                                                    <CCol md={6}>
                                                        <p><strong>Departamento:</strong> {formData.departamento}</p>
                                                        <p><strong>Cargo:</strong> {formData.cargo}</p>
                                                        <p><strong>Tipo de Contrato:</strong> {formData.tipoContrato}</p>
                                                        <p><strong>Salario:</strong> ${formData.salario}</p>
                                                    </CCol>
                                                </CRow>
                                            </CCardBody>
                                        </CCard>

                                        {/* Botones de navegación - Tab 4 */}
                                        <div className="d-flex justify-content-between mt-4">
                                            <CButton type="button" color="secondary" onClick={prevTab}>
                                                <CIcon icon={cilArrowLeft} className="me-2" />
                                                Atrás
                                            </CButton>
                                            <CButton type="button" color="primary" onClick={submitForm}>
                                                <CIcon icon={cilSave} className="me-2" />
                                                Registrar Empleado
                                            </CButton>
                                        </div>
                                    </CTabPanel>
                                </CTabContent>
                            </CTabs>
                        </CCardBody>
                    </CCard>
                </CCol>
            </CRow>

            {/* MODAL DE CONFIRMACIÓN */}
            <CModal alignment="center" visible={visibleModal} onClose={() => setVisibleModal(false)}>
                <CModalHeader>
                    <CModalTitle>Confirmar Registro</CModalTitle>
                </CModalHeader>
                <CModalBody>
                    ¿Deseas registrar este empleado?
                    <div className="text-end mt-3">
                        <CButton 
                            type="button" 
                            color="secondary" 
                            className="me-2" 
                            onClick={() => setVisibleModal(false)}
                        >
                            Cancelar
                        </CButton>
                        <CButton 
                            type="button" 
                            color="primary" 
                            onClick={confirmarRegistro}
                        >
                            Confirmar
                        </CButton>
                    </div>
                </CModalBody>
            </CModal>

            {/* TOAST DE CONFIRMACIÓN */}
            <CToaster push={toast}>
                <CToast visible color="success">
                    <CToastHeader closeButton>
                        <CIcon icon={cilCheckCircle} className="me-2" />
                        Registro exitoso
                    </CToastHeader>
                    <CToastBody>El empleado fue registrado correctamente.</CToastBody>
                </CToast>
            </CToaster>
        </CContainer>
    )
}

export default NuevoEmpleado