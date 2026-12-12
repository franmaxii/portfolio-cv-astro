# francobarrionuevo.cv: presentación para buscar trabajo remoto

*   **Autor:** franmaxii (Franco Barrionuevo)
*   **Estado:** Propuesto
*   **Fecha:** 2026-12-11

--------------------------------------------------------------------------------

## Resumen

francobarrionuevo.cv es el link que Franco pone en LinkedIn. Este diseño lo
convierte en su presentación para conseguir un **trabajo remoto en una empresa
que trabaje en español** (España, Latinoamérica o empresas de EE. UU. con
equipos hispanos). Los clientes freelance siguen en un sitio aparte,
franmaxi.dev.

El sitio presenta a Franco como **"Desarrollador de IA aplicada · Automatización
e integraciones con LLMs"**. Cuenta con honestidad cómo trabaja: Franco define
qué se construye, prueba en dispositivos reales, integra APIs y servicios, y
opera lo que publica; un agente de IA (Claude Code) escribe la mayor parte del
código. Todo lo que diga el sitio tiene que poder explicarlo en una entrevista,
en español.

El sitio ya existe (Astro 6 + Tailwind v4, una sola página oscura y su versión
en PDF para ATS, todo generado desde `src/data/cv.ts`). Este diseño cambia
sobre todo **textos y datos**, agrega una página corta en inglés y define cómo
publicarlo sin pisar franmaxi.dev. No cambia el diseño visual.

## El problema

Hoy el sitio trabaja en contra del objetivo, por cinco motivos:

1.  **Afirma cosas que Franco no puede sostener.** Frases como "Diseño,
    programo y automatizo. El producto entero." o "Hago el diseño, el backend
    sobre Cloudflare…", los pasos técnicos en primera persona ("el servidor
    revisa cada puntaje…") y un stack con React, Svelte, Drizzle y Python dan a
    entender que Franco escribió código que escribió el agente. Una sola
    pregunta técnica ("contame el esquema de la base") lo deja expuesto, y
    desde ahí el entrevistador desconfía de todo lo demás.
2.  **Esconde lo que Franco sí sabe.** Su punto fuerte es un servidor propio
    con Docker Compose (n8n, Evolution API para WhatsApp, NocoDB) con copia de
    seguridad nocturna, pero el sitio dice "todo corre en Cloudflare, sin
    servidores que cuidar" y Docker no aparece en ningún lado. El flujo real de
    n8n que tiene en los datos nunca se muestra. Lo mismo pasa con su trabajo
    de QA, su criterio de front y el diseño del juego de El Docke.
3.  **Le habla a un cliente, no a un empleador.** "Disponible para proyectos y
    empleo", "Por qué yo", "¿Tenés una idea? Construyámosla.", FranMaxi.dev como
    proyecto ("le vendo a negocios…") y WhatsApp como botón principal le dicen a
    una empresa "freelancer que vende por su cuenta". Eso hace dudar de cuánto
    compromiso va a tener con el puesto.
4.  **No dice lo que un reclutador necesita en 30 segundos.** El título
    ("Full Stack Developer & Automation Engineer") es el equivocado y aparece
    chico y gris; no dice modalidad, zona horaria ni idiomas. Para un puesto
    remoto, que Franco trabaje en español y tenga inglés básico es un dato que
    filtra, y hoy no está.
5.  **El link de LinkedIn muestra la versión vieja.** El dominio todavía sirve
    un diseño anterior. Además, la configuración de publicación
    (`wrangler.json`) usa el nombre `franmaxi-dev-web`: si es el mismo proyecto
    de Cloudflare que sirve franmaxi.dev, publicar puede pisar el sitio de
    clientes.

**La solución propuesta:** reescribir el contenido para buscar empleo, con un
solo título usado en todos lados; contar la forma de trabajar con el agente
como un método con dueño claro; mostrar solo tecnologías que Franco defiende (y
separar las que están en sus proyectos pero implementó el agente); dar lugar a
la evidencia de automatización y servidor propio; marcar el estado real de cada
proyecto; sumar una página corta en inglés que aclare el idioma de trabajo; y
publicar de forma segura.

## Objetivos

Cada objetivo se puede verificar mirando el sitio publicado, el PDF o el código.

1.  **Un solo título en todos lados.** "Desarrollador de IA aplicada ·
    Automatización e integraciones con LLMs" (inglés: "Applied AI Developer ·
    Automation & LLM Integrations") aparece igual en la portada, el título de
    la página, la meta descripción, los datos para buscadores (JSON-LD), el PDF
    y el titular de LinkedIn. Sale de un único campo de datos.
2.  **Lo esencial en la primera pantalla.** Sin hacer scroll, en compu y en
    celular, se ve: nombre, título, "Remoto · Buenos Aires, Argentina (GMT-3)",
    "Español nativo · Inglés básico (escrito)" y "Buscando empleo remoto".
3.  **La forma de trabajar, contada con honestidad.** Una sección "Cómo trabajo"
    explica el ciclo (definir → el agente implementa → probar en dispositivos
    reales → corregir → publicar → operar) con al menos dos ejemplos concretos
    de Atomyco. Cada proyecto muestra "Mi parte" y "Parte del agente de IA", en
    la web y en una línea del PDF.
4.  **Ninguna afirmación que Franco no pueda explicar.** No queda ninguna frase
    en primera persona sobre código que escribió el agente. Las tecnologías van
    en dos niveles: "Uso y defiendo" e "Implementado con el agente en mis
    proyectos". React, Svelte, Drizzle, Python, Web Push, Anthropic SDK, VPN e
    ITIL desaparecen del sitio, del PDF y de los metadatos.
5.  **La evidencia de automatización a la vista.** El sitio muestra el servidor
    propio (Docker Compose con n8n, Evolution API y NocoDB, más la copia
    nocturna) y un flujo real de n8n explicado paso a paso, sin datos de
    clientes. La frase "sin servidores que cuidar" desaparece.
