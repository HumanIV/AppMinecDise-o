import { element, elementType } from 'prop-types'
import React from 'react'

// Dashboard
const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))

// Base
const Tabs = React.lazy(() => import('./views/base/tabs/Tabs'))
const Products = React.lazy(() => import('./views/base/products/products'))

// Login / Register (si planeas usarlos)
const Login = React.lazy(() => import('./views/pages/login/Login'))
const Register = React.lazy(() => import('./views/pages/register/Register'))

//RUTA
const Buttons = React.lazy(() => import('./views/buttons/buttons/Buttons'))

//Users
const Users = React.lazy(() => import('./views/users/users'))




//RUTAS

//Inicio

const Inicio = React.lazy(() => import ('./views/Inicio/Inicio'))

// Gestión Administrativa

const AdminPanel = React.lazy(() => import('./views/GestionAdministrativa/AdminPanel'))

//Recursos Humanos RRHH

const PanelRRHH = React.lazy(() => import('./views/RRHH/PanelRRHH'))

//Empleados
const listEmpleados= React.lazy(()=> import('./views/RRHH/Empleados/listEmpleados'))
const nuevoEmpleado= React.lazy(()=> import('./views/RRHH/Empleados/nuevoEmpleado'))
const perfilEmpleado= React.lazy(()=> import('./views/RRHH/Empleados/perfilEmpleado'))

//Expediente
const Expedientes= React.lazy(()=> import('./views/RRHH/Expedientes/Expedientes'))
const VerExpediente= React.lazy(()=> import('./views/RRHH/Expedientes/verExpediente'))
const nuevoExpediente= React.lazy(()=> import('./views/RRHH/Expedientes/nuevoExpediente'))

//solicitudes

const listSolicitudes= React.lazy(()=> import('./views/RRHH/Solicitudes/listSolicitudes'))
const Solicitudes= React.lazy(()=> import('./views/RRHH/Solicitudes/Solicitudes'))


//Vacaciones

const solicitarVacaciones= React.lazy(() => import('./views/RRHH/Vacaciones/solicitarVacaciones'))
const Vacaciones= React.lazy(() => import('./views/RRHH/Vacaciones/Vacaciones'))


//Reportes y Estadísticas

const Reports = React.lazy(() => import('./views/Reportes/Reports'))


//FIN RUTAS AGG



//Rutas gestion administrativas

const AdministracionFinanciera = React.lazy(()=> import('./views/GestionAdministrativa/AdministracionFinanciera/AdministracionFinanciera'))

const Planificacion = React.lazy (()=> import('./views/GestionAdministrativa/Planificacion/Planificacion'))

const Servicios= React.lazy (()=> import ('./views/GestionAdministrativa/Servicios/Servicios'))

const Inventario= React.lazy (()=> import ('./views/GestionAdministrativa/Inventario/Inventario'))

const Documentacion= React.lazy (()=> import ('./views/GestionAdministrativa/Documentacion/Documentacion'))

const Auditoria= React.lazy (()=> import ('./views/GestionAdministrativa/Auditoria/Auditoria'))





const routes = [
  // Página principal
  { path: '/', exact: true, name: 'Home' },

  // Dashboard
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },

  // Base (Gestión de Contenido)
  { path: '/base/tabs', name: 'Tabs', element: Tabs },
  { path: '/base/products', name: 'Products', element: Products },

  // Login y Register
  { path: '/login', name: 'Login', element: Login },
  { path: '/register', name: 'Register', element: Register },
  //RUTA
  {path: '/buttons/buttons', name: 'Buttons', element: Buttons},
  //Users
  {path: '/users', name: 'Users', element: Users},

  //RUTAS
  {path: '/Inicio', name: 'Inicio', element: Inicio},
  {path: '/AdminPanel', name: 'AdminPanel', element: AdminPanel}, // Gestión Administrativa



  //modulo rrhh
  {path: '/PanelRRHH', name: 'PanelRRHH', element: PanelRRHH}, // Recursos Humanos RRHH
  {path:'/listEmpleados', name:'listEmpleados', element:listEmpleados},
  {path:'/nuevoEmpleado', name:'nuevoEmpleado', element:nuevoEmpleado},
  {path:'/perfilEmpleado', name:'perfilEmpleado', element:perfilEmpleado},
  {path:'/Expedientes', name:'Expedientes',element:Expedientes},
  {path:'/verExpediente/:id', name:'VerExpediente', element:VerExpediente},
  {path:'/nuevoExpediente',name:'nuevoExpediente', element:nuevoExpediente},
  {path:'/listSolicitudes',name:'listSolicitudes', element:listSolicitudes},
  {path:'/Solicitudes', name:'Solicitudes', element:Solicitudes},
  {path:'/solicitarVacaciones', name:'solicitarVacaciones',element:solicitarVacaciones},
  {path:'/Vacaciones', name:'Vacaciones', element:Vacaciones},
  //FIN DEL MODULO RRHH




  
  //RUTAS GESTION ADMINISTRATIVA
  {path:'/AdministracionFinanciera', name:'AdministracionFinanciera', element:AdministracionFinanciera},
  {path:'/Planificacion', name:'Planificacion', element:Planificacion},
  {path:'/Servicios', name:'Servicios', element:Servicios},
  {path:'/Inventario', name:'Inventario', element:Inventario},
  {path:'/Documentacion', name:'Documentacion', element:Documentacion},
  {path:'/Auditoria', name:'Auditoria', element:Auditoria},

  //fin modulo gestion administrativa



  {path: '/Reports', name: 'Reports', element: Reports}, // Reportes y Estadísticas

  //FIN RUTAS AGG





]

export default routes
