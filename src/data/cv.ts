// ==============================================================
// DATOS DEL CV
// Todo el contenido del sitio (/ y /en/) y del PDF sale de este archivo.
// Regla: cada frase tiene que poder explicarse en una entrevista.
// Diseño: docs/designs/cv-busqueda-empleo.md
// ==============================================================

import type { ImageMetadata } from 'astro';
import capAtomyco from '../assets/capturas/atomyco.jpg';
import capChangas from '../assets/capturas/changas.jpg';
import capPlaza787 from '../assets/capturas/plaza787.jpg';

/** Se muestra en el pie y en el PDF. Actualizar cada vez que se regenere el PDF. */
export const actualizado = 'Diciembre 2026';

export const perfil = {
	nombre: 'Franco Barrionuevo',
	titulo: 'Desarrollador de IA aplicada · Automatización e integraciones con LLMs',
	tituloEn: 'Applied AI Developer · Automation & LLM Integrations',
	ubicacion: 'Buenos Aires, Argentina',
	modalidad: 'Remoto · GMT-3',
	busqueda: 'Buscando empleo remoto',
	telefono: '+54 9 381 574-4776',
	whatsapp: 'https://wa.me/5493815744776',
	email: 'franmaxii@hotmail.com',
	cvUrl: 'https://francobarrionuevo.cv',
	github: 'github.com/franmaxii',
	githubUrl: 'https://github.com/franmaxii',
	linkedin: 'linkedin.com/in/franco-maximiliano-barrionuevo',
	linkedinUrl: 'https://www.linkedin.com/in/franco-maximiliano-barrionuevo/',
	/** Frase grande de la portada. */
	frase: 'Defino, pruebo y pongo en producción. El código lo escribe un agente de IA que dirijo.',
	resumen:
		'Desarrollo productos con IA aplicada trabajando con un agente de código (Claude Code): yo defino qué se construye, lo pruebo en dispositivos reales, integro los servicios (n8n, WhatsApp, pagos, mails y LLMs) y lo opero en producción; el agente escribe la mayor parte del código. Mi fuerte es la automatización y la infraestructura: tengo un servidor propio con Docker donde corren n8n, Evolution API y NocoDB. Vengo de soporte IT (N1/N2), así que sé mantener funcionando lo que publico.',
	/** "Cómo trabajo". Los ejemplos los aporta Franco: si la lista está vacía, el bloque no se muestra. */
	metodo: {
		pasos: [
			{ paso: 'Defino qué se construye', detalle: 'Qué tiene que hacer cada parte y cómo me doy cuenta de que está bien hecha.' },
			{ paso: 'El agente de IA implementa', detalle: 'Claude Code escribe el código a partir de esas indicaciones.' },
			{ paso: 'Pruebo en dispositivos reales', detalle: 'Uso el producto en la compu y en el celular como lo usaría la gente, y reproduzco cada error.' },
			{ paso: 'Devuelvo cada error con pasos concretos', detalle: 'Le paso al agente cómo reproducirlo y qué esperaba, hasta que la prueba pasa.' },
			{ paso: 'Integro los servicios', detalle: 'n8n, WhatsApp (Evolution API), pagos, mails y APIs de LLM: claves, webhooks y avisos de error.' },
			{ paso: 'Publico y opero', detalle: 'Ambiente de pruebas, publicación, servidor con Docker y copias de seguridad.' },
		],
		ejemplos: [] as string[],
	},
};

export const idiomas = [
	{ idioma: 'Español', nivel: 'Nativo', en: 'Spanish: native' },
	{ idioma: 'Inglés', nivel: 'Básico (escrito)', en: 'English: basic, written' },
];

export type EstadoProyecto = 'produccion-cliente' | 'producto-propio' | 'demo-frontend';

export const estados: Record<EstadoProyecto, { es: string; en: string; enLinea: boolean }> = {
	'produccion-cliente': { es: 'En producción · cliente', en: 'In production · client', enLinea: true },
	'producto-propio': { es: 'Producto propio, en línea', en: 'Own product, live', enLinea: true },
	'demo-frontend': { es: 'Demo de frontend', en: 'Front-end demo', enLinea: false },
};

