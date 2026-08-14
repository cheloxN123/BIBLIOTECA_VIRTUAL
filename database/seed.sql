USE biblioteca_virtual;
INSERT IGNORE INTO usuarios(id,nombre,apellido,correo,usuario,password,rol) VALUES (1,'Administrador','IDAT','admin@idat.edu.pe','admin','admin123','admin');
INSERT IGNORE INTO libros(id,titulo,autor,categoria,isbn,disponible) VALUES
(1,'Clean Code','Robert C. Martin','Programación','9780132350884',1),
(2,'JavaScript: The Good Parts','Douglas Crockford','Desarrollo Web','9780596517748',1),
(3,'Design Patterns','Erich Gamma','Programación','9780201633610',1),
(4,'Artificial Intelligence','Stuart Russell','Inteligencia Artificial','9780134610993',1),
(5,'Database System Concepts','Silberschatz','Bases de Datos','9780073523323',1);
