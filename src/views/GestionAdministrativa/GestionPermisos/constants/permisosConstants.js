// Constantes para el módulo de Gestión de Permisos

// Rutas API (simuladas para desarrollo)
export const API_ROUTES = {
  // Permisos
  PERMISOS: {
    BASE: '/api/permisos',
    LISTAR: '/api/permisos/listar',
    OBTENER: '/api/permisos/obtener/:id',
    CREAR: '/api/permisos/crear',
    ACTUALIZAR: '/api/permisos/actualizar/:id',
    ELIMINAR: '/api/permisos/eliminar/:id',
    CAMBIAR_ESTADO: '/api/permisos/cambiar-estado/:id',
    ASIGNAR_REVISOR: '/api/permisos/asignar-revisor/:id',
    GENERAR_REPORTE: '/api/permisos/generar-reporte',
    EXPORTAR_EXCEL: '/api/permisos/exportar-excel'
  },
  
  // Estadísticas
  ESTADISTICAS: {
    GENERALES: '/api/estadisticas/generales',
    POR_TIPO: '/api/estadisticas/por-tipo',
    POR_ESTADO: '/api/estadisticas/por-estado',
    POR_MES: '/api/estadisticas/por-mes'
  },
  
  // Revisores
  REVISORES: {
    LISTAR: '/api/revisores/listar',
    DISPONIBLES: '/api/revisores/disponibles',
    PERMISOS_ASIGNADOS: '/api/revisores/:id/permisos-asignados'
  },
  
  // Documentos
  DOCUMENTOS: {
    SUBIR: '/api/documentos/subir',
    DESCARGAR: '/api/documentos/descargar/:id',
    LISTAR: '/api/documentos/listar/:permisoId'
  }
};

// Tipos de permisos
export const TIPOS_PERMISO = {
  FORESTAL: 'forestal',
  HIDRICO: 'hidrico',
  RESIDUOS: 'residuos',
  EMISIONES: 'emisiones',
  CONSTRUCCION: 'construccion'
};

export const TIPOS_PERMISO_LABELS = {
  [TIPOS_PERMISO.FORESTAL]: 'Forestal',
  [TIPOS_PERMISO.HIDRICO]: 'Hídrico',
  [TIPOS_PERMISO.RESIDUOS]: 'Manejo de Residuos',
  [TIPOS_PERMISO.EMISIONES]: 'Emisiones',
  [TIPOS_PERMISO.CONSTRUCCION]: 'Construcción'
};

// Sub-tipos de permisos
export const SUBTIPOS_PERMISO = {
  FORESTAL: [
    'Aprovechamiento forestal',
    'Reforestación',
    'Manejo forestal sostenible',
    'Transporte de madera',
    'Plantaciones forestales',
    'Corta de árboles aislados'
  ],
  
  HIDRICO: [
    'Vertimiento controlado',
    'Uso de agua',
    'Descarga de aguas residuales',
    'Captación de agua',
    'Obras hidráulicas',
    'Uso recreativo de cuerpos de agua'
  ],
  
  RESIDUOS: [
    'Manejo de residuos peligrosos',
    'Manejo de residuos sólidos',
    'Disposición final de residuos',
    'Transporte de residuos',
    'Tratamiento de residuos',
    'Reciclaje'
  ],
  
  EMISIONES: [
    'Emisiones atmosféricas',
    'Ruido ambiental',
    'Vibraciones',
    'Olor',
    'Radiaciones',
    'Gases de efecto invernadero'
  ],
  
  CONSTRUCCION: [
    'Obra en zona protegida',
    'Infraestructura turística',
    'Desarrollo urbano',
    'Obras lineales (carreteras, líneas eléctricas)',
    'Edificaciones',
    'Remoción de vegetación'
  ]
};

// Estados de los permisos
export const ESTADOS_PERMISO = {
  PENDIENTE: 'pendiente',
  REVISION: 'revision',
  APROBADO: 'aprobado',
  RECHAZADO: 'rechazado',
  VENCIDO: 'vencido'
};

export const ESTADOS_PERMISO_LABELS = {
  [ESTADOS_PERMISO.PENDIENTE]: 'Pendiente',
  [ESTADOS_PERMISO.REVISION]: 'En Revisión',
  [ESTADOS_PERMISO.APROBADO]: 'Aprobado',
  [ESTADOS_PERMISO.RECHAZADO]: 'Rechazado',
  [ESTADOS_PERMISO.VENCIDO]: 'Vencido'
};

