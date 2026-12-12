# francobarrionuevo.cv como presentación para buscar trabajo (LinkedIn)

* **Autor:** franmaxii (Franco Barrionuevo)
* **Fecha:** 2026-12-11

## Resumen

El sitio francobarrionuevo.cv pasa a ser el link que Franco pone en LinkedIn para conseguir un **trabajo remoto en una empresa que trabaje en español** (España, Latinoamérica o empresas de EE. UU. con equipos hispanos). Los clientes freelance quedan para otro sitio, franmaxi.dev.

El perfil que se presenta: **especialista en automatización e integraciones con IA**. Franco arma productos completos usando un agente de IA que escribe la mayor parte del código. Él define qué se construye, prueba en dispositivos reales (QA), aplica criterio de front y de producto, diseña mecánicas (el juego de El Docke), integra APIs, arma los flujos de n8n y WhatsApp (Evolution API) y opera un servidor propio con Docker y copias de seguridad.

El sitio tiene que contar esa división con honestidad, porque todo lo que diga se lo pueden preguntar en una entrevista. Está en español, con una versión en inglés secundaria que aclara que el idioma de trabajo es el español y que el inglés es básico.

**Lo que se acordó en la revisión:** es sobre todo un cambio de textos y datos, no un rediseño. Un solo archivo de datos (`src/data/cv.ts`) alimenta la página y el PDF. La única parte que agrega estructura es la versión en inglés, y ahí está la mayor parte del riesgo de alcance.

## Análisis

### Problemas que bloquean (hay que resolverlos sí o sí)

1. **El sitio dice que Franco escribió código que escribió la IA.** Algunos ejemplos:
   - "Hago el diseño, el backend sobre Cloudflare…" (`cv.ts:31`).
   - "Diseño, programo y automatizo. El producto entero." (portada).
   - Los pasos de "Cómo está hecho por dentro", todos en primera persona y con detalle interno de Workers, D1 y Vectorize.

   Si se agrega una aclaración honesta sin borrar estas frases, la página se contradice. Basta una pregunta tipo "contame el esquema de la base de D1" para que se caiga. Además hay una contradicción interna: una línea dice que el juego valida los puntajes contra "las reglas" y otra contra "la física".

2. **Lo que el sitio dice de la infraestructura es lo opuesto a lo que Franco sabe hacer.**
   - Dice "todo corre en Cloudflare, sin servidores que cuidar", cuando su punto fuerte es justamente un servidor propio con Docker Compose (n8n, Evolution API y NocoDB) y copia de seguridad cada noche.
   - Docker no aparece en ningún lado.
   - "Seguridad y monitoreo desde el día uno" no nombra ninguna herramienta.

3. **Contar la división IA/humano puede leerse como "no sabe programar".**
   - "La IA escribe la mayor parte del código", dicho sin más, te descarta.
   - "Hice QA y criterio de front", dicho en forma vaga, suena a poco.
   - La solución acordada es presentarlo como un **método** con un dueño claro, con verbos activos: Franco define los requisitos y los criterios de aceptación, dirige al agente, prueba en dispositivos reales, reproduce errores y se los devuelve al agente con pasos concretos, integra, publica y opera. La parte de la IA va después, dicha sin vueltas y sin pedir disculpas.

4. **El título está mal elegido y se ve poco.**
   - "Full Stack Developer & Automation Engineer" aparece en por lo menos seis lugares: título del perfil, puesto en la experiencia, título de la página, meta descripción, datos para buscadores (JSON-LD) y PDF.
   - En la portada es una etiqueta chica y gris; el nombre gigante y la foto se llevan la primera pantalla.
   - Hay que elegir un solo título, guardarlo en un solo campo y que todos los lugares lo lean de ahí. Además tiene que coincidir con el titular de LinkedIn.

