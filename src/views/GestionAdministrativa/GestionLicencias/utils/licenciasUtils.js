// utilidades/licenciasUtils.js

// Función para generar ID de licencia
export const generarIdLicencia = (count) => {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const sequential = (count + 1).toString().padStart(4, '0');
  return `LIC-${year}${month}-${sequential}`;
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

// Obtener texto del tipo de licencia
export const getTipoLabel = (tipo) => {
  const tipos = {
    operacion: 'Operación',
    construccion: 'Construcción',
    modificacion: 'Modificación',
    renovacion: 'Renovación',
    ampliacion: 'Ampliación'
  };
  return tipos[tipo] || tipo;
};

// Obtener texto del estado
export const getEstadoLabel = (estado) => {
  const estados = {
    pendiente: 'Pendiente',
    revision: 'En revisión',
    aprobado: 'Aprobada',
    rechazado: 'Rechazada',
    vencido: 'Vencida'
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
    operacion: 'primary',
    construccion: 'warning',
    modificacion: 'info',
    renovacion: 'success',
    ampliacion: 'secondary'
  };
  return colores[tipo] || 'primary';
};

// Obtener icono del tipo
export const getTipoIcon = (tipo) => {
  const iconos = {
    operacion: '⚙️',
    construccion: '🏗️',
    modificacion: '🔧',
    renovacion: '🔄',
    ampliacion: '📈'
  };
  return iconos[tipo] || '📄';
};

// Calcular días restantes para vencimiento
export const calcularDiasRestantes = (fechaVencimiento) => {
  if (!fechaVencimiento) return null;
  
  const hoy = new Date();
  const vencimiento = new Date(fechaVencimiento);
  
  // Asegurarse de que las fechas estén en la misma hora del día para comparación correcta
  const hoyNormalizado = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  const vencimientoNormalizado = new Date(vencimiento.getFullYear(), vencimiento.getMonth(), vencimiento.getDate());
  
  const diferencia = vencimientoNormalizado - hoyNormalizado;
  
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

// Validar formulario de licencia
export const validarFormularioLicencia = (form) => {
  const errors = {};
  
  if (!form.tipo) errors.tipo = 'Seleccione el tipo de licencia';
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

// Calcular estadísticas de licencias
export const calcularEstadisticasLicencias = (licencias) => {
  const total = licencias.length;
  
  const estados = {
    pendiente: licencias.filter(p => p.estado === 'pendiente').length,
    revision: licencias.filter(p => p.estado === 'revision').length,
    aprobado: licencias.filter(p => p.estado === 'aprobado').length,
    rechazado: licencias.filter(p => p.estado === 'rechazado').length,
    vencido: licencias.filter(p => p.estado === 'vencido').length
  };

  const tipos = {
    operacion: licencias.filter(p => p.tipo === 'operacion').length,
    construccion: licencias.filter(p => p.tipo === 'construccion').length,
    modificacion: licencias.filter(p => p.tipo === 'modificacion').length,
    renovacion: licencias.filter(p => p.tipo === 'renovacion').length,
    ampliacion: licencias.filter(p => p.tipo === 'ampliacion').length
  };

  const prioridades = {
    alta: licencias.filter(p => p.prioridad === 'alta').length,
    media: licencias.filter(p => p.prioridad === 'media').length,
    baja: licencias.filter(p => p.prioridad === 'baja').length
  };

  const ahora = new Date();
  const inicioMes = new Date(ahora.getFullYear(), ahora.getMonth(), 1);
  const licenciasEsteMes = licencias.filter(p => 
    new Date(p.fechaSolicitud) >= inicioMes
  );

  const licenciasAprobadas = licencias.filter(p => p.estado === 'aprobado' && p.fechaAprobacion);
  const tiempoPromedioTramitacion = licenciasAprobadas.length > 0
    ? licenciasAprobadas.reduce((sum, p) => {
        const inicio = new Date(p.fechaSolicitud);
        const fin = new Date(p.fechaAprobacion);
        return sum + (fin - inicio);
      }, 0) / licenciasAprobadas.length / (1000 * 60 * 60 * 24)
    : 0;

  return {
    total,
    ...estados,
    ...tipos,
    ...prioridades,
    licenciasEsteMes: licenciasEsteMes.length,
    tiempoPromedioTramitacion: Math.round(tiempoPromedioTramitacion),
    tasaAprobacion: total > 0 ? Math.round((estados.aprobado / total) * 100) : 0,
    documentacionCompleta: licencias.filter(p => p.documentos && p.documentos.length >= 3).length
  };
};

// Filtrar licencias
export const filtrarLicencias = (licencias, filtros) => {
  let resultado = [...licencias];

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

// Obtener licencias para analista
export const obtenerLicenciasParaAnalista = (licencias, analistaId) => {
  return licencias.filter(p => 
    p.analistaAsignado === analistaId || 
    (p.estado === 'pendiente' && !p.analistaAsignado)
  );
};

// Generar número de expediente
export const generarNumeroExpediente = (licenciaId) => {
  const ahora = new Date();
  const year = ahora.getFullYear();
  const sequential = licenciaId.split('-').pop();
  return `EXP-LIC-${year}-${sequential}`;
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

// Calcular fecha de renovación recomendada (90 días antes del vencimiento)
export const calcularFechaRenovacionRecomendada = (fechaVencimiento) => {
  if (!fechaVencimiento) return null;
  const fecha = new Date(fechaVencimiento);
  fecha.setDate(fecha.getDate() - 90);
  return fecha.toISOString().split('T')[0];
};

// Formatear monto
export const formatearMonto = (monto) => {
  return new Intl.NumberFormat('es-VE', {
    style: 'currency',
    currency: 'VES',
    minimumFractionDigits: 2
  }).format(monto);
};

// Generar código QR para licencia
export const generarCodigoQRData = (licencia) => {
  return JSON.stringify({
    id: licencia.id,
    tipo: licencia.tipo,
    estado: licencia.estado,
    vencimiento: licencia.fechaVencimiento,
    urlVerificacion: `https://ambiente.gob.ve/verificar/${licencia.id}`
  });
};

// Función para ordenar licencias
export const ordenarLicencias = (licencias, criterio, direccion = 'asc') => {
  const sorted = [...licencias];
  
  sorted.sort((a, b) => {
    let valorA, valorB;
    
    switch(criterio) {
      case 'fechaSolicitud':
        valorA = new Date(a.fechaSolicitud).getTime();
        valorB = new Date(b.fechaSolicitud).getTime();
        break;
      case 'fechaVencimiento':
        valorA = a.fechaVencimiento ? new Date(a.fechaVencimiento).getTime() : 0;
        valorB = b.fechaVencimiento ? new Date(b.fechaVencimiento).getTime() : 0;
        break;
      case 'solicitante':
        valorA = a.solicitante.toLowerCase();
        valorB = b.solicitante.toLowerCase();
        break;
      case 'estado':
        valorA = a.estado;
        valorB = b.estado;
        break;
      case 'prioridad':
        const prioridades = { alta: 3, media: 2, baja: 1 };
        valorA = prioridades[a.prioridad] || 0;
        valorB = prioridades[b.prioridad] || 0;
        break;
      default:
        valorA = a.id;
        valorB = b.id;
    }
    
    if (valorA < valorB) return direccion === 'asc' ? -1 : 1;
    if (valorA > valorB) return direccion === 'asc' ? 1 : -1;
    return 0;
  });
  
  return sorted;
};

// Función para agrupar licencias
export const agruparLicencias = (licencias, criterio) => {
  const grupos = {};
  
  licencias.forEach(licencia => {
    let clave;
    
    switch(criterio) {
      case 'tipo':
        clave = getTipoLabel(licencia.tipo);
        break;
      case 'estado':
        clave = getEstadoLabel(licencia.estado);
        break;
      case 'municipio':
        clave = licencia.municipio;
        break;
      case 'estadoUbicacion':
        clave = licencia.estadoUbicacion;
        break;
      case 'analistaAsignado':
        clave = licencia.analistaAsignado || 'Sin asignar';
        break;
      default:
        clave = 'General';
    }
    
    if (!grupos[clave]) {
      grupos[clave] = [];
    }
    
    grupos[clave].push(licencia);
  });
  
  return grupos;
};

// Función para calcular resumen por período
export const calcularResumenPorPeriodo = (licencias, periodo = 'mes') => {
  const resumen = {};
  const ahora = new Date();
  
  licencias.forEach(licencia => {
    const fecha = new Date(licencia.fechaSolicitud);
    let clave;
    
    switch(periodo) {
      case 'dia':
        clave = fecha.toLocaleDateString('es-VE');
        break;
      case 'semana':
        const semana = Math.ceil(fecha.getDate() / 7);
        clave = `Semana ${semana} - ${fecha.getMonth() + 1}/${fecha.getFullYear()}`;
        break;
      case 'mes':
        clave = `${fecha.getMonth() + 1}/${fecha.getFullYear()}`;
        break;
      case 'trimestre':
        const trimestre = Math.ceil((fecha.getMonth() + 1) / 3);
        clave = `T${trimestre} - ${fecha.getFullYear()}`;
        break;
      case 'anio':
        clave = fecha.getFullYear().toString();
        break;
      default:
        clave = 'General';
    }
    
    if (!resumen[clave]) {
      resumen[clave] = {
        total: 0,
        aprobadas: 0,
        pendientes: 0,
        rechazadas: 0
      };
    }
    
    resumen[clave].total++;
    
    if (licencia.estado === 'aprobado') {
      resumen[clave].aprobadas++;
    } else if (licencia.estado === 'pendiente') {
      resumen[clave].pendientes++;
    } else if (licencia.estado === 'rechazado') {
      resumen[clave].rechazadas++;
    }
  });
  
  return resumen;
};

// Función para generar datos de gráfico
export const generarDatosGrafico = (licencias, tipoGrafico = 'estados') => {
  let datos = {};
  
  switch(tipoGrafico) {
    case 'estados':
      datos = {
        labels: ['Pendientes', 'En revisión', 'Aprobadas', 'Rechazadas', 'Vencidas'],
        datasets: [{
          data: [
            licencias.filter(l => l.estado === 'pendiente').length,
            licencias.filter(l => l.estado === 'revision').length,
            licencias.filter(l => l.estado === 'aprobado').length,
            licencias.filter(l => l.estado === 'rechazado').length,
            licencias.filter(l => l.estado === 'vencido').length
          ],
          backgroundColor: [
            '#ffc107', // warning
            '#17a2b8', // info
            '#28a745', // success
            '#dc3545', // danger
            '#6c757d'  // secondary
          ]
        }]
      };
      break;
      
    case 'tipos':
      const tipos = ['operacion', 'construccion', 'modificacion', 'renovacion', 'ampliacion'];
      datos = {
        labels: tipos.map(t => getTipoLabel(t)),
        datasets: [{
          data: tipos.map(t => licencias.filter(l => l.tipo === t).length),
          backgroundColor: [
            '#007bff', // primary
            '#ffc107', // warning
            '#17a2b8', // info
            '#28a745', // success
            '#6c757d'  // secondary
          ]
        }]
      };
      break;
      
    case 'tendencia':
      const ultimos6Meses = Array.from({ length: 6 }, (_, i) => {
        const fecha = new Date();
        fecha.setMonth(fecha.getMonth() - i);
        return `${fecha.getMonth() + 1}/${fecha.getFullYear()}`;
      }).reverse();
      
      datos = {
        labels: ultimos6Meses,
        datasets: [{
          label: 'Licencias solicitadas',
          data: ultimos6Meses.map(mes => 
            licencias.filter(l => 
              `${new Date(l.fechaSolicitud).getMonth() + 1}/${new Date(l.fechaSolicitud).getFullYear()}` === mes
            ).length
          ),
          borderColor: '#007bff',
          backgroundColor: 'rgba(0, 123, 255, 0.1)',
          fill: true
        }]
      };
      break;
  }
  
  return datos;
};

// Función para exportar datos
export const exportarDatos = (licencias, formato = 'json') => {
  const datos = {
    metadata: {
      titulo: 'Licencias Ambientales',
      fechaExportacion: new Date().toISOString(),
      totalRegistros: licencias.length
    },
    datos: licencias.map(l => ({
      id: l.id,
      tipo: getTipoLabel(l.tipo),
      subTipo: l.subTipo,
      estado: getEstadoLabel(l.estado),
      solicitante: l.solicitante,
      ruc: l.ruc,
      municipio: l.municipio,
      estadoUbicacion: l.estadoUbicacion,
      fechaSolicitud: formatearFecha(l.fechaSolicitud),
      fechaVencimiento: l.fechaVencimiento ? formatearFecha(l.fechaVencimiento) : 'No especificada',
      analistaAsignado: l.analistaAsignado || 'Sin asignar',
      documentos: l.documentos ? l.documentos.length : 0
    }))
  };
  
  if (formato === 'csv') {
    const cabeceras = Object.keys(datos.datos[0]).join(',');
    const filas = datos.datos.map(obj => 
      Object.values(obj).map(val => 
        typeof val === 'string' ? `"${val.replace(/"/g, '""')}"` : val
      ).join(',')
    );
    return [cabeceras, ...filas].join('\n');
  }
  
  return datos;
};

// Función para validar archivos adjuntos
export const validarArchivo = (archivo) => {
  const formatosPermitidos = ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.jpg', '.jpeg', '.png'];
  const tamanoMaximo = 10 * 1024 * 1024; // 10MB
  
  const extension = '.' + archivo.name.split('.').pop().toLowerCase();
  
  if (!formatosPermitidos.includes(extension)) {
    return {
      valido: false,
      error: `Formato no permitido. Formatos aceptados: ${formatosPermitidos.join(', ')}`
    };
  }
  
  if (archivo.size > tamanoMaximo) {
    return {
      valido: false,
      error: `Archivo muy grande. Tamaño máximo: ${tamanoMaximo / (1024 * 1024)}MB`
    };
  }
  
  return { valido: true };
};

// Función para calcular próxima fecha de revisión
export const calcularProximaRevision = (fechaAsignacion) => {
  if (!fechaAsignacion) return null;
  
  const fecha = new Date(fechaAsignacion);
  fecha.setDate(fecha.getDate() + 15); // 15 días para revisión
  
  return fecha.toISOString().split('T')[0];
};

// Función para obtener el estado del proceso
export const getEstadoProceso = (licencia) => {
  const estados = {
    pendiente: { texto: 'Solicitud recibida', progreso: 20 },
    revision: { texto: 'En evaluación técnica', progreso: 50 },
    aprobado: { texto: 'Aprobada y emitida', progreso: 100 },
    rechazado: { texto: 'Rechazada', progreso: 100 },
    vencido: { texto: 'Vencida', progreso: 100 }
  };
  
  return estados[licencia.estado] || { texto: 'Estado desconocido', progreso: 0 };
};