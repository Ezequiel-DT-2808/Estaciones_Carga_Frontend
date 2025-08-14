'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getStations, getUserRole, getUsername, isAdmin, logout } from '@/lib/api';
import StationList from '@/components/StationList';
import StationForm from '@/components/StationForm';
import Chart from '@/components/Chart';
import DataLoader from '@/components/DataLoader';

export default function DashboardPage() {
  const [stations, setStations] = useState([]);
  const [testStations, setTestStations] = useState([]);
  const [useTestData, setUseTestData] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [username, setUsername] = useState<string | null>(null);
  const router = useRouter();

  const fetchStations = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    const data = await getStations();
    setStations(data);
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = getUserRole();
    const user = getUsername();
    
    if (!token) {
      router.push('/login');
      return;
    }
    
    setUserRole(role);
    setUsername(user);
    fetchStations();
  }, [router]);


  const handleBackToRealData = () => {
    setUseTestData(false);
    setTestStations([]);
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const currentStations = useTestData ? testStations : stations;
  const isUserAdmin = userRole === 'admin';

  return (
    <div className="max-w-4xl mx-auto py-10">
      {/* Header con información del usuario */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">Panel de estaciones de carga</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm text-gray-600">
              Bienvenido, <strong>{username}</strong>
            </span>
            <span className={`text-xs px-2 py-1 rounded ${
              userRole === 'admin' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
            }`}>
              {userRole === 'admin' ? 'Administrador' : 'Cliente'}
            </span>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Cerrar sesión
        </button>
      </div>

      {/* Funcionalidades solo para admin */}
      {isUserAdmin && (
        <>
          <DataLoader refresh={fetchStations} />
        </>
      )}
      
      {/* Mensaje para clientes */}
      {!isUserAdmin && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded">
          <div className="flex items-center gap-2">
            <span className="text-blue-800">
              <strong>Vista de Cliente:</strong> Puedes visualizar el listado de estaciones de carga
            </span>
          </div>
        </div>
      )}
      
      {useTestData && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
          <div className="flex justify-between items-center">
            <span className="text-yellow-800">
              Mostrando {testStations.length} estaciones de prueba (Virtual Scrolling activo)
            </span>
            {isUserAdmin && (
              <button
                onClick={handleBackToRealData}
                className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600"
              >
                Volver a datos reales
              </button>
            )}
          </div>
        </div>
      )}
      
      {/* Lista de estaciones (visible para todos) */}
      <StationList 
        stations={currentStations} 
        refresh={useTestData ? () => {} : fetchStations}
        isReadOnly={!isUserAdmin}
      />
      
      {/* Funcionalidades solo para admin */}
      {!useTestData && isUserAdmin && (
        <>
          <StationForm refresh={fetchStations} />
          <Chart stations={stations} />
        </>
      )}
    </div>
  );
}