6.  **Le habla a un empleador.** No quedan "Por qué yo", "Construyámosla",
    "Hablemos", "Disponible para proyectos" ni "presupuesto". FranMaxi.dev sale
    de proyectos y de contacto (queda una línea neutra en la experiencia
    freelance). El contacto empieza por email y LinkedIn.
7.  **Estado real de cada proyecto.** Cada proyecto lleva una etiqueta que sale
    de los datos: "En producción · cliente", "Producto propio" o "Demo de
    frontend" (Plaza 787). No queda ningún "En línea" ni contador escrito a
    mano.
8.  **Página corta en inglés.** `/en/` existe, dice primero "Working language:
    Spanish (native). English: basic, written.", resume puesto, ubicación y
    proyectos en frases simples y enlaza al PDF en español. La página en
    español y la inglesa se enlazan entre sí y cada una declara su idioma.
9.  **El PDF coincide con el sitio.** El PDF en español conserva su dirección
    actual (`/cv-franco-barrionuevo.pdf`), muestra el título nuevo, una sección
    de idiomas, "Mi parte" por proyecto y la fecha de última actualización.
10. **Publicación segura.** Antes de publicar se confirma qué proyecto de
    Cloudflare sirve francobarrionuevo.cv. Se publica primero en una dirección
    de prueba, Franco la aprueba, y existe una forma de volver a la versión
    anterior. franmaxi.dev no cambia.

## No objetivos

*   **Rediseño visual.** Se mantiene el diseño oscuro actual; solo cambian
    textos, datos y la estructura mínima para las secciones nuevas.
*   **Copia completa en inglés o PDF en inglés.** La página en inglés es una
    pantalla corta. El PDF en inglés queda para cuando lo pida un reclutador.
*   **Backend, CMS, formulario de contacto o blog.** El sitio sigue siendo
    estático.
*   **Chatbot "preguntale a mi CV".** Suma backend, costo, riesgo de abuso y de
    que invente datos, que es lo contrario de lo que busca este diseño.
*   **Porcentajes o gráficos de "cuánto hizo la IA".** No se pueden verificar.
*   **Proyectos nuevos hechos para el portfolio** y **cambios en franmaxi.dev**.
*   **Publicar repositorios, flujos exportados o archivos de Docker.** En esta
    etapa la evidencia se muestra con diagramas y texto, para no filtrar
    secretos ni datos de clientes.
*   **Mostrar envíos masivos de WhatsApp.** El flujo de n8n se presenta como
    automatización de avisos, sin el paso "anti-bloqueo" como protagonista.
*   **Generar el PDF automáticamente al compilar.** Se sigue haciendo a mano, con
    una lista de pasos en el README.

## Preguntas abiertas

*   **Proyecto de Cloudflare de francobarrionuevo.cv**: se verificó que
    `franmaxi-dev-web.pages.dev` sirve **FranMaxi.dev**, no el CV. Si este repo
    se publica con el `wrangler.json` actual, reemplaza el sitio de clientes. El
    dominio francobarrionuevo.cv lo sirve otro proyecto, cuyo nombre falta
    confirmar (panel de Cloudflare → Workers y Pages, o
    `npx wrangler pages project list` con la cuenta de Franco). También falta
    saber si ese proyecto publica por git (conectado a un repo de GitHub) o
    subiendo `dist/` a mano.
*   **Atomyco como cliente**: se presenta como la plataforma de Sergio Podeley
    (dato tomado del código del proyecto). Falta que Franco confirme que puede
    nombrarlo y si fue un trabajo pago.
*   **Ejemplos para "Cómo trabajo"**: hacen falta dos o tres situaciones reales de
    Atomyco contadas por Franco (por ejemplo, un error que encontró probando en
    el celular y cómo se lo devolvió al agente). El plan deja el lugar y no
    inventa los ejemplos.

## Recorridos principales

### Recorrido 1: Reclutador que llega desde LinkedIn (celular)

*   **Dado**: un reclutador de una empresa que trabaja en español ve el perfil
    de Franco en la app de LinkedIn y toca el link de "Destacado" o del
    encabezado (`https://francobarrionuevo.cv`).
*   **Cuando**: se abre la página en el navegador del celular.
*   **Entonces**: sin hacer scroll ve nombre, el título "Desarrollador de IA
    aplicada · Automatización e integraciones con LLMs", "Remoto · Buenos Aires,
    Argentina (GMT-3)", "Español nativo · Inglés básico (escrito)" y "Buscando
    empleo remoto". Un botón lleva a los proyectos y otro descarga el CV en PDF.
    En los primeros dos scrolls aparece el índice de proyectos, cada uno con su
    estado real.

### Recorrido 2: Entrevistador técnico revisa antes de la entrevista (compu)

*   **Dado**: el reclutador le pasó el link a un entrevistador técnico.
*   **Cuando**: el entrevistador lee un proyecto, "Cómo trabajo" y la sección de
    automatización.
*   **Entonces**: entiende qué hizo Franco y qué hizo el agente en cada proyecto,
    ve el servidor propio y el flujo real de n8n explicados paso a paso, y cada
    tecnología mencionada está en uno de los dos niveles ("Uso y defiendo" /
    "Implementado con el agente"). No encuentra ninguna afirmación que Franco no
    pueda explicar.

### Recorrido 3: Reclutador o filtro que lee en inglés

*   **Dado**: alguien abre `https://francobarrionuevo.cv/en/`, o llega desde un
    buscador que muestra la versión en inglés.
*   **Cuando**: se carga la página.
*   **Entonces**: la primera línea dice "Working language: Spanish (native).
    English: basic, written." Debajo hay título, ubicación, zona horaria, los
    tres proyectos en una frase cada uno, el link al PDF en español y el link a
    la versión en español. La página declara `lang="en"` y apunta a la
    española como alternativa.

### Recorrido 4: Sistema de seguimiento de candidatos (ATS) lee el PDF

*   **Dado**: Franco adjunta `cv-franco-barrionuevo.pdf` en una postulación o el
    reclutador lo descarga.
