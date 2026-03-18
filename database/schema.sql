-- =====================================================
-- DevSpace by Matias Quinteros
-- Schema MySQL - Ejecutar en Hostinger phpMyAdmin
-- =====================================================

CREATE DATABASE IF NOT EXISTS devspace_leads
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE devspace_leads;

CREATE TABLE IF NOT EXISTS leads (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  nombre          VARCHAR(255)  NOT NULL,
  contacto        VARCHAR(255)  NOT NULL,
  estado          ENUM('iniciado','tipo_seleccionado','configurado','completado')
                  DEFAULT 'iniciado',
  tipo_proyecto   ENUM('landing','sistema','ecommerce') NULL,
  opciones        JSON          NULL,
  precio_base     INT           NULL,
  precio_total    INT           NULL,
  descripcion     TEXT          NULL,
  resumen_ia      TEXT          NULL,
  complejidad     VARCHAR(50)   NULL,
  funcionalidades JSON          NULL,
  precio_ia       INT           NULL,
  created_at      TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
