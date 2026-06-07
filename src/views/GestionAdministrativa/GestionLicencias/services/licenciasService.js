// Servicio para manejo de datos de licencias
const STORAGE_KEY = 'licenciasMinisterio'

export class LicenciasService {
  // Datos de ejemplo para licencias
  LICENCIAS_EJEMPLO = [
    {
      id: 'LIC-2401-0001',
      tipo: 'operacion',
      subTipo: 'Operación continua',
      estado: 'pendiente',
      prioridad: 'alta',
      solicitante: 'Empresa Minera Andina C.A.',
      ruc: 'J-12345678-9',
      estadoUbicacion: 'Bolívar',
      municipio: 'Municipio Caroní',
      ubicacion: 'Sector Las Claritas',
      fechaSolicitud: '2024-01-15',
      fechaVencimiento: '2024-07-15',
      documentos: ['estudio_impacto.pdf', 'plan_manejo.pdf', 'croquis.pdf'],
      superficie: '100 hectáreas',
      actividad: 'Extracción de minerales',
      analistaAsignado: null,
      condiciones: [],
      observaciones: 'Requiere revisión técnica de impacto ambiental',
    },
    {
      id: 'LIC-2401-0002',
      tipo: 'construccion',
      subTipo: 'Construcción nueva',
      estado: 'revision',
      prioridad: 'media',
      solicitante: 'Constructora Urbana S.A.',
      ruc: 'J-98765432-1',
      estadoUbicacion: 'Miranda',
      municipio: 'Municipio Baruta',
      ubicacion: 'Urbanización La Trinidad',
      fechaSolicitud: '2024-01-10',
      fechaVencimiento: '2024-12-10',
      documentos: ['permiso_municipal.pdf', 'estudio_suelos.pdf', 'planos.pdf'],
      superficie: '2.5 hectáreas',
      actividad: 'Construcción de edificio residencial',
      analistaAsignado: 'ANA-002',
      fechaRevision: '2024-01-12',
      condiciones: ['Control de sedimentación', 'Manejo de residuos'],
      observaciones: 'En evaluación de impacto visual y tráfico',
    },
  ]

  // Obtener todas las licencias
  async obtenerLicencias(filtros = {}) {
    try {
      // Simular llamada a API
      await this.simularDelay()

      // Cargar desde localStorage si hay datos persistentes
      const guardadas = localStorage.getItem(STORAGE_KEY)
      if (guardadas) {
        try {
          const datos = JSON.parse(guardadas)
          if (datos.length > 0) {
            this.LICENCIAS_EJEMPLO = datos
          }
        } catch {
          // Si falla el parse, usar datos por defecto
        }
      }

      let licencias = [...this.LICENCIAS_EJEMPLO]

      // Aplicar filtros básicos
      if (filtros.estado && filtros.estado !== 'todos') {
        licencias = licencias.filter((p) => p.estado === filtros.estado)
      }

      if (filtros.tipo && filtros.tipo !== 'todos') {
        licencias = licencias.filter((p) => p.tipo === filtros.tipo)
      }

      if (filtros.subTipo) {
        licencias = licencias.filter((p) => p.subTipo === filtros.subTipo)
      }

      if (filtros.solicitante) {
        licencias = licencias.filter((p) =>
          p.solicitante.toLowerCase().includes(filtros.solicitante.toLowerCase()),
        )
      }

      if (filtros.ruc) {
        licencias = licencias.filter((p) => p.ruc.includes(filtros.ruc))
      }

      if (filtros.municipio) {
        licencias = licencias.filter((p) =>
          p.municipio.toLowerCase().includes(filtros.municipio.toLowerCase()),
        )
      }

      if (filtros.estadoUbicacion) {
        licencias = licencias.filter((p) =>
          p.estadoUbicacion.toLowerCase().includes(filtros.estadoUbicacion.toLowerCase()),
        )
      }

      if (filtros.fechaDesde) {
        licencias = licencias.filter(
          (p) => new Date(p.fechaSolicitud) >= new Date(filtros.fechaDesde),
        )
      }

      if (filtros.fechaHasta) {
        licencias = licencias.filter(
          (p) => new Date(p.fechaSolicitud) <= new Date(filtros.fechaHasta),
        )
      }

      // Filtro de documentación completa
      if (filtros.documentacionCompleta === 'si') {
        licencias = licencias.filter((p) => p.documentos && p.documentos.length >= 3)
      } else if (filtros.documentacionCompleta === 'no') {
        licencias = licencias.filter((p) => !p.documentos || p.documentos.length < 3)
      }

      return {
        success: true,
        data: licencias,
        total: licencias.length,
        timestamp: new Date().toISOString(),
      }
    } catch (error) {
      console.error('Error obteniendo licencias:', error)
      return {
        success: false,
        error: 'No se pudieron cargar las licencias',
        data: [],
      }
    }
  }

