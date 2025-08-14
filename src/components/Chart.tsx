'use client';
import { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { getFilteredStations } from '@/lib/api';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type Station = {
  id: number;
  name: string;
  location: string;
  max_kw: number;
  is_active: boolean;
};

export default function Chart({ stations }: { stations: Station[] }) {
  const [filteredData, setFilteredData] = useState<Station[]>(stations);
  const [filters, setFilters] = useState({
    status: 'all',
    minKw: '',
    maxKw: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFilteredData(stations);
  }, [stations]);

  const applyFilters = async () => {
    setLoading(true);
    try {
      const filterParams: any = {};
      
      if (filters.status !== 'all') {
        filterParams.status = filters.status;
      }
      if (filters.minKw) {
        filterParams.min_kw = parseFloat(filters.minKw);
      }
      if (filters.maxKw) {
        filterParams.max_kw = parseFloat(filters.maxKw);
      }
      
      const data = await getFilteredStations(filterParams);
      setFilteredData(data);
    } catch (error) {
      console.error('Error aplicando filtros:', error);
    }
    setLoading(false);
  };

  const resetFilters = () => {
    setFilters({ status: 'all', minKw: '', maxKw: '' });
    setFilteredData(stations);
  };

  const data = {
    labels: filteredData.map((s) => s.name.split(' ').slice(0, 2).join(' ')),
    datasets: [
      {
        label: 'Capacidad máxima (kW)',
        data: filteredData.map((s) => s.max_kw),
        backgroundColor: filteredData.map((s) => 
          s.is_active ? 'rgba(34, 197, 94, 0.8)' : 'rgba(239, 68, 68, 0.8)'
        ),
        borderColor: filteredData.map((s) => 
          s.is_active ? 'rgb(34, 197, 94)' : 'rgb(239, 68, 68)'
        ),
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: `Capacidad de estaciones (${filteredData.length} estaciones)`,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Capacidad (kW)'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Estaciones'
        }
      }
    },
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-4">Gráfica interactiva con filtros</h3>
      
      {/* Filtros */}
      <div className="mb-4 p-4 border rounded">
        <h4 className="font-medium mb-2">Filtros:</h4>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
          <select
            className="border p-2 rounded"
            value={filters.status}
            onChange={(e) => setFilters({...filters, status: e.target.value})}
          >
            <option value="all">Todos los estados</option>
            <option value="active">Solo activas</option>
            <option value="inactive">Solo inactivas</option>
          </select>
          
          <input
            className="border p-2 rounded"
            type="number"
            placeholder="kW mínimo"
            value={filters.minKw}
            onChange={(e) => setFilters({...filters, minKw: e.target.value})}
          />
          
          <input
            className="border p-2 rounded"
            type="number"
            placeholder="kW máximo"
            value={filters.maxKw}
            onChange={(e) => setFilters({...filters, maxKw: e.target.value})}
          />
          
          <div className="flex gap-2">
            <button
              className="bg-blue-500 text-white px-3 py-2 rounded text-sm"
              onClick={applyFilters}
              disabled={loading}
            >
              {loading ? 'Filtrando...' : 'Aplicar'}
            </button>
            <button
              className="bg-gray-500 text-white px-3 py-2 rounded text-sm"
              onClick={resetFilters}
            >
              Limpiar
            </button>
          </div>
        </div>
      </div>
      
      {/* Gráfico */}
      <div className="h-96">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
