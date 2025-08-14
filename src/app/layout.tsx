import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Estaciones de Carga',
  description: 'Gestión de estaciones de carga eléctricas',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-gray-50 text-gray-900 font-sans">
        <main className="min-h-screen px-4">{children}</main>
      </body>
    </html>
  );
}