  // Obtener estadísticas
  async obtenerEstadisticas(filtros = {}) {
    try {
      await this.simularDelay(500)

      const respuesta = await this.obtenerLicencias(filtros)
      const licencias = respuesta.data

      const estadisticas = {
        total: licencias.length,
        pendientes: licencias.filter((p) => p.estado === 'pendiente').length,
        revision: licencias.filter((p) => p.estado === 'revision').length,
        aprobados: licencias.filter((p) => p.estado === 'aprobado').length,
        rechazados: licencias.filter((p) => p.estado === 'rechazado').length,
        vencidos: licencias.filter((p) => p.estado === 'vencido').length,
        operacion: licencias.filter((p) => p.tipo === 'operacion').length,
        construccion: licencias.filter((p) => p.tipo === 'construccion').length,
        modificacion: licencias.filter((p) => p.tipo === 'modificacion').length,
        renovacion: licencias.filter((p) => p.tipo === 'renovacion').length,
        ampliacion: licencias.filter((p) => p.tipo === 'ampliacion').length,
        completos: licencias.filter((p) => p.documentos && p.documentos.length >= 3).length,
      }

      return {
        success: true,
        data: estadisticas,
        timestamp: new Date().toISOString(),
      }
    } catch (error) {
      console.error('Error obteniendo estadísticas:', error)
      return {
        success: false,
        error: 'No se pudieron cargar las estadísticas',
        data: {},
      }
    }
  }

  // Actualizar estado de una licencia
  async actualizarEstado(id, nuevoEstado) {
    try {
      await this.simularDelay(800)

      // Encontrar la licencia
      const licenciaIndex = this.LICENCIAS_EJEMPLO.findIndex((p) => p.id === id)

      if (licenciaIndex === -1) {
        return {
          success: false,
          error: 'Licencia no encontrada',
        }
      }

      // Actualizar estado
      this.LICENCIAS_EJEMPLO[licenciaIndex].estado = nuevoEstado
      this.LICENCIAS_EJEMPLO[licenciaIndex].fechaActualizacion = new Date().toISOString()

      // Si se aprueba, agregar fecha de aprobacion
      if (nuevoEstado === 'aprobado') {
        this.LICENCIAS_EJEMPLO[licenciaIndex].fechaAprobacion = new Date()
          .toISOString()
          .split('T')[0]
      }

      // Si se rechaza, agregar fecha de rechazo
      if (nuevoEstado === 'rechazado') {
        this.LICENCIAS_EJEMPLO[licenciaIndex].fechaRechazo = new Date().toISOString().split('T')[0]
      }

      this._guardarStorage()

      return {
        success: true,
        data: this.LICENCIAS_EJEMPLO[licenciaIndex],
        message: `Estado actualizado a: ${nuevoEstado}`,
      }
    } catch (error) {
      console.error('Error actualizando estado:', error)
      return {
        success: false,
        error: 'No se pudo actualizar el estado',
      }
    }
  }