export const ESTADOS_PERMISO_COLORS = {
  [ESTADOS_PERMISO.PENDIENTE]: 'warning',
  [ESTADOS_PERMISO.REVISION]: 'info',
  [ESTADOS_PERMISO.APROBADO]: 'success',
  [ESTADOS_PERMISO.RECHAZADO]: 'danger',
  [ESTADOS_PERMISO.VENCIDO]: 'secondary'
};

export const ESTADOS_PERMISO_ICONS = {
  [ESTADOS_PERMISO.PENDIENTE]: 'cilClock',
  [ESTADOS_PERMISO.REVISION]: 'cilPencil',
  [ESTADOS_PERMISO.APROBADO]: 'cilCheckCircle',
  [ESTADOS_PERMISO.RECHAZADO]: 'cilWarning',
  [ESTADOS_PERMISO.VENCIDO]: 'cilCalendar'
};

// Prioridades
export const PRIORIDADES = {
  ALTA: 'alta',
  MEDIA: 'media',
  BAJA: 'baja'
};

export const PRIORIDADES_LABELS = {
  [PRIORIDADES.ALTA]: 'Alta',
  [PRIORIDADES.MEDIA]: 'Media',
  [PRIORIDADES.BAJA]: 'Baja'
};

export const PRIORIDADES_COLORS = {
  [PRIORIDADES.ALTA]: 'danger',
  [PRIORIDADES.MEDIA]: 'warning',
  [PRIORIDADES.BAJA]: 'success'
};

// Estados de Venezuela (para filtros)
export const ESTADOS_VENEZUELA = [
  'Amazonas',
  'Anzoátegui',
  'Apure',
  'Aragua',
  'Barinas',
  'Bolívar',
  'Carabobo',
  'Cojedes',
  'Delta Amacuro',
  'Falcón',
  'Guárico',
  'Lara',
  'Mérida',
  'Miranda',
  'Monagas',
  'Nueva Esparta',
  'Portuguesa',
  'Sucre',
  'Táchira',
  'Trujillo',
  'Vargas',
  'Yaracuy',
  'Zulia',
  'Distrito Capital',
  'Dependencias Federales'
];

// Categorías de solicitantes
export const CATEGORIAS_SOLICITANTE = [
  'Pyme (Pequeña y Mediana Empresa)',
  'Gran Empresa',
  'Comunidad Indígena',
  'Comunidad Organizada',
  'Organización No Gubernamental (ONG)',
  'Gobierno Nacional',
  'Gobierno Estadal',
  'Gobierno Municipal',
  'Particular',
  'Cooperativa'
];

// Tipos de documentos requeridos
export const TIPOS_DOCUMENTOS = {
  REQUERIDOS: [
    'Solicitud formal',
    'Estudio de Impacto Ambiental',
    'Plan de Manejo Ambiental',
    'Croquis de ubicación',
    'Cédula de identidad o RIF',
    'Registro mercantil',
    'Certificado de cumplimiento tributario',
    'Permiso municipal'
  ],
  
  COMPLEMENTARIOS: [
    'Fotografías del área',
    'Mapas topográficos',
    'Estudios técnicos especializados',
    'Dictámenes legales',
    'Certificados de propiedad',
    'Autorizaciones de comunidades',
    'Estudios hidrológicos',
    'Estudios de suelo'
  ]
};

// Límites de tiempo (en días)
export const LIMITES_TIEMPO = {
  REVISION_INICIAL: 5,    // Días para revisión inicial
  REVISION_TECNICA: 15,   // Días para revisión técnica
  APROBACION_FINAL: 30,   // Días máximos para aprobación
  VENCIMIENTO_DEFAULT: 365, // Días de vigencia por defecto
  ALERTA_VENCIMIENTO: 30,  // Días para alerta de vencimiento
  RENOVACION_ANTICIPADA: 60 // Días para solicitar renovación anticipada
};

// Roles del sistema
export const ROLES = {
  ADMINISTRADOR: 'administrador',
  REVISOR_TECNICO: 'revisor_tecnico',
  COORDINADOR: 'coordinador',
  SOLICITANTE: 'solicitante',
  CONSULTA: 'consulta'
};

// Tipos de notificaciones
export const TIPOS_NOTIFICACION = {
  NUEVO_PERMISO: 'nuevo_permiso',
  ESTADO_CAMBIADO: 'estado_cambiado',
  ASIGNACION_REVISOR: 'asignacion_revisor',
  VENCIMIENTO_PROXIMO: 'vencimiento_proximo',
  DOCUMENTO_SUBIDO: 'documento_subido',
  COMENTARIO_AGREGADO: 'comentario_agregado',
  CERTIFICADO_GENERADO: 'certificado_generado',
  RENOVACION_SOLICITADA: 'renovacion_solicitada'
};