5. **El tono de venta a clientes juega en contra.** Son varias piezas:
   - "Disponible para proyectos y empleo" y el botón "Hablemos".
   - "Por qué yo" y "Lo que te llevás si trabajamos juntos".
   - "¿Tenés una idea? Construyámosla."
   - Los puntos fuertes escritos como beneficios para un cliente ("sin coordinar tres proveedores", "MVPs para inversores").
   - La fila "Estudio: franmaxi.dev" en contacto y FranMaxi.dev como proyecto ("le vendo a negocios…", "pedir presupuesto").
   - WhatsApp como botón principal.

   Todo junto le dice a una empresa: "freelancer que vende por su cuenta; ¿cuántas horas nos va a dar de verdad?".

6. **Publicar importa más que cualquier mejora, y hoy publicar tiene riesgo.**
   - El dominio todavía muestra la versión vieja: mientras no se publique, el link de LinkedIn muestra lo anterior.
   - **`wrangler.json` tiene el nombre `franmaxi-dev-web`.** Puede ser el mismo proyecto de Cloudflare que sirve franmaxi.dev, así que publicar podría pisar el sitio de clientes. Puede ser también la razón de que el sitio esté desactualizado.
   - Además nadie revisó qué direcciones del sitio viejo ya se mandaron en postulaciones; si cambian, esos links devuelven error.
   - Antes de publicar hay que:
     - confirmar el proyecto de Cloudflare correcto;
     - mantener o redirigir las direcciones viejas;
     - publicar primero en una dirección de prueba para aprobarla;
     - confirmar que se puede volver a la versión anterior.

7. **(Solo para la versión en inglés) No hay estrategia de idiomas y los textos de la interfaz están escritos a mano.**
   - El menú, los botones, las etiquetas y los títulos del PDF están escritos en español directamente en el código.
   - El idioma de la página está fijo en español (`lang="es"`).
   - Algunos textos en español se usan también como claves internas: los nombres de categoría de tecnologías, y los puntos fuertes, que se parten por ":".
   - Copiar los archivos para hacer la versión en inglés rompería esa lógica y las dos versiones se irían separando sin que nadie lo note.

### Problemas importantes

8. **Tecnologías que Franco no puede defender.**
   - **En el stack:** React, Svelte, Drizzle, Python, Bash, Windows Server, Web Push, Google Apps Script, Vectorize, Workers AI y "Claude (Anthropic SDK)". Esta última no la usa ningún proyecto; los proyectos con IA usan DeepSeek.
   - **En las palabras clave:** VPN e ITIL.
   - Los reclutadores les pasan esas palabras clave a los entrevistadores técnicos, que después preguntan por ellas.
   - Prueba para cada ítem, también para el stack de cada proyecto: *"¿Puedo explicar qué hace y por qué lo usamos, dos minutos, sin el agente?"*

9. **El estado de los proyectos no es verificable.**
   - Todos llevan un punto verde de "En línea" fijo, y hay textos como "todos online, entrá y probalos" y "productos online, funcionando".
   - Plaza 787 es una demo solo de frontend, pero el sitio describe el chat, los avisos de baja de precio y los perfiles verificados como si funcionaran.
   - FranMaxi Chat ya se cayó.
   - Hace falta un estado por proyecto en los datos: en producción con cliente real, producto propio, o demo navegable.

10. **La mejor evidencia para el puesto está escondida.**
    - En los datos hay un flujo real de n8n (DuoCRM: webhook → planilla → lotes → código → WhatsApp → espera) que nunca se muestra.
    - Lo mismo pasa con el servidor propio.
    - Son lo único que Franco defiende al 100 %. Tampoco se explica qué son "DuoCRM" y "El Docke".

11. **El PDF y la imagen de LinkedIn se van a desfasar del sitio.**
    - El PDF se regenera a mano y no tiene fecha de versión.
    - Con inglés serían cuatro copias (web y PDF en cada idioma), más LinkedIn.
    - Un PDF viejo que diga "Full Stack" y "React" deshace todo el trabajo de honestidad, y el PDF es lo que leen los ATS y muchos reclutadores.

12. **Una página en inglés muy pulida promete un nivel que Franco no tiene.**
    - Un inglés fluido escrito por IA, al lado de "inglés básico", repite el problema de honestidad en la primera llamada.
    - Además duplica el mantenimiento.
    - El público que lee en inglés es chico, porque las empresas que buscamos necesitan hablantes de español.

