# ThCarpent

**Muebles y servicios de carpintería.**
*Diseño simple. Madera real. Grandes proyectos.*

ThCarpent es un prototipo web que conecta a **clientes** con **carpinteros**. Los clientes exploran un catálogo de muebles, guardan favoritos y piden trabajos a medida. Los carpinteros publican sus productos y conversan con sus clientes.

Está hecho con HTML, CSS y JavaScript puro, sin frameworks ni dependencias. Todo funciona abriendo los archivos en el navegador.

> **Estado:** prototipo de interfaz. Aún no tiene backend: la sesión, las cuentas, los favoritos, las publicaciones y los mensajes se guardan en el navegador (`localStorage`).

---

## Características

### Para visitantes
- Página de inicio con buscador, categorías y productos destacados.
- Catálogo completo con **búsqueda**, **filtro por categorías** y **filtro por favoritos**.
- Registro de cuenta como **cliente** o **carpintero**, e inicio de sesión.
- Si intentan guardar favoritos, crear un pedido personalizado o abrir mensajes, aparece un aviso para **iniciar sesión** y, al entrar, regresan a donde estaban.

### Para clientes
- Pantalla de inicio personalizada con su nombre.
- Favoritos guardados con el corazón de cada producto.
- **Pedido personalizado:** tipo de mueble, medidas (alto, ancho y profundidad), tipo de madera con sugerencias y una muestra visual de la madera elegida, y una descripción breve.
- **Mensajería** con el carpintero. El pedido llega como una tarjeta dentro de la conversación.

### Para carpinteros
- Panel con contadores y lista de **Mis publicaciones**.
- Formulario para **publicar un producto** (nombre, categoría, descripción, precio, fotografías y disponibilidad). Solo es accesible para cuentas de carpintero.
- **Mensajería** con sus clientes.

### Diseño
- Paleta con la regla 60-30-10: marfil cálido `#F5F1E8`, café madera `#6B4226` y ámbar artesanal `#D99A36`.
- Tipografía **Inter**.
- Diseño responsive: menú lateral desplegable y barra de navegación inferior en móvil.
- Accesibilidad básica: etiquetas ARIA, foco visible, navegación con teclado en el menú, el aviso de sesión y el selector de madera, y respeto a `prefers-reduced-motion`.

---

## Estructura del proyecto

```
ThCarpent/
├── index.html          Página pública de inicio
├── login.html          Inicio de sesión
├── registro.html       Registro de cuenta (cliente o carpintero)
├── catalogo.html       Catálogo completo (público)
├── cliente.html        Pantalla del cliente
├── personalizado.html  Formulario de pedido personalizado (cliente)
├── carpintero.html     Panel del carpintero
├── publicar.html       Formulario para publicar producto (carpintero)
├── mensajes.html       Mensajería cliente ↔ carpintero
├── app.js              Sesión simulada, favoritos, maderas, menú y aviso de login
├── styles.css          Estilos de todo el sitio
└── img/                (opcional) fotos de productos y del hero
```

### Quién puede ver cada página

| Página | Visitante | Cliente | Carpintero |
|---|:---:|:---:|:---:|
| `index.html`, `catalogo.html`, `login.html`, `registro.html` | ✅ | ✅ | ✅ |
| `cliente.html`, `personalizado.html` | ❌ | ✅ | ❌ |
| `carpintero.html`, `publicar.html` | ❌ | ❌ | ✅ |
| `mensajes.html` | ❌ | ✅ | ✅ |

Quien no tiene permiso es redirigido a su pantalla o al inicio de sesión.

---

## Cómo ejecutarlo

No necesitas instalar nada.

1. Clona el repositorio:
   ```bash
   git clone https://github.com/<tu-usuario>/ThCarpent.git
   cd ThCarpent
   ```
2. Abre `index.html` en tu navegador.

También puedes usar la extensión **Live Server** de VS Code (clic derecho en `index.html` → *Open with Live Server*), que recarga la página al guardar cambios.

### Probar sin registrarte (modo demo)

Agrega `?demo=` a la dirección de cualquier panel:

- `cliente.html?demo=cliente`
- `carpintero.html?demo=carpintero`

Para ver una conversación completa: como cliente envía un pedido desde `personalizado.html`. Después abre `carpintero.html?demo=carpintero`, entra a **Mensajes** y responde. En esta versión el carpintero ve todas las conversaciones guardadas en el navegador.

Para reiniciar los datos de prueba, borra el almacenamiento del sitio desde las herramientas del navegador (*Application → Local Storage*).

---

## Personalización

- **Colores y medidas:** están como variables CSS al inicio de `styles.css` (`:root`).
- **Fotos:** los productos usan vetas de madera hechas con CSS. Para usar fotos reales, guarda `hero.jpg`, `mesa.jpg`, `estanteria.jpg` y `silla.jpg` en la carpeta `img/` y ajusta las clases del catálogo en `styles.css`.
- **Productos del catálogo:** están en el arreglo `PRODUCTOS` dentro de `catalogo.html`.
- **Tipos de madera:** están en el arreglo `MADERAS` de `app.js`.

---

## Limitaciones conocidas

Al ser un prototipo sin servidor:

- Las cuentas, publicaciones, favoritos y mensajes viven solo en el navegador de cada persona.
- El inicio de sesión busca el correo registrado en ese navegador y **no verifica la contraseña**.
- Las fotos del formulario de publicar no se guardan, solo el texto.
- La protección de páginas por rol se hace en el navegador, por lo que **no es segura**. Con un backend, la validación debe hacerse también en el servidor.
- Los productos y los carpinteros del formulario de pedido son datos de ejemplo.

---

## Próximos pasos

- [ ] Backend con autenticación real (contraseñas cifradas y sesiones).
- [ ] Base de datos para productos, usuarios, favoritos y mensajes.
- [ ] Subida y almacenamiento de fotografías.
- [ ] Página de detalle de producto.
- [ ] Perfil de usuario y de carpintero.
- [ ] Mensajes en tiempo real y notificaciones.
- [ ] Edición y eliminación de publicaciones.

---

## Tecnologías

- HTML5
- CSS3 (variables, Grid y Flexbox)
- JavaScript (ES5 compatible, sin librerías)
- Fuente [Inter](https://fonts.google.com/specimen/Inter) desde Google Fonts

---

## Licencia

Elige una licencia para tu repositorio (por ejemplo MIT) y agrega aquí su nombre y el archivo `LICENSE`.
