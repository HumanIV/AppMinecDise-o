import { useState, useEffect, useCallback } from 'react';
import { filtrarDenuncias, calcularEstadisticas, generarIdDenuncia } from '../../denuncias/utils/denunciasUtils';

const SOLICITANTE_ID = 'CIUDADANO-001';
const STORAGE_KEY = 'denunciasCiudadano';

const cargarDenunciasStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const guardarDenunciasStorage = (denuncias) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(denuncias));
};

const useMisDenuncias = () => {
  const [denuncias, setDenuncias] = useState([]);
  const [filteredDenuncias, setFilteredDenuncias] = useState([]);
  const [stats, setStats] = useState({ total: 0, pendientes: 0, investigando: 0, resueltas: 0 });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('todas');

  const cargarDenuncias = useCallback(async () => {
    setLoading(true);
    try {
      const todas = cargarDenunciasStorage();
      const mias = todas.filter(d => d.solicitanteId === SOLICITANTE_ID);
      const filtered = filtrarDenuncias(mias, filter);
      const statsCalculadas = calcularEstadisticas(mias);

      setDenuncias(mias);
      setFilteredDenuncias(filtered);
      setStats(statsCalculadas);
    } catch (error) {
      console.error('Error cargando denuncias:', error);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  const agregarDenuncia = useCallback((nuevaDenuncia) => {
    const todas = cargarDenunciasStorage();
    const nuevaId = generarIdDenuncia(todas.length);

    const denunciaCompleta = {
      ...nuevaDenuncia,
      id: nuevaId,
      solicitanteId: SOLICITANTE_ID,
      fecha: new Date().toISOString().split('T')[0],
      estado: 'pendiente',
      evidencia: nuevaDenuncia.evidencia ? nuevaDenuncia.evidencia.map(f => f.name || f) : [],
    };

    const nuevasDenuncias = [denunciaCompleta, ...todas];
    guardarDenunciasStorage(nuevasDenuncias);

    const mias = nuevasDenuncias.filter(d => d.solicitanteId === SOLICITANTE_ID);
    const nuevasStats = calcularEstadisticas(mias);
    const nuevasFiltradas = filtrarDenuncias(mias, filter);

    setDenuncias(mias);
    setFilteredDenuncias(nuevasFiltradas);
    setStats(nuevasStats);

    return { id: nuevaId, denuncia: denunciaCompleta };
  }, [filter]);

  const eliminarDenuncia = useCallback(async (id) => {
    try {
      const todas = cargarDenunciasStorage();
      const nuevasDenuncias = todas.filter(d => d.id !== id);
      guardarDenunciasStorage(nuevasDenuncias);

      const mias = nuevasDenuncias.filter(d => d.solicitanteId === SOLICITANTE_ID);
      const nuevasStats = calcularEstadisticas(mias);
      const nuevasFiltradas = filtrarDenuncias(mias, filter);

      setDenuncias(mias);
      setFilteredDenuncias(nuevasFiltradas);
      setStats(nuevasStats);

      return true;
    } catch (error) {
      console.error('Error eliminando denuncia:', error);
      return false;
    }
  }, [filter]);

  useEffect(() => {
    cargarDenuncias();
  }, [cargarDenuncias]);

  return {
    denuncias,
    filteredDenuncias,
    stats,
    loading,
    filter,
    setFilter,
    agregarDenuncia,
    eliminarDenuncia,
    recargar: cargarDenuncias,
  };
};

export default useMisDenuncias;