13. **Riesgos de WhatsApp y de las demos con IA abiertas al público.**
    - Evolution API es una integración no oficial, no la API oficial de Meta.
    - El flujo con envíos por lotes y "pausa anti-bloqueo" puede leerse como herramienta de spam. Conviene mostrar WhatsApp como avisos puntuales, como los del casting de Atomyco, y tener preparada la explicación de oficial vs. no oficial.
    - Changas.cv tiene un chat con IA abierto: si llegan visitas de LinkedIn y gente curiosa, puede agotar el presupuesto. Una demo de IA caída es lo peor para alguien que se presenta como "integrador de LLMs".
    - Hace falta poner topes de uso por usuario y por día, un límite de gasto en la clave, un aviso de "límite de la demo alcanzado" o directamente una demo grabada.
    - En las entrevistas para este puesto es normal que pregunten cuánto cuesta generar un sitio y cómo se evita el abuso.

14. **Publicar evidencia puede filtrar secretos.** Los flujos exportados de n8n y los archivos de Docker suelen traer URLs de webhooks, claves, tokens, teléfonos y datos de clientes. Antes de publicar algo hay que limpiarlo, y cambiar cualquier clave que alguna vez haya quedado en un repositorio público.

15. **La cronología invita preguntas incómodas.**
    - Hay un hueco entre diciembre de 2022 y septiembre de 2025, pero el número de la portada dice "2020 trabajando en IT".
    - Hay dos trabajos actuales a la vez.
    - Hay dos carreras "en curso".
    - La localidad es Carapachay y el teléfono es de Tucumán (381).
    - Todos los proyectos son de noviembre o diciembre de 2026.
    - El proyecto se llama "Atomyco" pero el dominio dice "atomykofilms".

### Resultado ideal

- **La página prueba lo que dice.** Cada afirmación lleva su evidencia: un link en vivo, un flujo o una configuración exportada, una línea de "quién hizo qué".
- **Todo se puede defender.** Cada afirmación pasa la prueba de "lo puedo explicar en voz alta, en español, en una entrevista".
- **Lo esencial en 30 segundos.** Un reclutador que llega desde LinkedIn entiende puesto, ubicación, idioma y disponibilidad.
- **Las preguntas ya tienen respuesta.** Un entrevistador técnico encuentra en la página las respuestas a lo que va a preguntar.
- **Nada se desfasa.** Un solo archivo de datos alimenta todo.
- **El trabajo con el agente es el método, no un defecto.** Deja de ser algo que esconder y pasa a ser la forma de trabajar que Franco ofrece: especificar, dirigir al agente, probar en el mundo real y operar en producción.

### Cómo resolver las contradicciones de fondo

- **Honestidad vs. verse contratable.**
  - Cada proyecto lleva un campo "Mi parte / Parte del agente de IA": en la web se ve completo y en el PDF queda una línea "Rol:".
  - Una sección corta, "Cómo trabajo con agentes de IA", muestra el ciclo real (especificar → el agente implementa → probar en dispositivos reales → corregir → publicar → vigilar) con 2 o 3 ejemplos concretos de Atomyco. Por ejemplo, un error encontrado jugando desde el celular, o una regla de puntaje que salió de saber de videojuegos.
  - Se nombra la herramienta (por ejemplo Claude Code).
  - Se dice una vez, claro, qué no se afirma.
  - Sin porcentajes: no se pueden verificar y son una trampa.
- **Muchas tecnologías vs. poder defenderlas.**
  - Se separa "con qué corre el producto" (el stack de cada proyecto) de "mis habilidades" (la lista general).
  - Como mucho dos niveles: **"Uso y defiendo"** y **"Presente en mis proyectos, implementado con el agente"**.
  - Va primero lo que defiende: Docker y Docker Compose, servidor Linux propio, copias de seguridad, Cloudflare Tunnel, n8n, Evolution API, webhooks y APIs REST, APIs de LLM, NocoDB, GLPI, SSH y hardware.
