'use client';
import { useState } from 'react';

type Station = {
  id: number;
  name: string;
  location: string;
  max_kw: number;
  is_active: boolean;
};

const OPERATORS = ['Tesla', 'Iberdrola', 'Endesa X', 'EDP', 'Repsol'];
const CITIES = ['Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Bilbao', 'Zaragoza', 'Málaga', 'Murcia', 'Palma', 'Las Palmas'];
const POWERS = [40, 50, 60, 75, 80, 90, 100, 120, 150];

export default function TestDataGenerator({ 
  onDataGenerated 
}: { 
  onDataGenerated: (stations: Station[]) => void 
}) {
  const [isGenerating, setIsGenerating] = useState(false);

  const generateTestData = (count: number) => {
    setIsGenerating(true);
    
    const stations: Station[] = [];
    
    for (let i = 1; i <= count; i++) {
      const operator = OPERATORS[Math.floor(Math.random() * OPERATORS.length)];
      const city = CITIES[Math.floor(Math.random() * CITIES.length)];
      const power = POWERS[Math.floor(Math.random() * POWERS.length)];
      
      stations.push({
        id: i,
        name: `${operator} ${city} ${i}`,
        location: `${city} - Calle ${i}`,
        max_kw: power,
        is_active: Math.random() > 0.3 // 70% activas
      });
    }
    
    setTimeout(() => {
      onDataGenerated(stations);
      setIsGenerating(false);
    }, 100);
  };

  return (
    <div className="mb-4 p-4 border rounded">
      <h4 className="font-medium mb-2">🧪 Generador de datos de prueba (Virtual Scrolling)</h4>
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => generateTestData(100)}
          disabled={isGenerating}
          className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 disabled:opacity-50"
        >
          100 estaciones
        </button>
        <button
          onClick={() => generateTestData(500)}
          disabled={isGenerating}
          className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 disabled:opacity-50"
        >
          500 estaciones
        </button>
        <button
          onClick={() => generateTestData(1000)}
          disabled={isGenerating}
          className="bg-blue-700 text-white px-3 py-1 rounded text-sm hover:bg-blue-800 disabled:opacity-50"
        >
          1,000 estaciones
        </button>
        <button
          onClick={() => generateTestData(5000)}
          disabled={isGenerating}
          className="bg-blue-800 text-white px-3 py-1 rounded text-sm hover:bg-blue-900 disabled:opacity-50"
        >
          5,000 estaciones
        </button>
      </div>
      {isGenerating && (
        <div className="text-sm text-blue-600 mt-2">
          ⏳ Generando datos de prueba...
        </div>
      )}
      <div className="text-xs text-gray-600 mt-2">
        💡 Genera listas grandes para probar el rendimiento del virtual scrolling
      </div>
    </div>
  );
}