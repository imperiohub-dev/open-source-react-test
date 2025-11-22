# 📋 Requisitos Técnicos - ImperioHub Frontend Challenge

Este documento define los requisitos **obligatorios** y **recomendados** que debe cumplir tu proyecto para ser considerado válido.

## ✅ Requisitos Obligatorios

Tu proyecto **DEBE** incluir todos estos elementos para ser aceptado:

### 1. Stack Tecnológico Base

- **React 18+** - Usando hooks (no class components)
- **Vite** - Como build tool y dev server
- **HTML5 semántico** - Uso correcto de etiquetas (`header`, `main`, `section`, `article`, etc.)
- **CSS/SASS** - Estilos propios (puedes usar frameworks, pero debes demostrar conocimiento de CSS)
- **JavaScript ES6+** - Sintaxis moderna (arrow functions, destructuring, async/await, etc.)

### 2. Funcionalidades Mínimas

Tu aplicación debe:

- ✅ **Consumir al menos 1 API pública** - Datos reales, no hardcodeados
- ✅ **Manejar estados de carga** - Loading spinners, skeletons, o indicadores visuales
- ✅ **Manejar errores** - Mostrar mensajes claros cuando algo falla
- ✅ **Ser responsive** - Funcionar en móvil, tablet y desktop
- ✅ **Tener interactividad** - Al menos: búsqueda, filtros, favoritos, o navegación entre vistas
- ✅ **Usar React hooks** - Como mínimo `useState` y `useEffect`

### 3. Estructura del Proyecto

```
tu.email@dominio.com/
├── package.json              ✅ Dependencias claras
├── vite.config.js            ✅ Configuración de Vite
├── index.html                ✅ HTML principal
├── README.md                 ✅ Documentación de TU proyecto
├── src/
│   ├── main.jsx              ✅ Entry point
│   ├── App.jsx               ✅ Componente raíz
│   ├── components/           ✅ Componentes reutilizables
│   ├── pages/                ⭐ (opcional) Si usas routing
│   ├── hooks/                ⭐ (opcional) Custom hooks
│   ├── services/             ⭐ (recomendado) Llamadas a APIs
│   ├── utils/                ⭐ (opcional) Funciones helper
│   └── styles/               ⭐ (recomendado) CSS/SASS organizado
└── public/                   ✅ Assets estáticos
```

### 4. Documentación (README.md)

Tu carpeta **debe** incluir un `README.md` con:

```markdown
# Nombre del Proyecto

## 📝 Descripción
Breve descripción de qué hace tu aplicación (2-3 líneas)

## 🚀 Demo
Link al proyecto desplegado: https://tu-proyecto.vercel.app

## 🛠️ Tecnologías Usadas
- React 18
- Vite
- [API usada] - Explicar por qué la elegiste
- Otras librerías importantes

## ✨ Características
- Feature 1
- Feature 2
- Feature 3

## 🏗️ Instalación y Uso

\`\`\`bash
npm install
npm run dev
\`\`\`

## 🧠 Decisiones Técnicas
Explica brevemente:
- Por qué elegiste esa API
- Decisiones de arquitectura importantes
- Desafíos que enfrentaste y cómo los resolviste

## 📸 Screenshots (opcional)
Imágenes de tu app funcionando

## 👤 Autor
Tu nombre - tu.email@dominio.com
```

### 5. Deployment

- ✅ Proyecto **desplegado** y funcional en:
  - **Vercel** (recomendado)
  - **Netlify**
  - **GitHub Pages**
  - **Railway**
  - **Render**
  - u otra plataforma gratuita

- ✅ El link del deploy debe estar en tu README.md

## ⭐ Requisitos Recomendados (Puntos Extra)

No son obligatorios, pero demuestran un nivel superior:

### Arquitectura y Código

