    import React, { useState } from 'react'
    import { Link } from 'react-router-dom'
    import {
    CCard,
    CCardBody,
    CCardHeader,
    CCardFooter,
    CButton,
    CCol,
    CContainer,
    CRow,
    CSpinner,
    CAccordion,
    CAccordionItem,
    CAccordionHeader,
    CAccordionBody,
    CBadge
    } from '@coreui/react'

    import CIcon from '@coreui/icons-react'
    import { 
    cilApps, 
    cilBook, 
    cilCart, 
    cilDollar, 
    cilLibraryBuilding, 
    cilReportSlash,
    cilUser,
    cilSettings,
    cilBuilding,
    cilChart,
    cilPeople,
    cilCalendar,
    cilTask,
    cilBriefcase,
    cilCalculator,
    cilListRich,
    cilStorage,
    cilChartLine,
    cilBank,
    cilFactory,
    cilChevronRight,
    cilChevronBottom,
    cilChevronTop,
    cilCalendar as cilCalendarIcon,
    cilFile,
    cilUserPlus,
    cilNotes,
    cilAddressBook,
    cilClipboard,
    } from '@coreui/icons'

    const Usuarios = () => {
    const [loadingModule, setLoadingModule] = useState(null)
    const [expandedModule, setExpandedModule] = useState(null)

    const handleModuleClick = (moduleId) => {
        setLoadingModule(moduleId)
        // Alternar expansión
        setExpandedModule(expandedModule === moduleId ? null : moduleId)
        
        setTimeout(() => {
        setLoadingModule(null)
        }, 500)
    }

    // Datos de los módulos principales
    const mainModules = [
        {
        id: 1,
        title: "Gestión Administrativa",
        description: "Administración general del sistema",
        icon: cilLibraryBuilding,
        color: "primary",
        subModules: [
            {
            name: "Panel Administrativo",
            description: "Dashboard y configuración principal",
            icon: cilSettings,
            link: "/AdminPanel",
            badge: "Principal"
            },
            {
            name: "Planificación",
            description: "Planificación estratégica y proyectos",
            icon: cilChartLine,
            link: "/Planificacion",
            badge: "Estratégico"
            },
            {
            name: "Administración Financiera",
            description: "Gestión de finanzas y presupuestos",
            icon: cilBank,
            link: "/AdministracionFinanciera",
            badge: "Finanzas"
            },
            {
            name: "Inventario",
            description: "Control de activos y existencias",
            icon: cilStorage,
            link: "/Inventario",
            badge: "Activos"
            },
        ]
        },
        {
        id: 2,
        title: "Recursos Humanos",
        description: "Gestión de personal y nómina",
        icon: cilBook,
        color: "success",
        subModules: [
            {
            name: "Panel RRHH",
            description: "Dashboard principal de recursos humanos",
            icon: cilChart,
            link: "/PanelRRHH",
            badge: "Dashboard"
            },
            {
            name: "Lista de Empleados",
            description: "Ver y gestionar todos los empleados",
            icon: cilPeople,
            link: "/listEmpleados",
            badge: "Empleados"
            },
            {
            name: "Nuevo Empleado",
            description: "Registrar nuevo personal en el sistema",
            icon: cilUserPlus,
            link: "/nuevoEmpleado",
            badge: "Alta"
            },
            {
            name: "Expedientes",
            description: "Gestión de expedientes de empleados",
            icon: cilFile,
            link: "/Expedientes",
            badge: "Archivos"
            },
            {
            name: "Lista de Solicitudes",
            description: "Solicitudes y permisos de personal",
            icon: cilNotes,
            link: "/listSolicitudes",
            badge: "Solicitudes"
            },
        ]
        },
        {
        id: 3,
        title: "Reportes",
        description: "Generación de reportes del sistema",
        icon: cilReportSlash,
        color: "warning",
        subModules: [
            {
            name: "Reportes Administrativos",
            description: "Reportes de gestión administrativa",
            icon: cilChartLine,
            link: "/reportesAdmin",
            badge: "Admin"
            },
            {
            name: "Reportes RRHH",
            description: "Estadísticas de recursos humanos",
            icon: cilPeople,
            link: "/reportesRRHH",
            badge: "Personal"
            },
            {
            name: "Reportes Financieros",
            description: "Reportes económicos y financieros",
            icon: cilCalculator,
            link: "/reportesFinancieros",
            badge: "Finanzas"
            },
            {
            name: "Reportes de Inventario",
            description: "Reportes de activos y existencias",
            icon: cilStorage,
            link: "/reportesInventario",
            badge: "Activos"
            }
        ]
        }
    ]

    const renderSubModules = (module) => {
        return (
        <>
            <div className="mb-4">
            <h6 className="text-muted mb-3">
                <CIcon icon={module.id === 1 ? cilBriefcase : module.id === 2 ? cilPeople : cilReportSlash} className="me-2" />
                <small>{module.id === 1 ? 'MÓDULOS ADMINISTRATIVOS' : module.id === 2 ? 'MÓDULOS DE RECURSOS HUMANOS' : 'TIPOS DE REPORTES'}</small>
            </h6>
            <p className="text-muted small">
                Selecciona un módulo específico para acceder a sus funcionalidades
            </p>
            </div>
            
            <CRow className="g-4">
            {module.subModules.map((subModule, index) => (
                <CCol lg={4} md={6} key={index}>
                <CCard className="h-100 shadow-sm border-0 hover-lift">
                    <CCardBody className="p-4 d-flex flex-column">
                    {/* Icono del sub-módulo */}
                    <div className={`bg-${module.color} bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3 mx-auto`}>
                        <CIcon 
                        icon={subModule.icon} 
                        size="xl" 
                        className={`text-${module.color}`}
                        />
                    </div>
                    
                    {/* Badge */}
                    <div className="text-center mb-2">
                        <CBadge color={module.color} className="mb-2">
                        {subModule.badge}
                        </CBadge>
                    </div>
                    
                    {/* Título y descripción */}
                    <div className="text-center mb-3">
                        <h6 className="fw-bold mb-2">{subModule.name}</h6>
                        <p className="text-muted small mb-0">{subModule.description}</p>
                    </div>
                    
                    {/* Botón de acceso */}
                    <div className="mt-auto pt-3">
                        <Link to={subModule.link} className="text-decoration-none">
                        <CButton 
                            color={module.color} 
                            variant="outline"
                            className="w-100 d-flex align-items-center justify-content-center"
                        >
                            Acceder
                            <CIcon icon={cilChevronRight} className="ms-2" />
                        </CButton>
                        </Link>
                    </div>
                    </CCardBody>
                </CCard>
                </CCol>
            ))}
            </CRow>
            
            {/* Acceso rápido al panel principal */}
            <div className="mt-5 pt-4 border-top">
            <div className="d-flex justify-content-between align-items-center">
                <div>
                <h6 className="mb-1">
                    <CIcon icon={module.icon} className="me-2" />
                    Panel Principal de {module.title}
                </h6>
                <p className="text-muted small mb-0">
                    Vista consolidada de todos los módulos de {module.title.toLowerCase()}
                </p>
                </div>
                <Link to={
                module.id === 1 ? "/AdminPanel" : 
                module.id === 2 ? "/PanelRRHH" : 
                "/Reports"
                }>
                <CButton color={module.color}>
                    <CIcon icon={cilApps} className="me-2" />
                    Ir al Panel Principal
                </CButton>
                </Link>
            </div>
            </div>
        </>
        )
    }

    return (
        <CContainer className="mt-4">
        <CCard className="shadow-lg border-0">
            <CCardHeader className="bg-dark text-white py-4">
            <div className="d-flex justify-content-between align-items-center">
                <div>
                <h4 className="mb-1">
                    <CIcon icon={cilApps} className="me-2" />
                    Módulos del Sistema
                </h4>
                <p className="text-light mb-0 opacity-75">
                    Selecciona un módulo para acceder a sus funcionalidades
                </p>
                </div>
                <CBadge  className="fs-6 px-3 py-2">
                {mainModules.length} Módulos Principales
                </CBadge>
            </div>
            </CCardHeader>

            <CCardBody className="p-4">
            <CAccordion activeItemKey={expandedModule}>
                {mainModules.map((module) => (
                <CAccordionItem key={module.id} itemKey={module.id}>
                    <CAccordionHeader onClick={() => handleModuleClick(module.id)}>
                    <div className="d-flex align-items-center w-100">
                        {/* Icono del módulo */}
                        <div className={`bg-${module.color} bg-opacity-10 rounded-circle p-2 me-3`}>
                        <CIcon 
                            icon={module.icon} 
                            className={`text-${module.color}`}
                            size="lg"
                        />
                        </div>
                        
                        {/* Información del módulo */}
                        <div className="flex-grow-1">
                        <h5 className="mb-0 fw-bold">{module.title}</h5>
                        <p className="text-muted mb-0 small">{module.description}</p>
                        </div>
                        
                        {/* Indicador de estado */}
                        <div className="d-flex align-items-center">
                        <CBadge color={module.color} className="me-3">
                            {module.subModules.length} Sub-módulos
                        </CBadge>
                        {loadingModule === module.id ? (
                            <CSpinner size="sm" />
                        ) : (
                            <CIcon 
                            icon={expandedModule === module.id ? cilChevronTop : cilChevronBottom} 
                            className="text-muted"
                            />
                        )}
                        </div>
                    </div>
                    </CAccordionHeader>
                    
                    <CAccordionBody>
                    {renderSubModules(module)}
                    </CAccordionBody>
                </CAccordionItem>
                ))}
            </CAccordion>

            {/* Módulos adicionales (siempre visibles) */}
            <div className="mt-5 pt-4 border-top">
                <h5 className="mb-4">
                <CIcon icon={cilApps} className="me-2" />
                Accesos Rápidos
                </h5>
                <CRow className="g-3">
                {[
                    { 
                    name: "Dashboard", 
                    description: "Vista general del sistema",
                    icon: cilChart, 
                    color: "info",
                    link: "/dashboard"
                    },
                    { 
                    name: "Configuración", 
                    description: "Ajustes del sistema",
                    icon: cilSettings, 
                    color: "secondary",
                    link: "/configuracion"
                    },
                    { 
                    name: "Ayuda y Soporte", 
                    description: "Documentación y ayuda",
                    icon: cilBook, 
                    color: "success",
                    link: "/ayuda"
                    }
                ].map((extra, index) => (
                    <CCol md={4} key={index}>
                    <Link to={extra.link} className="text-decoration-none">
                        <CCard className="border-0 hover-lift">
                        <CCardBody className="p-3 d-flex align-items-center">
                            <div className={`bg-${extra.color} bg-opacity-10 rounded-circle p-3 me-3`}>
                            <CIcon icon={extra.icon} className={`text-${extra.color}`} size="lg" />
                            </div>
                            <div className="flex-grow-1">
                            <h6 className="mb-0 fw-bold">{extra.name}</h6>
                            <small className="text-muted">{extra.description}</small>
                            </div>
                            <CIcon icon={cilChevronRight} className="text-muted" />
                        </CCardBody>
                        </CCard>
                    </Link>
                    </CCol>
                ))}
                </CRow>
            </div>
            </CCardBody>
            
            <CCardFooter className=" border-top py-3">
            <div className="d-flex justify-content-between align-items-center">
                <small className="text-muted">
                <CIcon icon={cilCalendarIcon} className="me-1" />
                Última actualización: Hoy, {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </small>
                <small className="text-muted">
                Sistema v2.1.0 • Usuario: Administrador
                </small>
            </div>
            </CCardFooter>
        </CCard>

        {/* Estilos personalizados */}
        <style>
            {`
            .hover-lift {
                transition: transform 0.2s ease, box-shadow 0.2s ease;
                border-radius: 10px;
            }
            .hover-lift:hover {
                transform: translateY(-3px);
                box-shadow: 0 5px 15px rgba(0,0,0,0.1) !important;
            }
            .accordion-button:not(.collapsed) {
                background-color: rgba(var(--cui-primary-rgb), 0.05) !important;
                border-color: rgba(var(--cui-primary-rgb), 0.1) !important;
            }
            .badge {
                border-radius: 8px;
                font-weight: 500;
            }
            `}
        </style>
        </CContainer>
    )
    }

    export default Usuarios