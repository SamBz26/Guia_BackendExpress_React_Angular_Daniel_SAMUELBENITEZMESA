-- CONFIGURACION INICIAL

CREATE DATABASE IF NOT EXISTS landing
CHARACTER SET utf8mb4
COLLATE utf8mb4_general_ci;  -- soporte completo de caracteres Unicode.


USE landing;

-- NIVEL 1: SISTEMA DE USUARIOS Y ROLES (Base existente)

CREATE TABLE roles (
    id_rol INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50)
);

CREATE TABLE permisos (
    id_permiso INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50),
    descripcion TEXT
);

CREATE TABLE rol_permiso (
    id_rol_permiso INT AUTO_INCREMENT PRIMARY KEY,
    id_rol INT,
    id_permiso INT,
    FOREIGN KEY (id_rol) REFERENCES roles(id_rol) ON DELETE CASCADE, -- Si se elimina un registro en la tabla principal (tabla padre), automáticamente se eliminan los registros relacionados en la tabla secundaria (tabla hija).
    FOREIGN KEY (id_permiso) REFERENCES permisos(id_permiso) ON DELETE CASCADE
);

CREATE TABLE usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY, -- Nota: Es INT (Signed)
    Tipo_identificacion ENUM ('CC', 'NIT', 'PASAPORTE', 'TI', 'CE') DEFAULT 'CC',
    nuip VARCHAR(20),
    nombre VARCHAR(100),
    email VARCHAR(100) UNIQUE, -- Agregado UNIQUE por seguridad
    clave VARCHAR(255),
    telefono VARCHAR(20),
    direccion VARCHAR(255),
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    id_rol INT,
    FOREIGN KEY (id_rol) REFERENCES roles(id_rol)  
    );

-- ===============================================================================

-- Tabla de Negocio
CREATE TABLE negocio (
    id_negocio INT AUTO_INCREMENT PRIMARY KEY,
    razon_social VARCHAR(100),
    logo_url VARCHAR(512), -- OPTIMIZACION: URL en vez de BLOB para no pesar la BD
    descripcion TEXT,
    telefono VARCHAR(20),
    email VARCHAR(100),
    direccion VARCHAR(255),
    redes_sociales JSON, -- MEJORA: JSON es mejor para guardar {fb" url, ig: url}
    fecha_actualizacion DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 1. Roles
INSERT INTO roles (nombre) VALUES 
('Administrador'),
('Empleado'),
('Cliente');

-- 2. Permisos
INSERT INTO permisos (nombre, descripcion) VALUES
('Crear', 'Permite crear nuevos registros.'),
('Leer', 'Permite leer o visualizar registros.'),
('Actualizar', 'Permite modificar registros existentes.'),
('Eliminar', 'Permite eliminar registros.');

-- 3. Asignación de Permisos (Admin)
INSERT INTO rol_permiso (id_rol, id_permiso) VALUES
(1, 1), -- Admin - Crear
(1, 2), -- Admin - Leer
(1, 3), -- Admin - Actualizar
(1, 4); -- Admin - Eliminar

INSERT INTO rol_permiso (id_rol, id_permiso) VALUES
(2, 2), -- Empleado - Leer
(2, 3); -- Empleado - Actualizar

-- 4. Usuarios
-- Admin (Pass: 1)
INSERT INTO usuarios (nombre, email, clave, id_rol) VALUES
('Admin', 'samuelbenitezmesa@gmail.com', '$2b$10$KIXQj8u7s1m5n9XoZt3eO4l5v6w7x8y9z0a1b2c3d4e5f6g7h8i9j0k1l2', 1); -- Clave hasheada (bcrypt)

-- Empleado (Pass: 1)
INSERT INTO usuarios (nombre, email, clave, id_rol) VALUES
('Empleado', 'cacotasuarez@gmail.com', '$2b$10$KIXQj8u7s1m5n9XoZt3eO4l5v6w7x8y9z0a1b2c3d4e5f6g7h8i9j0k1l2', 2); -- Clave hasheada (bcrypt)