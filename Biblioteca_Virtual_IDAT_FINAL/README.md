# Biblioteca Virtual IDAT - Proyecto Final

Proyecto corregido y reorganizado para **Desarrollo de Interfaces 1**.

## Cómo ejecutar
1. Abrir la carpeta `backend` en Visual Studio Code.
2. Ejecutar `npm start`.
3. Abrir `http://localhost:3000`.

El proyecto funciona en modo demostración aunque MySQL no esté iniciado. Para evidenciar persistencia relacional:
1. Ejecutar `database/schema.sql` y `database/seed.sql` en MySQL.
2. Copiar `backend/.env.example` como `backend/.env` y ajustar credenciales.
3. Reiniciar `npm start`.

## Credenciales demo
- Usuario: `admin`
- Contraseña: `admin123`

## Funciones
- Inicio responsivo, sin botón de modo nocturno.
- 5 libros destacados en tarjetas compactas.
- Búsqueda, filtro y ordenamiento con JavaScript.
- Registro e inicio de sesión.
- Miniperfil con foto editable.
- Favoritos, guardados y reservas.
- Devolución e historial local.
- CRUD HTTP de libros y usuarios en Express: GET/POST/PUT/DELETE.
- Middleware de validación y manejo de errores.
- MySQL mediante pool y consultas parametrizadas.
- Ejemplos de callbacks, promesas, async/await y lectura síncrona.
- Worker Thread para generación de reporte sin bloquear el hilo principal.
- Pruebas automáticas con `npm test`.
- Diagrama ER y scripts SQL.

## Rutas principales
- `/` página principal
- `/registro.html` crear cuenta
- `/login.html` iniciar sesión
- `/perfil.html` miniperfil
- `/reservas.html` vista compacta de reservas
- `/admin.html` CRUD de libros (requiere ejecutar con `npm start`)
- `/api/libros` CRUD libros
- `/api/usuarios` CRUD usuarios
- `/api/reportes/worker` prueba de multihilo
- `/api/estado` estado del backend y DB
