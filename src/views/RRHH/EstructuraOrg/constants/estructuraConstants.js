/**
 * estructuraConstants.js
 *
 * Define la estructura organizativa del ministerio:
 * - Departamentos oficiales
 * - Cargos por departamento
 * - Plazas presupuestadas (con estado: vacante/ocupada)
 */

export const DEPARTAMENTOS_OFICIALES = [
  { id: 'DIR', nombre: 'Dirección General', nivel: 1, superior: null },
  { id: 'RRHH', nombre: 'Recursos Humanos', nivel: 2, superior: 'DIR' },
  { id: 'SIST', nombre: 'Sistemas y Tecnología', nivel: 2, superior: 'DIR' },
  { id: 'ADMIN', nombre: 'Administración y Finanzas', nivel: 2, superior: 'DIR' },
  { id: 'OPER', nombre: 'Operaciones de Campo', nivel: 2, superior: 'DIR' },
  { id: 'LOG', nombre: 'Logística', nivel: 3, superior: 'OPER' },
  { id: 'AMB', nombre: 'Gestión Ambiental', nivel: 2, superior: 'DIR' },
  { id: 'FISC', nombre: 'Fiscalización y Control', nivel: 3, superior: 'AMB' },
  { id: 'CONS', nombre: 'Conservación de Recursos Naturales', nivel: 3, superior: 'AMB' },
  { id: 'EDU', nombre: 'Educación Ambiental', nivel: 3, superior: 'AMB' },
]

export const CARGOS_POR_DEPTO = {
  DIR: ['Director General', 'Subdirector', 'Asesor de Dirección'],
  RRHH: [
    'Coordinador de RRHH',
    'Analista de Nómina',
    'Analista de Reclutamiento',
    'Asistente de RRHH',
    'Especialista en Capacitación',
  ],
  SIST: [
    'Director de TI',
    'Desarrollador Senior',
    'Desarrollador',
    'Administrador de Redes',
    'Soporte Técnico',
    'Analista de Sistemas',
  ],
  ADMIN: [
    'Administrador General',
    'Analista Financiero',
    'Contador',
    'Asistente de Dirección',
    'Recepcionista',
    'Archivista',
  ],
  OPER: [
    'Supervisor de Operaciones',
    'Supervisor de Campo',
    'Obrero Especializado',
    'Obrero',
    'Inspector',
  ],
  LOG: ['Coordinador de Logística', 'Almacenista', 'Chofer', 'Auxiliar de Almacén'],
  AMB: ['Gerente Ambiental', 'Analista Ambiental', 'Asesor'],
  FISC: ['Inspector Jefe', 'Inspector de Control', 'Fiscal de Campo'],
  CONS: ['Biólogo', 'Ingeniero Forestal', 'Guardaparques'],
  EDU: ['Educador Ambiental', 'Promotor Comunitario', 'Especialista en Talleres']
}

export const ESTADOS_PLAZA = [
  { value: 'vacante', label: 'Vacante', color: 'success' },
  { value: 'ocupada', label: 'Ocupada', color: 'primary' },
  { value: 'suspendida', label: 'Suspendida', color: 'warning' },
  { value: 'eliminada', label: 'Eliminada', color: 'danger' },
]

export const NIVELES_JERARQUICOS = [
  { value: 1, label: 'Dirección' },
  { value: 2, label: 'Coordinación' },
  { value: 3, label: 'Supervisión' },
  { value: 4, label: 'Analista' },
  { value: 5, label: 'Asistente' },
  { value: 6, label: 'Operativo' },
]

export const FORM_INICIAL_PLAZA = {
  codigo: '',
  departamento: '',
  cargo: '',
  nivel: 4,
  estado: 'vacante',
  salario: '',
  descripcion: '',
  requisitos: '',
}
