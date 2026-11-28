# Proyecto Login (HTML + CSS + JavaScript)

Aplicación web sencilla para crear una cuenta, iniciar sesión y mostrar una página de bienvenida. Está construida con HTML, CSS y JavaScript, sin dependencias externas.

## Funcionalidades

### Implementadas

- **Validación en tiempo real**: valida nombre, correo y contraseña mientras se escriben.
- **querySelector**: selecciona los formularios, campos y mensajes de error del HTML.
- **Expresiones regulares**: comprueba el formato del correo y los requisitos de la contraseña.
- **localStorage**: guarda la lista de usuarios y la sesión activa en el navegador.
- **Arreglos**: almacena usuarios y busca coincidencias durante el inicio de sesión.
- **window.location**: redirige entre las páginas de registro, inicio de sesión e inicio.
- **Control de sesión**: muestra el nombre del usuario y permite cerrar sesión.

### FormData (Realizar Aprendiz) — Completado

- En `inicio.html` se agregó un formulario de **Registro de Producto** con **16 campos**.
- Se utiliza `document.querySelector` para obtener el formulario y los contenedores.
- Se utiliza la API **FormData** para:
  - Validar que ningún campo quede vacío.
  - Convertir los datos del formulario a un objeto.
  - Guardarlos en `localStorage` bajo la clave `productosRegistrados`.
- Los productos registrados se muestran dinámicamente en la misma página.

## Estructura de carpetas

```
proyecto-login/
├── index.html          # Página de inicio de sesión
├── inicio.html         # Página de bienvenida + formulario de productos
├── registro.html       # Formulario para crear una cuenta
├── README.md
├── css/
│   └── estilos.css     # Estilos compartidos
└── js/
    ├── inicio.js       # Sesión activa, cierre de sesión y FormData de productos
    ├── login.js        # Validación de credenciales e inicio de sesión
    └── registro.js     # Validaciones y registro de usuarios
```

## Cómo probar

1. Abre `registro.html` y crea una cuenta (nombre ≥ 3 caracteres, correo válido, contraseña segura).
2. Inicia sesión desde `index.html`.
3. En `inicio.html` verás tu nombre y el formulario de productos.
4. Completa los 16 campos y guarda. Los productos aparecen debajo y se persisten en `localStorage`.
5. Cierra sesión y vuelve a entrar: los productos siguen ahí.

## Guías de referencia

- Validaciones con JavaScript
- Query Selector
- FormData (MDN)
