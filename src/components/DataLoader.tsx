'use client';
import { useState } from 'react';
import { loadInitialData, getStats, forceLoadData } from '@/lib/api';

export default function DataLoader({ refresh }: { refresh: () => void }) {
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<{
    total_stations: number;
    active_stations: number;
    inactive_stations: number;
  } | null>(null);

  const handleLoadData = async () => {
    setLoading(true);
    try {
      const result = await loadInitialData();
      alert(result.message);
      refresh();
    } catch {
      alert('Error cargando datos');
    }
    setLoading(false);
  };

  const handleGetStats = async () => {
    try {
      const data = await getStats();
      setStats(data);
    } catch {
      alert('Error obteniendo estadísticas');
    }
  };

  const handleForceLoad = async () => {
    setLoading(true);
    try {
      const result = await forceLoadData();
      alert(result.message);
      refresh();
    } catch {
      alert('Error forzando carga de datos');
    }
    setLoading(false);
  };

  return (
    <div className="mt-6 p-4 border rounded">
      <h3 className="text-lg font-semibold mb-2">Gestión de datos públicos</h3>
      <div className="space-y-2">
        <button
          className="bg-green-500 text-white px-4 py-2 rounded mr-2"
          onClick={handleLoadData}
          disabled={loading}
        >
          {loading ? 'Cargando...' : 'Cargar datos CSV'}
        </button>
        <button
          className="bg-red-500 text-white px-4 py-2 rounded mr-2"
          onClick={handleForceLoad}
          disabled={loading}
        >
          {loading ? 'Cargando...' : 'Forzar recarga'}
        </button>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={handleGetStats}
        >
          Ver estadísticas
        </button>
      </div>
      
      {stats && (
        <div className="mt-4 p-3 rounded">
          <h4 className="font-semibold">Estadísticas:</h4>
          <p>Total de estaciones: {stats.total_stations}</p>
          <p>Estaciones activas: {stats.active_stations}</p>
          <p>Estaciones inactivas: {stats.inactive_stations}</p>
        </div>
      )}
    </div>
  );
}