- **Versión en inglés vs. inglés básico.**
  - Lo principal de la página en inglés es aclarar los términos de idioma. Primera línea: "Working language: Spanish (native). English: basic, written. Looking for teams that work in Spanish."
  - Se aclara que la traducción se hizo con ayuda de IA.
  - Es una pantalla corta con frases simples que lleva a la versión en español para el detalle. No es una copia completa.
- **Proyectos fuertes vs. tono de venta.**
  - Cada proyecto se cuenta como un caso: contexto, mi parte, parte del agente, decisiones que tomé, qué probé o qué se rompió y cómo se arregló, y su estado real.
  - "Por qué yo" pasa a ser "Qué aporto a un equipo".
  - El cierre es para un empleador ("¿Buscás a alguien para tu equipo?"), con email y LinkedIn primero.
- **Estudio freelance vs. compromiso con el empleo.** Sacar FranMaxi.dev de proyectos y de contacto; como mucho, una línea neutra en la experiencia freelance.
- **Especialidad en automatización sin evidencia.** Sumar una entrada "Mi servidor de automatización" y mostrar el flujo de n8n nodo por nodo, explicado de forma que Franco lo pueda repetir en una entrevista.

## Objetivos y no objetivos

**Dentro del alcance:**
1. Un solo título y una frase, iguales en la portada, el título de la página, los metadatos, el PDF y el titular de LinkedIn. Que sea un título que aparezca en avisos reales. Evitar "Engineer", que en Argentina y en partes de España es un título profesional que requiere carrera, y "AI Analyst", que en los avisos suele ser un puesto de datos o BI.
2. Reescribir todos los textos para buscar empleo: sacar "Por qué yo", "Construyámosla", "Hablemos" y "Disponible para proyectos"; el contacto empieza por email y LinkedIn.
3. Contar la división IA/humano con un solo modelo: una sección corta "Cómo trabajo" y un campo por proyecto, visible en la web y en el PDF.
4. Sumar Docker, el servidor propio y las copias de seguridad; borrar "sin servidores que cuidar"; darle un lugar a la evidencia de automatización.
5. Stack solo con lo que se puede defender, en dos niveles como mucho, decidido ítem por ítem por Franco.
6. Estado real de cada proyecto, con capturas o una grabación por si una demo se cae.
7. Sacar FranMaxi.dev de proyectos y de contacto.
8. Sección de idiomas y línea "Remoto · GMT-3", en el sitio y en el PDF.
9. Borrar los datos que ya no se usan antes de traducir nada (restos de los diseños anteriores, FranMaxi Chat oculto, campos sin uso).
10. Página corta en inglés en `/en/`, con la aclaración de idioma primero.
11. Regenerar el PDF y la imagen de vista previa, publicar primero en una dirección de prueba y después ajustar el titular de LinkedIn.
12. Arreglos chicos:
    - El README tiene errores: nombra mal el array de proyectos y el botón del CV, y dice que la página no usa JavaScript, pero el layout agrega un script.
    - `robots.txt` apunta a un sitemap que no existe.
    - La dirección del sitio está repetida en `Layout.astro`.

**Fuera del alcance:**
- Rediseño visual. Se mantiene el diseño oscuro; solo cambian textos, datos y la estructura mínima.
- Una copia completa en inglés en la primera versión.
- CMS, backend, formulario de contacto o blog.
- Un chatbot "preguntale a mi CV": agrega backend, costo, riesgo de abuso y de que invente datos, que es lo opuesto a la honestidad buscada.
- Porcentajes, gráficos o tablas de IA vs. humano.
- Proyectos nuevos hechos solo para el portfolio.
- Cambios en franmaxi.dev.
- Mostrar envíos masivos de WhatsApp, salvo que Franco los pueda defender.

## Alternativas evaluadas

Todavía no hay ninguna descartada por el autor. Estas son las opciones que quedan para decidir:

