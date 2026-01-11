``# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Ejecución de la aplicación

Esta aplicación incluye un frontend React con Vite y un backend Express para autenticación y asistente OpenAI.

### Requisitos previos
- Node.js instalado
- Clave API de OpenAI (configurada en `.env`)

### Comandos para ejecutar
1. **Instalar dependencias:**
   ```
   npm install
   ```

2. **Configurar variables de entorno:**
   - Copia `.env.example` a `.env`
   - Añade tu clave `OPENAI_API_KEY` en `.env`

3. **Ejecutar el servidor backend (en una terminal):**
   ```
   node server.cjs
   ```
   El servidor correrá en `http://localhost:3001`

4. **Ejecutar el frontend (en otra terminal):**
   ```
   npm run dev
   ```
   La app estará disponible en `http://localhost:5173`

5. **Acceder a la aplicación:**
   - Ve a `http://localhost:5173` en tu navegador
   - Regístrate o inicia sesión
   - Usa el asistente en la página principal

### Funcionalidades
- Autenticación con login/registro
- Asistente con texto y voz (OpenAI)
- Gestión de usuarios (solo admins)
- Navegación entre páginas
