# Manual de Operaciones
## Pipeline DevOps ITLA – Gestión de Tareas

### 1. Introducción

Este manual describe los procedimientos básicos para ejecutar, supervisar y mantener la aplicación de gestión de tareas desarrollada con Node.js, Express y SQLite.

### 2. Iniciar la aplicación localmente

**Requisitos:**
- Node.js 24.
- npm.
- Git.

Clonar el repositorio:

```bash
git clone https://github.com/Marcos-MG-1/pipeline-devops-itla.git
cd pipeline-devops-itla
```

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor:

```bash
npm start
```

La aplicación estará disponible en:

http://localhost:3000

### 3. Ejecutar pruebas y análisis estático

Para ejecutar las pruebas automatizadas:

```bash
npm test
```

Para realizar el análisis estático:

```bash
npm run lint
```

Ambos procedimientos permiten verificar el funcionamiento y la calidad del código.

### 4. Administración de Docker

Construir la imagen:

```bash
docker build -t tareas-devops:1.0 .
```

Crear el volumen persistente:

```bash
docker volume create tareas-data
```

Iniciar el contenedor:

```bash
docker run -d --name tareas-app -p 3000:3000 -v tareas-data:/app/data tareas-devops:1.0
```

Consultar los contenedores activos:

```bash
docker ps
```

Detener el contenedor:

```bash
docker stop tareas-app
```

Iniciar nuevamente el contenedor:

```bash
docker start tareas-app
```

Eliminar el contenedor:

```bash
docker rm -f tareas-app
```

**Importante:** eliminar el contenedor no elimina el volumen `tareas-data`, siempre que no se elimine expresamente.

### 5. Monitoreo de la aplicación

La aplicación dispone de dos endpoints principales.

**Estado de salud:**

```text
http://localhost:3000/health
```

Comprueba que la aplicación y la base de datos SQLite estén disponibles.

**Métricas:**

```text
http://localhost:3000/metrics
```

Permite consultar:
- Cantidad de solicitudes.
- Cantidad de errores HTTP 500.
- Cantidad de tareas registradas.
- Tiempo de actividad del servidor.

### 6. Consulta de logs

Para consultar los registros del contenedor:

```bash
docker logs tareas-app
```

Para observarlos en tiempo real:

```bash
docker logs -f tareas-app
```

Los registros utilizan formato JSON e incluyen información de las solicitudes HTTP.

### 7. Sistema de alertas

La aplicación genera una alerta en los logs cuando se registran cinco nuevos errores HTTP 500.

Para consultar los registros:

```bash
docker logs tareas-app
```

Las alertas permiten identificar situaciones que requieren revisión.

### 8. Despliegue automatizado

El proyecto utiliza GitHub Actions y Render para automatizar el proceso de integración y despliegue.

Para publicar cambios:

```bash
git add .
git commit -m "Descripcion del cambio"
git push origin main
```

Después de subir los cambios:

1. GitHub Actions ejecuta el pipeline.
2. Se realizan las verificaciones estáticas.
3. Se ejecutan las pruebas automatizadas.
4. Se construye la imagen Docker.
5. Se publica la imagen en GitHub Container Registry cuando corresponde.
6. Render detecta el nuevo commit y realiza un nuevo despliegue.

**Aplicación publicada:**

https://pipeline-devops-itla.onrender.com/

**Repositorio:**

https://github.com/Marcos-MG-1/pipeline-devops-itla

### 9. Solución de problemas comunes

| Problema | Posible solución |
|---|---|
| El servidor no inicia | Verificar que las dependencias estén instaladas y que el puerto esté disponible |
| Docker no inicia | Comprobar que Docker Desktop esté ejecutándose |
| La base de datos no conecta | Revisar los logs y verificar la ruta de almacenamiento |
| Las pruebas fallan | Ejecutar `npm test` y revisar los mensajes de error |
| ESLint muestra errores | Ejecutar `npm run lint` y corregir los problemas indicados |
| Render no actualiza la aplicación | Revisar el historial de despliegues y los logs del servicio |

### 10. Consideraciones importantes

- El contenedor local utiliza el volumen Docker `tareas-data` para conservar la información de SQLite.
- El plan gratuito de Render no incluye discos persistentes, por lo que los datos de SQLite pueden perderse al reiniciar o desplegar nuevamente el servicio.
- La aplicación puede entrar en suspensión por inactividad en el plan gratuito de Render.
- Es importante revisar periódicamente los logs y el estado de salud de la aplicación.

---

**Proyecto final – Electiva I: Introducción a DevOps**  
**Instituto Tecnológico de Las Américas (ITLA)**  
**Período 2026-C-3**