export interface Proyecto {
	id: string;
	nombre: string;
	fecha: string;
	dominio: string;
	url: string;
	captura: ImageMetadata;
	estado: EstadoProyecto;
	/** Frase corta de presentación. */
	habilidad: string;
	resumen: string;
	/** Una frase para la página en inglés. */
	resumenEn: string;
	problema: string;
	/** Qué hace, para quien lo usa. */
	funciones: string[];
	/** Lo que hizo Franco, con verbos activos. */
	miParte: string[];
	/** Qué implementó el agente de IA. */
	parteAgente: string;
	/** "Cómo está armado", en voz neutra. */
	pasos: string[];
	/** "Con qué corre". */
	stack: string[];
}

export const proyectos: Proyecto[] = [
	{
		id: 'atomyco',
		nombre: 'Atomyco',
		fecha: 'Dic 2026',
		dominio: 'atomykofilms.franmaxi.lol',
		url: 'https://atomykofilms.franmaxi.lol',
		captura: capAtomyco,
		estado: 'produccion-cliente',
		habilidad: 'El Netflix del cine independiente',
		resumen: 'Un "Netflix" propio para un productor de cine independiente: películas, series y música en streaming, perfiles para toda la casa, un juego arcade de su serie El Docke con ranking en vivo y el casting de la serie gestionado online.',
		resumenEn: 'Streaming platform for an independent film producer: viewer profiles, a browser game with a live ranking, and an online casting flow automated with n8n.',
		problema: 'Un productor independiente quería su propia plataforma para estrenar su serie y armar comunidad, sin depender de YouTube ni pagar plataformas caras, y además organizar un casting masivo.',
		funciones: [
			'Streaming como el de las grandes plataformas: perfiles con avatar para cada persona, "Mi lista", seguir viendo donde lo dejaste y video que se adapta a la conexión.',
			'"Que no te agarren", el juego de El Docke: corrés por el barrio escapando de la cana, en la compu o el celular, y competís en un ranking con los demás espectadores.',
			'Casting online de la serie: la gente se inscribe desde el sitio, la inscripción se carga sola en una planilla y le llega un mail de confirmación; el productor ve todo en un panel.',
			'Entrás sin contraseña: te llega un código al mail y listo.',
		],
		miParte: [
			'Diseñé el juego "Que no te agarren": las mecánicas, los escenarios del barrio y las reglas de puntaje.',
			'Probé el sitio en compu y celular como QA y le devolví cada error al agente con los pasos para reproducirlo.',
			'Revisé el front con criterio de usuario: qué se entiende, qué se usa mal y qué falla en pantallas chicas.',
			'Armé el flujo de n8n del casting: carga en la planilla, reintentos, avisos de error y mails de confirmación.',
			'Monté el servidor con Docker Compose donde corren n8n, Evolution API y NocoDB, con copia nocturna.',
		],
		parteAgente: 'El agente de IA (Claude Code) escribió el código del sitio (Astro sobre Cloudflare Workers) y del juego, siguiendo mis pruebas y correcciones.',
		pasos: [
			'El sitio corre en un Cloudflare Worker con Astro; cuentas, perfiles, progreso y ranking se guardan en una base D1.',
			'El juego corre en el navegador; el servidor compara cada puntaje con lo que permiten las reglas del juego para frenar trampas.',
			'Cada inscripción al casting se guarda en D1 y llama a un webhook de n8n, que la carga en la planilla; cada 15 minutos n8n manda los mails de confirmación.',
			'Si n8n no responde, sale un mail de respaldo al equipo con Resend: la inscripción nunca se pierde.',
			'Hay un ambiente de pruebas separado y con clave: los cambios se prueban ahí antes de llegar al público.',
		],
		stack: ['Astro', 'Cloudflare Workers', 'D1', 'HLS.js', 'n8n', 'Google Apps Script', 'Resend', 'Docker', 'Cloudflare Tunnel'],
	},
	{
		id: 'changas',
		nombre: 'Changas.cv',
		fecha: 'Dic 2026',
		dominio: 'changas.cv',
		url: 'https://changas.cv',
		captura: capChangas,
		estado: 'producto-propio',
		habilidad: 'Tu portfolio online en minutos',
		resumen: 'Un artista le cuenta a la IA cómo se imagina su sitio, sube sus obras y en minutos tiene su portfolio profesional online en tunombre.changas.cv. Sin saber de diseño ni de código, y sin pagar un diseñador.',
		resumenEn: 'An artist chats with an AI, uploads their work and gets a portfolio site online in minutes. Free plan with ads, paid plan through Mercado Pago.',
		problema: 'Un artista necesita mostrar su obra para conseguir trabajo, pero una web le cuesta plata que no tiene o tiempo que prefiere usar para crear.',
		funciones: [
			'Chateás con la IA, subís tus obras y tu sitio queda publicado con tu propia dirección: tunombre.changas.cv.',
			'Cada sitio es único: la IA lo diseña mirando tus obras, no rellena una plantilla.',
			'Lo actualizás cuando quieras (fotos, bio, videos, links) sin perder el diseño.',
			'Plan gratis con publicidad y Plan Pro con 14 días de prueba, cobrado con Mercado Pago.',
		],
		miParte: [
			'Definí el producto y el modelo de negocio: plan gratis con publicidad y Plan Pro con 14 días de prueba.',
			'Puse el criterio de diseño de los sitios que genera la IA y del chat con el artista.',
			'Probé el recorrido completo, del primer mensaje al sitio publicado y al cobro.',
			'Integré DeepSeek, Mercado Pago y Resend: claves, avisos de pago y mails.',
		],
		parteAgente: 'El agente de IA (Claude Code) escribió el código del Worker, del chat y del proceso que genera y publica cada sitio.',
		pasos: [
			'Un solo Cloudflare Worker atiende la home, el chat, el panel del artista y todos los sitios publicados.',
			'DeepSeek conversa con el artista y escribe el HTML mirando sus obras; un Workflow de Cloudflare lo genera paso a paso, con reintentos.',
			'Workers AI y Vectorize buscan estilos ya aprobados parecidos al pedido nuevo, para no repetir diseños.',
			'Las fotos se guardan en R2 en dos tamaños y cada versión del sitio queda en D1.',
			'Plan Pro con Mercado Pago, y mails (código para publicar, avisos) con Resend.',
		],
		stack: ['Astro', 'Cloudflare Workers', 'D1', 'R2', 'Workflows', 'Workers AI', 'Vectorize', 'DeepSeek', 'Resend', 'Mercado Pago'],
	},
	{
		id: 'plaza787',
		nombre: 'Plaza 787',
		fecha: 'Nov 2026',
		dominio: '787-ventas-pr.pages.dev',
		url: 'https://787-ventas-pr.pages.dev',
		captura: capPlaza787,
		estado: 'demo-frontend',
		habilidad: 'Demo de marketplace para Puerto Rico',
		resumen: 'Demo navegable de un sitio de compra y venta para Puerto Rico: muestra cómo sería publicar gratis, buscar cerca de tu pueblo y coordinar por chat la compra en persona.',
		resumenEn: 'Front-end demo of a local buy-and-sell marketplace for Puerto Rico, built to test the idea before building a backend.',
		problema: 'La isla no tiene una plaza propia de compra y venta con perfiles verificados. La demo sirve para mostrar la idea a socios y probarla con gente antes de construir el backend.',
		funciones: [
			'Muestra el recorrido de publicar gratis artículos, autos, alquileres o propiedades, en 12 categorías pensadas para la isla.',
			'La búsqueda funciona por millas desde tu pueblo y entiende cómo se habla en Puerto Rico ("guagua" encuentra "carro").',
			'Simula el chat con el vendedor ("¿Sigue disponible?", ofertas) y el pago en persona, en efectivo o ATH Móvil.',
			'Favoritos y colecciones, guardados en el navegador.',
			'Espacios publicitarios de ejemplo según la categoría (el car wash en Autos), nunca más de dos por página.',
		],
		miParte: [
			'Definí la idea y el recorrido del usuario, de la portada a la publicación.',
			'Probé cada pantalla en el celular, que es donde se va a usar.',
		],
		parteAgente: 'El agente de IA (Claude Code) escribió todo el código del frontend.',
		pasos: [
			'Todo el recorrido funciona en el navegador, sin backend: sirve para validar la idea antes de invertir en servidor y base de datos.',
			'Sitio en Astro y TypeScript, sin frameworks pesados, pensado para el celular.',
			'Fotos en dos tamaños (WebP) y el navegador baja la que necesita.',
		],
		stack: ['Astro', 'TypeScript', 'Heroicons', 'Cloudflare Pages'],
	},
];

