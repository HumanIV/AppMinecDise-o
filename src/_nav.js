import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilHome,
  cilLibraryBuilding,
  cilBook,
  cilReportSlash,
  cilStar,
  cilUser,
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'

const _nav = [
  {
    component: CNavItem,
    name: 'INICIO',
    to: '/Inicio',
    icon: <CIcon icon={cilHome} customClassName="nav-icon" />,
  },

  {
    component: CNavTitle,
    name: 'MODULES',
  },

  {
    component: CNavGroup,
    name: 'Gestion Administrativa',
    icon: <CIcon icon={cilLibraryBuilding} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Panel Administrativo',
        to: '/AdminPanel',
      },
      {
        component: CNavItem,
        name: 'Administración Financiera',
        to: '/AdministracionFinanciera',
      },
      {
        component: CNavItem,
        name: 'Planificación y Presupuesto ',
        to: '/Planificacion',
      },
      /*{
        component: CNavItem,
        name: 'Servicios',
        to: '/Servicios',
      },*/
      {
        component: CNavItem,
        name: 'Inventario',
        to: '/Inventario',
      },
      /*{
        component: CNavItem,
        name: 'Documentación',
        to: '/Documentacion',
      },
      {
        component: CNavItem,
        name: 'Auditoría',
        to: '/Auditoria',
      },*/
    ],
  },
  {
    component: CNavGroup,
    name: 'Empleado',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Perfil',
        to: '/perfilEmpleado',
      },
      {
        component: CNavItem,
        name:'Solicitudes',
        to:'/Solicitudes',

      },
    ]
  },

  {
    component: CNavGroup,
    name: 'Recursos Humanos',
    icon: <CIcon icon={cilBook} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Panel de RRHH',
        to: '/PanelRRHH',
      },
      {
        component: CNavItem,
        name: 'Listado de empleados',
        to: '/listEmpleados',
      },
      {
        component: CNavItem,
        name: 'Nuevo empleado',
        to: '/nuevoEmpleado',
      },
      {
        component: CNavItem,
        name: 'Expediente',
        to: '/Expedientes',
      },
      {
        component: CNavItem,
        name: 'Listado de solicitudes',
        to: '/listSolicitudes',
      },
    ],
  },

  {
    component: CNavGroup,
    name: 'Reportes y Estadísticas',
    icon: <CIcon icon={cilReportSlash} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Ver Reportes',
        to: '/Reports',
      },
    ],
  },

  {
    component: CNavGroup,
    name: 'Login',
    icon: <CIcon icon={cilStar} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Login',
        to: '/login',
      },
      {
        component: CNavItem,
        name: 'Register',
        to: '/register',
      },
    ],
  },
]

export default _nav
