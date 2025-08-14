'use client';
import { useState } from 'react';
import { createStation } from '@/lib/api';

export default function StationForm({ refresh }: { refresh: () => void }) {
  const [form, setForm] = useState({ name: '', location: '', max_kw: 0 });

  const handleCreate = async () => {
    if (!form.name || !form.location || form.max_kw <= 0) return alert('Completa todos los campos');
    await createStation({ ...form, is_active: true });
    setForm({ name: '', location: '', max_kw: 0 });
    refresh();
  };

  return (
    <div className="mt-6">
      <h1 className="text-lg font-semibold mb-2">Registrar nueva estación</h1>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold mb-2">Nombre estación</h3>
        <input
          className="border p-2 w-full"
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <h3 className="text-lg font-semibold mb-2">Ubicación de la estación</h3>
        <input
          className="border p-2 w-full"
          placeholder="Ubicación"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />
        <h3 className="text-lg font-semibold mb-2">Capacidad kW</h3>
        <input
          className="border p-2 w-full"
          type="number"
          placeholder="Capacidad kW"
          value={form.max_kw}
          onChange={(e) => setForm({ ...form, max_kw: parseFloat(e.target.value) })}
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={handleCreate}>
          Registrar
        </button>
      </div>
    </div>
  );
}