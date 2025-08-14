'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { login } from '@/lib/api';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username || !password) {
      alert('Por favor ingresa usuario y contraseña');
      return;
    }
    
    try {
      console.log('🔑 Intentando login con:', { username, password });
      await login(username, password);
      console.log('✅ Redirigiendo al dashboard');
      router.push('/dashboard');
    } catch (error: any) {
      console.error('❌ Error en login:', error);
      const errorMessage = error.response?.data?.detail || 'Error de conexión. Verifica que el backend esté corriendo en el puerto 9010';
      alert(`Error: ${errorMessage}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 space-y-4">
      <Image src="/icon S2G.ico" alt="Logo" className="mx-auto mb-4" width={96} height={96} />
      <h2 className="text-xl font-bold">Iniciar sesión</h2>
      <div className="text-sm text-gray-600 bg-gray-100 p-3 rounded">
        <strong>Credenciales disponibles:</strong><br/>
        <div className="mt-2 space-y-1">
          <div className="bg-blue-50 p-2 rounded">
            <strong>Administrador:</strong> admin / admin123<br/>
            <span className="text-xs text-blue-600">Acceso completo a todos los módulos</span>
          </div>
          <div className="bg-green-50 p-2 rounded">
            <strong>Cliente:</strong> cliente / cliente123<br/>
            <span className="text-xs text-green-600">Solo visualización de estaciones</span>
          </div>
        </div>
      </div>
      <input className="border p-2 w-full" placeholder="Usuario" value={username} onChange={e => setUsername(e.target.value)} />
      <input className="border p-2 w-full" type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} />
      <button className="bg-blue-500 text-white px-4 py-2 rounded" type="submit">Entrar</button>
    </form>
  );
}
