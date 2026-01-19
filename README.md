# Multioff

**Multioff** es un proyecto académico desarrollado como **Trabajo de Grado** del programa de **Ingeniería de Sistemas**, orientado al diseño e implementación de un **sistema transaccional seguro y escalable** para la gestión y comercialización de licencias digitales de videojuegos.

El proyecto aborda problemáticas asociadas a los mercados grises digitales, proponiendo una solución basada en **arquitectura de tres capas**, **seguridad informática**, **gobernanza de datos** y **cumplimiento normativo**, mediante un prototipo funcional full-stack.

---

## 📌 Contexto Académico

- **Institución:** Corporación Universitaria Minuto de Dios – UNIMINUTO  
- **Programa:** Ingeniería de Sistemas  
- **Tipo:** Trabajo de Grado  
- **Enfoque:** Ingeniería de Software y Sistemas Transaccionales  
- **Estado:** Prototipo funcional en validación académica  

---

## 🎯 Objetivo General

Diseñar e implementar un sistema transaccional legal, seguro y escalable que permita la gestión de usuarios, licencias digitales y transacciones, garantizando la integridad de la información, la trazabilidad de las operaciones y el cumplimiento de la normativa colombiana vigente.

---

## 🧠 Descripción del Sistema

Multioff es una plataforma web que permite:

- Registro y autenticación de usuarios
- Publicación y gestión de cuentas/licencias digitales
- Suscripción temporal a licencias
- Gestión de transacciones y métodos de pago
- Sistema de notificaciones
- Módulo de novedades y noticias gaming
- Consumo de APIs externas del sector videojuegos

El sistema se implementa como un **caso de estudio académico**, no como un producto comercial en producción.

---

## 🏗️ Arquitectura del Sistema

El proyecto sigue una **arquitectura de tres capas**:

### 🔹 Capa de Presentación
Aplicación web desarrollada con React y TypeScript, enfocada en una experiencia moderna, reactiva y responsive.

### 🔹 Capa de Negocio
API REST desarrollada en Node.js con Express, responsable de la lógica transaccional, validaciones, seguridad y reglas del sistema.

### 🔹 Capa de Datos
Base de datos relacional gestionada mediante Prisma ORM, garantizando integridad referencial y consistencia transaccional.

---

## 🧩 Tecnologías Utilizadas

### Frontend
- React
- TypeScript
- Vite
- TailwindCSS
- React Router DOM
- TanStack React Query
- Arquitectura basada en hooks y contextos

### Backend
- Node.js
- Express
- TypeScript
- Prisma ORM
- JWT (JSON Web Tokens)
- Zod (validación de esquemas)
- Bcrypt (hashing de contraseñas)
- Axios

### Base de Datos
- PostgreSQL / MySQL (según entorno)
- Modelo relacional con integridad referencial
- Migraciones y tipado mediante Prisma

---

## 🌐 Integraciones Externas

El sistema integra fuentes externas para el módulo de novedades:

- **RAWG API**: obtención de información de videojuegos
- **RSS Gaming**: consumo de feeds de noticias especializadas
- Filtrado automático de contenido sensible (NSFW, ESRB Mature)

---

## 🔐 Seguridad y Gobernanza de Datos

El sistema implementa mecanismos de seguridad como:

- Autenticación basada en JWT
- Hash seguro de contraseñas
- Control de acceso a rutas protegidas
- Validación de datos en backend
- Manejo centralizado de errores
- Registro y trazabilidad de transacciones

Además, se consideran principios de:

- **Ley 1581 de 2012** (protección de datos personales)
- **Leyes 23 de 1982 y 1915 de 2018** (derechos de autor)

---

## 📁 Estructura del Proyecto

```txt
multioff/
├── frontend/        # Aplicación cliente (React + TypeScript)
├── backend/         # API REST (Node.js + Express)
│   ├── src/
│   ├── prisma/
│   └── routes/
├── docs/            # Documentación y tesis
└── README.md