- **A. Dónde va la división IA/humano.**
  - *Mínima:* renombrar "Por qué yo" a "Cómo trabajo" y agregar como mucho una línea "Mi parte" por proyecto. Es lo más barato.
  - *Estructurada:* una sección más un campo por proyecto, en la web y en el PDF. Es lo más creíble, pero suma más texto para mantener.
  - La mayoría de los revisores recomienda las dos, con la sección corta.
  - Falta decidir si se menciona el método en la portada, como método y no como aclaración, o solo en su sección.
- **B. Cuánto inglés.**
  - (a) Una línea en inglés en la portada.
  - (b) Una página fija de unas 150 palabras en `/en/`.
  - (c) Una página corta en `/en/` armada desde los mismos datos con claves por idioma.
  - (d) Copia completa más PDF en inglés.
  - La mayoría prefiere (b) o (c), hechas al final para que no frenen la publicación en español. Solo (c) y (d) obligan a reorganizar los datos por idioma.
- **C. Cómo se genera el PDF.**
  - A mano, con una lista de pasos y una fecha de "última actualización". Es barato, pero se desfasa.
  - Automático al compilar. Es confiable, pero suma un navegador al proceso de publicación, que quizás Cloudflare no soporte.
  - Solo PDF en español, y la página en inglés lo enlaza. Son los menos archivos.
- **D. Orden del PDF.**
  - "Proyectos destacados" (3 como mucho) antes de la experiencia, porque es un cambio de carrera y la evidencia está en los proyectos. Apuntar a una página.
  - O dejar la experiencia primero y que el puesto freelance cargue la evidencia.
- **E. Evidencia de automatización.**
  - Un repositorio público limpio, con el archivo de Docker, el flujo exportado y un diagrama. Es la prueba más fuerte, pero tiene riesgo de filtrar datos.
  - Solo diagramas y capturas. Es más seguro, pero se puede verificar menos.
- **F. Demos.** Links en vivo con estado real, o grabaciones primero y links después. Las grabaciones son más seguras para WhatsApp y para el chat con IA.
- **G. Variante del español.** Voseo argentino ("Tenés", "Entrá"), natural para Latinoamérica, o español neutro, que se lee menos regional en España.

## Decisiones tomadas y próximos pasos

**Decidido en esta etapa:**
- Objetivo: empleo remoto, no clientes. Los clientes van a franmaxi.dev.
- Mercado: empresas que trabajan en español. El inglés es básico y se declara así.
- Perfil: automatización e integraciones con IA, con desarrollo asistido por agentes de IA, contado con honestidad y sin usar la palabra "vibe coding".
- Fortalezas que se pueden defender: QA con pruebas reales, criterio de front y de producto, diseño del juego de El Docke, APIs, n8n, Evolution API y Docker.
- Se mantiene el diseño visual actual.

**Decisiones que salen de las respuestas de Franco (2026-12-11).** Lo marcado *(supuesto)* lo infirió Claude; se puede corregir en `/egm:egm-draft`.

1. **Título.**
   - Español: "Desarrollador de IA aplicada · Automatización e integraciones con LLMs".
   - Inglés: "Applied AI Developer · Automation & LLM Integrations".
   - Mantiene "desarrollador", como pidió Franco. "IA aplicada" y "Applied AI" aparecen en avisos reales y evitan "Engineer" y "Analyst".
   - El mismo texto va en el titular de LinkedIn.
2. **Agente y forma de contarlo.** Se nombra Claude Code *(supuesto: es el agente con el que trabaja hoy)*. La frase es "Yo defino qué se construye, pruebo en dispositivos reales, integro y opero; el agente de IA escribe la mayor parte del código". No se usa "vibe coding" ni porcentajes.
3. **Stack en dos niveles.**
   - **Uso y defiendo:** Docker y Docker Compose, servidor Linux propio, copias de seguridad, Cloudflare Tunnel, n8n, Evolution API (WhatsApp), webhooks y APIs REST, APIs de LLM (DeepSeek), NocoDB, QA y pruebas en dispositivos reales, GLPI, SSH y hardware.
   - **Presente en mis proyectos, implementado con el agente:** Astro, TypeScript, Tailwind, Cloudflare Workers, D1, R2, Workflows, Vectorize, Workers AI, HLS.js, Resend, Mercado Pago, PocketBase y Google Apps Script.
   - **Se sacan:** React, Svelte, Drizzle, Python, Web Push, Anthropic SDK, VPN e ITIL.
   - Windows Server y Bash quedan en "Uso y defiendo" por el trabajo de IT *(supuesto)*.
