# LinkedIn alineado con francobarrionuevo.cv

Textos para pegar en el perfil. Salen de `src/data/cv.ts`: si cambia algo ahí, cambiarlo acá
también. Los límites de caracteres son los de LinkedIn.

## 1. Presentación (lápiz junto a la foto)

**Titular** (máx. 220):

```
Desarrollador de IA aplicada · Automatización e integraciones con LLMs | n8n · WhatsApp (Evolution API) · Docker | Remoto
```

**Ubicación:** Buenos Aires, Argentina.

**Información de contacto → Sitio web:** `https://francobarrionuevo.cv`, tipo "Portfolio".

## 2. Abierto a trabajar

- **Puestos:** Desarrollador de IA aplicada · Especialista en automatización · Desarrollador de integraciones · Analista de automatización con IA.
- **Modalidad:** En remoto.
- **Ubicación:** Argentina y Latinoamérica (sumar España si aceptás su horario).
- **Tipo de empleo:** Jornada completa, Contrato.
- **Visibilidad:** elegís vos entre "Solo selectores" (sin el marco verde en la foto) y "Todos los miembros de LinkedIn".

## 3. Acerca de (máx. 2600)

```
Desarrollo productos con IA aplicada trabajando con un agente de código (Claude Code). Yo defino qué se construye, lo pruebo en dispositivos reales, integro los servicios y lo opero en producción; el agente escribe la mayor parte del código.

Mi fuerte es la automatización y la infraestructura:
• n8n: webhooks, tareas programadas, reintentos y avisos de error.
• WhatsApp con Evolution API, APIs REST y APIs de LLM (DeepSeek).
• Servidor propio con Docker Compose (n8n, Evolution API, NocoDB, PostgreSQL), publicado por un túnel de Cloudflare y con copia nocturna.

Proyectos:
• Atomyco (cliente, en producción): plataforma de streaming para un productor de cine independiente. Diseñé el juego de su serie El Docke, armé el flujo de n8n del casting, monté el servidor y probé todo en compu y celular.
• Changas.cv (producto propio): SaaS que diseña portfolios de artistas con IA y cobra con Mercado Pago. Definí el producto, integré los servicios y probé el recorrido completo.

Vengo de soporte IT (N1/N2, desde 2020), así que sé mantener funcionando lo que publico.

Busco empleo remoto en equipos que trabajen en español. Inglés: básico, escrito.

Cada proyecto, con lo que hice yo y lo que hizo el agente: francobarrionuevo.cv
```

## 4. Destacado

En este orden, como "Enlace":

1. `https://francobarrionuevo.cv`. Título: "CV y proyectos". Descripción: "Qué construí, qué hice yo y qué hizo el agente de IA."
2. `https://atomykofilms.franmaxi.lol`. Título: "Atomyco: streaming, juego y casting automatizado".
3. `https://changas.cv`. Título: "Changas.cv: portfolios de artistas diseñados con IA".

Opcional: subir `public/cv-franco-barrionuevo.pdf` como "Contenido multimedia".

## 5. Experiencia

### Desarrollador de IA aplicada

- **Tipo de empleo:** Autónomo
- **Empresa:** Proyectos propios y para clientes (sin página de empresa)
- **Fechas:** ene. 2026 – actualidad · **Modalidad:** En remoto
- **Aptitudes:** n8n, Docker, Integración de APIs, Control de calidad

```
• Atomyco (cliente): plataforma de streaming con juego propio y casting online. Diseñé el juego, armé el flujo de n8n del casting, monté el servidor con Docker y probé todo en compu y celular.
• Changas.cv (producto propio): SaaS que diseña portfolios de artistas con IA y cobra suscripciones con Mercado Pago. Definí el producto, integré los servicios y probé el recorrido completo.
• Plaza 787: demo de marketplace para Puerto Rico, para validar la idea antes de construir el backend.
• Servidor propio con Docker Compose (n8n, Evolution API, NocoDB, PostgreSQL), publicado por un túnel de Cloudflare y con copia nocturna.
• Desarrollo con un agente de IA (Claude Code): yo defino, pruebo y corrijo; el agente escribe la mayor parte del código.
• Ofrezco automatizaciones a pequeños negocios en franmaxi.dev.
```

### Técnico de Sistemas & Infraestructura IT

- **Empresa:** Empresa de Recupero Crediticio · **Fechas:** sept. 2025 – actualidad

