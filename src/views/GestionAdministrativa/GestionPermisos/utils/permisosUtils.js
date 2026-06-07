// Utilidades para gestión de permisos

// Función para generar ID de permiso
export const generarIdPermiso = (count) => {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const sequential = (count + 1).toString().padStart(4, '0');
  return `PERM-${year}${month}-${sequential}`;
};

// Formatear fecha
export const formatearFecha = (dateString) => {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    
    return date.toLocaleDateString('es-VE', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return dateString;
  }
};

// Formatear fecha con hora
export const formatearFechaHora = (dateString) => {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    
    return date.toLocaleDateString('es-VE', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return dateString;
  }
};

// Obtener texto del tipo de permiso
export const getTipoLabel = (tipo) => {
  const tipos = {
    forestal: 'Forestal',
    hidrico: 'Hídrico',
    residuos: 'Manejo de Residuos',
    emisiones: 'Emisiones',
    construccion: 'Construcción'
  };
  return tipos[tipo] || tipo;
};

// Obtener texto del estado
export const getEstadoLabel = (estado) => {
  const estados = {
    pendiente: 'Pendiente',
    revision: 'En revisión',
    aprobado: 'Aprobado',
    rechazado: 'Rechazado',
    vencido: 'Vencido'
  };
  return estados[estado] || estado;
};

// Obtener color del estado
export const getEstadoColor = (estado) => {
  const colores = {
    pendiente: 'warning',
    revision: 'info',
    aprobado: 'success',
    rechazado: 'danger',
    vencido: 'secondary'
  };
  return colores[estado] || 'secondary';
};

// Obtener color del tipo
export const getTipoColor = (tipo) => {
  const colores = {
    forestal: 'success',
    hidrico: 'info',
    residuos: 'warning',
    emisiones: 'secondary',
    construccion: 'primary'
  };
  return colores[tipo] || 'primary';
};

// Obtener icono del tipo
export const getTipoIcon = (tipo) => {
  const iconos = {
    forestal: '🌳',
    hidrico: '💧',
    residuos: '🗑️',
    emisiones: '💨',
    construccion: '🏗️'
  };
  return iconos[tipo] || '📄';
};

// Calcular días restantes para vencimiento
export const calcularDiasRestantes = (fechaVencimiento) => {
  if (!fechaVencimiento) return null;
  
  const hoy = new Date();
  const vencimiento = new Date(fechaVencimiento);
  const diferencia = vencimiento - hoy;
  
  return Math.floor(diferencia / (1000 * 60 * 60 * 24));
};

// Obtener estado de vencimiento
export const getEstadoVencimiento = (fechaVencimiento) => {
  const dias = calcularDiasRestantes(fechaVencimiento);
  
  if (dias === null) return 'sin_fecha';
  if (dias <= 0) return 'vencido';
  if (dias <= 7) return 'proximo_vencer';
  if (dias <= 30) return 'alerta';
  return 'vigente';
};