*   **Cuando**: el ATS extrae el texto.
*   **Entonces**: obtiene, en orden y como texto plano: nombre, título nuevo,
    contacto, perfil, proyectos destacados con "Rol:" (la parte de Franco),
    experiencia, habilidades en dos niveles, idiomas y educación. No aparece
    ninguna tecnología de la lista eliminada.

### Recorrido 5: Franco cambia un dato

*   **Dado**: Franco quiere cambiar algo (un proyecto, una tecnología, el
    título).
*   **Cuando**: edita `src/data/cv.ts` y sigue la lista de pasos del README.
*   **Entonces**: el cambio aparece en la página en español, en la de inglés (si
    el dato se muestra ahí), en el PDF regenerado y en los metadatos, sin tocar
    otro archivo de contenido.

## Plan técnico

### Idea general

No cambia la arquitectura: sigue siendo un sitio estático de Astro con un solo
archivo de datos. Los cambios son tres:

1.  **El modelo de datos** de `src/data/cv.ts` se reorganiza: se agregan los
    campos que el sitio nuevo necesita (estado del proyecto, mi parte / parte
    del agente, habilidades en dos niveles, idiomas, servidor, flujo de n8n,
    textos en inglés) y se borran los restos de diseños anteriores.
2.  **Las páginas** leen ese modelo: la página en español se reescribe por
    secciones, se agrega una página corta en inglés y el PDF cambia de orden y
    suma secciones.
3.  **La publicación** pasa a apuntar al proyecto de Cloudflare correcto, con
    una prueba previa.

```text
                         src/data/cv.ts  (única fuente de contenido)
       ┌──────────────┬──────────────┬───────────────┬───────────────┐
       │ perfil       │ proyectos[]  │ habilidades   │ automatizacion│
       │ (título,     │ (estado,     │ (2 niveles)   │ (servidor +   │
       │  meta, idio- │  miParte,    │ experiencia   │  flujo n8n)   │
       │  mas, método)│  parteAgente)│ formacion     │ en (textos EN)│
       └──────┬───────┴──────┬───────┴───────┬───────┴───────┬───────┘
              │              │               │               │
   ┌──────────▼───────┐ ┌────▼─────────┐ ┌───▼──────────┐ ┌──▼──────────────┐
   │ pages/index.astro│ │pages/en/     │ │components/   │ │layouts/         │
   │ (español, "/")   │ │index.astro   │ │PrintCV.astro │ │Layout.astro     │
   │                  │ │(inglés,"/en/")│ │(PDF, impresión)│ │(<head>: título, │
   └────────┬─────────┘ └──────┬───────┘ └──────┬───────┘ │ meta, hreflang, │
            │                  │                │         │ JSON-LD, OG)    │
            └──────────────────┴────────────────┴─────────┴────────┬────────┘
                                                                   │
                           npm run build → dist/ → Cloudflare Pages (proyecto
                           del CV, confirmado) → prueba → producción
```

### Modelo de datos (`src/data/cv.ts`)

Cambios en cada bloque:

