# 🤝 Guía de Contribución - ImperioHub Frontend Challenge

¡Gracias por tu interés en participar en el ImperioHub Frontend Challenge! Esta guía te ayudará a contribuir correctamente al repositorio.

## 📖 Tabla de Contenidos

- [Código de Conducta](#código-de-conducta)
- [Cómo Participar](#cómo-participar)
- [Reglas de Contribución](#reglas-de-contribución)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Proceso de Pull Request](#proceso-de-pull-request)
- [Revisión de Código](#revisión-de-código)
- [Preguntas Frecuentes](#preguntas-frecuentes)

## 📜 Código de Conducta

Este proyecto sigue un código de conducta simple:

- **Sé respetuoso** - Trata a todos con respeto y profesionalismo
- **Sé constructivo** - Ofrece crítica constructiva, no destructiva
- **Sé colaborativo** - Ayuda a otros participantes cuando puedas
- **Sé honesto** - Todo el código debe ser de tu autoría o debidamente atribuido

## 🚀 Cómo Participar

### 1. Haz Fork del Repositorio

Haz click en el botón "Fork" en la parte superior derecha de la página del repositorio.

### 2. Clona tu Fork

```bash
git clone https://github.com/TU-USUARIO/open-source-react-test.git
cd open-source-react-test
```

### 3. Crea tu Carpeta

```bash
# Reemplaza con tu email real
mkdir -p candidates/tu.email@dominio.com
cd candidates/tu.email@dominio.com
```

### 4. Inicializa tu Proyecto

```bash
# Con JavaScript
npm create vite@latest . -- --template react

# O con TypeScript
npm create vite@latest . -- --template react-ts

npm install
```

### 5. Construye tu Proyecto

Desarrolla tu aplicación siguiendo los [REQUISITOS.md](../REQUIREMENTS.md).

### 6. Despliega tu Proyecto

Despliega en Vercel, Netlify u otra plataforma y añade el link en tu README.

### 7. Crea un Pull Request

```bash
git add .
git commit -m "Add project: tu.email@dominio.com"
git push origin main
```

Luego crea el Pull Request en GitHub.

## 📏 Reglas de Contribución

### ✅ Permitido

- Crear tu carpeta con tu email como nombre
- Modificar archivos **solo dentro de tu carpeta**
- Usar cualquier librería de React/JavaScript
- Consumir APIs públicas gratuitas
- Pedir ayuda abriendo Issues

### ❌ NO Permitido

- Modificar archivos de otros candidatos
- Modificar archivos de la raíz del repositorio (README, package.json, etc.)
- Subir código copiado sin atribución
- Subir API keys o información sensible
- Crear múltiples carpetas sin permiso previo
- Subir archivos `.env` al repositorio

### 📝 Nombre de la Carpeta

Tu carpeta **debe** seguir estas reglas:

```
✅ CORRECTO:
candidates/juan.perez@gmail.com/
candidates/maria.gomez@hotmail.com/
candidates/dev_carlos@outlook.com/

❌ INCORRECTO:
candidates/juan/
candidates/proyecto-1/
candidates/mi-proyecto-react/
```

## 🏗️ Estructura del Proyecto

```
candidates/tu.email@dominio.com/
├── package.json              ← Obligatorio
├── vite.config.js           ← Obligatorio
├── index.html               ← Obligatorio
├── README.md                ← Obligatorio - Documenta TU proyecto
├── .env.example             ← Recomendado si usas variables de entorno
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── components/
│   ├── services/
│   ├── hooks/
│   └── styles/
└── public/
```

## 🔄 Proceso de Pull Request

### 1. Verifica que tu Proyecto Funcione

```bash
# Asegúrate de que todo funciona
npm run dev
npm run build
```

### 2. Verifica los Requisitos

Antes de crear tu PR, asegúrate de:

- ✅ Tu carpeta se llama exactamente como tu email
- ✅ Incluyes un README.md en tu carpeta
- ✅ Tu proyecto está desplegado y el link está en el README
- ✅ Cumples todos los requisitos de [REQUIREMENTS.md](../REQUIREMENTS.md)
- ✅ No has modificado archivos fuera de tu carpeta

### 3. Crea el Pull Request

1. Ve a tu fork en GitHub
2. Haz click en "Pull Request"
3. Selecciona `main` como rama base
4. Rellena la plantilla del PR completamente
5. Envía el PR

### 4. Título del Pull Request

Usa este formato:

```
Add project: tu.email@dominio.com
```

Ejemplos:
```
✅ Add project: juan.perez@gmail.com
✅ Add project: maria.dev@outlook.com

❌ Mi proyecto de React
❌ Nuevo candidato
```

## 🔍 Revisión de Código

### ¿Qué revisamos?

1. **Funcionalidad** - ¿La app funciona sin errores?
2. **Código** - ¿Es limpio, legible y bien organizado?
3. **Requisitos** - ¿Cumple todos los requisitos mínimos?
4. **Documentación** - ¿El README explica bien el proyecto?
5. **Deploy** - ¿El link funciona y la app está operativa?

### Posibles Resultados

- **✅ Aprobado** - Tu PR se fusionará y aparecerás en el índice público
- **🔄 Cambios Solicitados** - Necesitas hacer ajustes antes de aprobar
- **❌ Rechazado** - No cumple los requisitos mínimos

### Feedback

Recibirás feedback constructivo sobre tu código. Úsalo para aprender y mejorar.

## ❓ Preguntas Frecuentes

### ¿Puedo actualizar mi proyecto después de enviarlo?

Sí, puedes hacer commits adicionales a tu rama y se actualizarán en el PR.

### ¿Puedo enviar más de un proyecto?

Solo después de que tu primer proyecto sea aprobado. Usa un sufijo: `tu.email@dominio.com-v2`

### ¿Qué pasa si alguien más usa mi mismo email?

Los nombres de carpeta son únicos. El primero en llegar se queda con el nombre.

### ¿Puedo usar librerías como Next.js o Remix?

No, este challenge requiere específicamente React + Vite para evaluar fundamentos.

### ¿Puedo colaborar con otros candidatos?

Este es un desafío individual. Tu código debe ser 100% tuyo.

### ¿Qué hago si encuentro un bug en el repositorio madre?

Abre un Issue describiendo el problema. Si sabes solucionarlo, envía un PR (pero no como parte de tu proyecto candidato).

### ¿Hay un límite de tiempo?

No hay deadline. Tómate el tiempo necesario para hacer un buen trabajo.

### ¿Puedo preguntar dudas técnicas?

Sí, abre un Issue con la etiqueta "question". Pero no esperamos que resolvamos el challenge por ti.

## 📞 Contacto

- **Issues:** Para preguntas técnicas o reportar problemas
- **Pull Requests:** Para enviar tu proyecto
- **Discussions:** Para conversaciones generales sobre el challenge

## 🎯 Recursos Útiles

- [README Principal](../README.md) - Guía general
- [REQUIREMENTS.md](../REQUIREMENTS.md) - Requisitos técnicos
- [Template de Estructura](./../.template/README.md) - Ejemplo de organización
- [APIs Públicas](https://github.com/public-apis/public-apis) - Lista de APIs gratuitas

---

**¡Buena suerte con tu proyecto!** 🚀

Si tienes dudas sobre esta guía, abre un Issue y te ayudaremos.
