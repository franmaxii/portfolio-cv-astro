# CV / Portfolio — Franco Barrionuevo

Presentación para buscar empleo remoto (el link que va en LinkedIn), hecha con
**Astro 6** y **Tailwind CSS v4**. Para clientes está franmaxi.dev; este sitio es para
reclutadores y entrevistadores.

Diseño y decisiones: [docs/designs/cv-busqueda-empleo.md](docs/designs/cv-busqueda-empleo.md).

## Estructura

- `/` (español, completo): portada, proyectos, cómo trabajo, automatización, experiencia,
  habilidades y contacto.
- `/en/` (inglés, corto): idioma de trabajo, título, método, proyectos y contacto. El detalle
  queda en la versión en español y en el PDF.
- Fondo oscuro, Archivo condensada para los títulos y un solo color de acento (naranja).
  Funciona sin JavaScript: el único script agrega la clase `js` al `<html>`.

El diseño anterior (escritorio estilo Windows XP) está guardado completo, con su historial de git,
en `../portfolio-cv-astro-xp-backup`.

```
src/
├── assets/capturas/           # Capturas reales de cada sitio (1440×900)
├── assets/foto.png            # Foto de perfil (se muestra en blanco y negro)
├── data/cv.ts                 # TODO el contenido de /, /en/ y del PDF
├── layouts/Layout.astro       # <head>: idioma, hreflang, SEO, Open Graph, JSON-LD (Person)
├── pages/index.astro          # Página en español
├── pages/en/index.astro       # Página en inglés
├── components/
│   └── PrintCV.astro          # CV en blanco y negro (solo al imprimir / PDF ATS)
└── styles/global.css          # Tailwind v4: colores, fuentes (Archivo + IBM Plex Mono) y estilos de impresión
```

## Datos (`src/data/cv.ts`)

Regla: cada frase tiene que poder explicarse en una entrevista.

| Export | Qué tiene |
| :-- | :-- |
| `actualizado` | Fecha que se muestra en el pie y en el PDF. |
| `perfil` | Nombre, título (es/en), modalidad, contacto, frase de portada, resumen y `metodo` (pasos y ejemplos de "Cómo trabajo"; si `ejemplos` está vacío, el bloque no se muestra). |
| `idiomas` | Idiomas con nivel. |
| `estados` | Etiqueta de cada estado de proyecto (`produccion-cliente`, `producto-propio`, `demo-frontend`) y si se muestra el punto verde. |
| `proyectos` | Cada proyecto: `estado`, `resumen` y `resumenEn`, `problema`, `funciones`, `miParte` (lo que hizo Franco), `parteAgente` (lo que escribió el agente de IA), `pasos` ("Cómo está armado") y `stack` ("Con qué corre"). |
| `automatizacion` | Servicios del servidor, notas y el flujo de n8n del casting (los nodos con `error: true` salen en naranja). |
| `experiencia`, `formacion` | Trabajos y estudios. |
| `habilidades` | Dos niveles: `defiendo` (lo puedo explicar sin el agente) y `conAgente` (implementado con el agente en mis proyectos). |
| `en` | Textos fijos de la página en inglés. |

### Agregar un proyecto

1. Guardá una captura del sitio (1440×900, JPG) en `src/assets/capturas/`.
2. Importala arriba de `src/data/cv.ts` y sumá un objeto al array `proyectos` con todos los
   campos de la interfaz `Proyecto` (TypeScript avisa si falta alguno).
3. Elegí el `estado` con honestidad: una demo sin backend es `demo-frontend`.

El proyecto aparece en `/`, en `/en/` y en el PDF.

### CV en PDF (para ATS)

El botón "Descargar CV (PDF)" abre `public/cv-franco-barrionuevo.pdf`, que es una copia fija.
**Cada vez que cambies `src/data/cv.ts`, regeneralo**: `npm run build && npm run preview`,
abrí el sitio, Ctrl+P → "Guardar como PDF" (sin encabezados ni pies de página) y reemplazá el
archivo en `public/`. La versión de impresión sale de `src/components/PrintCV.astro`: una sola
columna, títulos estándar y texto plano, para que los filtros ATS lo lean bien. Tiene que
quedar en dos páginas como máximo.

## Comandos

| Comando          | Acción                                        |
| :--------------- | :-------------------------------------------- |
| `npm install`    | Instala dependencias                          |
| `npm run dev`    | Servidor local en `localhost:4321`           |
| `npm run build`  | Build de producción en `./dist/`            |
| `npm run preview`| Previsualiza el build                         |

## Antes de publicar

1. Actualizar `actualizado` en `src/data/cv.ts`.
2. Regenerar el PDF (ver arriba).
3. Si cambió la portada, regenerar `public/og-v2.png` (1200×630, portada sin barra superior).
   Si la imagen cambia mucho, usar un nombre nuevo para que LinkedIn no muestre la vieja.
4. `npm run build` sin errores.
5. Publicar primero a una dirección de prueba (`npx wrangler pages deploy dist --branch preview`)
   y revisarla en celular y compu.
6. Publicar en producción.
7. Pasar el link por el Post Inspector de LinkedIn.

## Deploy

Cloudflare Pages (`wrangler.json`, salida en `./dist`).

> **Cuidado:** `wrangler.json` hoy dice `"name": "franmaxi-dev-web"`, que es el proyecto de
> **FranMaxi.dev**. Publicar con ese nombre pisa el sitio de clientes. Antes de publicar hay que
> confirmar en el panel de Cloudflare qué proyecto sirve francobarrionuevo.cv y poner ese nombre.
