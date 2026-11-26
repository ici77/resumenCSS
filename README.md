# Manual esencial de CSS

Manual en español para aprender CSS de forma autodidacta. Incluye explicaciones,
ejemplos con resultados visuales, prácticas e infografías, desde los conceptos
básicos hasta Flexbox, Grid y diseño responsive.

El proyecto está desarrollado con [Astro](https://astro.build/) y genera un
sitio estático.

## Requisitos

- Node.js 22 o superior y npm 9.6.5 o superior.

## Instalación y uso

Desde la carpeta del proyecto, instala las dependencias:

```bash
npm ci
```

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre la dirección que aparece en la terminal, normalmente
`http://localhost:4321/`. Para detener el servidor, pulsa `Ctrl+C`.

## Construcción y vista previa

```bash
npm run build
npm run preview
```

El primer comando genera el sitio estático en `dist/`. El segundo permite
previsualizar esa compilación localmente; muestra su dirección en la terminal.
Ejecuta de nuevo `npm run build` antes de previsualizar cambios nuevos.

## Estructura

- `src/pages/`: páginas y temas del manual.
- `src/components/`: componentes reutilizables, como ejercicios e infografías.
- `src/layouts/`: estructura compartida de las páginas.
- `src/styles/` y `src/scripts/`: estilos y comportamiento compartidos.
- `public/images/`: imágenes públicas usadas por el sitio. Se referencian desde
  las páginas mediante rutas como `/images/nombre.png`.
- `images/`: imágenes originales almacenadas fuera de los recursos públicos.
- `astro.config.mjs`: configuración de Astro.
- `package-lock.json`: versiones de dependencias utilizadas por `npm ci`.

Las carpetas `node_modules/`, `.astro/` y `dist/` se generan localmente y no
deben añadirse al repositorio.
