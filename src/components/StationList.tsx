'use client';
import { useState, useEffect, useRef, useMemo } from 'react';
import { updateStation } from '@/lib/api';
import Image from 'next/image';

type Station = {
  id: number;
  name: string;
  location: string;
  max_kw: number;
  is_active: boolean;
};

const ITEM_HEIGHT = 80; // Altura fija por item en px
const CONTAINER_HEIGHT = 400; // Altura del contenedor visible
const BUFFER_SIZE = 5; // Items extra para suavizar scroll

export default function StationList({
  stations,
  refresh,
  isReadOnly = false,
}: {
  stations: Station[];
  refresh: () => void;
  isReadOnly?: boolean;
}) {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleStatus = async (id: number, current: boolean) => {
    await updateStation(id, !current);
    refresh();
  };

  // Calcular qué items mostrar basado en scroll
  const visibleRange = useMemo(() => {
    const visibleCount = Math.ceil(CONTAINER_HEIGHT / ITEM_HEIGHT);
    const startIndex = Math.max(0, Math.floor(scrollTop / ITEM_HEIGHT) - BUFFER_SIZE);
    const endIndex = Math.min(stations.length, startIndex + visibleCount + BUFFER_SIZE * 2);

    return { startIndex, endIndex, visibleCount };
  }, [scrollTop, stations.length]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  // Items visibles
  const visibleItems = stations.slice(visibleRange.startIndex, visibleRange.endIndex);

  // Altura total del contenido virtual
  const totalHeight = stations.length * ITEM_HEIGHT;

  // Offset para posicionar correctamente los items visibles
  const offsetY = visibleRange.startIndex * ITEM_HEIGHT;

  // Componente de item individual
  const StationItem = ({ station, index }: { station: Station; index: number }) => (
    <div
      key={station.id}
      className="border p-3 rounded flex justify-between items-center"
      style={{
        position: 'absolute',
        top: (visibleRange.startIndex + index) * ITEM_HEIGHT,
        left: 0,
        right: 0,
        height: ITEM_HEIGHT - 8, // -8 para margin
        margin: '4px 0'
      }}
    >
      <div className="flex-1">
        <strong>{station.name}</strong> — {station.location} — {station.max_kw} kW —{' '}
        <span className={station.is_active ? 'text-green-600' : 'text-red-600'}>
          {station.is_active ? 'Activo' : 'Inactivo'}
        </span>
      </div>
      {!isReadOnly && (
        <button
          className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 flex-shrink-0"
          onClick={() => toggleStatus(station.id, station.is_active)}
        >
          Cambiar estado
        </button>
      )}
      {isReadOnly && (
        <span className="text-xs text-gray-500 flex-shrink-0 px-3 py-1">
          <Image src="/icon S2G.ico" alt="Logo" className="mx-auto mb-4" width={20} height={50} />
        </span>
      )}
    </div>
  );

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-2">
        Listado de estaciones ({stations.length} total)
      </h3>

      {stations.length === 0 ? (
        <div className="text-gray-500 text-center py-8">
          No hay estaciones para mostrar
        </div>
      ) : (
        <div
          ref={containerRef}
          className="border rounded-lg overflow-auto"
          style={{ height: Math.min(CONTAINER_HEIGHT, totalHeight + 16) }}
          onScroll={handleScroll}
        >
          <div
            className="relative"
            style={{ height: totalHeight }}
          >
            {visibleItems.map((station, index) => (
              <StationItem
                key={station.id}
                station={station}
                index={index}
              />
            ))}
          </div>
        </div>
      )}

      {stations.length > 10 && (
        <div className="text-sm  mt-2">
          Lista virtualizada - Solo se renderizan {visibleRange.endIndex - visibleRange.startIndex} de {stations.length} items
        </div>
      )}
    </div>
  );
}