/** El servidor propio y un flujo real de n8n (el del casting de Atomyco). Sin claves ni direcciones internas. */
export const automatizacion = {
	servidor: [
		{ nombre: 'n8n', detalle: 'Automatizaciones: webhooks, tareas programadas y avisos.' },
		{ nombre: 'Evolution API', detalle: 'Conecta WhatsApp con otros sistemas.' },
		{ nombre: 'NocoDB', detalle: 'Tablas tipo planilla sobre una base de datos.' },
		{ nombre: 'PostgreSQL', detalle: 'Una base y un usuario por servicio.' },
		{ nombre: 'Redis', detalle: 'Memoria rápida para Evolution API.' },
		{ nombre: 'cloudflared', detalle: 'Publica los servicios por un túnel de Cloudflare.' },
	],
	notas: [
		'Todo corre con Docker Compose en un servidor Linux propio.',
		'Ningún puerto queda abierto a internet: se entra solo por el túnel de Cloudflare.',
		'Copia nocturna de cada base y de las sesiones de WhatsApp, con 14 días de historial.',
	],
	flujoNombre: 'Casting El Docke · inscripciones',
	flujo: [
		{ nombre: 'Webhook con clave', detalle: 'El sitio manda cada inscripción nueva; sin la clave, no entra.' },
		{ nombre: 'Guardar en planilla', detalle: 'La carga en la planilla de inscriptos; si falla, reintenta hasta 5 veces.' },
		{ nombre: '¿Se guardó?', detalle: 'Revisa la respuesta de la planilla.' },
		{ nombre: 'Avisar error de planilla', detalle: 'Si no se guardó, avisa para revisarlo a mano.', error: true },
		{ nombre: 'Cada 15 minutos', detalle: 'Una tarea programada arranca la segunda parte.' },
		{ nombre: 'Enviar confirmaciones', detalle: 'Pide mandar los mails de confirmación pendientes, hasta 25 por vez.' },
		{ nombre: '¿Salieron?', detalle: 'Revisa que el envío haya funcionado.' },
		{ nombre: 'Avisar error de envío', detalle: 'Si no salieron, avisa para revisarlo.', error: true },
	] as { nombre: string; detalle: string; error?: boolean }[],
};

