# Frontend - Sistema de Gestión de Estaciones de Carga

## Descripción
Aplicación web moderna desarrollada con Next.js y React para la gestión visual de estaciones de carga de vehículos eléctricos. Incluye autenticación, dashboard interactivo, gráficos dinámicos y gestión completa de estaciones.

## 🛠️ Tecnologías Utilizadas
- **Next.js 13+** - Framework React con App Router
- **React 18** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático para JavaScript
- **Tailwind CSS** - Framework de CSS utilitario
- **Chart.js** - Biblioteca de gráficos interactivos
- **Axios** - Cliente HTTP para API calls
- **React Hooks** - Gestión de estado moderno

## Estructura del Proyecto
```
frontend/
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   └── page.tsx      # Dashboard principal
│   │   ├── login/
│   │   │   └── page.tsx      # Página de login
│   │   ├── layout.tsx        # Layout principal
│   │   ├── page.tsx          # Página de inicio
│   │   └── globals.css       # Estilos globales
│   ├── components/
│   │   ├── Chart.tsx         # Gráfico interactivo
│   │   ├── StationForm.tsx   # Formulario de estaciones
│   │   ├── StationList.tsx   # Lista de estaciones
│   │   └── DataLoader.tsx    # Carga de datos CSV
│   └── lib/
│       └── api.ts            # Cliente API
├── public/
│   └── icon S2G.ico         # Logo de la aplicación
├── package.json             # Dependencias y scripts
├── tailwind.config.js       # Configuración Tailwind
├── tsconfig.json           # Configuración TypeScript
├── next.config.ts          # Configuración Next.js
└── README.md               # Esta documentación
```

## Instalación y Configuración

### Prerrequisitos
- Node.js 18 o superior
- npm o yarn
- Backend ejecutándose en puerto 9010

### 1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd estaciones_de_carga/frontend
```

### 2. Instalar dependencias
```bash
# Con npm
npm install

# Con yarn
yarn install
```

### 3. Configurar variables de entorno (opcional)
```bash
# Crear archivo .env.local
echo "NEXT_PUBLIC_API_URL=http://localhost:9010" > .env.local
```

## Ejecución

### Desarrollo local
```bash
# Ejecutar servidor de desarrollo
npm run dev

# O con yarn
yarn dev
```

La aplicación estará disponible en: http://localhost:3000

### Producción
```bash
# Construir para producción
npm run build

# Ejecutar versión de producción
npm start
```

### Con Docker
```bash
# Construir imagen
docker build -t estaciones-frontend .