  // Asignar licencia a analista
  async asignarAnalista(id, analistaId) {
    try {
      await this.simularDelay(800)

      const licenciaIndex = this.LICENCIAS_EJEMPLO.findIndex((p) => p.id === id)

      if (licenciaIndex === -1) {
        return {
          success: false,
          error: 'Licencia no encontrada',
        }
      }

      // Actualizar asignación
      this.LICENCIAS_EJEMPLO[licenciaIndex].analistaAsignado = analistaId
      this.LICENCIAS_EJEMPLO[licenciaIndex].estado = 'revision'
      this.LICENCIAS_EJEMPLO[licenciaIndex].fechaAsignacion = new Date().toISOString().split('T')[0]

      this._guardarStorage()

      return {
        success: true,
        data: this.LICENCIAS_EJEMPLO[licenciaIndex],
        message: `Licencia asignada al analista ${analistaId}`,
      }
    } catch (error) {
      console.error('Error asignando licencia:', error)
      return {
        success: false,
        error: 'No se pudo asignar la licencia',
      }
    }
  }

  // Generar reporte
  async generarReporte(filtros = {}) {
    try {
      await this.simularDelay(1500)

      const respuesta = await this.obtenerLicencias(filtros)
      const licencias = respuesta.data

      const reporte = {
        metadata: {
          titulo: 'Reporte de Licencias Ambientales',
          fechaGeneracion: new Date().toISOString(),
          filtrosAplicados: filtros,
          totalRegistros: licencias.length,
        },
        datos: licencias,
        resumen: await this.generarResumenReporte(licencias),
        recomendaciones: await this.generarRecomendacionesReporte(licencias),
      }

      return {
        success: true,
        data: reporte,
        message: 'Reporte generado exitosamente',
      }
    } catch (error) {
      console.error('Error generando reporte:', error)
      return {
        success: false,
        error: 'No se pudo generar el reporte',
      }
    }
  }

  // Métodos auxiliares
  async generarResumenReporte(licencias) {
    const total = licencias.length
    const aprobados = licencias.filter((p) => p.estado === 'aprobado').length
    const pendientes = licencias.filter((p) => p.estado === 'pendiente').length

    // Calcular tiempo promedio de tramitación
    const licenciasAprobadas = licencias.filter((p) => p.estado === 'aprobado' && p.fechaAprobacion)
    const tiempoPromedio =
      licenciasAprobadas.length > 0
        ? licenciasAprobadas.reduce((sum, p) => {
            const inicio = new Date(p.fechaSolicitud)
            const fin = new Date(p.fechaAprobacion)
            return sum + (fin - inicio)
          }, 0) /
          licenciasAprobadas.length /
          (1000 * 60 * 60 * 24)
        : 0

    return {
      total,
      aprobados,
      pendientes,
      tiempoPromedioTramitacion: Math.round(tiempoPromedio),
      tasaAprobacion: total > 0 ? Math.round((aprobados / total) * 100) : 0,
    }
  }

  async generarRecomendacionesReporte(licencias) {
    const recomendaciones = []

    const pendientesAltas = licencias.filter(
      (p) => p.estado === 'pendiente' && p.prioridad === 'alta',
    ).length

    if (pendientesAltas > 3) {
      recomendaciones.push('Asignar mas analistas a licencias de alta prioridad pendientes')
    }

    const resumen = await this.generarResumenReporte(licencias)
    if (resumen.tiempoPromedioTramitacion > 30) {
      recomendaciones.push('Optimizar procesos para reducir tiempos de tramitacion')
    }

    const licenciasSinDocumentacion = licencias.filter(
      (p) => !p.documentos || p.documentos.length < 2,
    ).length
    if (licenciasSinDocumentacion > 0) {
      recomendaciones.push(
        `Solicitar documentación completa para ${licenciasSinDocumentacion} licencias`,
      )
    }

    return recomendaciones.length > 0
      ? recomendaciones
      : ['Situación bajo control. Mantener estrategias actuales.']
  }

  simularDelay(ms = 800) {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  _guardarStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.LICENCIAS_EJEMPLO))
  }
}

// Crear instancia y exportar
export const licenciasService = new LicenciasService()