export const experiencia = [
	{
		puesto: 'Desarrollador de IA aplicada (freelance)',
		empresa: 'Proyectos propios y para clientes',
		fecha: 'Ene 2026 — Actualidad',
		logros: [
			'Atomyco (cliente): plataforma de streaming con juego propio y casting online. Diseñé el juego, armé el flujo de n8n del casting, monté el servidor con Docker y probé todo en compu y celular.',
			'Changas.cv (producto propio): SaaS que diseña portfolios de artistas con IA y cobra suscripciones con Mercado Pago. Definí el producto, integré los servicios y probé el recorrido completo.',
			'Plaza 787: demo de marketplace para Puerto Rico, para validar la idea antes de construir el backend.',
			'Servidor propio con Docker Compose (n8n, Evolution API, NocoDB, PostgreSQL), publicado por un túnel de Cloudflare y con copia nocturna.',
			'Desarrollo con un agente de IA (Claude Code): yo defino, pruebo y corrijo; el agente escribe la mayor parte del código.',
			'Ofrezco automatizaciones a pequeños negocios en franmaxi.dev.',
		],
	},
	{
		puesto: 'Técnico de Sistemas & Infraestructura IT',
		empresa: 'Empresa de Recupero Crediticio',
		fecha: 'Sept 2025 — Actualidad',
		logros: [
			'Soporte N2 y Help Desk: incidencias corporativas y gestión de usuarios en GLPI.',
			'Redes y servidores: conexiones seguras por SSH, mantenimiento de la red local y permisos.',
			'Hardware: armado, reparación, mantenimiento preventivo y entornos de booteo (BIOS/UEFI).',
		],
	},
	{
		puesto: 'Soporte Técnico (N1) & Customer Service',
		empresa: 'Customer Aegis',
		fecha: 'Jun 2020 — Dic 2022',
		logros: [
			'Troubleshooting remoto: diagnóstico, triaje y resolución de problemas de usuarios finales.',
			'Seguimiento de incidencias en CRM cumpliendo SLAs y métricas de satisfacción (CSAT).',
		],
	},
];

