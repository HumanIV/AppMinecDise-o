import { useState, useEffect, useCallback } from 'react';
import { tramitesService } from '../../Tramites/services/tramitesService';
import integracionService from '../../../../services/integracionService';

const useBandejaAdministrativa = () => {
  const [tareas, setTareas] = useState([]);
  const [loading, setLoading] = useState(true);

  const cargarTareas = useCallback(async () => {
    setLoading(true);
    try {
      const tareasAgregadas = [];

      // 1. Trámites pendientes via tramitesService
      const tramitesResult = await tramitesService.obtenerTramites();
      if (tramitesResult.success && tramitesResult.data) {
        const pendientes = tramitesResult.data.filter(t =>
          ['REVISION', 'INSPECCION', 'DOCUMENTO_GENERADO'].includes(t.estado)
        );
        pendientes.forEach(t => {
          tareasAgregadas.push({
            id: `TRAMITE-${t.id}`,
            moduloOrigen: 'Tramites',
            tipo: t.tipo === 'PERMISO' ? `Permiso: ${t.subtipo}` : `Licencia: ${t.subtipo}`,
            solicitante: t.solicitante,
            cedulaRif: t.cedulaRif,
            estado: t.estado,
            estadoLabel: getEstadoTramiteLabel(t.estado),
            fecha: t.fechaSolicitud,
            tramiteId: t.id,
            tramiteData: t,
            acciones: getAccionesTramite(t.estado),
          });
        });
      }

      // 2. Solicitudes de activos pendientes (intra-module, lectura directa aceptable)
      const rawSolicitudes = localStorage.getItem('solicitudesActivos');
      if (rawSolicitudes) {
        const solicitudes = JSON.parse(rawSolicitudes);
        const pendientes = solicitudes.filter(s => s.estado === 'Pendiente');
        pendientes.forEach(s => {
          tareasAgregadas.push({
            id: `SOL-${s.id}`,
            moduloOrigen: 'SolicitudActivos',
            tipo: `Solicitud de Activo: ${s.activoNombre}`,
            solicitante: s.cuadrillaNombre || s.cuadrillaId || 'Sin cuadrilla',
            cedulaRif: s.activoCodigo || 'N/A',
            estado: s.estado,
            estadoLabel: 'Pendiente',
            fecha: s.fechaSolicitud,
            solicitudId: s.id,
            solicitudData: s,
            acciones: ['aprobar', 'rechazar', 'ver'],
          });
        });
      }

      // 3. Solicitudes RRHH pendientes via integracionService
      const rrhhResult = integracionService.obtenerSolicitudesRRHPPendientes();
      if (rrhhResult.success && rrhhResult.data) {
        rrhhResult.data.forEach(s => {
          tareasAgregadas.push({
            id: `RRHH-${s.id}`,
            moduloOrigen: 'RRHH',
            tipo: `Solicitud RRHH: ${s.tipo}`,
            solicitante: s.empleado || 'Empleado',
            cedulaRif: s.departamento || 'N/A',
            estado: s.estado,
            estadoLabel: s.estado === 'Pendiente' ? 'Pendiente' : 'En Revisión',
            fecha: s.fecha,
            solicitudRRHHId: s.id,
            solicitudRRHHData: s,
            acciones: ['aprobar_rrhh', 'rechazar_rrhh', 'revision_rrhh', 'ver'],
          });
        });
      }

      // Ordenar por fecha (más reciente primero)
      tareasAgregadas.sort((a, b) => {
        const dateA = new Date(a.fecha || 0);
        const dateB = new Date(b.fecha || 0);
        return dateB - dateA;
      });

      setTareas(tareasAgregadas);
    } catch (err) {
      console.error('Error cargando bandeja:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarTareas();
  }, [cargarTareas]);

  const refreshBandeja = useCallback(() => {
    cargarTareas();
  }, [cargarTareas]);

  const getTareasPendientes = useCallback(() => {
    return tareas.length;
  }, [tareas]);

  return {
    tareas,
    loading,
    refreshBandeja,
    getTareasPendientes,
  };
};

function getEstadoTramiteLabel(estado) {
  const labels = {
    REVISION: 'En Revisión',
    INSPECCION: 'En Inspección',
    DOCUMENTO_GENERADO: 'Doc. Generado',
    APROBADO: 'Aprobado',
    RECHAZADO: 'Rechazado',
  };
  return labels[estado] || estado;
}

function getAccionesTramite(estado) {
  switch (estado) {
    case 'REVISION':
      return ['asignar_inspector', 'ver'];
    case 'INSPECCION':
      return ['generar_pdf', 'ver'];
    case 'DOCUMENTO_GENERADO':
      return ['registrar_firma', 'ver'];
    default:
      return ['ver'];
  }
}

export default useBandejaAdministrativa;
