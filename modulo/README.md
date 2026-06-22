# Proyecto React + Vite con Backend PHP

Este proyecto es una solución que integra un entorno de **React** (generado con Vite) y un **Backend ligero en PHP** para demostrar conceptos clave del desarrollo web moderno, tales como el enrutamiento, el estado global, consumo de APIs y manejo de formularios.

## Estructura del Proyecto

El proyecto está dividido en dos grandes secciones ubicadas en esta carpeta:

1. **/backend**: Contiene los endpoints y APIs construidas en PHP plano que funcionan de cara a la base de datos (simulada) y proporcionan datos en JSON.
2. **/frontend**: Aplicación React creada con Vite que consume el Backend.

```
modulo/
├── backend/
│   └── api/
│       ├── products.php   # API (GET) que provee el catálogo de productos
│       └── contact.php    # API (POST) que recibe formularios de contacto
└── frontend/
    ├── src/
    │   ├── components/    # Componentes modulares y reutilizables (Botón, Carta, Header, etc.)
    │   ├── context/       # Estado global (CartContext para el carrito de compras)
    │   ├── pages/         # Páginas (Home, Productos, Contacto, Carrito)
    │   ├── App.jsx        # Configuración de Rutas (React Router)
    │   └── main.jsx       # Punto de entrada de React
    ├── package.json
    └── ...
```

## Conceptos de React Implementados

- **Componentes Funcionales y Props**: Componentes dinámicos que reciben información mediante `props` (`<Button>`, `<Card>`).
- **Estado (useState)**: Un ejercicio básico de contador en la página de inicio, además de la gestión de campos (formularios controlados) en el formulario de contacto.
- **Efectos (useEffect)**: Uso de `fetch()` al cargar la página de **Productos** para traer de manera asíncrona la información desde el backend en PHP.
- **Listas (map y fragments)**: Iteración sobre arrays de datos para renderizar múltiples elementos (catálogo y carrito de compras).
- **Context API (Estado global)**: Un Contexto general (`CartContext`) que envuelve a la aplicación para manejar de forma unificada la adición, remoción y sumatoria del Carrito en todas las páginas.
- **Enrutamiento (React Router DOM)**: Navegación de una sola página (SPA) fluida entre `Home`, `Productos`, `Carrito` y `Contacto` sin recargar el navegador.

## Requisitos de Instalación

Para correr este proyecto necesitas:

- **Node.js**: Para arrancar el frontend hecho con React + Vite.
- **XAMPP / Servidor Apache**: Para ejecutar los archivos `.php` como un backend real.

## Instrucciones de Ejecución

1. **Arrancar el Backend (PHP)**
   Asegúrate de que tu servidor **Apache de XAMPP** esté encendido.
   El backend se aloja automáticamente en: 
   `http://localhost/react/REACT/modulo/backend/api/`

2. **Instalar Dependencias de React**
   Abre una terminal, ingresa a la carpeta `frontend` e instala los paquetes:
   ```bash
   cd frontend
   npm install
   ```

3. **Correr el Frontend (Vite)**
   En la misma terminal, ejecuta el modo de desarrollo:
   ```bash
   npm run dev
   ```
   *La consola indicará en qué puerto se está corriendo (normalmente `http://localhost:5173`). Haz clic en el enlace para abrir la aplicación en tu navegador.*

## Consideraciones Adicionales

- **CORS**: Los archivos en la carpeta `backend/api` están configurados (`header("Access-Control-Allow-Origin: *");`) para aceptar peticiones provenientes del puerto local que abre Vite.
- Si en algún momento cambias la ubicación de los archivos en XAMPP, recuerda actualizar la ruta de `fetch()` en los archivos `src/pages/Productos.jsx` y `src/pages/Contacto.jsx` para que apunte correctamente a tu localhost.
