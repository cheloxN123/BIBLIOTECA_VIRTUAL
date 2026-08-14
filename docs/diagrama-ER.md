# Diagrama Entidad-Relación
```mermaid
erDiagram
  USUARIOS ||--o{ RESERVAS : realiza
  LIBROS ||--o{ RESERVAS : contiene
  RESERVAS ||--o| HISTORIAL_PRESTAMOS : genera
  USUARIOS { int id PK string nombre string correo string usuario string rol }
  LIBROS { int id PK string titulo string autor string categoria string isbn boolean disponible }
  RESERVAS { int id PK int usuario_id FK int libro_id FK datetime fecha_reserva string estado }
  HISTORIAL_PRESTAMOS { int id PK int reserva_id FK datetime fecha_prestamo datetime fecha_devolucion }
```