*   **`perfil`**
    *   `titulo` pasa a "Desarrollador de IA aplicada · Automatización e
        integraciones con LLMs" y se agrega `tituloEn`.
    *   `ubicacion` pasa a "Buenos Aires, Argentina".
    *   Se agrega `modalidad` ("Remoto · GMT-3") y `busqueda` ("Buscando
        empleo remoto").
    *   `resumen` se reescribe en tercera persona del método: qué hace Franco y
        qué hace el agente, sin "programo el backend".
    *   `diferenciales` se reemplaza por **`metodo`**: una lista de pasos
        (`{ paso, detalle }`) y una lista de `ejemplos` (texto que aporta
        Franco). Se usan objetos en lugar de partir texto por ":".
    *   Se borran `clase`, `cv`, `telefonoTel`, `portfolio` y `portfolioUrl`
        (el último deja de mostrarse en contacto).
*   **`idiomas`** (nuevo): `[{ idioma: 'Español', nivel: 'Nativo' }, { idioma:
    'Inglés', nivel: 'Básico (escrito)' }]`.
*   **`proyectos`** (una sola lista; desaparecen `Mazo`, `mazos`,
    `todosMazos` y la separación productos propios / proyectos):
    *   Orden: Atomyco, Changas.cv, Plaza 787.
    *   FranMaxi.dev y FranMaxi Chat se borran (sus capturas también).
    *   Campos que se agregan:
        *   `estado: 'produccion-cliente' | 'producto-propio' | 'demo-frontend'`,
            que decide la etiqueta visible.
        *   `miParte: string[]`, lo que hizo Franco con verbos activos.
        *   `parteAgente: string`, una frase sobre qué implementó el agente.
        *   `resumenEn: string`, una frase en inglés para `/en/`.
    *   Campos que se borran: `rareza`, `tip`, `color`, `estado: 'nuevo'`,
        `oculto` y `tipo` (lo reemplaza `estado`).
    *   `pasos` se reescribe como "Cómo está armado", en voz neutra ("El sitio
        corre en…", "Cada inscripción pasa por…") y solo con lo que Franco
        puede explicar.
    *   Se corrige el casting de Atomyco: hoy dice que avisa por WhatsApp, y en
        realidad la inscripción va a n8n → planilla, con mails de confirmación
        cada 15 minutos.
    *   Se unifica la regla del juego ("reglas", no "física").
*   **`habilidades`** (reemplaza a `inventario`): dos listas, `defiendo` y
    `conAgente`, cada una con grupos `{ grupo, items[] }`.
    *   **"Uso y defiendo":** Docker y Docker Compose, Linux (servidor
        propio), copias de seguridad, Cloudflare Tunnel, n8n, Evolution API
        (WhatsApp), webhooks y APIs REST, APIs de LLM (DeepSeek), NocoDB,
        PostgreSQL (como servicio en Docker), QA y pruebas en dispositivos
        reales, GLPI, SSH, hardware, Windows Server y Bash.
    *   **"Implementado con el agente":** Astro, TypeScript, Tailwind,
        Cloudflare Workers, D1, R2, Workflows, Vectorize, Workers AI, HLS.js,
        Resend, Mercado Pago, PocketBase y Google Apps Script.
    *   `categoriaTec`, `ordenTec` y `agruparStack` se simplifican: el stack de
        cada proyecto se muestra como una sola línea "Con qué corre", sin
        agrupar. Así desaparecen las claves en español usadas como
        identificadores.
*   **`automatizacion`** (nuevo, reemplaza a `combo`):
    *   `servidor`: lista de servicios (PostgreSQL, Redis, n8n, Evolution API,
        NocoDB y cloudflared) con una frase cada uno; "puertos cerrados, solo
        accesible por el túnel de Cloudflare"; copia nocturna con `pg_dump` y
        14 días de retención.
    *   `flujo`: los nodos del workflow real "Casting El Docke · inscripciones"
        (webhook con clave → guardar en planilla con 5 reintentos → ¿se
        guardó? → aviso de error; y cada 15 min → enviar confirmaciones →
        ¿salieron? → aviso de error), con una frase cada uno.
    *   Se borra `combo`, el flujo de DuoCRM.
*   **`experiencia`**:
    *   El puesto freelance pasa a "Desarrollador de IA aplicada (freelance)".
    *   Sus logros nombran los proyectos y, al final, una línea neutra: "Ofrezco
        servicios de automatización a pequeños negocios en franmaxi.dev".
    *   Se borra `nivel`.
*   **`en`** (nuevo): los textos fijos de la página en inglés (línea de idioma,
    título, una frase de presentación, etiquetas). Quedan en el mismo archivo
    para que no se desfasen.
*   **`actualizado`** (nuevo): fecha "2026-12" que se muestra en el PDF y en
    el pie.

### Página en español (`/`)

Mismo diseño visual. Orden y cambios por sección:

1.  **Barra superior.**
    *   Enlaces: Proyectos, Cómo trabajo, Automatización, Experiencia y
        Habilidades.
    *   Botones: "CV en PDF" y "Contacto", que reemplaza a "Hablemos".
    *   Se suma un enlace "EN" a `/en/`.
2.  **Portada.**
    *   Arriba, una fila con la modalidad, los idiomas y "Buscando empleo
        remoto" (sale de los datos y reemplaza a "Disponible para proyectos y
        empleo").
    *   Nombre en grande y foto, como hoy.
    *   El título pasa de etiqueta gris a texto grande, debajo del nombre.
    *   Frase principal: "Defino, pruebo y pongo en producción. El código lo
        escribe un agente de IA que dirijo." (sale de los datos).
    *   Botones: "Ver proyectos" y "Descargar CV (PDF)". WhatsApp sale de la
        portada y queda en contacto.
    *   Se sacan los números escritos a mano ("4 productos", "2020", "N1/N2").
3.  **Proyectos.**
    *   El índice se mantiene, con la etiqueta de estado en lugar del punto
        verde fijo.
    *   Cada proyecto mantiene la captura y suma dos bloques: **"Mi parte"**
        (lista) y **"Parte del agente de IA"** (una frase).
    *   "Tecnologías" pasa a "Con qué corre" (una línea).
    *   "Cómo está hecho por dentro" pasa a "Cómo está armado" (plegable).
    *   El texto "todos online, entrá y probalos" se reemplaza por uno que no
        afirma un estado general.
4.  **Cómo trabajo** (reemplaza a "Por qué yo", con nuevo ancla `#como-trabajo`):
    los pasos del método numerados, como el bloque actual, más los ejemplos.
5.  **Automatización** (nueva, ancla `#automatizacion`): a la izquierda el
    servidor, como una lista de servicios; a la derecha el flujo de n8n como
    una secuencia vertical de nodos con su explicación. Se hace con HTML y CSS
    del mismo estilo, sin imágenes.
6.  **Experiencia y formación**: sin cambios de estructura, con los textos
    nuevos.
7.  **Habilidades** (reemplaza a "Stack"):
    *   Dos bloques con su título: "Uso y defiendo" e "Implementado con el
        agente en mis proyectos".
    *   Se suma un bloque "Idiomas".
    *   El recuadro naranja pasa a decir "¿Buscás a alguien para tu equipo?"
        con el botón del PDF.
8.  **Contacto.**
    *   Título: "¿Buscás a alguien para tu equipo? Escribime."
    *   Orden: email, LinkedIn, WhatsApp y GitHub.
    *   Se saca la fila "Estudio: franmaxi.dev".
9.  **Pie.** Fecha de actualización y enlace a la versión en inglés.

### Página en inglés (`/en/`)

Una pantalla, con el mismo estilo, en `src/pages/en/index.astro`. Contenido,
todo tomado de `cv.ts`:

1.  La línea de idioma, destacada.
2.  El nombre y `perfil.tituloEn`.
3.  Ubicación y zona horaria.
4.  Una frase sobre el método.
5.  Los tres proyectos, con nombre, `resumenEn` y link.
6.  Email y LinkedIn.
7.  El botón del PDF en español ("CV (Spanish, PDF)").
8.  El enlace a la versión completa en español.

Sin secciones de experiencia ni habilidades: eso está en el PDF.

### `<head>` (`src/layouts/Layout.astro`)

*   Nuevas propiedades `lang` ('es' | 'en') y `alternates`. Con ellas se
    generan `<html lang>`, `og:locale` (es_AR o en_US) y los enlaces `hreflang`
    entre `/` y `/en/`, más `x-default` → `/`.
*   El título de la página, la descripción y el `jobTitle` del JSON-LD salen de
    `perfil`. Las palabras clave y `knowsAbout` salen solo de
    `habilidades.defiendo` y de las palabras del título.
*   `site` se toma de `Astro.site` (configurado en `astro.config.mjs`), en lugar
    de repetir la dirección.
*   La imagen de vista previa pasa a `/og-v2.png`. Con un nombre nuevo, LinkedIn
    no reutiliza la imagen vieja que tiene guardada.

### PDF (`src/components/PrintCV.astro`)

Mismo formato de una columna para ATS. Cambios:

*   **Encabezado:** título nuevo, "Remoto · Buenos Aires, Argentina (GMT-3)",
    email, teléfono, LinkedIn, GitHub y el sitio. Sale la línea de portfolio de
    franmaxi.dev.
*   **Orden:** Perfil → Cómo trabajo (3 líneas) → Proyectos destacados →
    Experiencia → Habilidades → Idiomas → Educación.
*   **Proyectos destacados:** cada uno con nombre y URL, estado, resumen,
    "Rol:" (la unión de `miParte`) y "Con qué corre:".
*   **Habilidades:** dos líneas con nombre: "Uso y defiendo:" e "Implementado
    con agente de IA:".
*   **Pie:** "Actualizado: diciembre 2026".
*   **Extensión:** se apunta a dos páginas como máximo; si sobra, los pasos de
    "Cómo está armado" no van al PDF.

### Publicación

1.  Confirmar el nombre del proyecto de Cloudflare que sirve
    francobarrionuevo.cv (pregunta abierta) y ponerlo en `wrangler.json`.
    Mientras no esté confirmado, **no se publica**.
2.  Si ese proyecto publica por git, el paso es un commit en la rama que usa.
    Si publica subiendo archivos, es `npx wrangler pages deploy dist`. Primero
    se hace con `--branch preview`, que da una dirección de prueba.
3.  Franco revisa la dirección de prueba en el celular y en la compu.
4.  Se publica en producción. Para volver atrás se usa el historial de
    publicaciones de Cloudflare Pages ("Rollback" sobre la publicación
    anterior).
5.  Se revisa el link en el Post Inspector de LinkedIn para que tome la imagen
    y el título nuevos.

## Alternativas consideradas

Las opciones salen de la revisión del brief (`concepts_brief.md`, "Alternativas
evaluadas"). Franco eligió el camino de este diseño al aprobar las decisiones
del brief y el Plan técnico. Ninguna fue rechazada por un tercero.

### Alternativa A: Mantener el título "Full Stack Developer & Automation Engineer"

*   **A favor**: aparece en más búsquedas y en más filtros de ATS.
*   **En contra**: invita una prueba de programación en vivo, que es justo el
    terreno más débil de Franco. "Engineer" es un título profesional que en
    Argentina y en partes de España requiere carrera.
*   **Motivo del rechazo**: Rechazada por el autor: el título tiene que ser
    algo que Franco defienda en los primeros cinco minutos de una entrevista.

### Alternativa B: Llamarse "Analista de IA"

*   **A favor**: suena a un rol sin programación pesada.
*   **En contra**: en los avisos suele ser un puesto de datos o de BI
    (estadística, modelos, dashboards), donde Franco no tiene proyectos para
    mostrar.
*   **Motivo del rechazo**: Rechazada por el autor: "Desarrollador de IA
    aplicada" describe lo que muestran sus proyectos y mantiene "desarrollador",
    como pidió.

### Alternativa C: No mencionar el uso del agente de IA

*   **A favor**: el sitio se ve más "técnico" a primera vista.
*   **En contra**: la diferencia aparece en la primera pregunta técnica, y
    entonces pesa más que si se hubiera dicho. Además, muchas empresas buscan
    justamente gente que rinda trabajando con agentes.
*   **Motivo del rechazo**: Rechazada por el autor: "nos sinceremos". El método
    se cuenta con un dueño claro, sin la palabra "vibe coding" y sin
    porcentajes.

### Alternativa D: Contar la división IA/humano solo en una sección, sin campo por proyecto

*   **A favor**: más barata; no cambia el modelo de datos de los proyectos.
*   **En contra**: el PDF no la muestra y cada proyecto sigue sin decir quién
    hizo qué, que es lo que el entrevistador pregunta.
*   **Motivo del rechazo**: Rechazada por el autor: se usan las dos, la sección
    "Cómo trabajo" corta y `miParte` / `parteAgente` por proyecto, en la web y
    en el PDF.

### Alternativa E: Inglés más amplio (copia completa o página armada con claves por idioma)

*   **A favor**: más contenido para quien lee en inglés; con claves por idioma,
    menos riesgo de desfase si algún día se traduce todo.
*   **En contra**: un inglés fluido escrito por IA promete un nivel que Franco no
    tiene; duplica el mantenimiento; obliga a reorganizar todos los datos por
    idioma, y el público en inglés es chico porque se buscan empresas en
    español.
*   **Motivo del rechazo**: Rechazada por el autor: una sola pantalla corta en
    `/en/` cuyo primer dato es el idioma de trabajo. La opción mínima (una línea
    en inglés en la portada) también se descartó, porque no da una página que
    los buscadores muestren en inglés.

### Alternativa F: Generar el PDF automáticamente al compilar

*   **A favor**: el PDF nunca queda desactualizado.
*   **En contra**: suma un navegador headless al proceso de publicación, que
    quizás Cloudflare Pages no soporte, y más dependencias para mantener.
*   **Motivo del rechazo**: Rechazada por el autor para esta etapa: se sigue
    generando a mano, con fecha de actualización y lista de pasos en el README.

### Alternativa G: Mostrar el flujo de DuoCRM (campañas por WhatsApp en lotes)

*   **A favor**: es el flujo más complejo y el que más usa WhatsApp.
*   **En contra**: puede leerse como herramienta de spam (envíos masivos con
    pausa "anti-bloqueo" sobre una API no oficial), puede ser trabajo de un
    cliente y no se sabe si se puede mostrar.
*   **Motivo del rechazo**: Rechazada por el autor: se muestra el flujo del
    casting de El Docke, que es real, se puede mostrar sin datos de clientes y
    tiene reintentos y avisos de error. (Este cambio respecto del brief salió
    de leer el código de Atomyco; ver "Conciliación con el brief".)

### Alternativa H: Publicar un repositorio con el docker-compose y los flujos exportados

*   **A favor**: es la prueba más fuerte; cualquiera la puede verificar.
*   **En contra**: esos archivos suelen tener URLs de webhooks, claves, tokens y
    teléfonos; requiere limpiarlos y cambiar cualquier clave que haya quedado
    expuesta.
*   **Motivo del rechazo**: Rechazada por el autor para esta etapa: la evidencia
    se muestra como texto y diagrama dentro del sitio.

### Alternativa I: Pasar a español neutro

*   **A favor**: se lee menos regional en España.
*   **En contra**: el mercado principal es Latinoamérica, donde el voseo suena
    natural, y obliga a revisar todos los textos.
*   **Motivo del rechazo**: Rechazada por el autor: se mantiene el voseo.

### Alternativa J: Experiencia antes que proyectos en el PDF

*   **A favor**: es el orden clásico de un CV.
*   **En contra**: es un cambio de carrera; la evidencia del puesto buscado está
    en los proyectos, no en el soporte IT.
*   **Motivo del rechazo**: Rechazada por el autor: "Proyectos destacados" va
    antes que "Experiencia".

### Conciliación con el brief

Diferencias con `concepts_brief.md`, decididas por Franco el 2026-12-11 a favor
de este documento (salen de leer el código de Atomyco):

*   Se muestra el flujo "Casting El Docke · inscripciones" en lugar del de
    DuoCRM.
*   El casting de Atomyco no usa WhatsApp (guarda en la planilla y manda mails);
    Evolution API se muestra como servicio del servidor, no como parte de un
    flujo.
*   El cliente de Atomyco se nombra como "un productor de cine independiente"
    hasta que Franco confirme que se puede dar su nombre.

--------------------------------------------------------------------------------

## Requisitos no funcionales

*   **Seguridad y privacidad**: el sitio no publica claves, URLs de webhooks,
    tokens, nombres de host internos (`n8n.franmaxi.lol`, `wa.franmaxi.lol`,
    `datos.franmaxi.lol`) ni datos de inscriptos. El servidor y el flujo se
    describen con nombres de servicios y pasos, nunca con su configuración.
*   **Publicación y vuelta atrás**: no se publica hasta confirmar el proyecto de
    Cloudflare del CV. Primero va a una dirección de prueba; la vuelta atrás es
    el "Rollback" de Cloudflare Pages sobre la publicación anterior.
*   **Rendimiento**: sin cambios de peso relevantes; la página en inglés no suma
    imágenes nuevas salvo la foto, que ya está optimizada.

--------------------------------------------------------------------------------

## Plan de implementación detallado

Regla para las preguntas abiertas: si al implementar no llegaron los ejemplos
de "Cómo trabajo", `perfil.metodo.ejemplos` queda vacío y el bloque no se
muestra. Si Franco no confirmó que se puede nombrar al cliente de Atomyco, el
texto dice "un productor de cine independiente" sin nombre (como hoy).

### Archivos a crear, modificar o borrar

#### 1. `./src/data/cv.ts` (Modificar)

*   **Tipo / alcance**: módulo TypeScript de datos; única fuente de contenido.
*   **Cambios**:
    *   Tipos nuevos (esquema, no código final):
        ```text
        type EstadoProyecto = 'produccion-cliente' | 'producto-propio' | 'demo-frontend'
        estados: Record<EstadoProyecto, { es: string; en: string }>
          produccion-cliente → "En producción · cliente" / "In production · client"
          producto-propio    → "Producto propio, en línea" / "Own product, live"
          demo-frontend      → "Demo de frontend" / "Front-end demo"

        interface Proyecto {
          id, nombre, fecha, dominio, url, captura,
          estado: EstadoProyecto,
          habilidad: string          // frase corta (se mantiene)
          resumen: string
          resumenEn: string          // una frase para /en/
          problema: string
          funciones: string[]        // qué hace, para el usuario final
          miParte: string[]          // verbos activos, lo que hizo Franco
          parteAgente: string        // una frase
          pasos: string[]            // "Cómo está armado", voz neutra
          stack: string[]            // "Con qué corre"
        }
        perfil.metodo: { pasos: { paso: string; detalle: string }[]; ejemplos: string[] }
        idiomas: { idioma: string; nivel: string; en: string }[]
        habilidades: { defiendo: Grupo[]; conAgente: Grupo[] }   // Grupo = { grupo, items[] }
        automatizacion: { servidor: { nombre, detalle }[]; notasServidor: string[];
                          flujo: { nombre, detalle, rama?: 'error' }[] }
        en: { idioma, intro, labels... }   // textos fijos de /en/
        actualizado: 'Diciembre 2026'
        ```
    *   `perfil`: `titulo` = "Desarrollador de IA aplicada · Automatización e
        integraciones con LLMs"; `tituloEn` = "Applied AI Developer · Automation
        & LLM Integrations"; `ubicacion` = "Buenos Aires, Argentina";
        `modalidad` = "Remoto · GMT-3"; `busqueda` = "Buscando empleo remoto";
        `frase` (portada) = "Defino, pruebo y pongo en producción. El código lo
        escribe un agente de IA que dirijo."; `resumen` reescrito sin
        "programo"/"hago el backend" (nombra Claude Code, QA en dispositivos
        reales, integraciones, n8n, Docker y soporte IT). Borrar `clase`, `cv`,
        `telefonoTel`, `portfolio`, `portfolioUrl`, `diferenciales`.
    *   `perfil.metodo.pasos` (6): Defino qué se construye y cómo se valida ·
        El agente de IA (Claude Code) implementa · Pruebo en dispositivos reales
        y reproduzco errores · Le devuelvo cada error con pasos concretos hasta
        que pasa · Integro APIs y servicios (n8n, WhatsApp, pagos, mails) ·
        Publico, opero y hago copias de seguridad.
    *   `proyectos` (lista única, en este orden):
        *   **Atomyco** — `estado: 'produccion-cliente'`. `miParte`: definí el
            producto con el cliente; diseñé el juego "Que no te agarren"
            (mecánicas, escenarios, reglas de puntaje); probé todo en compu y
            celular y le devolví los errores al agente; armé el flujo de n8n del
            casting; monté el servidor con Docker. `parteAgente`: "El agente
            escribió el código del sitio (Astro sobre Cloudflare Workers) y del
            juego, siguiendo mis pruebas y correcciones." `funciones` corregidas:
            el casting guarda la inscripción, la carga en la planilla y manda
            mails de confirmación (sin WhatsApp). `pasos` en voz neutra; regla
            del juego: "el servidor compara cada puntaje con lo que permiten las
            reglas del juego". `stack`: Astro, Cloudflare Workers, D1, HLS.js,
            n8n, Google Apps Script, Resend, Docker, Cloudflare Tunnel.
        *   **Changas.cv** — `estado: 'producto-propio'`. `miParte`: idea y
            modelo de negocio (plan gratis con publicidad, Pro con prueba de 14
            días); criterio de diseño de los sitios generados y del chat;
            pruebas del recorrido completo; integración de Mercado Pago, Resend
            y DeepSeek. `parteAgente`: código del Worker, del chat y del proceso
            de generación. `stack` sin cambios de nombres.
        *   **Plaza 787** — `estado: 'demo-frontend'`. `resumen` y `funciones`
            en condicional de demo ("muestra cómo sería…"); `miParte`: idea,
            recorrido del usuario, pruebas en celular; `parteAgente`: todo el
            código del frontend. `problema` sin la afirmación sobre grupos de
            Facebook (queda "La isla no tiene una plaza propia de compra y venta
            con perfiles verificados").
        *   Borrar FranMaxi.dev y FranMaxi Chat, y sus `import` de capturas.
    *   `experiencia[0]`: puesto "Desarrollador de IA aplicada (freelance)";
        logros: Atomyco, Changas.cv, Plaza 787 (una línea cada uno, con la parte
        de Franco), servidor con Docker, y "Ofrezco automatizaciones a pequeños
        negocios en franmaxi.dev". Borrar `nivel` en todas.
    *   `habilidades`: los dos niveles del Plan técnico. Borrar `inventario`.
    *   `automatizacion`: servidor = PostgreSQL (una base por servicio), Redis,
        n8n, Evolution API (WhatsApp), NocoDB, cloudflared; notas = "Todo en
        Docker Compose en un servidor Linux propio", "Ningún puerto abierto: se
        accede solo por un túnel de Cloudflare", "Copia nocturna de cada base y
        de las sesiones de WhatsApp, 14 días de historial". Flujo = Webhook con
        clave → Guardar en planilla (hasta 5 reintentos) → ¿Se guardó? → (no)
        Avisar error · Cada 15 minutos → Enviar confirmaciones (hasta 25) →
        ¿Salieron? → (no) Avisar error.
    *   Borrar `combo`, `tipos`, `TipoCarta`, `Mazo`, `mazos`, `todosMazos`,
        `categoriaTec`, `ordenTec`, `agruparStack`.
    *   **Por qué**: sacar afirmaciones indefendibles, sumar la evidencia y
        tener un solo lugar para cada dato.

#### 2. `./src/pages/index.astro` (Modificar)

*   **Tipo / alcance**: página Astro en español (`/`).
*   **Cambios**: según "Página en español" del Plan técnico. Detalles:
    *   Imports: solo `perfil`, `proyectos`, `estados`, `experiencia`,
        `habilidades`, `idiomas`, `formacion`, `automatizacion`, `actualizado`.
    *   Navegación: `#proyectos`, `#como-trabajo`, `#automatizacion`,
        `#experiencia`, `#habilidades`, `#contacto`; enlace "EN" → `/en/`.
    *   Portada: fila superior = `perfil.modalidad` · idiomas · `perfil.busqueda`
        (con el punto verde que hoy tiene "Disponible"). Debajo del nombre, el
        título en texto grande (`clamp(1.5rem,3vw,2.5rem)`). La frase grande
        pasa a `perfil.frase`. Botones: "Ver proyectos", "Descargar CV (PDF)".
        Se borra la columna de números.
    *   Índice de proyectos: la etiqueta de tipo pasa a `estados[p.estado].es`;
        el punto es verde solo para `produccion-cliente` y `producto-propio`, y
        gris para `demo-frontend`. Texto junto a "Proyectos": "Lo que construí,
        qué hice yo y qué hizo el agente."
    *   Cada proyecto: después del resumen, "El desafío" (igual), "Qué hace"
        (igual), **"Mi parte"** (lista con guión naranja), **"Parte del agente
        de IA"** (párrafo con borde gris), "Con qué corre" (una línea con
        `stack.join(' · ')`), plegable "Cómo está armado". En la barra de la
        captura, en vez de "En línea" fijo, `estados[p.estado].es`.
    *   "Cómo trabajo": reemplaza "Por qué yo" con la misma maqueta de lista
        numerada, usando `metodo.pasos` (`paso` en negrita, `detalle` debajo);
        si `metodo.ejemplos` tiene elementos, un bloque "Ejemplos reales".
    *   "Automatización" (nueva, entre "Cómo trabajo" y "Experiencia"): dos
        columnas en compu, una en celular. Izquierda "Mi servidor": lista de
        servicios y notas. Derecha "Un flujo real de n8n": nodos en columna,
        cada uno en una caja con borde, unidos por una línea vertical; los de
        error con borde naranja y sangría.
    *   "Habilidades": dos bloques con la grilla actual; después "Idiomas". El
        recuadro naranja dice "¿Buscás a alguien para tu equipo?".
    *   Contacto: título en dos líneas "¿Buscás a alguien" / "para tu equipo?";
        filas email, LinkedIn, WhatsApp, GitHub. Sin "Estudio".
    *   Pie: "Actualizado: {actualizado}" y enlace "English version".
*   **Por qué**: los objetivos 2 a 7.

#### 3. `./src/pages/en/index.astro` (Crear)

*   **Tipo / alcance**: página Astro en inglés (`/en/`).
*   **Cambios**: usa `Layout` con `lang="en"`. Una sola sección con: `en.idioma`
    en una caja destacada; nombre en el tamaño del hero actual reducido;
    `perfil.tituloEn`; "Remote · Buenos Aires, Argentina (GMT-3)"; `en.intro`
    (método en dos frases simples); lista de proyectos (`nombre`,
    `estados[estado].en`, `resumenEn`, link); email y LinkedIn; botón "CV
    (Spanish, PDF)"; enlace "Versión en español →" a `/`. Sin barra de
    navegación completa: solo logo y "ES".
*   **Por qué**: objetivo 8.

#### 4. `./src/layouts/Layout.astro` (Modificar)

*   **Tipo / alcance**: layout con el `<head>`.
*   **Cambios**: props nuevas `lang: 'es' | 'en'` (por defecto 'es') y
    `alternates: { es: string; en: string }` (por defecto `/` y `/en/`).
    `<html lang={lang}>`; `og:locale` = `es_AR` o `en_US`; tres `<link
    rel="alternate" hreflang>` (es, en, x-default → `/`). `site` sale de
    `Astro.site`. Descripción por defecto armada desde `perfil` (una para cada
    idioma). JSON-LD: `jobTitle` = `perfil.titulo`, `knowsAbout` y `keywords`
    desde `habilidades.defiendo` + "IA aplicada", "LLM", "automatización",
    "n8n"; se borran VPN, ITIL, Python. `ogImage` por defecto `/og-v2.png`.
*   **Por qué**: objetivos 1 y 8.

#### 5. `./src/components/PrintCV.astro` (Modificar)

*   **Tipo / alcance**: componente del CV imprimible (fuente del PDF).
*   **Cambios**: imports nuevos (`proyectos`, `estados`, `habilidades`,
    `idiomas`, `actualizado`). Orden y contenido según "PDF" del Plan técnico.
    "Cómo trabajo" = `metodo.pasos` en una lista de 3 líneas (une de a dos).
    Habilidades en dos párrafos con etiqueta. Sección "Idiomas". Pie
    "Actualizado: {actualizado}". No incluye `pasos` de los proyectos.
*   **Por qué**: objetivos 4 y 9.

#### 6. `./src/assets/capturas/franmaxi-dev.jpg` y `./src/assets/capturas/franmaxi-chat.jpg` (Borrar)

*   **Por qué**: los proyectos ya no se muestran; quedan en el backup del sitio
    XP y en el repositorio de cada proyecto.

#### 7. `./public/og-v2.png` (Crear) y `./public/og.png` (Borrar)

*   **Cambios**: captura 1200×630 de la portada nueva (sin barra superior), con
    el mismo script de la carpeta temporal adaptado.
*   **Por qué**: título nuevo en la vista previa de LinkedIn; el nombre nuevo
    evita la imagen guardada.

#### 8. `./public/cv-franco-barrionuevo.pdf` (Regenerar)

*   **Cambios**: mismo nombre y dirección; se genera con Ctrl+P → "Guardar como
    PDF" desde `npm run preview` (o el script de impresión), después de los
    cambios de datos.
*   **Por qué**: objetivo 9; los links ya enviados siguen funcionando.

#### 9. `./public/robots.txt` (Modificar)

*   **Cambios**: borrar la línea `Sitemap: …/sitemap-index.xml` (el archivo no
    existe).

#### 10. `./wrangler.json` (Modificar — solo después de confirmar)

*   **Cambios**: `name` pasa al nombre real del proyecto de Cloudflare que
    sirve francobarrionuevo.cv. Mientras no se confirme, el archivo no se toca
    y no se publica.
*   **Por qué**: hoy apunta a `franmaxi-dev-web`, que es FranMaxi.dev.

#### 11. `./README.md` (Modificar)

*   **Cambios**: estructura con `src/pages/en/index.astro`; descripción del
    modelo de datos (estado, miParte, parteAgente, habilidades en dos niveles,
    automatizacion, en); "Agregar un proyecto" actualizado; "Antes de publicar"
    (lista: actualizar `actualizado`, regenerar PDF, regenerar `og-v2.png` si
    cambió la portada, `npm run build`, publicar a prueba, revisar, publicar,
    Post Inspector); se corrigen los errores detectados (nombre del array,
    texto del botón, mención de JavaScript); nota de que `franmaxi-dev-web` es
    FranMaxi.dev.

#### 12. `./docs/designs/cv-busqueda-empleo.md` (Crear) y `./concepts_brief.md`, `./design_draft.md`

*   **Cambios**: el documento final se guarda en `docs/designs/` (paso de
    cierre de este diseño). El brief y el borrador quedan en la raíz hasta que
    Franco decida si los borra.

Sin cambios: `astro.config.mjs` (la ruta `/en/` sale del archivo en
`src/pages/en/`), `src/styles/global.css` (todo con clases de Tailwind),
`package.json`.

### Plan de verificación

*   **Compilación**: `npm run build` sin errores; `npx astro check` sin errores
    de tipos (confirma que no quedó ninguna referencia a campos borrados).
*   **Textos prohibidos**: en `dist/` no aparece ninguna de estas cadenas:
    "Full Stack Developer", "Construyámosla", "Por qué yo", "Disponible para
    proyectos", "presupuesto", "vibe coding", "React", "Svelte", "Drizzle",
    "Python", "ITIL", "sin servidores que cuidar", "por WhatsApp" dentro del
    texto del casting.
*   **Título único**: el título aparece igual en `<title>`, en el JSON-LD, en
    la portada y en el texto del PDF.
*   **Idiomas**: `dist/index.html` tiene `lang="es"` y `dist/en/index.html`
    `lang="en"`; los dos tienen los tres `hreflang`. La página en inglés no
    tiene texto de interfaz en español salvo el enlace "Versión en español".
*   **Primera pantalla**: captura a 390×844 y a 1440×900; en ambas se ven
    nombre, título, modalidad, idiomas y "Buscando empleo remoto" sin scroll.
*   **PDF**: extraer el texto; confirmar el orden de secciones, "Rol:" en cada
    proyecto, "Idiomas", "Actualizado" y dos páginas como máximo.
*   **Links**: cada `url` de proyecto devuelve 200 el día de la publicación.
*   **Publicación**: la dirección de prueba se revisa en celular y compu antes
    de producción; después, francobarrionuevo.cv muestra el título nuevo y
    franmaxi.dev sigue mostrando "FranMaxi.dev | Productos, automatización e
    IA".

--------------------------------------------------------------------------------

*Borrador hecho con EGM*