/** Habilidades en dos niveles. Prueba para "defiendo": ¿lo puedo explicar dos minutos sin el agente? */
export const habilidades = {
	defiendo: [
		{ grupo: 'Automatización e integraciones', items: ['n8n', 'Evolution API (WhatsApp)', 'Webhooks y APIs REST', 'APIs de LLM (DeepSeek)', 'NocoDB'] },
		{ grupo: 'Servidores', items: ['Docker y Docker Compose', 'Linux (servidor propio)', 'PostgreSQL (en Docker)', 'Copias de seguridad', 'Cloudflare Tunnel', 'SSH', 'Bash'] },
		{ grupo: 'Calidad y producto', items: ['QA y pruebas en dispositivos reales', 'Reporte de errores reproducibles', 'Criterio de front y usabilidad', 'Diseño de mecánicas de juego'] },
		{ grupo: 'Soporte IT', items: ['Help Desk N1/N2', 'GLPI', 'Windows Server', 'Hardware'] },
	],
	conAgente: [
		{ grupo: 'Sitios y apps', items: ['Astro', 'TypeScript', 'Tailwind', 'HLS.js'] },
		{ grupo: 'Cloudflare', items: ['Workers', 'D1', 'R2', 'Workflows', 'Workers AI', 'Vectorize'] },
		{ grupo: 'Servicios', items: ['Resend', 'Mercado Pago', 'PocketBase', 'Google Apps Script'] },
	],
};

export const formacion = [
	{ titulo: 'Tecnicatura Universitaria en Programación', lugar: 'Universidad Tecnológica Nacional (UTN)', estado: 'En curso' },
	{ titulo: 'Programador Universitario', lugar: 'Universidad Nacional de Tucumán (UNT)', estado: 'En curso' },
];

/** Textos fijos de la página en inglés (/en/). */
export const en = {
	idioma: 'Working language: Spanish (native). English: basic, written. I am looking for teams that work in Spanish.',
	intro: 'I define what gets built, test it on real devices, connect the services and run it in production. An AI coding agent (Claude Code) writes most of the code under my direction.',
	fuerte: 'My strong side is automation and infrastructure: I run my own Docker server with n8n, Evolution API (WhatsApp) and NocoDB.',
	ubicacion: 'Remote · Buenos Aires, Argentina (GMT-3)',
	busqueda: 'Looking for a remote job',
	proyectos: 'Projects',
	contacto: 'Contact',
	cv: 'CV (Spanish, PDF)',
	espanol: 'Versión completa en español',
	traduccion: 'This page was translated with AI help.',
};
