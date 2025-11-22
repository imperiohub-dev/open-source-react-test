# 🏟️ ImperioHub - Frontend Challenge Arena

Bienvenido a la **Arena de Evaluación Frontend de ImperioHub**, un repositorio público donde puedes demostrar tus habilidades como desarrollador frontend construyendo un proyecto real en React.

## 🎯 ¿Qué es esto?

Este es un espacio abierto donde:

- **Tú construyes** un proyecto frontend completo usando React + Vite
- **Nosotros evaluamos** tu código, criterio técnico y forma de trabajar
- **La comunidad aprende** viendo el código de todos los participantes
- **Tu trabajo queda público** como parte de tu portafolio

No es un simple ejercicio de código. Es tu oportunidad de mostrar cómo piensas, cómo resuelves problemas y cómo escribes código del mundo real.

## 📋 Requisitos Técnicos

Antes de empezar, lee **[REQUIREMENTS.md](./REQUIREMENTS.md)** donde encontrarás:

- ✅ Stack tecnológico obligatorio (React, Vite, etc.)
- ✅ Características mínimas que debe tener tu proyecto
- ✅ Criterios de evaluación
- ✅ APIs públicas sugeridas

## 🚀 Cómo Participar

### Paso 1: Fork este repositorio

Haz click en el botón "Fork" arriba a la derecha para crear tu copia del repositorio.

### Paso 2: Clona tu fork

```bash
git clone https://github.com/TU-USUARIO/open-source-react-test.git
cd open-source-react-test
```

### Paso 3: Crea tu carpeta personal

La carpeta debe llamarse **exactamente como tu email**, reemplazando caracteres especiales:

```bash
# Si tu email es: juan.perez@gmail.com
# Tu carpeta será: candidates/juan.perez@gmail.com/

mkdir -p candidates/tu.email@dominio.com
cd candidates/tu.email@dominio.com
```

### Paso 4: Inicializa tu proyecto React + Vite

```bash
npm create vite@latest . -- --template react
npm install
```

O si prefieres TypeScript:

```bash
npm create vite@latest . -- --template react-ts
npm install
```

### Paso 5: Construye tu proyecto

Ahora es tu momento de brillar. Construye una aplicación que:

- Consuma al menos una API pública (ver [REQUIREMENTS.md](./REQUIREMENTS.md))
- Muestre tu nivel de React (hooks, composición, estado)
- Tenga un diseño limpio y responsive
- Demuestre buenas prácticas de código

**Tip:** Revisa la carpeta [.template/](./.template/) para ver un ejemplo de estructura sugerida.

### Paso 6: Documenta tu proyecto

Crea un `README.md` **dentro de tu carpeta** que explique:

- Qué hace tu proyecto
- Qué API(s) usaste y por qué
- Decisiones técnicas importantes
- Cómo ejecutarlo localmente
- Link al demo desplegado (Vercel, Netlify, etc.)

### Paso 7: Despliega tu proyecto

Sube tu proyecto a **Vercel**, **Netlify** o cualquier plataforma gratuita y agrega el link en tu README.

### Paso 8: Crea un Pull Request

```bash
git add .
git commit -m "Add project: tu.email@dominio.com"
git push origin main
```

Luego ve a GitHub y crea un Pull Request hacia el repositorio original. Usa la plantilla que aparecerá automáticamente.

## 📂 Estructura del Repositorio

```
open-source-react-test/
├── README.md                      ← Estás aquí
├── REQUIREMENTS.md                ← Requisitos técnicos
├── .template/                     ← Ejemplo de estructura sugerida
├── candidates/                    ← Aquí va tu proyecto
│   ├── juan.perez@gmail.com/
│   │   ├── package.json
│   │   ├── vite.config.js
│   │   ├── src/
│   │   ├── README.md             ← Tu documentación
│   │   └── ...
│   ├── maria.gomez@hotmail.com/
│   └── tu.email@dominio.com/     ← TU CARPETA
└── public/
    └── index.html                 ← Índice público con todos los proyectos
```

## 🎨 ¿Qué construir?

Tienes **libertad creativa** total. Aquí hay algunas ideas:

- 🌦️ **App del clima** - Pronóstico, mapas, histórico
- 📰 **Lector de noticias** - Diferentes fuentes, categorías, guardados
- 🎬 **Explorador de películas/series** - TMDb API, favoritos, reviews
- 🎮 **Dashboard de juegos** - RAWG API, estadísticas, comunidad
- 💰 **Crypto tracker** - Precios, gráficos, alertas
- 🎵 **Explorador de música** - Spotify API, playlists, artistas
- 🍕 **Catálogo de recetas** - Búsqueda, filtros, favoritos
- 🌍 **Explorador de países** - REST Countries API, comparaciones

**Lo importante no es QUÉ construyes, sino CÓMO lo construyes.**

## 👀 ¿Qué evaluamos?

- **Código limpio** - Estructura, nombres, organización
- **Arquitectura** - Componentes, hooks, separación de responsabilidades
- **UX/UI** - Diseño, responsive, accesibilidad
- **Manejo de estado** - Hooks, context, o librerías externas
- **Manejo de errores** - Loading states, error boundaries
- **Performance** - Optimizaciones, lazy loading, memoización
- **Documentación** - README claro, comentarios cuando son necesarios
- **Git** - Commits claros, estructura de proyecto

## 🌐 Ver Todos los Proyectos

Visita [public/index.html](./public/index.html) para ver una galería interactiva con todos los proyectos de los candidatos.

## 🤝 Reglas de Participación

1. ✅ Solo puedes modificar archivos dentro de **tu carpeta**
2. ✅ Tu carpeta debe llamarse **exactamente como tu email**
3. ✅ Debes incluir un **README.md** en tu carpeta
4. ✅ Tu proyecto debe estar **desplegado** y funcional
5. ✅ Debes cumplir los requisitos mínimos de [REQUIREMENTS.md](./REQUIREMENTS.md)
6. ❌ No modifiques archivos de otros candidatos
7. ❌ No modifiques archivos de la raíz (excepto si hay errores)

## ❓ Preguntas Frecuentes

**¿Puedo usar TypeScript?**
Sí, es altamente recomendado.

**¿Puedo usar librerías CSS como Tailwind o Material-UI?**
Sí, pero debes demostrar que conoces CSS/SASS también.

**¿Puedo usar librerías de estado como Zustand o Redux?**
Sí, si tu proyecto lo requiere.

**¿Cuánto tiempo tengo?**
No hay límite de tiempo, pero esto no es una obra maestra. Un buen proyecto puede hacerse en 4-8 horas.

**¿Puedo hacer más de un proyecto?**
Una vez completado el primero, puedes crear una segunda carpeta con un sufijo: `tu.email@dominio.com-v2`

**¿Qué pasa después de mi PR?**
Revisaremos tu código y te daremos feedback. Si cumple los requisitos, se fusionará y aparecerá en el índice público.

## 💡 Consejos

- **No sobre-ingenierices** - Un proyecto simple bien hecho vale más que uno complejo mal ejecutado
- **Escribe para humanos** - Tu código será leído por otras personas
- **Demuestra tu criterio** - Explica tus decisiones en el README
- **Pregunta si tienes dudas** - Abre un Issue si algo no está claro
- **Revisa otros proyectos** - Aprende de lo que otros candidatos están construyendo

## 📞 Contacto

¿Preguntas? Abre un **[Issue](../../issues)** en este repositorio.

---

**Hecho con 💙 por ImperioHub**

¿Listo para demostrar de qué estás hecho? 🚀
