// Constantes para el módulo de Gestión de Licencias

// Rutas API (simuladas para desarrollo)
export const API_ROUTES = {
  // Licencias
  LICENCIAS: {
    BASE: '/api/licencias',
    LISTAR: '/api/licencias/listar',
    OBTENER: '/api/licencias/obtener/:id',
    CREAR: '/api/licencias/crear',
    ACTUALIZAR: '/api/licencias/actualizar/:id',
    ELIMINAR: '/api/licencias/eliminar/:id',
    CAMBIAR_ESTADO: '/api/licencias/cambiar-estado/:id',
    ASIGNAR_ANALISTA: '/api/licencias/asignar-analista/:id',
    GENERAR_REPORTE: '/api/licencias/generar-reporte',
    EXPORTAR_EXCEL: '/api/licencias/exportar-excel'
  },
  
  // Estadísticas
  ESTADISTICAS: {
    GENERALES: '/api/estadisticas/generales',
    POR_TIPO: '/api/estadisticas/por-tipo',
    POR_ESTADO: '/api/estadisticas/por-estado',
    POR_MES: '/api/estadisticas/por-mes'
  },
  
  // Analistas
  ANALISTAS: {
    LISTAR: '/api/analistas/listar',
    DISPONIBLES: '/api/analistas/disponibles',
    LICENCIAS_ASIGNADAS: '/api/analistas/:id/licencias-asignadas'
  },
  
  // Documentos
  DOCUMENTOS: {
    SUBIR: '/api/documentos/subir',
    DESCARGAR: '/api/documentos/descargar/:id',
    LISTAR: '/api/documentos/listar/:licenciaId'
  }
};

// Tipos de licencias
export const TIPOS_LICENCIA = {
  OPERACION: 'operacion',
  CONSTRUCCION: 'construccion',
  MODIFICACION: 'modificacion',
  RENOVACION: 'renovacion',
  AMPLIACION: 'ampliacion'
};

export const TIPOS_LICENCIA_LABELS = {
  [TIPOS_LICENCIA.OPERACION]: 'Operación',
  [TIPOS_LICENCIA.CONSTRUCCION]: 'Construcción',
  [TIPOS_LICENCIA.MODIFICACION]: 'Modificación',
  [TIPOS_LICENCIA.RENOVACION]: 'Renovación',
  [TIPOS_LICENCIA.AMPLIACION]: 'Ampliación'
};

// Sub-tipos de licencias
export const SUBTIPOS_LICENCIA = {
  OPERACION: [
    'Operación continua',
    'Operación temporal',
    'Operación experimental',
    'Operación de prueba',
    'Operación piloto'
  ],
  
  CONSTRUCCION: [
    'Construcción nueva',
    'Reconstrucción',
    'Remodelación',
    'Ampliación física',
    'Infraestructura básica'
  ],
  
  MODIFICACION: [
    'Cambio de proceso',
    'Modificación de equipos',
    'Actualización tecnológica',
    'Cambio de materia prima',
    'Adecuación ambiental'
  ],
  
  RENOVACION: [
    'Renovación anual',
    'Renovación bienal',
    'Renovación por 5 años',
    'Renovación condicionada',
    'Renovación automática'
  ],
  
  AMPLIACION: [
    'Ampliación de capacidad',
    'Ampliación de área',
    'Ampliación de producción',
    'Ampliación de servicios',
    'Ampliación de infraestructura'
  ]
};

// Estados de las licencias
export const ESTADOS_LICENCIA = {
  PENDIENTE: 'pendiente',
  REVISION: 'revision',
  APROBADA: 'aprobado',
  RECHAZADA: 'rechazado',
  VENCIDA: 'vencido'
};

export const ESTADOS_LICENCIA_LABELS = {
  [ESTADOS_LICENCIA.PENDIENTE]: 'Pendiente',
  [ESTADOS_LICENCIA.REVISION]: 'En Revisión',
  [ESTADOS_LICENCIA.APROBADA]: 'Aprobada',
  [ESTADOS_LICENCIA.RECHAZADA]: 'Rechazada',
  [ESTADOS_LICENCIA.VENCIDA]: 'Vencida'
};

export const ESTADOS_LICENCIA_COLORS = {
  [ESTADOS_LICENCIA.PENDIENTE]: 'warning',
  [ESTADOS_LICENCIA.REVISION]: 'info',
  [ESTADOS_LICENCIA.APROBADA]: 'success',
  [ESTADOS_LICENCIA.RECHAZADA]: 'danger',
  [ESTADOS_LICENCIA.VENCIDA]: 'secondary'
};

