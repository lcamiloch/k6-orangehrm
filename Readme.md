# Pruebas de Rendimiento con k6 para OrangeHRM

![CI/CD con k6 y GitHub Actions](https://k6.io/docs/images/k6-logo-black.svg)

## Descripción y Propósito

Este repositorio contiene los scripts y la configuración necesarios para ejecutar pruebas de rendimiento automatizadas contra la API de login de la plataforma OrangeHRM.

El propósito principal de este proyecto es:

-   **Evaluar el rendimiento** del endpoint de autenticación bajo una carga de usuarios concurrentes.
-   **Identificar cuellos de botella** y puntos de quiebre en el sistema.
-   **Validar** que la API cumple con los Acuerdos de Nivel de Servicio (SLAs) de tiempo de respuesta definidos.
-   **Integrar las pruebas de rendimiento** en un flujo de CI/CD para detectar regresiones de rendimiento de forma temprana.

---



## Tecnologías Utilizadas

| Tecnología                                                   | Versión   | Descripción                                                              |
| ------------------------------------------------------------ | --------- | ------------------------------------------------------------------------ |
| [**k6**](https://k6.io/)                                     | `v0.40.0+` | La herramienta principal para la ejecución de las pruebas de carga.      |
| [**JavaScript (ES6)**](https://developer.mozilla.org/es/docs/Web/JavaScript) | `ES2015+` | Lenguaje utilizado para escribir los scripts de prueba en k6.            |
| [**Node.js**](https://nodejs.org/en/)                        | `v18.x+`  | Requerido para ejecutar el generador de reportes HTML.                   |
| [**npm**](https://www.npmjs.com/)                            | `v9.x+`   | Gestor de paquetes de Node.js, utilizado para instalar `k6-html-reporter`. |
| [**k6-html-reporter**](https://www.npmjs.com/package/k6-html-reporter) | `v1.2.0+` | Librería para convertir la salida JSON de k6 a un reporte HTML.          |
| [**GitHub Actions**](https://github.com/features/actions)    | `N/A`     | Plataforma de CI/CD utilizada para automatizar la ejecución de las pruebas. |

---

## Guía de Instalación y Ejecución Local

Sigue estos pasos para configurar y ejecutar el proyecto en tu máquina local desde cero.

### 1. Prerrequisitos

Asegúrate de tener instaladas las siguientes herramientas:

-   [Git](https://git-scm.com/downloads)
-   [k6](https://k6.io/docs/getting-started/installation/)
-   [Node.js y npm](https://nodejs.org/en/download/)

### 2. Clonar el Repositorio

Abre tu terminal y clona este repositorio en tu máquina local.

```bash
git clone https://github.com/lcamiloch/k6-orangehrm.git
cd performance_k6
```

### 3. Instalar el Generador de Reportes

Instala `k6-html-reporter` de forma global usando npm. Esto te permitirá ejecutar el comando desde cualquier ubicación en tu terminal.

```bash
npm install -g k6-html-reporter
```

### 4. Ejecutar la Prueba de Carga

Ejecuta el siguiente comando en tu terminal para iniciar la prueba de carga. Este comando hará lo siguiente:
- Define las credenciales como variables de entorno.
- Ejecuta la prueba de k6 y guarda los resultados en `results.json`.
- Genera el reporte `summary-report.html` a partir del archivo JSON.

**Para Windows (PowerShell):**
```powershell
$env:HRM_USERNAME="Admin"; $env:HRM_PASSWORD="admin123"; k6 run scripts\login-test.js --out json=results.json; npx k6-html-reporter --html results.json -o summary-report.html
```

**Para Linux o macOS (Bash):**
```bash
export HRM_USERNAME="Admin"
export HRM_PASSWORD="admin123"
k6 run scripts/login-test.js --out json=results.json && npx k6-html-reporter --html results.json -o summary-report.html
```

*(Nota: Asegúrate de que tu script de prueba esté dentro de una carpeta `scripts/` o ajusta la ruta en el comando si es necesario).*

### 5. Ver el Reporte

Una vez que el comando finalice, se habrá creado un archivo llamado `summary-report.html` en la raíz de tu proyecto. Ábrelo con cualquier navegador web para ver un desglose visual y detallado de los resultados de la prueba de rendimiento.

## 👨‍💻 Creado por

**Camilo Chaparro**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Camilo_Chaparro-0077B5?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/tu-perfil/)