// Formatos de archivo permitidos
export const FORMATOS_PERMITIDOS = {
  DOCUMENTOS: ['.pdf', '.doc', '.docx', '.odt'],
  IMAGENES: ['.jpg', '.jpeg', '.png', '.gif'],
  PLANOS: ['.dwg', '.dxf', '.shp'],
  HOJAS_CALCULO: ['.xls', '.xlsx', '.csv']
};

export const TAMANIO_MAXIMO = 10 * 1024 * 1024; // 10MB

// Colores para gráficos
export const COLORES_GRAFICOS = {
  PRIMARY: '#1a5c36',
  SUCCESS: '#28a745',
  INFO: '#17a2b8',
  WARNING: '#ffc107',
  DANGER: '#dc3545',
  SECONDARY: '#6c757d',
  LIGHT: '#f8f9fa',
  DARK: '#343a40'
};

// Configuración de paginación
export const PAGINACION = {
  ITEMS_POR_PAGINA: 10,
  PAGINAS_VISIBLES: 5
};

// Mensajes del sistema
export const MENSAJES = {
  ERROR: {
    CARGA_PERMISOS: 'Error al cargar los permisos. Por favor, intente nuevamente.',
    GUARDAR_CAMBIOS: 'Error al guardar los cambios.',
    SUBIR_DOCUMENTO: 'Error al subir el documento.',
    ELIMINAR_PERMISO: 'Error al eliminar el permiso.',
    ASIGNAR_REVISOR: 'Error al asignar el revisor.'
  },
  
  EXITO: {
    PERMISO_CREADO: 'Permiso creado exitosamente.',
    PERMISO_ACTUALIZADO: 'Permiso actualizado exitosamente.',
    PERMISO_ELIMINADO: 'Permiso eliminado exitosamente.',
    ESTADO_CAMBIADO: 'Estado cambiado exitosamente.',
    REVISOR_ASIGNADO: 'Revisor asignado exitosamente.',
    DOCUMENTO_SUBIDO: 'Documento subido exitosamente.',
    CERTIFICADO_GENERADO: 'Certificado generado exitosamente.',
    REPORTE_EXPORTADO: 'Reporte exportado exitosamente.'
  },
  
  CONFIRMACION: {
    ELIMINAR_PERMISO: '¿Está seguro de eliminar este permiso? Esta acción no se puede deshacer.',
    CAMBIAR_ESTADO: '¿Está seguro de cambiar el estado del permiso?',
    ASIGNAR_REVISOR: '¿Asignar este permiso al revisor seleccionado?',
    GENERAR_CERTIFICADO: '¿Generar certificado de aprobación?',
    RENOVAR_PERMISO: '¿Renovar este permiso por un año más?'
  }
};

// Configuración de exportación
export const EXPORT_CONFIG = {
  FORMATOS: {
    JSON: 'json',
    EXCEL: 'excel',
    PDF: 'pdf',
    CSV: 'csv'
  },
  
  COLUMNAS_REPORTE: [
    { key: 'id', label: 'ID Permiso', width: 15 },
    { key: 'solicitante', label: 'Solicitante', width: 25 },
    { key: 'ruc', label: 'RUC', width: 15 },
    { key: 'tipo', label: 'Tipo', width: 15 },
    { key: 'subTipo', label: 'Sub-tipo', width: 20 },
    { key: 'estado', label: 'Estado', width: 15 },
    { key: 'municipio', label: 'Municipio', width: 20 },
    { key: 'estadoUbicacion', label: 'Estado', width: 15 },
    { key: 'fechaSolicitud', label: 'Fecha Solicitud', width: 15 },
    { key: 'fechaVencimiento', label: 'Fecha Vencimiento', width: 15 },
    { key: 'revisorAsignado', label: 'Revisor', width: 15 }
  ]
};

// Claves para almacenamiento local
export const STORAGE_KEYS = {
  FILTROS_PERMISOS: 'gestion_permisos_filtros',
  ULTIMO_PERMISO_VISTO: 'ultimo_permiso_visto',
  PREFERENCIAS_USUARIO: 'permisos_preferencias_usuario',
  NOTIFICACIONES: 'permisos_notificaciones'
};

// Versión del módulo
export const VERSION_MODULO = '1.0.0';

// Configuración de caché (en minutos)
export const CACHE_CONFIG = {
  PERMISOS: 5,      // 5 minutos
  ESTADISTICAS: 10, // 10 minutos
  REVISORES: 30,    // 30 minutos
  DOCUMENTOS: 60    // 60 minutos
};