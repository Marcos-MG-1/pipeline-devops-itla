# Pipeline DevOps ITLA – Gestión de Tareas

Aplicación web de gestión de tareas desarrollada con **Node.js, Express y SQLite**, como proyecto final de la asignatura Electiva I – Introducción a DevOps del ITLA.

El proyecto implementa un pipeline DevOps que integra integración continua (CI), pruebas automatizadas, análisis estático, contenedores Docker, publicación de imágenes y despliegue automatizado.

## 1. Aplicación publicada

🌐 **Aplicación:** https://pipeline-devops-itla.onrender.com/

📦 **Repositorio:** https://github.com/Marcos-MG-1/pipeline-devops-itla

🐳 **Imagen Docker:** `ghcr.io/marcos-mg-1/pipeline-devops-itla:latest`

## 2. Tecnologías utilizadas

- Node.js 24
- Express
- SQLite con better-sqlite3
- HTML, CSS y JavaScript
- Jest y Supertest
- ESLint
- Docker y Docker Desktop
- Git y GitHub
- GitHub Actions
- GitHub Container Registry (GHCR)
- Render

## 3. Estructura del proyecto

```text
pipeline-devops-itla/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── database/
│   └── db.js
│
├── public/
│   ├── index.html
│   ├── css/
│   └── js/
│
├── src/
│   ├── app.js
│   └── server.js
│
├── tests/
│   └── app.test.js
│
├── data/
├── Dockerfile
├── .dockerignore
├── .gitignore
├── eslint.config.js
├── package.json
└── README.md
```

## 4. Funcionalidades

- Crear tareas.
- Consultar tareas registradas.
- Marcar tareas como completadas.
- Almacenar información utilizando SQLite.
- Consultar el estado de salud de la aplicación.
- Consultar métricas de funcionamiento.
- Registrar solicitudes y errores mediante logs JSON.
- Generar alertas cuando se acumulan cinco nuevos errores HTTP 500.

## 5. Endpoints de la API

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/health` | Comprueba la aplicación y SQLite |
| GET | `/metrics` | Consulta métricas del sistema |
| GET | `/api/tareas` | Obtiene las tareas |
| POST | `/api/tareas` | Crea una tarea |
| PATCH | `/api/tareas/:id` | Cambia el estado de una tarea |

## 6. Instalación y ejecución local

Requisitos: Node.js 24 y npm.

Clonar el repositorio:

```bash
git clone https://github.com/Marcos-MG-1/pipeline-devops-itla.git
cd pipeline-devops-itla
```

Instalar dependencias:

```bash
npm install
```

Ejecutar la aplicación:

```bash
npm start
```

Abrir en el navegador:

```text
http://localhost:3000
```

## 7. Pruebas automatizadas y análisis estático

Ejecutar las pruebas con Jest y Supertest:

```bash
npm test
```

Las pruebas verifican los endpoints, la conexión con SQLite, las operaciones de tareas, las métricas y el sistema de alertas.

El proyecto cuenta con siete pruebas automatizadas.

Ejecutar ESLint:

```bash
npm run lint
```

El análisis estático permite detectar problemas en el código y aplicar reglas de calidad.

## 8. Docker

Construir la imagen:

```bash
docker build -t tareas-devops:1.0 .
```

Crear el volumen persistente:

```bash
docker volume create tareas-data
```

Ejecutar el contenedor:

```bash
docker run -d --name tareas-app -p 3000:3000 -v tareas-data:/app/data tareas-devops:1.0
```

Comprobar el estado:

```bash
docker ps
```

La aplicación incluye un HEALTHCHECK para verificar su disponibilidad.

## 9. Pipeline CI/CD con GitHub Actions

El workflow se encuentra en:

`.github/workflows/ci.yml`

Se ejecuta cuando se realizan cambios en la rama `main` o se generan solicitudes de integración dirigidas a dicha rama.

Etapas del pipeline:

1. Descarga del código desde GitHub.
2. Configuración de Node.js 24.
3. Instalación de dependencias mediante `npm ci`.
4. Análisis estático con ESLint.
5. Ejecución de pruebas automatizadas con Jest y cobertura.
6. Configuración de Docker Buildx.
7. Autenticación en GitHub Container Registry.
8. Construcción y publicación de la imagen Docker.

La publicación de imágenes utiliza las etiquetas `latest` y `sha`.

## 10. Publicación de imágenes en GHCR

El pipeline publica automáticamente la imagen en:

```text
ghcr.io/marcos-mg-1/pipeline-devops-itla:latest
```

Para descargarla:

```bash
docker pull ghcr.io/marcos-mg-1/pipeline-devops-itla:latest
```

## 11. Despliegue automatizado en Render

La aplicación está desplegada en Render mediante un servicio Web Service que utiliza el Dockerfile del repositorio.

Configuración:

- Entorno: Docker.
- Rama: `main`.
- Plan: Free.
- Auto-Deploy: On Commit.
- Health Check Path: `/health`.

Render detecta los nuevos commits en GitHub, construye la imagen desde el repositorio y despliega la nueva versión automáticamente.

**URL de producción:**

https://pipeline-devops-itla.onrender.com/

Nota: el plan gratuito de Render no incluye discos persistentes. Por tanto, los datos de SQLite pueden perderse al reiniciar o desplegar nuevamente el servicio.

## 12. Monitoreo y alertas

La aplicación implementa:

- Endpoint `/health` para verificar la disponibilidad.
- Endpoint `/metrics` para consultar solicitudes, errores, tareas y tiempo activo.
- Logs JSON para registrar solicitudes HTTP.
- Alertas en consola cuando se registran cinco nuevos errores HTTP 500.

## 13. Lecciones aprendidas

Durante el desarrollo del proyecto se practicaron conceptos de integración y entrega continua, automatización de pruebas, análisis estático, contenedores, publicación de imágenes Docker, monitoreo y despliegue automatizado.

También se comprobó la importancia de utilizar pruebas automatizadas y verificaciones de salud para mantener la calidad y disponibilidad de una aplicación.

---

**Proyecto final – Electiva I: Introducción a DevOps**  
**Instituto Tecnológico de Las Américas (ITLA)**  
**Período 2026-C-3**