- 🌟 **TypeScript** - Tipado estático
- 🌟 **Custom Hooks** - Lógica reutilizable
- 🌟 **Context API** - Manejo de estado global
- 🌟 **React Router** - Navegación entre páginas
- 🌟 **Lazy Loading** - Code splitting y performance
- 🌟 **Error Boundaries** - Manejo robusto de errores
- 🌟 **PropTypes o TypeScript interfaces** - Validación de props

### Testing

- 🌟 **Vitest** - Unit tests
- 🌟 **React Testing Library** - Component tests
- 🌟 Coverage > 60%

### UX/UI

- 🌟 **Animaciones** - Transiciones suaves (Framer Motion, CSS animations)
- 🌟 **Tema oscuro/claro** - Toggle entre modos
- 🌟 **Accesibilidad** - ARIA labels, keyboard navigation
- 🌟 **PWA** - Progressive Web App features
- 🌟 **SEO** - Meta tags, Open Graph

### Performance

- 🌟 **Memoización** - useMemo, useCallback, React.memo
- 🌟 **Virtualización** - Para listas largas (react-window)
- 🌟 **Debouncing/Throttling** - En búsquedas e inputs
- 🌟 **Image optimization** - Lazy loading, responsive images

### Developer Experience

- 🌟 **ESLint** - Linting configurado
- 🌟 **Prettier** - Code formatting
- 🌟 **Commits semánticos** - Conventional commits
- 🌟 **Husky** - Pre-commit hooks

## 🎯 Criterios de Evaluación

Tu proyecto será evaluado en estas áreas:

### 1. Funcionalidad (25%)
- ¿La aplicación funciona sin errores?
- ¿Cumple con los requisitos mínimos?
- ¿La API se integra correctamente?

### 2. Código (30%)
- ¿El código es limpio y legible?
- ¿Los componentes están bien organizados?
- ¿Hay separación de responsabilidades?
- ¿Se usan buenas prácticas de React?

### 3. UX/UI (20%)
- ¿El diseño es atractivo y coherente?
- ¿Es responsive?
- ¿Tiene buenos estados de carga y error?
- ¿Es intuitivo de usar?

### 4. Arquitectura (15%)
- ¿La estructura del proyecto es clara?
- ¿Se reutilizan componentes?
- ¿Hay custom hooks si son necesarios?
- ¿El manejo de estado es apropiado?

### 5. Documentación (10%)
- ¿El README explica bien el proyecto?
- ¿Las decisiones técnicas están justificadas?
- ¿El código tiene comentarios donde es necesario?

## 🌐 APIs Públicas Recomendadas

Aquí hay algunas APIs gratuitas y fáciles de usar:

### Sin autenticación (las más fáciles)