# Ejecutar contenedor
docker run -p 3000:3000 estaciones-frontend
```

## Autenticación

### Credenciales de Acceso
- **Usuario**: `admin`
- **Contraseña**: `admin123`

### Flujo de Autenticación
1. Acceder a http://localhost:3000/login
2. Ingresar credenciales (mostradas en pantalla)
3. El sistema genera un token JWT
4. Redirección automática al dashboard
5. Token almacenado en localStorage

## Funcionalidades de la Interfaz

### Página de Login (`/login`)
- **Formulario de autenticación** con validación
- **Credenciales visibles** para facilitar el acceso
- **Manejo de errores** con mensajes descriptivos
- **Redirección automática** tras login exitoso

### Dashboard Principal (`/dashboard`)
- **Vista general** de todas las estaciones
- **Estadísticas en tiempo real**
- **Gestión completa** de estaciones
- **Gráficos interactivos** con filtros

## Componentes Principales

### 1. StationList - Lista de Estaciones
**Ubicación**: `src/components/StationList.tsx`

**Funcionalidades**:
- Muestra todas las estaciones en formato lista
- Información completa: nombre, ubicación, capacidad, estado
- Botón para cambiar estado (activo/inactivo)
- Indicadores visuales por color (verde=activo, rojo=inactivo)
- Actualización en tiempo real

### 2. StationForm - Formulario de Registro
**Ubicación**: `src/components/StationForm.tsx`

**Funcionalidades**:
- Formulario para crear nuevas estaciones
- Campos: nombre, ubicación, capacidad en kW
- Validación de campos obligatorios
- Actualización automática de la lista tras crear

### 3. Chart - Gráfico Interactivo
**Ubicación**: `src/components/Chart.tsx`

**Funcionalidades**:
- Gráfico de barras con Chart.js
- **Filtros interactivos**:
  - Estado (todos/activas/inactivas)
  - Capacidad mínima (kW)
  - Capacidad máxima (kW)
- **Solicitudes al backend** por cada cambio de filtro
- Colores dinámicos según estado
- Botones "Aplicar" y "Limpiar" filtros

### 4. DataLoader - Gestión de Datos
**Ubicación**: `src/components/DataLoader.tsx`

**Funcionalidades**:
- Botón para cargar datos desde CSV
- Botón para forzar recarga de datos
- Visualización de estadísticas
- Manejo de estados de carga

## Experiencia de Usuario (UX)

### Flujo Principal del Usuario
```
1. Acceso → Login con credenciales visibles
2. Dashboard → Vista general con estadísticas
3. Visualización → Gráficos interactivos con filtros
4. Gestión → CRUD de estaciones intuitivo
5. Datos → Carga automática desde CSV
```

### Características UX
- **Interfaz intuitiva** con Tailwind CSS
- **Feedback visual** inmediato en todas las acciones
- **Responsive design** para diferentes dispositivos
- **Loading states** durante operaciones
- **Mensajes de error** descriptivos
- **Navegación fluida** sin recargas de página

## Integración con Datos

### Conexión con Backend
- **Base URL**: http://localhost:9010 (configurable)
- **Autenticación**: JWT Bearer tokens
- **Formato**: JSON para todas las comunicaciones
- **Error handling**: Manejo robusto de errores de red

### Origen de los Datos Visualizados
Los datos mostrados en la interfaz provienen del backend que carga información desde:

**Archivo fuente**: `backend/data/charging_stations.csv`

**Contenido del dataset**:
- **20 estaciones reales** de España
- **5 operadores principales**: Tesla, Iberdrola, Endesa X, EDP, Repsol
- **Ubicaciones**: Madrid, Barcelona, Sevilla, Valencia, Bilbao, etc.
- **Capacidades**: Rango de 40-150 kW
- **Estados**: Activo/Inactivo (simulado)

### Visualización de Datos
1. **Lista tabular** - Información detallada de cada estación
2. **Gráfico de barras** - Capacidad por estación con filtros
3. **Estadísticas** - Totales, activas, inactivas
4. **Indicadores visuales** - Colores por estado

## Configuración Avanzada

### Variables de Entorno
```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:9010
```

### Configuración de API
```typescript
// src/lib/api.ts
const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:9010',
});
```

### Personalización de Estilos
```css
/* src/app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Estilos personalizados aquí */
```

## Testing y Debugging

### Verificar Funcionamiento
1. **Abrir consola del navegador** (F12)
2. **Verificar logs** de autenticación y API calls
3. **Probar flujo completo**:
   ```
   Login → Dashboard → Crear estación → Filtrar gráfico
   ```

### Debugging Común
```javascript
// Los logs aparecen en la consola del navegador
console.log('Enviando credenciales:', { username, password: '***' });
console.log('URL del API:', API.defaults.baseURL);
console.log('Login exitoso, token recibido');
```

## Troubleshooting

### Problemas Comunes

1. **Error de conexión con backend**
   ```bash
   # Verificar que el backend está corriendo
   curl http://localhost:9010/test-auth
   ```

2. **Credenciales no funcionan**
   - Verificar que el backend está en puerto 9010
   - Usar exactamente: admin/admin123
   - Revisar logs en consola del navegador

3. **Gráficos no se muestran**
   ```bash
   # Reinstalar dependencias
   npm install --force
   ```

4. **Estilos no se aplican**
   ```bash
   # Limpiar caché de Next.js
   rm -rf .next
   npm run dev
   ```

## 📱 Responsive Design

### Breakpoints Soportados
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

### Características Responsive
- Grid adaptativo para diferentes pantallas
- Formularios optimizados para móvil
- Gráficos escalables
- Navegación touch-friendly

## Personalización Visual

### Colores del Sistema
```css
/* Estados de estaciones */
.active { color: #22c55e; }    /* Verde - Activo */
.inactive { color: #ef4444; }  /* Rojo - Inactivo */

/* Botones principales */
.btn-primary { background: #3b82f6; }  /* Azul */
.btn-success { background: #22c55e; }  /* Verde */
.btn-danger { background: #ef4444; }   /* Rojo */
```

### Iconografía
- Logo personalizado: `public/icon S2G.ico`
- Iconos de estado visual en la interfaz
- Emojis para mejor UX en mensajes

## Recursos y Referencias

### Documentación Técnica
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Chart.js](https://www.chartjs.org/docs/)

### APIs Utilizadas
- Backend API: http://localhost:9010/docs (Swagger)
- Endpoints principales: `/token`, `/stations/`, `/stats`

## Despliegue

### Preparación para Producción
```bash
# Optimizar para producción
npm run build

# Verificar build
npm run start
```

### Variables de Entorno Producción
```bash
NEXT_PUBLIC_API_URL=https://tu-backend-api.com
```