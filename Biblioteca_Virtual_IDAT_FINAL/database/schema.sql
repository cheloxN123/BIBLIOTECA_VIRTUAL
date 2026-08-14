CREATE DATABASE IF NOT EXISTS biblioteca_virtual CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE biblioteca_virtual;
CREATE TABLE IF NOT EXISTS usuarios (
 id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(80) NOT NULL, apellido VARCHAR(80), correo VARCHAR(120) UNIQUE NOT NULL,
 usuario VARCHAR(50) UNIQUE NOT NULL, password VARCHAR(255) NOT NULL, rol ENUM('usuario','admin') DEFAULT 'usuario', creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS libros (
 id INT AUTO_INCREMENT PRIMARY KEY, titulo VARCHAR(160) NOT NULL, autor VARCHAR(120) NOT NULL, categoria VARCHAR(80) NOT NULL,
 isbn VARCHAR(13) UNIQUE, disponible BOOLEAN DEFAULT TRUE, creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 INDEX idx_libro_busqueda(titulo,autor), INDEX idx_categoria(categoria)
);
CREATE TABLE IF NOT EXISTS reservas (
 id INT AUTO_INCREMENT PRIMARY KEY, usuario_id INT NOT NULL, libro_id INT NOT NULL, fecha_reserva DATETIME DEFAULT CURRENT_TIMESTAMP,
 estado ENUM('reservado','prestado','devuelto','cancelado') DEFAULT 'reservado',
 FOREIGN KEY(usuario_id) REFERENCES usuarios(id), FOREIGN KEY(libro_id) REFERENCES libros(id), INDEX idx_reserva_usuario(usuario_id,estado)
);
CREATE TABLE IF NOT EXISTS historial_prestamos (
 id INT AUTO_INCREMENT PRIMARY KEY, reserva_id INT NOT NULL, fecha_prestamo DATETIME, fecha_devolucion DATETIME,
 FOREIGN KEY(reserva_id) REFERENCES reservas(id)
);
-- Ejemplo de transacción para controlar concurrencia de una reserva:
START TRANSACTION;
SELECT disponible FROM libros WHERE id=1 FOR UPDATE;
UPDATE libros SET disponible=FALSE WHERE id=1 AND disponible=TRUE;
COMMIT;
