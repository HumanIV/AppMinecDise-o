import { useState, useEffect, useCallback, useRef } from 'react'
import { permisosService } from '../services/permisosService'

const useGestionPermisos = (filtros = {}) => {
  const [permisos, setPermisos] = useState([])
  const [estadisticas, setEstadisticas] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const mountedRef = useRef(true)

  useEffect(() => {
    return () => {
      mountedRef.current = false
    }
  }, [])

  const cargarPermisos = useCallback(async () => {
    if (!mountedRef.current) return
    setLoading(true)
    try {
      const respuesta = await permisosService.obtenerPermisos(filtros)
      if (respuesta.success && mountedRef.current) {
        setPermisos(respuesta.data)
        const statsResp = await permisosService.obtenerEstadisticas(filtros)
        if (statsResp.success) {
          setEstadisticas(statsResp.data)
        }
        setError(null)
      } else if (mountedRef.current) {
        setError(new Error(respuesta.error || 'Error al cargar los permisos'))
      }
    } catch (err) {
      if (mountedRef.current) {
        setError(new Error('Error al cargar los permisos'))
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false)
      }
    }
  }, [filtros])

  useEffect(() => {
    cargarPermisos()
  }, [cargarPermisos])

  const actualizarEstadoPermiso = useCallback(async (id, nuevoEstado) => {
    try {
      const resultado = await permisosService.actualizarEstado(id, nuevoEstado)
      if (resultado.success) {
        await cargarPermisos()
      }
      return resultado.success
    } catch (err) {
      console.error('Error actualizando estado:', err)
      return false
    }
  }, [cargarPermisos])

  const asignarRevisor = useCallback(async (id, revisorId) => {
    try {
      const resultado = await permisosService.asignarRevisor(id, revisorId)
      if (resultado.success) {
        await cargarPermisos()
      }
      return resultado.success
    } catch (err) {
      console.error('Error asignando revisor:', err)
      return false
    }
  }, [cargarPermisos])

  const exportarReporte = useCallback(
    async (filtrosExport) => {
      try {
        const reporteResp = await permisosService.generarReporte(filtrosExport)
        if (!reporteResp.success) return false

        const reporte = {
          metadata: reporteResp.data.metadata,
          datos: permisos,
          estadisticas,
          resumen: reporteResp.data.resumen,
        }

        const dataStr = JSON.stringify(reporte, null, 2)
        const dataUri =
          'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr)
        const linkElement = document.createElement('a')
        linkElement.setAttribute('href', dataUri)
        linkElement.setAttribute(
          'download',
          'reporte-permisos-' + new Date().toISOString().split('T')[0] + '.json',
        )
        linkElement.click()
        return true
      } catch (err) {
        console.error('Error exportando reporte:', err)
        return false
      }
    },
    [permisos, estadisticas],
  )

  return {
    permisos,
    estadisticas,
    loading,
    error,
    actualizarEstadoPermiso,
    asignarRevisor,
    exportarReporte,
    refreshData: cargarPermisos,
  }
}

export default useGestionPermisos
