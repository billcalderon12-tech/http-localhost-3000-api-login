# Proyecto Final MVC

Aplicación Node.js simple usando el patrón MVC con autenticación JWT.

## Características

- Registro de usuarios
- Inicio de sesión con JWT
- Rutas protegidas
- Almacenamiento básico en archivo JSON

## Estructura

- `server.js` - punto de entrada
- `controllers/` - controladores de la lógica de negocio
- `models/` - acceso a datos
- `routes/` - rutas REST
- `middlewares/` - middleware de autenticación
- `utils/` - helpers reutilizables
- `data/users.json` - datos de usuarios

## Instalación

1. Instalar dependencias:

```bash
npm install
```

2. Crear archivo `.env` si deseas personalizar valores:

```env
PORT=3000
JWT_SECRET=una_clave_secreta
```

3. Iniciar la aplicación:

```bash
npm run dev
```

## Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/users/profile` (protegido)
- `GET /api/users` (protegido)

## Notas

Este proyecto es una base para un proyecto final de MVC con Node.js. Puedes reemplazar el almacenamiento en archivo JSON por una base de datos real cuando lo necesites.