```
• Soporte N2 y Help Desk: incidencias corporativas y gestión de usuarios en GLPI.
• Redes y servidores: conexiones seguras por SSH, mantenimiento de la red local y permisos.
• Hardware: armado, reparación, mantenimiento preventivo y entornos de booteo (BIOS/UEFI).
```

### Soporte Técnico (N1) & Customer Service

- **Empresa:** Customer Aegis · **Fechas:** jun. 2020 – dic. 2022

```
• Troubleshooting remoto: diagnóstico, triaje y resolución de problemas de usuarios finales.
• Seguimiento de incidencias en CRM cumpliendo SLAs y métricas de satisfacción (CSAT).
```

## 6. Proyectos

Asociar los tres a la experiencia "Desarrollador de IA aplicada".

### Atomyco · dic. 2026

URL: `https://atomykofilms.franmaxi.lol`

```
Plataforma de streaming para un productor de cine independiente: películas y series, perfiles para toda la casa, un juego de su serie El Docke con ranking en vivo y el casting de la serie gestionado online.

Mi parte:
• Diseñé el juego "Que no te agarren": las mecánicas, los escenarios del barrio y las reglas de puntaje.
• Probé el sitio en compu y celular como QA y le devolví cada error al agente con los pasos para reproducirlo.
• Armé el flujo de n8n del casting: carga en la planilla, reintentos, avisos de error y mails de confirmación.
• Monté el servidor con Docker Compose donde corren n8n, Evolution API y NocoDB, con copia nocturna.

El agente de IA (Claude Code) escribió el código del sitio y del juego, siguiendo mis pruebas y correcciones.

Con qué corre: Astro, Cloudflare Workers, D1, HLS.js, n8n, Google Apps Script, Resend, Docker, Cloudflare Tunnel.
```

### Changas.cv · dic. 2026

URL: `https://changas.cv`

```
Un artista le cuenta a la IA cómo se imagina su sitio, sube sus obras y en minutos tiene su portfolio online en tunombre.changas.cv.

Mi parte:
• Definí el producto y el modelo de negocio: plan gratis con publicidad y Plan Pro con 14 días de prueba.
• Puse el criterio de diseño de los sitios que genera la IA y del chat con el artista.
• Probé el recorrido completo, del primer mensaje al sitio publicado y al cobro.
• Integré DeepSeek, Mercado Pago y Resend: claves, avisos de pago y mails.

El agente de IA (Claude Code) escribió el código del Worker, del chat y del proceso que genera y publica cada sitio.

Con qué corre: Astro, Cloudflare Workers, D1, R2, Workflows, Workers AI, Vectorize, DeepSeek, Resend, Mercado Pago.
```

### Plaza 787 (demo) · nov. 2026

URL: `https://787-ventas-pr.pages.dev`

```
Demo navegable de un sitio de compra y venta para Puerto Rico, para mostrar la idea a socios y probarla con gente antes de construir el backend.

Mi parte: definí la idea y el recorrido del usuario, y probé cada pantalla en el celular. El agente de IA (Claude Code) escribió el código del frontend.

Con qué corre: Astro, TypeScript, Cloudflare Pages.
```

## 7. Aptitudes

Solo las que podés explicar sin el agente (las mismas de "Uso y defiendo").

**Las 5 de arriba (fijarlas):** n8n · Automatización de procesos · Docker · Integración de APIs · Control de calidad (QA)

**El resto:** Evolution API · WhatsApp Business API · APIs REST · Webhooks · Modelos de lenguaje (LLM) · NocoDB · Docker Compose · Linux · PostgreSQL · Cloudflare · SSH · Bash · Pruebas de software · Experiencia de usuario · Diseño de juegos · Help Desk · Soporte técnico · GLPI · Windows Server · Hardware

**Sacar si están:** Full Stack Development · React · Svelte · Python · ITIL · VPN, y todo lo que no puedas defender dos minutos en una entrevista.

## 8. Idiomas

- Español: Competencia bilingüe o nativa
- Inglés: Competencia básica

## 9. Educación

- Universidad Tecnológica Nacional (UTN): Tecnicatura Universitaria en Programación, en curso.
- Universidad Nacional de Tucumán (UNT): Programador Universitario, en curso.

## 10. Al terminar

1. Revisá tu perfil con "Ver como: Público" y compará el titular con el del sitio: tienen que decir lo mismo.
2. Cuando el sitio nuevo esté publicado, pasá `https://francobarrionuevo.cv` por el
   [Post Inspector](https://www.linkedin.com/post-inspector/) para que LinkedIn tome la imagen y el título nuevos.
