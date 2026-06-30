# FocusTask

## 📖 Descripción

FocusTask es una aplicación web desarrollada para facilitar la organización y el seguimiento de tareas diarias de forma simple, dinámica e intuitiva.

La aplicación permite registrar usuarios, gestionar tareas y clasificarlas mediante categorías y niveles de prioridad, ayudando a organizar el trabajo diario y mejorar la productividad.

Cada usuario puede administrar únicamente sus propias tareas, realizando operaciones de creación, consulta, edición, eliminación y cambio de estado a través de una API REST desarrollada con Spring Boot y una base de datos MySQL.

---

# ✨ Funcionalidades

### 🔐 Gestión de Usuarios
- Registro de usuarios.
- Inicio de sesión.
- Consulta y edición del perfil.
- Asociación de tareas a cada usuario.

### 📋 Gestión de Tareas (CRUD)
- Crear tareas.
- Visualizar tareas.
- Editar tareas.
- Eliminar tareas.

### 📂 Clasificación por Categorías
Las tareas pueden clasificarse en diferentes categorías:
- Estudio
- Trabajo
- Salud
- Personal

### ⭐ Sistema de Prioridades
Cada tarea puede asignarse con un nivel de prioridad:
- Alta
- Media
- Baja

### ✅ Estado de las tareas
- Marcar tareas como completadas.
- Visualizar tareas pendientes o completadas.

### 🔍 Consulta y filtrado
- Ver todas las tareas.
- Filtrar tareas pendientes.
- Filtrar tareas completadas.

### 🔄 Comunicación Frontend - Backend
La aplicación consume una API REST para gestionar toda la información de usuarios y tareas.

### 💾 Persistencia de Datos
Toda la información se almacena de forma permanente en una base de datos MySQL.

---

# 🛠️ Tecnologías Utilizadas

### Frontend

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

### Backend

![Java](https://img.shields.io/badge/Java-ED8B00?style=flat-square&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=flat-square&logo=springboot&logoColor=white)
![Spring Web](https://img.shields.io/badge/Spring_Web-6DB33F?style=flat-square)

### Base de Datos

![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)

### Herramientas

![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)
![Visual Studio Code](https://img.shields.io/badge/VS_Code-007ACC?style=flat-square&logo=visualstudiocode&logoColor=white)
![IntelliJ IDEA](https://img.shields.io/badge/IntelliJ_IDEA-000000?style=flat-square&logo=intellijidea&logoColor=white)

---

# 📁 Estructura del Proyecto

```
FocusTask
│
├── frontend
│   ├── assets
│   ├── css
│   ├── js
│   └── pages
│
└── backend
    ├── controller
    ├── dto
    ├── exception
    ├── model
    ├── repository
    ├── service
    └── BackendApplication
```

---

# 🚀 Cómo ejecutar el proyecto

## Requisitos

- Java JDK 17 o superior.
- MySQL.
- IntelliJ IDEA (recomendado para el backend).
- Visual Studio Code (recomendado para el frontend).

## 1. Configurar la base de datos

Crear una base de datos llamada:

```
focustask
```

Configurar la conexión en el archivo:

```
application.properties
```

con los datos correspondientes a MySQL.

## 2. Ejecutar el Backend

- Abrir la carpeta **backend**.
- Ejecutar la aplicación **BackendApplication**.
- La API quedará disponible en:

```
http://localhost:8080
```

## 3. Ejecutar el Frontend

Abrir el archivo:

```
frontend/pages/index.html
```

o utilizar un servidor local como Live Server.

---

# 📋 Uso de la aplicación

1. Registrar un usuario.
2. Iniciar sesión.
3. Crear tareas indicando:
   - título,
   - categoría,
   - prioridad,
   - fecha límite (opcional).
4. Consultar las tareas registradas.
5. Editar tareas.
6. Eliminar tareas.
7. Marcar tareas como completadas.
8. Consultar y actualizar el perfil del usuario.

---

# 📌 Arquitectura

El proyecto está desarrollado siguiendo una arquitectura cliente-servidor.

**Frontend**
- HTML
- CSS
- JavaScript

↓

**API REST**
- Spring Boot

↓

**Base de datos**
- MySQL

La comunicación entre el frontend y el backend se realiza mediante solicitudes HTTP a los distintos endpoints de la API REST.

---

# 👨‍💻 Estado del Proyecto

✅ Proyecto finalizado.

Actualmente FocusTask cuenta con autenticación de usuarios, gestión completa de tareas (CRUD), actualización de perfiles, persistencia de datos mediante MySQL y comunicación entre frontend y backend a través de una API REST desarrollada con Spring Boot.

# 📚 Acerca del Proyecto

FocusTask fue desarrollado como proyecto académico con el objetivo de aplicar los conocimientos adquiridos en desarrollo web, integrando frontend, backend y base de datos.

Durante su desarrollo se implementaron conceptos como arquitectura MVC, consumo de API REST, persistencia de datos con MySQL, validaciones y gestión de usuarios y tareas.

# 👩‍💻 Autora:

**Brenda Mastrocola**


