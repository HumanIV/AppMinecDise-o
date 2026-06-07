import { useState, useEffect, useCallback, useRef } from 'react'
import { licenciasService } from '../services/licenciasService'

const useGestionLicencias = (filtros = {}) => {
  const [licencias, setLicencias] = useState([])
  const [estadisticas, setEstadisticas] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const mountedRef = useRef(true)

  useEffect(() => {
    return () => {
      mountedRef.current = false
    }
  }, [])

  const cargarLicencias = useCallback(async () => {
    if (!mountedRef.current) return

    setLoading(true)

    try {
      // Cargar licencias del servicio
      const respuesta = await licenciasService.obtenerLicencias(filtros)

      if (!respuesta.success) {
        throw new Error(respuesta.error)
      }

      // Cargar estadísticas
      const respuestaStats = await licenciasService.obtenerEstadisticas(filtros)

      if (mountedRef.current) {
        setLicencias(respuesta.data)
        setEstadisticas(respuestaStats.data)
        setError(null)
      }
    } catch (err) {
      if (mountedRef.current) {
        setError(new Error(err.message || 'Error al cargar las licencias'))
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false)
      }
    }
  }, [filtros])

  const actualizarEstadoLicencia = useCallback(async (id, nuevoEstado) => {
    try {
      const respuesta = await licenciasService.actualizarEstado(id, nuevoEstado)

      if (!respuesta.success) {
        throw new Error(respuesta.error)
      }

      let estadoAnterior = null

      setLicencias((prev) =>
        prev.map((p) => {
          if (p.id === id) {
            estadoAnterior = p.estado
            return { ...p, estado: nuevoEstado }
          }
          return p
        }),
      )

      if (estadoAnterior && estadoAnterior !== nuevoEstado) {
        setEstadisticas((prev) => ({
          ...prev,
          [estadoAnterior]: Math.max((prev[estadoAnterior] || 0) - 1, 0),
          [nuevoEstado]: (prev[nuevoEstado] || 0) + 1,
        }))
      }

      return true
    } catch (err) {
      console.error('Error actualizando estado:', err)
      return false
    }
  }, [])

  const asignarAnalista = useCallback(async (id, analistaId) => {
    try {
      const respuesta = await licenciasService.asignarAnalista(id, analistaId)

      if (!respuesta.success) {
        throw new Error(respuesta.error)
      }

      // Actualizar lista local
      setLicencias((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
                ...p,
                analistaAsignado: analistaId,
                estado: 'revision',
              }
            : p,
        ),
      )

      return true
    } catch (err) {
      console.error('Error asignando analista:', err)
      return false
    }
  }, [])

  const exportarReporte = useCallback(async (filtrosExport) => {
    try {
      const respuesta = await licenciasService.generarReporte(filtrosExport)

      if (!respuesta.success) {
        throw new Error(respuesta.error)
      }

      // Crear archivo JSON para descargar
      const dataStr = JSON.stringify(respuesta.data, null, 2)
      const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr)

      const linkElement = document.createElement('a')
      linkElement.setAttribute('href', dataUri)
      linkElement.setAttribute(
        'download',
        `reporte-licencias-${new Date().toISOString().split('T')[0]}.json`,
      )
      linkElement.click()

      return true
    } catch (err) {
      console.error('Error exportando reporte:', err)
      return false
    }
  }, [])

  useEffect(() => {
    cargarLicencias()
  }, [cargarLicencias])

  return {
    licencias,
    estadisticas,
    loading,
    error,
    actualizarEstadoLicencia,
    asignarAnalista,
    exportarReporte,
    refreshData: cargarLicencias,
  }
}

export default useGestionLicencias
