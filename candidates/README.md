# 📂 Carpeta de Candidatos

Esta carpeta contiene todos los proyectos de los candidatos que participan en el **ImperioHub Frontend Challenge**.

## 🗂️ Estructura

Cada candidato tiene su propia carpeta nombrada con su email:

```
candidates/
├── juan.perez@gmail.com/
│   ├── package.json
│   ├── vite.config.js
│   ├── README.md
│   └── src/
├── maria.gomez@hotmail.com/
│   ├── package.json
│   ├── vite.config.js
│   ├── README.md
│   └── src/
└── tu.email@dominio.com/        ← TU PROYECTO VA AQUÍ
    ├── package.json
    ├── vite.config.js
    ├── README.md
    └── src/
```

## 🚀 Cómo Crear tu Proyecto

### 1. Crea tu carpeta

```bash
# Reemplaza con tu email real
mkdir -p candidates/tu.email@dominio.com
cd candidates/tu.email@dominio.com
```

### 2. Inicializa React + Vite

```bash
# Con JavaScript
npm create vite@latest . -- --template react

# O con TypeScript (recomendado)
npm create vite@latest . -- --template react-ts
```

### 3. Instala dependencias

```bash
npm install
```

### 4. Inicia el desarrollo

```bash
npm run dev
```

### 5. Construye tu proyecto

Ahora es tu turno de brillar. Consulta el [README principal](../README.md) y [REQUIREMENTS.md](../REQUIREMENTS.md) para más detalles.

## 📋 Reglas Importantes

- ✅ Tu carpeta **debe** llamarse exactamente como tu email
- ✅ Solo puedes modificar archivos **dentro de tu carpeta**
- ✅ Debes incluir un `README.md` en tu carpeta
- ✅ Tu proyecto debe estar desplegado y funcional
- ❌ **NO** modifiques archivos de otros candidatos
- ❌ **NO** modifiques archivos fuera de tu carpeta

## 🔍 Ver Todos los Proyectos

Visita el [índice público](../public/index.html) para ver una galería con todos los proyectos de candidatos.

## ❓ ¿Dudas?

Lee la [Guía de Contribución](../.github/CONTRIBUTING.md) o abre un [Issue](../../issues).

---

**¡Buena suerte!** 🚀
