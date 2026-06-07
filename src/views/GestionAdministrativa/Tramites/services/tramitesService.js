import { DATOS_INICIALES_TRAMITES } from '../constants/tramitesConstants';

const STORAGE_KEY = 'tramitesMinisterio';

const getTramites = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DATOS_INICIALES_TRAMITES));
    return DATOS_INICIALES_TRAMITES;
  } catch {
    return [];
  }
};

const saveTramites = (tramites) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tramites));
};

export const tramitesService = {
  obtenerTramites: async () => {
    try {
      const data = getTramites();
      return { success: true, data };
    } catch (err) {
      return { success: false, error: err.message };
    }
  },

  crearTramite: async (tramiteData) => {
    try {
      const tramites = getTramites();
      const nuevo = {
        ...tramiteData,
        id: tramiteData.id || `TRM-${new Date().getFullYear()}-${String(tramites.length + 1).padStart(3, '0')}`,
        fechaSolicitud: tramiteData.fechaSolicitud || new Date().toISOString().split('T')[0],
        historial: [
          {
            estado: tramiteData.estado || 'REVISION',
            fecha: new Date().toISOString(),
            usuario: 'Sistema',
            nota: 'Solicitud recibida',
          },
        ],
      };
      tramites.push(nuevo);
      saveTramites(tramites);
      return { success: true, data: nuevo };
    } catch (err) {
      return { success: false, error: err.message };
    }
  },

  actualizarTramite: async (id, datosActualizados) => {
    try {
      const tramites = getTramites();
      const idx = tramites.findIndex(t => t.id === id);
      if (idx === -1) return { success: false, error: 'Trámite no encontrado' };
      tramites[idx] = { ...tramites[idx], ...datosActualizados };
      saveTramites(tramites);
      return { success: true, data: tramites[idx] };
    } catch (err) {
      return { success: false, error: err.message };
    }
  },

  eliminarTramite: async (id) => {
    try {
      const tramites = getTramites();
      const filtrados = tramites.filter(t => t.id !== id);
      if (filtrados.length === tramites.length) return { success: false, error: 'Trámite no encontrado' };
      saveTramites(filtrados);
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  },

  cambiarEstado: async (id, nuevoEstado, usuario = 'Sistema', nota = '') => {
    try {
      const tramites = getTramites();
      const idx = tramites.findIndex(t => t.id === id);
      if (idx === -1) return { success: false, error: 'Trámite no encontrado' };

      const now = new Date().toISOString();
      const historialEntry = { estado: nuevoEstado, fecha: now, usuario, nota };

      const actualizacion = {
        estado: nuevoEstado,
        historial: [...(tramites[idx].historial || []), historialEntry],
      };

      if (nuevoEstado === 'INSPECCION') actualizacion.fechaInspeccion = now.split('T')[0];
      if (nuevoEstado === 'DOCUMENTO_GENERADO') actualizacion.fechaDocumento = now.split('T')[0];
      if (nuevoEstado === 'APROBADO') actualizacion.fechaAprobacion = now.split('T')[0];
      if (nuevoEstado === 'REVISION') actualizacion.fechaRevision = now.split('T')[0];

      tramites[idx] = { ...tramites[idx], ...actualizacion };
      saveTramites(tramites);
      return { success: true, data: tramites[idx] };
    } catch (err) {
      return { success: false, error: err.message };
    }
  },

  obtenerEstadisticas: async () => {
    try {
      const tramites = getTramites();
      const stats = {
        total: tramites.length,
        porTipo: {
          PERMISO: tramites.filter(t => t.tipo === 'PERMISO').length,
          LICENCIA: tramites.filter(t => t.tipo === 'LICENCIA').length,
        },
        porEstado: {},
        pendientes: tramites.filter(t => ['REVISION', 'INSPECCION'].includes(t.estado)).length,
        aprobados: tramites.filter(t => t.estado === 'APROBADO').length,
        rechazados: tramites.filter(t => t.estado === 'RECHAZADO').length,
      };

      tramites.forEach(t => {
        stats.porEstado[t.estado] = (stats.porEstado[t.estado] || 0) + 1;
      });

      return { success: true, data: stats };
    } catch (err) {
      return { success: false, error: err.message };
    }
  },
};