export const ESTADOS_LICENCIA_ICONS = {
  [ESTADOS_LICENCIA.PENDIENTE]: 'cilClock',
  [ESTADOS_LICENCIA.REVISION]: 'cilPencil',
  [ESTADOS_LICENCIA.APROBADA]: 'cilCheckCircle',
  [ESTADOS_LICENCIA.RECHAZADA]: 'cilWarning',
  [ESTADOS_LICENCIA.VENCIDA]: 'cilCalendar'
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
    'Solicitud formal de licencia',
    'Estudio de Impacto Ambiental y Socio-cultural',
    'Plan de Gestión Ambiental',
    'Croquis georreferenciado',
    'Cédula de identidad o RIF legalizado',
    'Registro mercantil actualizado',
    'Certificado de cumplimiento tributario',
    'Permiso de uso de suelo municipal'
  ],
  
  COMPLEMENTARIOS: [
    'Fotografías aéreas y terrestres',
    'Mapas topográficos y geológicos',
    'Estudios técnicos especializados',
    'Dictámenes legales y jurídicos',
    'Certificados de propiedad o concesión',
    'Autorizaciones de comunidades afectadas',
    'Estudios hidrogeológicos',
    'Estudios de calidad del aire'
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
  ANALISTA_TECNICO: 'analista_tecnico',
  COORDINADOR: 'coordinador',
  SOLICITANTE: 'solicitante',
  CONSULTA: 'consulta'
};

// Tipos de notificaciones
export const TIPOS_NOTIFICACION = {
  NUEVA_LICENCIA: 'nueva_licencia',
  ESTADO_CAMBIADO: 'estado_cambiado',
  ASIGNACION_ANALISTA: 'asignacion_analista',
  VENCIMIENTO_PROXIMO: 'vencimiento_proximo',
  DOCUMENTO_SUBIDO: 'documento_subido',
  COMENTARIO_AGREGADO: 'comentario_agregado',
  CERTIFICADO_GENERADO: 'certificado_generado',
  RENOVACION_SOLICITADA: 'renovacion_solicitada'
};

// Formatos de archivo permitidos
export const FORMATOS_PERMITIDOS = {
  DOCUMENTOS: ['.pdf', '.doc', '.docx', '.odt'],
  IMAGENES: ['.jpg', '.jpeg', '.png', '.gif', '.tiff'],
  PLANOS: ['.dwg', '.dxf', '.shp', '.kml', '.kmz'],
  HOJAS_CALCULO: ['.xls', '.xlsx', '.csv', '.ods']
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
    CARGA_LICENCIAS: 'Error al cargar las licencias. Por favor, intente nuevamente.',
    GUARDAR_CAMBIOS: 'Error al guardar los cambios.',
    SUBIR_DOCUMENTO: 'Error al subir el documento.',
    ELIMINAR_LICENCIA: 'Error al eliminar la licencia.',
    ASIGNAR_ANALISTA: 'Error al asignar el analista.'
  },
  
  EXITO: {
    LICENCIA_CREADA: 'Licencia creada exitosamente.',
    LICENCIA_ACTUALIZADA: 'Licencia actualizada exitosamente.',
    LICENCIA_ELIMINADA: 'Licencia eliminada exitosamente.',
    ESTADO_CAMBIADO: 'Estado cambiado exitosamente.',
    ANALISTA_ASIGNADO: 'Analista asignado exitosamente.',
    DOCUMENTO_SUBIDO: 'Documento subido exitosamente.',
    CERTIFICADO_GENERADO: 'Certificado generado exitosamente.',
    REPORTE_EXPORTADO: 'Reporte exportado exitosamente.'
  },
  
  CONFIRMACION: {
    ELIMINAR_LICENCIA: '¿Está seguro de eliminar esta licencia? Esta acción no se puede deshacer.',
    CAMBIAR_ESTADO: '¿Está seguro de cambiar el estado de la licencia?',
    ASIGNAR_ANALISTA: '¿Asignar esta licencia al analista seleccionado?',
    GENERAR_CERTIFICADO: '¿Generar certificado de aprobación?',
    RENOVAR_LICENCIA: '¿Renovar esta licencia por un año más?'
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
    { key: 'id', label: 'ID Licencia', width: 15 },
    { key: 'solicitante', label: 'Solicitante', width: 25 },
    { key: 'ruc', label: 'RUC', width: 15 },
    { key: 'tipo', label: 'Tipo', width: 15 },
    { key: 'subTipo', label: 'Sub-tipo', width: 20 },
    { key: 'estado', label: 'Estado', width: 15 },
    { key: 'municipio', label: 'Municipio', width: 20 },
    { key: 'estadoUbicacion', label: 'Estado', width: 15 },
    { key: 'fechaSolicitud', label: 'Fecha Solicitud', width: 15 },
    { key: 'fechaVencimiento', label: 'Fecha Vencimiento', width: 15 },
    { key: 'analistaAsignado', label: 'Analista', width: 15 }
  ]
};

// Claves para almacenamiento local
export const STORAGE_KEYS = {
  FILTROS_LICENCIAS: 'gestion_licencias_filtros',
  ULTIMA_LICENCIA_VISTA: 'ultima_licencia_vista',
  PREFERENCIAS_USUARIO: 'licencias_preferencias_usuario',
  NOTIFICACIONES: 'licencias_notificaciones'
};

// Versión del módulo
export const VERSION_MODULO = '1.0.0';

// Configuración de caché (en minutos)
export const CACHE_CONFIG = {
  LICENCIAS: 5,      // 5 minutos
  ESTADISTICAS: 10, // 10 minutos
  ANALISTAS: 30,    // 30 minutos
  DOCUMENTOS: 60    // 60 minutos
};