// Validar formulario de permiso
export const validarFormularioPermiso = (form) => {
  const errors = {};
  
  if (!form.tipo) errors.tipo = 'Seleccione el tipo de permiso';
  if (!form.subTipo?.trim()) errors.subTipo = 'El sub-tipo es obligatorio';
  if (!form.solicitante?.trim()) errors.solicitante = 'El solicitante es obligatorio';
  if (!form.ruc?.trim()) errors.ruc = 'El RUC es obligatorio';
  if (!form.ruc?.match(/^[JGV]-[\d]{8}-[\d]$/)) errors.ruc = 'Formato de RUC inválido';
  if (!form.estadoUbicacion) errors.estadoUbicacion = 'Seleccione el estado';
  if (!form.municipio?.trim()) errors.municipio = 'El municipio es obligatorio';
  if (!form.fechaSolicitud) errors.fechaSolicitud = 'La fecha de solicitud es obligatoria';
  if (!form.fechaVencimiento) errors.fechaVencimiento = 'La fecha de vencimiento es obligatoria';
  
  // Validar que fecha de vencimiento sea posterior a fecha de solicitud
  if (form.fechaSolicitud && form.fechaVencimiento) {
    const inicio = new Date(form.fechaSolicitud);
    const fin = new Date(form.fechaVencimiento);
    if (fin <= inicio) {
      errors.fechaVencimiento = 'Debe ser posterior a la fecha de solicitud';
    }
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Calcular estadísticas de permisos
export const calcularEstadisticasPermisos = (permisos) => {
  const total = permisos.length;
  
  const estados = {
    pendiente: permisos.filter(p => p.estado === 'pendiente').length,
    revision: permisos.filter(p => p.estado === 'revision').length,
    aprobado: permisos.filter(p => p.estado === 'aprobado').length,
    rechazado: permisos.filter(p => p.estado === 'rechazado').length,
    vencido: permisos.filter(p => p.estado === 'vencido').length
  };

  const tipos = {
    forestal: permisos.filter(p => p.tipo === 'forestal').length,
    hidrico: permisos.filter(p => p.tipo === 'hidrico').length,
    residuos: permisos.filter(p => p.tipo === 'residuos').length,
    emisiones: permisos.filter(p => p.tipo === 'emisiones').length,
    construccion: permisos.filter(p => p.tipo === 'construccion').length
  };

  const prioridades = {
    alta: permisos.filter(p => p.prioridad === 'alta').length,
    media: permisos.filter(p => p.prioridad === 'media').length,
    baja: permisos.filter(p => p.prioridad === 'baja').length
  };

  const ahora = new Date();
  const inicioMes = new Date(ahora.getFullYear(), ahora.getMonth(), 1);
  const permisosEsteMes = permisos.filter(p => 
    new Date(p.fechaSolicitud) >= inicioMes
  );

  const permisosAprobados = permisos.filter(p => p.estado === 'aprobado' && p.fechaAprobacion);
  const tiempoPromedioTramitacion = permisosAprobados.length > 0
    ? permisosAprobados.reduce((sum, p) => {
        const inicio = new Date(p.fechaSolicitud);
        const fin = new Date(p.fechaAprobacion);
        return sum + (fin - inicio);
      }, 0) / permisosAprobados.length / (1000 * 60 * 60 * 24)
    : 0;

  return {
    total,
    ...estados,
    ...tipos,
    ...prioridades,
    permisosEsteMes: permisosEsteMes.length,
    tiempoPromedioTramitacion: Math.round(tiempoPromedioTramitacion),
    tasaAprobacion: total > 0 ? Math.round((estados.aprobado / total) * 100) : 0,
    documentacionCompleta: permisos.filter(p => p.documentos && p.documentos.length >= 3).length
  };
};

// Filtrar permisos
export const filtrarPermisos = (permisos, filtros) => {
  let resultado = [...permisos];

  if (filtros.estado && filtros.estado !== 'todos') {
    resultado = resultado.filter(p => p.estado === filtros.estado);
  }

  if (filtros.tipo && filtros.tipo !== 'todos') {
    resultado = resultado.filter(p => p.tipo === filtros.tipo);
  }

  if (filtros.subTipo) {
    resultado = resultado.filter(p => p.subTipo === filtros.subTipo);
  }

  if (filtros.prioridad && filtros.prioridad !== 'todas') {
    resultado = resultado.filter(p => p.prioridad === filtros.prioridad);
  }

  if (filtros.estadoUbicacion) {
    resultado = resultado.filter(p => 
      p.estadoUbicacion.toLowerCase().includes(filtros.estadoUbicacion.toLowerCase())
    );
  }

  if (filtros.municipio) {
    resultado = resultado.filter(p => 
      p.municipio.toLowerCase().includes(filtros.municipio.toLowerCase())
    );
  }

  if (filtros.solicitante) {
    const busqueda = filtros.solicitante.toLowerCase();
    resultado = resultado.filter(p => 
      p.solicitante.toLowerCase().includes(busqueda) ||
      p.ruc.toLowerCase().includes(busqueda)
    );
  }

  if (filtros.fechaDesde) {
    resultado = resultado.filter(p => 
      new Date(p.fechaSolicitud) >= new Date(filtros.fechaDesde)
    );
  }

  if (filtros.fechaHasta) {
    resultado = resultado.filter(p => 
      new Date(p.fechaSolicitud) <= new Date(filtros.fechaHasta)
    );
  }

  if (filtros.busqueda) {
    const busqueda = filtros.busqueda.toLowerCase();
    resultado = resultado.filter(p => 
      p.id.toLowerCase().includes(busqueda) ||
      p.solicitante.toLowerCase().includes(busqueda) ||
      p.ruc.toLowerCase().includes(busqueda) ||
      p.subTipo.toLowerCase().includes(busqueda)
    );
  }

  // Filtro de documentación completa
  if (filtros.documentacionCompleta === 'si') {
    resultado = resultado.filter(p => p.documentos && p.documentos.length >= 3);
  } else if (filtros.documentacionCompleta === 'no') {
    resultado = resultado.filter(p => !p.documentos || p.documentos.length < 3);
  }

  return resultado;
};

// Obtener permisos para revisor
export const obtenerPermisosParaRevisor = (permisos, revisorId) => {
  return permisos.filter(p => 
    p.revisorAsignado === revisorId || 
    (p.estado === 'pendiente' && !p.revisorAsignado)
  );
};

// Generar número de expediente
export const generarNumeroExpediente = (permisoId) => {
  const ahora = new Date();
  const year = ahora.getFullYear();
  const sequential = permisoId.split('-').pop();
  return `EXP-${year}-${sequential}`;
};

// Formatear RUC
export const formatearRUC = (ruc) => {
  if (!ruc) return '';
  // Formato: J-12345678-9
  const cleaned = ruc.replace(/[^JGV0-9]/g, '');
  if (cleaned.length !== 10) return ruc;
  
  return `${cleaned[0]}-${cleaned.substring(1, 9)}-${cleaned[9]}`;
};

// Validar RUC
export const validarRUC = (ruc) => {
  const regex = /^[JGV]-[\d]{8}-[\d]$/;
  return regex.test(ruc);
};

// Calcular fecha de vencimiento por defecto (1 año después de la solicitud)
export const calcularFechaVencimientoDefault = (fechaSolicitud) => {
  const fecha = new Date(fechaSolicitud);
  fecha.setFullYear(fecha.getFullYear() + 1);
  return fecha.toISOString().split('T')[0];
};