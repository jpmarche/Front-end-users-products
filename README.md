# Front-end Users & Products 🚀

Este es el repositorio del frontend para la gestión de usuarios y productos. Está desarrollado utilizando **React** y empaquetado con **Vite**. 

La aplicación está diseñada para ejecutarse en un **entorno local** y requiere comunicarse con el servidor backend en funcionamiento para poder listar, crear o modificar los datos.

---

## 🛠️ Tecnologías Utilizadas

* **React** - Librería de JavaScript para construir interfaces de usuario.
* **Vite** - Herramienta de construcción y empaquetado rápida para el desarrollo.
* **JavaScript (ES6+)** - Lenguaje de programación principal.
* **CSS3** - Estilos y diseño visual de la interfaz.

---

## 🤖 Créditos de Desarrollo

Este proyecto fue estructurado, desarrollado y optimizado con la ayuda de la inteligencia artificial **Gemini** de Google, facilitando las mejores prácticas de código y configuraciones del ecosistema React.

---

## 📋 Requisitos Previos

Antes de levantar este frontend, asegúrate de cumplir con lo siguiente:
1. Tener instalado [Node.js](https://nodejs.org) en tu equipo.
2. **Tener el servidor Backend encendido y corriendo** (por defecto en `http://localhost:5000` o el puerto que use tu API).

---

## 💻 Instalación y Ejecución Local

Sigue estos pasos en tu terminal para levantar el entorno de desarrollo:

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com
   ```

2. **Navegar al directorio del proyecto:**
   ```bash
   cd Front-end-users-products
   ```

3. **Instalar las dependencias de Node:**
   ```bash
   npm install
   ```

4. **Configurar el enlace con el Backend:**
   Verifica que los componentes de la carpeta `src/` (como las llamadas `fetch` ) apunten correctamente a la dirección de tu servidor local en funcionamiento:
   ```javascript
   // Ejemplo de conexión local en el código:
   const respuesta = await fetch("http://localhost:3000/api/users");
   ```

5. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

Una vez ejecutado el comando, la terminal te proporcionará un enlace local (normalmente `http://localhost:5173`) para abrir la aplicación en tu navegador.

---

## 📦 Comandos Disponibles

* `npm run dev`: Inicia el servidor local de desarrollo con recarga rápida (HMR).
* `npm run build`: Compila y optimiza la aplicación para producción en la carpeta `dist`.