4. **Proyectos.**
   - **Orden:** Atomyco, Changas.cv, Plaza 787.
   - **Atomyco:** se presenta como cliente real, la plataforma de Sergio Podeley *(supuesto, por el código del proyecto)*.
   - **Plaza 787:** queda al final con la etiqueta "Demo de frontend".
   - **FranMaxi.dev:** sale de proyectos y de contacto, y queda como una línea neutra en la experiencia freelance.
   - **FranMaxi Chat:** se borra de los datos.
5. **Evidencia de automatización.** Se muestra el flujo de n8n como diagrama explicado nodo por nodo, sin el nombre "DuoCRM" ni datos de clientes *(supuesto: más seguro mientras no se confirme que se puede mostrar)*. Se suma la entrada "Mi servidor de automatización": Docker Compose con n8n, Evolution API y NocoDB, más la copia nocturna. No se publica ningún repositorio ni archivo exportado en esta etapa.
6. **Inglés.** Opción (b): una página corta y fija en `/en/` con la aclaración de idioma primero y links a los proyectos y al PDF en español. No hay PDF en inglés. Se hace al final, para que no frene la publicación en español.
7. **PDF.** Se sigue generando a mano, con fecha de "última actualización" y una lista de pasos en el README. Orden: Proyectos destacados antes de Experiencia, en una página si entra.
8. **Cronología y contacto.**
   - Se saca el número "2020 trabajando en IT" y quedan las fechas reales en la experiencia.
   - La ubicación pasa a "Buenos Aires, Argentina · GMT-3 · Remoto".
   - Contacto: email y LinkedIn primero, WhatsApp después *(supuesto)*.
   - Tipo de empleo y nivel no se mencionan en el sitio.
9. **Voseo.** Se mantiene: el mercado principal es Latinoamérica *(supuesto)*.
10. **Publicación.** Antes de publicar, Claude revisa con Franco qué proyecto de Cloudflare corresponde, porque `wrangler.json` dice `franmaxi-dev-web`. Se publica primero en una dirección de prueba.

**Preguntas abiertas originales (resueltas arriba o a confirmar en el draft):**
1. **Título exacto**, en español y en inglés, que defenderías en los primeros 5 minutos de una entrevista y que pondrías igual en tu titular de LinkedIn.
2. **Stack, ítem por ítem:**
   - **Qué decidir con cada uno:** mantener, "implementado con el agente" o sacar.
   - **Ítems:** React, Svelte, Drizzle, Python, Bash, Windows Server, Web Push, Google Apps Script, Anthropic SDK, Vectorize, Workers AI, Workflows, D1, R2, PocketBase, HLS.js, Mercado Pago, Resend, TypeScript, VPN e ITIL.
3. **Agente de IA:** qué agente usás (Claude Code, Cursor u otro) y la frase exacta sobre su parte del trabajo que estás dispuesto a decir en voz alta.
4. **Atomyco:** si fue un cliente real que pagó, si el casting se sigue usando y si hay números reales (inscripciones, jugadores en el ranking).
5. **DuoCRM:** qué es, si es tuyo o de un cliente, y si se puede mostrar.
6. **Publicación:** qué proyecto de Cloudflare sirve hoy francobarrionuevo.cv y si `franmaxi-dev-web` es el mismo que el de franmaxi.dev.
7. **Cronología:** cómo contar el hueco 2022–2025, y si las dos carreras siguen en curso.
8. **Datos de contacto:** si el teléfono y la localidad quedan públicos o solo email y LinkedIn.
9. **Tipo de empleo:** junior o semi senior, relación de dependencia o contractor, y si es tiempo completo o parcial mientras seguís en tu trabajo actual.
10. **Plaza 787:** si queda. Es solo frontend, sin IA ni automatización.