| API | Descripción | Documentación |
|-----|-------------|---------------|
| **JSONPlaceholder** | Posts, usuarios, comentarios (ideal para aprender) | [Docs](https://jsonplaceholder.typicode.com/) |
| **REST Countries** | Información de países del mundo | [Docs](https://restcountries.com/) |
| **PokeAPI** | Datos de Pokémon | [Docs](https://pokeapi.co/) |
| **Dog API** | Imágenes de perros por raza | [Docs](https://dog.ceo/dog-api/) |
| **Cat Facts** | Datos y hechos sobre gatos | [Docs](https://catfact.ninja/) |
| **Open Trivia DB** | Preguntas de trivia | [Docs](https://opentdb.com/api_config.php) |

### Con API key gratuita (registro simple)

| API | Descripción | Documentación |
|-----|-------------|---------------|
| **OpenWeatherMap** | Clima actual y pronósticos | [Docs](https://openweathermap.org/api) |
| **NewsAPI** | Noticias de múltiples fuentes | [Docs](https://newsapi.org/) |
| **TMDb** | Películas, series, actores | [Docs](https://www.themoviedb.org/documentation/api) |
| **Spotify** | Música, artistas, playlists | [Docs](https://developer.spotify.com/documentation/web-api) |
| **RAWG** | Videojuegos y plataformas | [Docs](https://rawg.io/apidocs) |
| **CoinGecko** | Criptomonedas y precios | [Docs](https://www.coingecko.com/en/api) |
| **Unsplash** | Imágenes de alta calidad | [Docs](https://unsplash.com/developers) |
| **NASA** | Astronomía, imágenes espaciales | [Docs](https://api.nasa.gov/) |

### Avanzadas (OAuth requerido)

| API | Descripción | Documentación |
|-----|-------------|---------------|
| **GitHub** | Repos, usuarios, actividad | [Docs](https://docs.github.com/en/rest) |
| **Twitter** | Tweets, usuarios, trending | [Docs](https://developer.twitter.com/en/docs) |
| **Google Maps** | Mapas, direcciones, lugares | [Docs](https://developers.google.com/maps) |

**Tip:** Para empezar, elige una API **sin autenticación** o con **API key simple**. OAuth puede consumir mucho tiempo de configuración.

## 🚫 Qué NO Hacer

- ❌ **No uses datos hardcodeados** - El punto es consumir una API real
- ❌ **No copies código de tutoriales completos** - Está bien inspirarte, pero el código debe ser tuyo
- ❌ **No subas API keys al repositorio** - Usa variables de entorno (`.env`)
- ❌ **No ignores los errores** - Maneja los casos de error correctamente
- ❌ **No hagas un "TODO app"** - Es el ejemplo más común y no demuestra creatividad
- ❌ **No uses librerías para todo** - Demuestra que sabes JavaScript y CSS vanilla también

## ⚡ Tips para Destacar

1. **Elige una API interesante** - Algo que te apasione o que no hayan usado otros
2. **Diseño limpio y moderno** - Inspírate en Dribbble, Behance, o sitios que admiras
3. **Detalles que importan** - Loading states, empty states, animaciones sutiles
4. **Código autodocumentado** - Nombres claros de variables y funciones
5. **Commits atómicos** - Cada commit debe tener un propósito claro
6. **Piensa en el usuario** - ¿Tu app es fácil e intuitiva de usar?
7. **Explica tus decisiones** - En el README, justifica por qué hiciste las cosas así

## 📚 Recursos Útiles

- [React Docs](https://react.dev/) - Documentación oficial de React
- [Vite Docs](https://vitejs.dev/) - Documentación de Vite
- [JavaScript.info](https://javascript.info/) - Guía completa de JavaScript
- [MDN Web Docs](https://developer.mozilla.org/) - Referencia de web development
- [CSS Tricks](https://css-tricks.com/) - Tips y guías de CSS
- [Public APIs List](https://github.com/public-apis/public-apis) - Lista masiva de APIs públicas

## ❓ FAQs Técnicas

**¿Puedo usar Next.js en lugar de Vite?**
No, para este challenge necesitamos Vite. Next.js es más complejo y queremos evaluar tus fundamentos de React.

**¿Puedo usar librerías de UI como Material-UI o Chakra?**
Sí, pero también debes demostrar que sabes CSS. Usa la librería para componentes complejos, pero escribe CSS custom para tu layout y diseño.

**¿Cuántos componentes debo tener?**
No hay un número mágico. Crea componentes cuando algo es reutilizable o cuando mejora la legibilidad. Evita componentes de 1 línea o componentes gigantes de 500 líneas.

**¿Debo usar Redux?**
Solo si tu app realmente lo necesita. Para la mayoría de proyectos, `useState` + `useContext` es suficiente. Usar Redux sin necesidad es sobre-ingeniería.

**¿Qué pasa si la API que elegí deja de funcionar?**
Por eso es importante que documentes todo en tu README. Si la API falla, podemos revisar tu código para ver cómo la implementaste.

---

**¿Listo para construir algo increíble?** 🚀

Recuerda: No se trata de hacer el proyecto más complejo, sino de demostrar que entiendes los fundamentos y que puedes escribir código limpio, mantenible y pensado para usuarios reales.

¡Buena suerte! 💙
