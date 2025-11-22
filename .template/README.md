# 📁 Template de Estructura Sugerida

Esta carpeta contiene ejemplos y guías para ayudarte a estructurar tu proyecto de forma profesional.

## 🏗️ Estructura Recomendada

Cuando crees tu proyecto con `npm create vite@latest`, te sugerimos organizarlo así:

```
tu.email@dominio.com/
├── package.json
├── vite.config.js
├── index.html
├── README.md                    ← Documenta TU proyecto
│
├── src/
│   ├── main.jsx                 ← Entry point
│   ├── App.jsx                  ← Componente raíz
│   │
│   ├── components/              ← Componentes reutilizables
│   │   ├── Button/
│   │   │   ├── Button.jsx
│   │   │   └── Button.module.css
│   │   ├── Card/
│   │   │   ├── Card.jsx
│   │   │   └── Card.module.css
│   │   ├── Navbar/
│   │   └── Footer/
│   │
│   ├── pages/                   ← Vistas/Páginas (si usas routing)
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   └── NotFound.jsx
│   │
│   ├── services/                ← Llamadas a APIs
│   │   ├── api.js               ← Configuración base de fetch/axios
│   │   └── weatherService.js    ← Funciones específicas por API
│   │
│   ├── hooks/                   ← Custom hooks
│   │   ├── useFetch.js
│   │   └── useLocalStorage.js
│   │
│   ├── context/                 ← Context API (si lo usas)
│   │   └── AppContext.jsx
│   │
│   ├── utils/                   ← Funciones helper
│   │   ├── formatters.js
│   │   └── validators.js
│   │
│   ├── constants/               ← Constantes y configuración
│   │   └── config.js
│   │
│   ├── styles/                  ← Estilos globales
│   │   ├── global.css
│   │   ├── variables.css
│   │   └── reset.css
│   │
│   └── assets/                  ← Imágenes, íconos
│       ├── images/
│       └── icons/
│
└── public/                      ← Assets estáticos
    ├── favicon.ico
    └── logo.svg
```

## 🎯 Principios de Organización

### 1. Componentes
- **Un componente = Una carpeta** (para componentes complejos)
- Incluye el `.jsx` y su `.css`/`.module.css` juntos
- Nombres en PascalCase: `Button.jsx`, `UserCard.jsx`

### 2. Services
- Toda lógica de API debe estar aquí, NO en componentes
- Facilita testing y reutilización
- Maneja errores de red centralizadamente

**Ejemplo:**
```javascript
// services/weatherService.js
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export async function getWeatherByCity(city) {
  const response = await fetch(
    `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
  );

  if (!response.ok) {
    throw new Error('City not found');
  }

  return response.json();
}
```

### 3. Custom Hooks
- Extrae lógica reutilizable
- Nombres empiezan con `use`: `useFetch`, `useAuth`

**Ejemplo:**
```javascript
// hooks/useFetch.js
import { useState, useEffect } from 'react';

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
}
```

### 4. Variables de Entorno
Crea un archivo `.env` en la raíz (NO lo subas a Git):

```env
VITE_WEATHER_API_KEY=tu-api-key-aqui
VITE_API_BASE_URL=https://api.example.com
```

Úsalo así:
```javascript
const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
```

## 📝 Ejemplo de README.md para tu proyecto

Copia esta plantilla y adáptala:

```markdown
# 🌦️ Weather Explorer

Una aplicación para explorar el clima mundial con pronósticos detallados y mapas interactivos.

## 🚀 Demo
[https://weather-explorer.vercel.app](https://weather-explorer.vercel.app)

## 📸 Screenshot
![App Screenshot](./screenshot.png)

## 🛠️ Tecnologías
- **React 18** - Librería de UI
- **Vite** - Build tool
- **OpenWeatherMap API** - Datos meteorológicos
- **SASS** - Estilos
- **React Router** - Navegación

## ✨ Características
- 🔍 Búsqueda de ciudades en tiempo real
- 📊 Pronóstico de 5 días
- 🌡️ Temperaturas en Celsius/Fahrenheit
- 📍 Detección de ubicación actual
- ⭐ Favoritos con LocalStorage
- 📱 Diseño 100% responsive

## 🏗️ Instalación

\`\`\`bash
# Instalar dependencias
npm install

# Crear archivo .env y añadir tu API key
echo "VITE_WEATHER_API_KEY=tu-api-key" > .env

# Ejecutar en desarrollo
npm run dev
\`\`\`

## 🧠 Decisiones Técnicas

**¿Por qué OpenWeatherMap?**
Ofrece datos detallados, tiene un tier gratuito generoso, y documentación excelente.

**¿Por qué SASS?**
Permite usar variables, mixins y anidación, haciendo el CSS más mantenible.

**Custom Hook `useWeather`**
Centraliza toda la lógica de fetch de datos climáticos, haciendo los componentes más limpios.

## 🚧 Desafíos Enfrentados

1. **Rate limiting de la API** - Implementé debouncing en la búsqueda
2. **Conversión de unidades** - Creé funciones helper para C°/F°
3. **Estados de error** - Diferencio entre "ciudad no encontrada" y "error de red"

## 👤 Autor
Juan Pérez - juan.perez@gmail.com
```

## 💡 Tips Finales

1. **Comienza simple** - Haz que funcione primero, luego mejora
2. **Commits frecuentes** - Un commit por feature pequeña
3. **Testea en móvil** - Usa DevTools para simular diferentes dispositivos
4. **Deploy temprano** - Sube a Vercel desde el inicio para detectar errores
5. **Pide feedback** - Muestra tu progreso a amigos o comunidades

## 📚 Recursos

- [Vite Guide](https://vitejs.dev/guide/)
- [React Hooks](https://react.dev/reference/react)
- [CSS Modules](https://github.com/css-modules/css-modules)
- [Environment Variables in Vite](https://vitejs.dev/guide/env-and-mode.html)

---

¡Ahora ve y construye algo increíble! 🚀
