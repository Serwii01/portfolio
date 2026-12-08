// Todo el contenido del portfolio vive aquí: edita este fichero para añadir, quitar o cambiar cosas.
// Iconos: nombres de https://lucide.dev (regístralos en src/icons.js si usas uno nuevo).
// Capturas: public/shots/<slug>-1.webp, -2.webp… y <slug>-m.webp para la de móvil.

export const links = {
  email: 'sfmrbb@gmail.com',
  github: 'https://github.com/Serwii01',
  linkedin: 'https://www.linkedin.com/in/sergio-fern%C3%A1ndez-morales1',
  cv: 'cv-sergio-fernandez.pdf',
};

// accent: m (magenta) · c (cian) · y (amarillo)
export const projects = [
  {
    slug: 'roam',
    featured: true,
    mobileLabel: "Bitácora de Kioto en móvil",
    shotLabels: ["Mapa y huella de viaje","Bitácora de Kioto","Itinerario día a día","Pasaporte de sellos","Gastos del viaje","Listado de viajes","Álbum de Kioto","Países y regiones","Destinos pendientes"],
    shots: 9,
    name: 'Roam',
    icon: 'Globe',
    year: '2026',
    cat: 'fullstack',
    accent: 'c',
    mobile: true,
    sections: [
      [
        "Planificación y reservas",
        [
          "Un viaje empieza como una ruta editable con fechas, paradas, transportes y alojamientos. Cada tramo puede llevar horarios, y buscar el alojamiento permite guardar su ubicación exacta para navegar hasta él y llevarla al calendario.",
          "El importador lee el texto de un correo o un archivo .eml. Primero busca datos estructurados y luego reconoce patrones en español e inglés. Presenta las reservas encontradas para que las revises antes de guardarlas. El correo se procesa en el navegador."
        ]
      ],
      [
        "Itinerario día a día",
        [
          "Las visitas y notas se pueden ordenar por hora o arrastrar para ajustar el plan. El buscador combina referencias de Wikipedia y lugares de OpenStreetMap cercanos a la parada. Puedes intercalar notas con hora sin que aparezcan como destinos en el mapa.",
          "Entre cada visita y la siguiente se muestra la distancia y el tiempo a pie, con un aviso si los horarios no dejan margen. Con red se consulta y guarda la ruta peatonal. Sin cobertura, se estima el tiempo a partir de la distancia. El plan completo se puede abrir en Google Maps en el mismo orden."
        ]
      ],
      [
        "La vista Hoy",
        [
          "En pleno viaje, Hoy pone delante la siguiente visita, salida o entrada al alojamiento. Puedes abrir el mapa, marcar una visita como hecha, comprobar dónde duermes esa noche y ver el plan de mañana. Gastos, fotos y documentos tienen accesos directos.",
          "El calendario reúne fechas, transportes, alojamientos y visitas. Puedes descargar un viaje en formato .ics o suscribirte con un enlace revocable. Los avisos móviles cubren salidas próximas, llegadas al alojamiento y recordatorios de pasaporte."
        ]
      ],
      [
        "Viajes compartidos y gastos",
        [
          "Los participantes pueden editar el viaje compartido. Quien lo creó controla su paso de planificado a realizado. Una vez realizado, aparece en la bitácora, el mapa y el pasaporte de los compañeros con cuenta.",
          "Cada gasto recoge quién pagó, a quién le toca cada porción y los recibos que se hayan adjuntado. Los saldos indican a quién pagar y agrupan deudas para reducir transferencias. Una liquidación afecta a los saldos sin volver a contar como gasto. El resumen permite revisar importes por día, persona o categoría."
        ]
      ],
      [
        "Mapa y pasaporte",
        [
          "Puedes alternar un mapa plano y un globo 3D con MapLibre y OpenFreeMap. Los trayectos y las regiones visitadas dibujan la huella de todos tus viajes. El pasaporte reúne sellos por país, insignias y una libreta descargable. La lista de destinos pendientes guarda lo que queda por visitar.",
          "Al activar el sello de llegada, Roam compara la posición del dispositivo con las siluetas de los países cuando abres la app durante el viaje. Esa comparación ocurre en el dispositivo."
        ]
      ],
      [
        "Bitácora y recuerdos",
        [
          "Las fotos se pueden asociar a las paradas. En la repetición, la cámara sigue el trayecto, aparecen las fotos de cada lugar y aumenta el contador de kilómetros. Se puede pausar o saltar en la línea de tiempo. Si el dispositivo pide menos movimiento, la cámara permanece quieta.",
          "Cuando se cumple un aniversario de una llegada, Roam recupera ese momento y enlaza a su repetición. Antes de subir las fotos, la aplicación prepara una versión de hasta 1.600 píxeles y una miniatura para la galería. Elimina los metadatos de ubicación de las imágenes procesadas."
        ]
      ],
      [
        "Uso sin conexión",
        [
          "La PWA conserva en IndexedDB una copia de la caché de viajes, países y pasaporte. Los cambios hechos sin red aparecen al momento y se envían en orden al reconectar. Los identificadores se generan en el navegador para poder editar una parada recién creada y evitar duplicar altas al reenviarlas.",
          "Los documentos del viaje se copian al dispositivo en el periodo que rodea la salida y se abren en un visor PDF propio. La descarga respeta el ahorro de datos. Flujos como invitar a amigos o consultar un enlace público siguen requiriendo internet."
        ]
      ],
      [
        "Arquitectura, privacidad y pruebas",
        [
          "React y TypeScript llevan la interfaz, y TanStack Query gestiona la caché persistente. Una interfaz común de datos permite usar la misma aplicación con la demo local o con Supabase. En producción, Postgres aplica permisos por usuario y por viaje. Los archivos privados usan enlaces firmados con caducidad. Las páginas públicas reservan los gastos a quienes participan en el viaje.",
          "Vercel sirve la web y las funciones de avisos, calendario y páginas compartidas. Las pruebas unitarias revisan los saldos, la cola sin conexión y el itinerario. Las de base de datos comprueban las migraciones y el aislamiento entre usuarios. Playwright prueba las pantallas con datos de demostración."
        ]
      ]
    ],
    desc: 'Planificador de viajes y diario de ruta en una misma app. Organiza el itinerario, comparte los gastos y convierte lo que has recorrido en un mapa, una bitácora y un pasaporte de sellos.',
    long: [
      "Roam conecta tres momentos que normalmente terminan en herramientas distintas: preparar un viaje, consultar lo que toca mientras estás fuera y conservar el recorrido cuando vuelves. El mismo itinerario da lugar a la vista Hoy, la bitácora, el mapa y el pasaporte.",
      "Diseñé el flujo para cuando la conexión es irregular. El plan y los documentos pueden estar disponibles en el dispositivo y los cambios hechos sin red pueden enviarse al recuperar cobertura. La galería usa el viaje de Kioto de la demo para recorrer esas pantallas.",
    ],
    highlights: [
      'Mapa y globo 3D con países visitados y trayectos en avión, tren o carretera',
      'Itinerario día a día con horarios, paradas, reservas y vista Hoy',
      'Gastos de grupo con reparto, saldos y fotos de recibos',
      'Documentos y cambios disponibles sin conexión',
      'Bitácora con fotos, pasaporte de sellos y lista de destinos pendientes',
    ],
    tags: ['React','TypeScript','MapLibre','Supabase','IndexedDB','PWA'],
    repo: 'https://github.com/Serwii01/roam',
    demo: 'https://roam-lime-pi.vercel.app',
  },
  {
    slug: 'prestarte',
    featured: true,
    sections: [
      ["El problema de un préstamo", ["PrestArte nació como TFG de DAM a partir del trabajo con obras de arte. Un traslado obliga a coordinar a quien presta, quien solicita la obra y la empresa encargada del transporte. La aplicación conserva su conversación y la documentación del préstamo en el mismo expediente."]],
      ["Del catálogo a la entrega", ["Una institución consulta el catálogo y solicita una obra. El coleccionista decide sobre la solicitud y puede elegir transportista. El transporte aporta su presupuesto y la operación se documenta con contratos, informes de estado y seguimiento."]],
      ["Tres perfiles y administración", ["Coleccionistas, instituciones y transportistas tienen pantallas ajustadas a sus tareas. Fundación y museo pueden gestionar exposiciones y documentación de instalaciones. El administrador revisa altas y la aplicación controla el acceso a cada flujo."]],
      ["Arquitectura", ["Angular organiza la interfaz por rutas públicas y áreas autenticadas. Spring Boot implementa la API y autentica con JWT. JPA y MySQL guardan el catálogo, las solicitudes y el historial de la operación."]],
    ],
    mobileLabel: "Portada en móvil",
    shotLabels: ["Portada de PrestArte","Cómo funciona un préstamo","Catálogo y perfiles profesionales","Alta y verificación profesional","Expediente y estado de un préstamo de ejemplo","Historial y documentación del expediente"],
    shots: 6,
    name: 'PrestArte',
    icon: 'Frame',
    year: '2026',
    cat: 'fullstack',
    accent: 'y',
    mobile: true,
    desc: 'Mi TFG de DAM. Plataforma para gestionar préstamos de obras de arte entre coleccionistas, museos y transportistas: solicitudes, informes de estado, contratos, envíos y chat.',
    long: [
      "El punto de partida del TFG fue una situación que conocía por mi trabajo con obras de arte: confirmar un préstamo exige coordinar personas, documentos y transporte. Diseñé un expediente que empieza en el catálogo, pasa por la aprobación y el presupuesto y acompaña la obra hasta el traslado.",
      "El museo solicita, el coleccionista decide y la empresa de transporte prepara su parte. Las capturas del expediente muestran el estado y el historial de un préstamo ficticio en la interfaz real, con datos de prueba.",
    ],
    highlights: [
      'Tres roles con paneles propios más administración y validación de altas',
      'Firma de contratos, informes de estado de obra e informes de instalaciones',
      'Seguimiento de envíos y chat entre las partes',
      'Recuperación de contraseña y autenticación con JWT',
    ],
    tags: ['Spring Boot', 'Angular', 'MySQL', 'JWT', 'JPA'],
    repo: 'https://github.com/Serwii01/PrestArte',
  },
  {
    slug: "projecthub",
    evidence: {"title":"Consulta real al servidor MCP","text":"get_project_context({ project: \"atlas-urbano\" })\n\nProjectHub: atlas-urbano · rama main · 2 sin commit · prioridad alta · último trabajo 2026-12-08 · Documenta el estado inicial\nRelevo de un chat anterior:\n…\n## Siguiente\nComprobar el CSV con 100 incidencias y validar las coordenadas."},
    featured: true,
    name: "ProjectHub",
    icon: "Workflow",
    year: "2026",
    cat: "tools",
    accent: "m",
    shots: 4,
    shotLabels: ["Dashboard local con repositorios de ejemplo","Relevo y próximo paso del proyecto","Estado de Git e historial de commits","Tareas y pendientes detectados"],
    galleryLabel: "Dashboard local de ProjectHub",
    desc: "Servidor MCP y CLI para retomar repositorios desde un asistente de código con el contexto, el estado de Git y el siguiente paso de cada proyecto.",
    long: ["ProjectHub aborda un problema del trabajo con asistentes de código: al abrir otro chat o cambiar de ordenador hay que reconstruir lo que estaba en curso. El servidor resuelve un repositorio por su nombre y reúne su ficha de trabajo, el relevo y las señales de Git en una respuesta breve.","La CLI consulta el registro desde la terminal. El dashboard local muestra el mismo estado y deja revisar las prioridades, el historial y los pendientes antes de abrir el editor. Las capturas son de ese dashboard en funcionamiento con cuatro repositorios ficticios."],
    highlights: ["Servidor MCP por stdio para consultar repositorios desde un asistente","Ficha STATUS.md y relevo para conservar la continuidad entre sesiones","CLI y dashboard local con estado de Git, tareas y prioridades","Lecturas acotadas y pruebas del tamaño de las respuestas de contexto"],
    tags: ["Node.js","MCP","Git","CLI","GitHub"],
    repo: "https://github.com/Serwii01/ProjectHub",
    packageUrl: "https://www.npmjs.com/package/projecthub-selu",
    sections: [
      ["El flujo de retomar un proyecto",["El asistente pide contexto por nombre, incluso si el chat se abrió desde otra carpeta. ProjectHub busca el repo correspondiente, revisa el estado de Git y devuelve los avisos que condicionan el siguiente paso. Un relevo reciente tiene prioridad al retomar una tarea interrumpida."]],
      ["Una memoria que viaja con el código",["STATUS.md guarda decisiones, próximos pasos y trabajo reciente en cada repositorio. El contexto técnico del asistente puede vivir en archivos como AGENTS.md. Al cambiar de equipo, la información acompaña al repo mediante Git."]],
      ["Servidor, CLI y panel",["El núcleo comparte el escaneo y la lectura de fichas entre el servidor MCP, el comando projecthub y el dashboard. Puedes pedir el contexto a tu asistente, listar repositorios en terminal o abrir un proyecto y revisar sus tareas e historial en el panel local."]],
      ["Respuestas con el detalle necesario",["El resumen breve da prioridad a lo que hace falta para continuar. También se puede pedir el mapa del código, buscar en decisiones anteriores o leer un apartado concreto. Las pruebas revisan el tamaño de las respuestas y la continuidad del relevo."]],
      ["Instalación y datos",["ProjectHub se publica en npm como projecthub-selu y usa Node.js y Git. El instalador registra el servidor en los clientes seleccionados. El registro y la configuración son locales, y las notas de cada proyecto viven en su propio repositorio."]]
    ],
  },
  {
    slug: 'cinearchive',
    featured: true,
    sections: [
      ["El archivo editorial", ["Cine Archive reúne películas de dominio público, publicaciones de época y textos de teoría del cine. El contenido se puede recorrer por obra, movimiento o contexto histórico, en español, inglés, gallego, euskera y catalán."]],
      ["Del catálogo a la ficha", ["La filmoteca consulta TMDB y reúne reparto, ficha técnica, estreno y disponibilidad regional. Algunas fichas enlazan con localizaciones de Wikidata. Las películas del archivo usan un visor de Internet Archive y los tráileres se cargan bajo demanda."]],
      ["Exploración del cine por temas", ["El atlas vectorial permite explorar la distribución geográfica del catálogo. Los dosieres, el glosario y la cronología ofrecen entradas editoriales. Las secciones de premios permiten seguir los palmarés de Óscar, Cannes y Goya."]],
      ["Implementación", ["Astro genera las páginas editoriales, TypeScript organiza el catálogo y Docker encapsula el despliegue. El atlas usa SVG sin descargar un motor de mapas ni teselas."]],
    ],
    mobileLabel: "Portada en móvil",
    shotLabels: ["Portada editorial","Colecciones y dosieres","Biblioteca de cine","Filmoteca","Artículos y actualidad","Hemeroteca digital"],
    shots: 6,
    name: 'Cine Archive',
    icon: 'Film',
    year: '2026',
    cat: 'web',
    accent: 'm',
    mobile: true,
    desc: 'Archivo editorial de cine en cinco idiomas con películas de dominio público, hemeroteca y una filmoteca que busca en TMDB.',
    long: [
      "Cine Archive reúne tres formas de explorar cine en un mismo sitio: ver películas abiertas, investigar en publicaciones de época y consultar fichas contemporáneas. El recorrido puede empezar en un artículo y seguir hacia una película, una revista de su época o un dosier que la sitúe en contexto.",
      "La decisión de producto fue dar espacio a la curaduría propia y a la búsqueda de catálogo. Los dosieres, el glosario y la cronología ofrecen recorridos de lectura. La filmoteca responde consultas más abiertas con datos de TMDB.",
    ],
    highlights: [
      'Atlas mundial del catálogo dibujado en SVG, sin librerías ni teselas',
      '12 dosieres temáticos, glosario de 66 términos y cronología de movimientos',
      'Palmarés completo de Óscar, Palma de Oro y Goya',
      'Despliegue con Docker en producción',
    ],
    tags: ['Astro', 'TypeScript', 'Docker', 'TMDB API', 'Wikidata'],
    repo: 'https://github.com/Serwii01/cinearchive',
    demo: 'https://cinearchive.es',
  },
  {
    slug: "debo",
    featured: true,
    name: "Debo",
    icon: "CalendarDays",
    year: "2026",
    cat: "fullstack",
    accent: "m",
    desc: "PWA para reunir suscripciones, cuotas, pagos pendientes y pruebas gratuitas, con un calendario y avisos antes de cada fecha.",
    long: ["Debo pone juntas varias fechas que es fácil perder de vista: una renovación, una cuota, el día para cancelar una prueba o el pago que te tiene que devolver alguien. Empiezas eligiendo qué quieres apuntar y la aplicación adapta el formulario.","La lista prioriza vencimientos y el resumen muestra cuánto se va al mes, lo pendiente de cobrar y cuánto queda por pagar a plazos. La galería usa movimientos ficticios."],
    highlights: ["Suscripciones, recibos, deudas, cuotas y pruebas gratuitas","Calendario de vencimientos, presupuesto e historial de pagos","Avisos push y exportación a calendario con alarmas","Copia JSON y sincronización opcional con cifrado en el dispositivo"],
    tags: ["JavaScript","PWA","Web Push","Vercel","Upstash Redis"],
    repo: "https://github.com/Serwii01/debo",
    sections: [
      ["Registrar cada compromiso",["El tipo de movimiento determina qué se pide. En una cuota, Debo calcula el importe a partir del total y el número de pagos. Una prueba gratuita admite una fecha para darse de baja. Los pagos compartidos muestran la parte que te corresponde."]],
      ["Ver cuándo toca pagar",["La lista se puede filtrar y ordenar por fecha, importe o nombre. El calendario agrupa los movimientos del mes. Cada ficha reúne el próximo vencimiento, el historial y acciones para marcar un pago, pausar o archivar."]],
      ["Avisos a tiempo",["El service worker recibe avisos push y una función programada en Vercel prepara los envíos del día. También puedes exportar las fechas como eventos .ics con alarma y agregarlas a tu calendario."]],
      ["Presupuesto e historial",["El resumen reúne la previsión mensual y anual, el desglose por categoría y el margen dentro del presupuesto. El historial conserva pagos y cambios de precio para revisar cómo ha evolucionado el coste."]],
      ["Datos y sincronización",["La app usa HTML, CSS y JavaScript sin compilación del frontend. Los registros viven en localStorage y pueden exportarse a JSON. La sincronización opcional usa un código y cifra la copia con AES-GCM antes de guardarla en el servidor."]]
    ],
    shotLabels: ["Resumen de gastos y próximos pagos","Calendario de vencimientos","Detalle de una suscripción"],
    shots: 3,
    mobile: true,
    mobileLabel: "Resumen de Debo en móvil",
  },
  {
    slug: 'cervemap',
    featured: true,
    sections: [
      ["Elegir dónde sentarse", ["El mapa combina selección de ciudad, fecha y hora con filtros de terrazas y establecimientos abiertos. Cambiar la hora permite comparar dónde puede haber sol durante una visita y ver la previsión de temperatura y nubosidad."]],
      ["Cómo se calcula la sombra", ["SunCalc da la dirección y elevación del sol. La aplicación combina esa información con la geometría y altura de los edificios para estimar la sombra. Donde existen, los datos de altura del Catastro completan los datos de Sevilla."]],
      ["Navegación en 2D y 3D", ["MapLibre dibuja el mapa base, agrupa bares por zona y extruye los edificios en modo 3D. Las sombras y los filtros se actualizan con el reloj de la interfaz."]],
      ["Rendimiento y datos abiertos", ["Un Web Worker hace el cálculo geométrico sin bloquear el control horario. IndexedDB guarda resultados de consultas de edificios y bares. OpenStreetMap aporta los datos geográficos y Open-Meteo la previsión."]],
    ],
    mobileLabel: "Mapa y filtros en móvil",
    shotLabels: ["Mapa de terrazas de Sevilla","Edificios y sombras en 3D"],
    shots: 2,
    name: 'CerveMap',
    icon: 'Beer',
    year: '2026',
    cat: 'web',
    accent: 'y',
    mobile: true,
    desc: "Mapa de bares que calcula dónde da el sol según la hora. Permite buscar una ciudad, filtrar terrazas y explorar las sombras de los edificios en 3D.",
    long: [
      "La pregunta de partida era concreta: ¿qué terraza tendrá sombra a la hora a la que quiero ir? La misma calle cambia con la hora, por eso el mapa combina el lugar con un reloj y deja comparar los resultados sin cambiar de pantalla.",
      "El modo de mapa sirve para elegir una zona y filtrar bares. La vista 3D permite acercarse a una manzana y ver qué edificios proyectan sombra. Ambas comparten la fecha y hora seleccionadas.",
    ],
    highlights: [
      'Sombras recalculadas según la fecha y la hora',
      'Edificios de OpenStreetMap con alturas del Catastro donde están disponibles en Sevilla',
      'Filtros por sol, terrazas y horario de apertura',
      'Previsión horaria de Open-Meteo y caché en IndexedDB',
    ],
    tags: ['React', 'MapLibre GL', 'SunCalc', 'Web Workers'],
    repo: 'https://github.com/Serwii01/CerveMap',
  },
  {
    slug: "swisskit",
    sections: [
      ["Un catálogo buscable", ["SwissKit reúne cien utilidades en quince categorías y ofrece fichas en español e inglés. La búsqueda permite saltar directamente a la tarea que quieres resolver. Las páginas incluyen ejemplos de entrada y explicaciones del resultado."]],
      ["Herramientas de cada día", ["Puedes comparar listas, convertir CSV y JSON, validar estructuras, crear códigos QR y preparar archivos PDF o ZIP. El catálogo también incluye conversiones y grabación multimedia en los navegadores compatibles."]],
      ["Procesamiento por lotes", ["SwissKit Flow aplica la misma configuración a un grupo de imágenes. Permite redimensionar y cambiar de formato antes de reunir el resultado en un ZIP. Cada herramienta procesa los archivos en el dispositivo."]],
      ["Arquitectura local", ["Astro genera las páginas del catálogo. TypeScript, APIs nativas y Web Workers procesan las operaciones. Un service worker permite volver a abrir rutas visitadas sin red y los archivos de trabajo se conservan en memoria."]],
    ],
    mobileLabel: "Catálogo en móvil",
    shotLabels: ["Catálogo de herramientas","Conversor de CSV a JSON","SwissKit Flow para imágenes","Categoría Texto"],
    shots: 4,
    name: "SwissKit",
    icon: "Puzzle",
    year: "2026",
    cat: "tools",
    accent: "c",
    mobile: true,
    desc: "100 utilidades bilingües para editar archivos, convertir datos y hacer cálculos. Las herramientas procesan los archivos en el navegador.",
    long: [
      "SwissKit nace de tareas cortas que se repiten al trabajar con archivos: comprobar una estructura, convertir datos, preparar imágenes o calcular una medida. El buscador lleva directamente a una herramienta y sus ejemplos permiten probarla antes de usar archivos propios.",
      "El catálogo separa las tareas individuales del procesamiento por lotes. Así una conversión sencilla se resuelve en una pantalla, mientras que SwissKit Flow aplica la misma operación a varias imágenes y recoge los resultados juntos.",
    ],
    highlights: ["100 herramientas en 15 categorías","Conversión de CSV a JSON y utilidades para PDF y ZIP","Procesamiento por lotes de imágenes con SwissKit Flow","Las rutas visitadas pueden utilizarse sin conexión"],
    tags: ["Astro","TypeScript","Web Workers","PWA"],
    repo: "https://github.com/Serwii01/swisskit",
  },
  {
    slug: 'lamostudio',
    sections: [
      ["Organización por encargo", ["Cada proyecto tiene propietario, colaboradores y un cliente cuando se necesita su revisión. La persona responsable invita por nombre de usuario. Los permisos se asignan por proyecto."]],
      ["Plantillas y módulos", ["Las plantillas de branding, vídeo, campaña, web y eventos activan módulos distintos. En un proyecto de vídeo puedes combinar el resumen, el tablero, la lista de planos, los entregables y el presupuesto."]],
      ["Seguimiento diario", ["El tablero agrupa tareas por estado. Cada tarea puede tener responsable, estimación, fecha, subtareas y una marca de bloqueo independiente. El resumen reúne estado del encargo, entregas cercanas y riesgos."]],
      ["Acceso y colaboración", ["Angular y Signals gestionan las pantallas. Supabase guarda datos y archivos, aplica permisos por proyecto y actualiza la actividad en tiempo real. La galería usa un encargo ficticio con el proveedor local de pruebas."]],
    ],
    shotLabels: ["Resumen del proyecto","Tablero Kanban","Lista de tareas","Calendario de producción"],
    shots: 4,
    name: 'Lamo Studio',
    icon: 'Clapperboard',
    year: '2026',
    cat: 'fullstack',
    accent: 'm',
    desc: "Gestión de proyectos creativos con invitaciones por usuario, tableros, archivos y entregables. Cada proyecto combina módulos y asigna permisos según el rol.",
    long: [
      "Lamo Studio organiza el trabajo de un estudio por encargos. Un proyecto de vídeo necesita planos y entregas. Uno de branding puede necesitar otras herramientas. Las plantillas activan los módulos que corresponden y cada proyecto conserva su propio equipo y permisos.",
      "La galería sigue un documental ficticio a través del resumen, las tareas, el tablero y el calendario. Se generó con datos de prueba en una copia local de la aplicación.",
    ],
    highlights: ["Invitaciones por usuario y permisos de propietario, editor y cliente","Tablero Kanban, filtros de tareas y alertas de retrasos","Entregables con comentarios y aprobación","Archivos, chat y actualizaciones en tiempo real"],
    tags: ['Angular', 'TypeScript', 'Signals', 'Supabase'],
    repo: 'https://github.com/Serwii01/lamostudio',
  },
  {
    slug: "ropa",
    name: "Ropa",
    icon: "LayoutGrid",
    year: "2026",
    cat: "fullstack",
    accent: "c",
    desc: "Armario digital instalable. Fotografía tus prendas, recorta el fondo y combina lo que ya tienes en conjuntos que puedes guardar.",
    long: ["Ropa convierte el armario en un inventario visual accesible desde el móvil. Al añadir una prenda, la cámara ofrece una guía según su tipo. La app la clasifica, permite ponerle color y notas y la deja lista para combinar.","El editor coloca las prendas según su capa y representa el conjunto extendido sobre un plano. La galería usa siluetas de la propia aplicación como prendas ficticias. La web está pensada para uso personal con cuenta."],
    highlights: ["Cámara con siluetas según el tipo de prenda","Recorte y compresión de imágenes en el dispositivo","Inventario por categorías y conjunto visual por capas","Sesión y almacenaje privado con Supabase"],
    tags: ["React","TypeScript","Supabase","Web Workers","ONNX/WASM","PWA"],
    repo: "https://github.com/Serwii01/ropa",
    demo: "https://ropa-blush.vercel.app/",
    sections: [
      ["Del móvil al armario",["Las plantillas de encuadre ayudan a colocar los hombros, la cintura o el calzado antes de hacer la foto. También se puede elegir un archivo existente y etiquetarlo por tipo, color y notas."]],
      ["Preparar las imágenes",["Un Web Worker elimina el fondo mediante un modelo ONNX/WASM, recorta la imagen al contorno y la comprime en el propio navegador. El procesamiento queda fuera del hilo de la interfaz."]],
      ["Montar una combinación",["Las prendas se eligen por capas, como parte superior, inferior, calzado y accesorios. La vista del conjunto usa proporciones distintas según la categoría y permite probar combinaciones, guardarlas y volver a editarlas."]],
      ["Interacción móvil",["La web es instalable y usa las transiciones nativas del navegador para orientar el paso entre armario, ficha y editor. Las cachés locales permiten mostrar antes las prendas y fotos ya consultadas."]],
      ["Privacidad y datos",["React y TypeScript llevan la interfaz. Supabase autentica al usuario, aplica políticas de acceso a las prendas y conjuntos y entrega las fotos desde un almacén privado mediante URLs firmadas."]]
    ],
    shotLabels: ["Armario con prendas de ejemplo","Combinaciones guardadas","Editor de conjunto","Alta de una prenda"],
    shots: 4,
    mobile: true,
    mobileLabel: "Armario de Ropa en móvil",
  },
  {
    slug: 'procalendar',
    sections: [
      ["Organizar la semana", ["ProCalendar reúne agendas locales y sincronizadas en vistas de día, semana y mes. El selector de calendarios permite consultar cada cuenta o verlas juntas. La aplicación también incluye un apartado de tareas."]],
      ["Eventos locales y sincronizados", ["Al crear un evento eliges si vive solo en Windows o si pertenece a una agenda de iCloud o Google. Puedes configurar el intervalo de actualización y lanzar una sincronización manual."]],
      ["Integración con proveedores", ["La integración iCloud usa CalDAV. Google Calendar se autoriza desde el navegador y la aplicación conserva la autorización para sincronizar en segundo plano."]],
      ["Arquitectura de escritorio", ["Electron inicia un servicio Spring Boot y presenta la interfaz local. H2 almacena la agenda en el equipo. Tanto el instalador como el ejecutable portable incluyen el runtime necesario para arrancar."]],
    ],
    shotLabels: ["Calendario semanal","Calendario mensual","Lista de tareas"],
    shots: 3,
    name: 'ProCalendar',
    icon: 'CalendarDays',
    year: '2026',
    cat: 'desktop',
    accent: 'c',
    desc: 'Calendario de Windows que reúne eventos locales, iCloud y Google Calendar, con vistas de día, semana y mes y una lista de tareas.',
    long: [
      "ProCalendar salió de querer consultar iCloud, Google y la agenda local desde un mismo calendario de Windows. Las vistas de día, semana y mes muestran los eventos juntos y permiten filtrar por calendario cuando hace falta.",
      "Al guardar un evento puedes decidir dónde vive. Las citas de una cuenta conectada se sincronizan con su proveedor y los eventos locales se guardan en la base del equipo.",
    ],
    highlights: [
      'Vistas de día, semana y mes con búsqueda de eventos',
      'Sincronización bidireccional con iCloud y Google Calendar',
      'Tareas y calendario local con persistencia en H2',
      'Interfaz y guía en español, inglés y chino',
    ],
    tags: ['Electron','Java 21','Spring Boot','H2','CalDAV','OAuth'],
    repo: 'https://github.com/Serwii01/ProCalendar',
  },
  {
    slug: 'drogedex',
    sections: [
      ["Un catálogo para un trabajo de Psicología", ["Drogedex organiza información divulgativa sobre sustancias desde una perspectiva de reducción de riesgos. Cada ficha sigue una estructura común y enlaza las fuentes para contrastar la información."]],
      ["Exploración del contenido", ["Las fichas se organizan por familias y mecanismos de acción. El catálogo incorpora un índice, una matriz de combinaciones y páginas que explican la clasificación y la metodología."]],
      ["Identidad visual por ficha", ["El proyecto utiliza diagramas y pósteres vectoriales generados a partir de los datos. El sistema visual da a cada entrada una identidad propia dentro de la misma estructura editorial."]],
      ["Generación estática", ["Astro y TypeScript generan las páginas y los SVG durante la compilación. El resultado se sirve como contenido estático, con JavaScript reservado para las interacciones que lo necesitan."]],
    ],
    mobileLabel: "Drogedex en móvil",
    shotLabels: ["Portada de Drogedex","Índice de sustancias","Gráficos comparativos","Metodología y fuentes","Familias y mecanismos"],
    shots: 5,
    name: 'Drogedex',
    icon: 'FlaskConical',
    year: '2026',
    cat: 'web',
    accent: 'c',
    mobile: true,
    desc: 'Enciclopedia visual con enfoque de reducción de riesgos para un TFG de Psicología: fichas, matriz de interacciones 21×21 y gráficos SVG generados en build.',
    long: [
      "Drogedex fue un encargo para un TFG de Psicología. El reto de la interfaz era hacer consultable un contenido denso sin romper el vínculo con su clasificación y sus fuentes.",
      "Las fichas siguen un patrón común que permite comparar entradas. Los pósteres y diagramas reúnen la identidad visual del catálogo, y la metodología explica cómo se construyen las categorías y los datos.",
    ],
    highlights: [
      'Matriz de combinaciones 21×21 con notas clínicas',
      'Pósters generativos en SVG creados en build',
      'Clasificación por 9 familias y mecanismo de acción',
      'Sección de metodología y fuentes',
    ],
    tags: ['Astro', 'TypeScript', 'SVG'],
    repo: 'https://github.com/Serwii01/drogedex',
    demo: 'https://drogedex.vercel.app',
  },
  {
    slug: 'geohub',
    sections: [
      ["Entrenar distintas habilidades", ["GeoHub combina modos de reconocimiento visual y memoria geográfica. Siluetas y banderas piden identificar un país a partir de una pista visual. Capitales alterna la dirección de la pregunta. Vecinos y rutas trabajan las fronteras."]],
      ["Partidas y retos", ["Los modos libres permiten repetir con distintas selecciones y practicar por continente. El reto diario usa una semilla de fecha para presentar la misma partida a todos y permite compartir el resultado."]],
      ["Repasar los errores", ["El examen mezcla tipos de pregunta y calcula una nota sobre diez. Los récords quedan en el navegador, así que puedes volver a una modalidad y comparar tu marca."]],
      ["Cartografía y ejecución", ["React y TypeScript controlan los estados de partida. d3-geo transforma datos cartográficos en mapas y siluetas. El sitio funciona de forma estática y no requiere registro."]],
    ],
    mobileLabel: "GeoHub en móvil",
    shotLabels: ["Inicio y estadísticas","Catálogo de juegos","Partida de Banderas","Partida de Capitales"],
    shots: 4,
    name: 'GeoHub',
    icon: 'Compass',
    year: '2026',
    cat: 'games',
    accent: 'c',
    mobile: true,
    desc: 'Hub con 13 juegos de geografía: siluetas, banderas, rutas entre países, capitales, contrarreloj y un reto diario compartible igual para todo el mundo.',
    long: [
      "GeoHub convierte la geografía en partidas cortas con objetivos distintos. Reconocer una silueta, ubicar una capital y enlazar países vecinos ponen a prueba conocimientos diferentes, aunque los juegos comparten el mismo catálogo geográfico.",
      "La práctica libre permite repetir un modo o acotar por continente. El reto diario aporta una partida comparable y el examen combina modalidades para repasar el conjunto.",
    ],
    highlights: [
      'Rutas (estilo Travle), Siluetas (estilo Worldle), Localiza, Vecinos y más',
      'Examen con preguntas mezcladas y nota sobre 10',
      'Todas las banderas del mundo en 15 minutos',
      'Sin registro ni servidor',
    ],
    tags: ['React', 'TypeScript', 'd3-geo'],
    repo: 'https://github.com/Serwii01/geohub',
    demo: 'https://geohub-alpha.vercel.app',
  },
];

// Se conservan las fichas para los enlaces directos ya compartidos.
export const archivedProjects = [
  {
    slug: 'planifyplus',
    sections: [
      ["De aplicación de escritorio a web", ["PlanifyPlus empezó como práctica en JavaFX y se migró a una aplicación Angular con API Laravel. El catálogo muestra actividades deportivas, culturales y talleres con una ficha de ubicación, horario y plazas."]],
      ["Descubrir y organizar", ["Puedes filtrar actividades, consultar el mapa y apuntarte si quedan plazas y el evento no ha empezado. La persona que crea la actividad queda inscrita automáticamente y puede editar lo que ha publicado."]],
      ["Perfiles, portadas y moderación", ["Los perfiles públicos exponen la información necesaria para la comunidad sin compartir correo ni dirección. El banco de portadas conserva autor y licencia. Las denuncias llegan al administrador para moderación."]],
      ["Implementación y comprobación", ["Laravel aplica reglas y políticas de autorización en la API, con PostgreSQL en el entorno habitual. Angular calcula la distancia y Leaflet sitúa los planes. Las capturas usan actividades de ejemplo del propio proyecto."]],
    ],
    mobileLabel: "Actividades en móvil",
    shotLabels: ["Actividades de la comunidad","Detalle del taller de cerámica","Registro en la comunidad"],
    shots: 3,
    name: 'PlanifyPlus',
    icon: 'CalendarCheck',
    year: '2026',
    cat: "fullstack",
    accent: 'y',
    mobile: true,
    desc: "Aplicación web para descubrir, organizar y apuntarse a actividades de la comunidad. Incluye mapa, filtro por distancia, aforo y calendario personal.",
    long: [
      "PlanifyPlus aborda la participación en actividades de barrio desde dos lados: descubrir un plan cercano y organizarlo con plazas y asistentes visibles. La ficha concentra ubicación, fecha y aforo para que puedas decidir antes de inscribirte.",
      "El proyecto pasó de JavaFX a una arquitectura web. En esa migración, la API quedó a cargo de las reglas de inscripción y moderación y Angular de la experiencia de búsqueda, mapa y calendario. La galería usa actividades sembradas por el proyecto.",
    ],
    highlights: ["Mapa Leaflet y filtro por distancia","Inscripciones con control de plazas y calendario personal","Perfiles públicos y portadas con atribución","Denuncias y panel de moderación"],
    tags: ["Angular","Laravel","PostgreSQL","Leaflet","JWT"],
    repo: 'https://github.com/Serwii01/PlanifyPlus',
  },
  {
    slug: 'mosaico',
    sections: [
      ["Montar una composición", ["El editor permite elegir formato vertical u horizontal y seleccionar una plantilla. Puedes añadir varios archivos desde el ordenador y distribuirlos por las celdas sin subirlos a un servidor."]],
      ["Encuadre y reproducción", ["Cada celda permite ajustar zoom y posición. Para vídeo, puedes controlar su velocidad y decidir qué audio se oye combinando niveles por clip con un volumen general."]],
      ["Vista previa y exportación", ["La vista previa se dibuja en Canvas. Web Audio mezcla el sonido de las fuentes y MediaRecorder captura el resultado en MP4 o WebM según los formatos del navegador."]],
      ["Un editor estático", ["La edición se realiza en JavaScript en la propia página. El sitio se publica en GitHub Pages y la compatibilidad con el formato de exportación depende del navegador."]],
    ],
    mobileLabel: "Editor en móvil",
    shotLabels: ["Plantillas y lienzo","Collage horizontal con archivos cargados"],
    shots: 2,
    name: 'Mosaico',
    icon: 'LayoutGrid',
    year: '2026',
    cat: 'web',
    accent: 'm',
    mobile: true,
    desc: 'Editor web para componer vídeos con varias fotos o clips. Permite encuadrar cada celda, ajustar su audio y exportar el conjunto en vertical u horizontal.',
    long: [
      "Mosaico resuelve una tarea concreta de edición: colocar varios clips o fotos en una sola pieza de vídeo. Primero eliges el formato y la plantilla. Después ajustas el encuadre, el sonido y el ritmo de cada celda mirando la composición final.",
      "Separé los controles de la composición de los de la celda para que sea fácil distinguir qué cambios afectan a todo el vídeo. La galería muestra el editor vacío y un collage de demostración construido con capturas propias de Roam.",
    ],
    highlights: [
      '26 plantillas con formatos 1080 × 1920 y 1920 × 1080',
      'Encuadre y zoom por celda, con vista previa y línea de tiempo',
      'Velocidad y volumen por clip, además del volumen general',
      'Exportación en MP4 o WebM según compatibilidad',
    ],
    tags: ['JavaScript','Canvas','Web Audio','MediaRecorder'],
    repo: 'https://github.com/Serwii01/mosaico',
    demo: 'https://serwii01.github.io/mosaico/',
  },
  {
    slug: 'rukujack',
    sections: [
      ["Un blackjack para el navegador", ["Puedes abrir una partida individual contra la casa o invitar a amigos mediante un enlace y un código de mesa. La mesa admite hasta seis participantes y la banca puede quedar a cargo de un jugador."]],
      ["La mesa como interfaz", ["Las acciones de la mano y el estado de cada asiento se muestran junto a las cartas. La ambientación de sala oscura, la iluminación y el crupier forman parte del diseño. El chat aparece junto a los participantes."]],
      ["Coordinación entre jugadores", ["La partida y el chat se comunican mediante P2P sin un servidor de partidas propio. Las frases rápidas reducen el tiempo de escribir y el límite de mensajes evita saturar la mesa."]],
      ["Publicación", ["La aplicación está escrita en JavaScript y CSS y se puede servir como sitio estático. La demo pública permite abrir las modalidades desde el navegador."]],
    ],
    mobileLabel: "Mesa en móvil",
    shotLabels: ["Entrada a la mesa","Partida en marcha","Modo gráfico retro"],
    shots: 3,
    name: 'Rukujack',
    icon: 'Spade',
    year: '2026',
    cat: 'games',
    accent: 'm',
    mobile: true,
    desc: 'Blackjack multijugador online para 1–6 personas con conexión P2P, chat en mesa y estética de sala de neones. 100 % estático: sin servidor ni base de datos.',
    long: [
      "Rukujack lleva el blackjack a una mesa compartida en el navegador. Un jugador puede practicar contra la casa o abrir una mesa privada para su grupo mediante un enlace y un código.",
      "La interfaz concentra cartas, turno, saldo y chat alrededor de la mesa. Las frases rápidas y los mensajes junto a cada asiento permiten seguir hablando durante la partida. La galería incluye el modo retro.",
    ],
    highlights: [
      'Modo individual y mesas privadas de hasta seis participantes',
      'Conexión P2P para la partida y el chat',
      'Banca automática o a cargo de uno de los jugadores',
      'Chat de mesa con frases rápidas y límite de frecuencia',
    ],
    tags: ['JavaScript', 'P2P', 'CSS'],
    repo: 'https://github.com/Serwii01/rukujack',
    demo: 'https://rukujack.vercel.app',
  },
];

export const categories = [
  { id: 'selected', label: 'Selección' },
  { id: 'all', label: 'Todos' },
  { id: 'web', label: 'Web' },
  { id: 'fullstack', label: 'Full-stack' },
  { id: 'tools', label: 'Herramientas' },
  { id: 'desktop', label: 'Escritorio' },
  { id: 'games', label: 'Juegos' },
];

export const clientSites = [
  { name: 'Green & Blue Alliance', what: 'Web informativa · Astro + Tailwind', url: 'https://greenandbluealliance.org/' },
];

// Mi empresa
export const duoqit = {
  slug: 'duoqit',
    sections: [
      ["Una web para explicar los servicios", ["DuoQIT presenta desarrollo web, automatización, bots, SEO e infraestructura con un recorrido que lleva del servicio a una vía de contacto. La página también describe cómo se define y entrega un encargo."]],
      ["Contenido editorial", ["El blog organiza artículos sobre inteligencia artificial, infraestructura, desarrollo y automatización. El listado temático ayuda a llegar a contenidos concretos desde la web corporativa."]],
      ["Seguimiento de clientes", ["El CRM interno reúne los contactos y las oportunidades en un tablero de ventas con tareas y notas. Está separado de la web pública y usa autenticación propia."]],
      ["Implementación", ["La web está construida con React, Vite, GSAP y Lenis. El CRM usa Node, Express, SQLite y React. Las capturas muestran la parte pública de la marca."]],
    ],
    mobileLabel: "Web corporativa en móvil",
    shotLabels: ["Portada corporativa","Presentación del equipo","Servicios de DuoQIT","Contacto y presupuesto","Índice del blog","Artículo sobre automatización"],
    shots: 6,
  name: 'DuoQIT',
  icon: 'Sparkles',
  year: '2026',
  accent: 'c',
  mobile: true,
  tagline: 'Donde la IA trabaja para tu negocio.',
  desc: 'Mi empresa. A través de DuoQIT ofrezco desarrollo web, automatizaciones, bots e infraestructura a pymes y negocios locales. Trato directo con quien desarrolla, sin intermediarios ni tecnicismos.',
  long: [
    "DuoQIT es la marca con la que trabajo con empresas. La web está pensada para que un negocio pueda reconocer qué necesita, entender cómo se desarrollaría el encargo y contactar directamente con quien lo haría.",
    "La misma marca tiene dos superficies con objetivos distintos. La web pública explica servicios y publica artículos técnicos. El CRM concentra oportunidades, tareas y notas que sirven para hacer el seguimiento interno.",
  ],
  highlights: [
    'Web corporativa con blog de artículos técnicos optimizados para SEO',
    'CRM propio con pipeline de ventas, tareas y autenticación JWT',
    'Formularios sin backend con Formspree y contacto por WhatsApp',
    'Proceso en 5 pasos: entender, diseñar, aprobar, entregar y acompañar',
  ],
  services: [
    { icon: 'MonitorSmartphone', title: 'Desarrollo web', text: 'Webs rápidas, seguras y bien posicionadas, sin plantillas genéricas.' },
    { icon: 'Workflow', title: 'Automatizaciones', text: 'Flujos que copian datos, envían emails y generan informes solos.' },
    { icon: 'Bot', title: 'Bots WhatsApp y Telegram', text: 'Atienden, toman reservas y pasan a una persona cuando hace falta.' },
    { icon: 'Search', title: 'SEO y Google Maps', text: 'Auditoría, palabras clave y estrategia mes a mes para aparecer.' },
    { icon: 'Server', title: 'Hosting gestionado', text: 'Servidor, backups, seguridad y monitorización 24/7 sin preocuparte.' },
    { icon: 'Puzzle', title: 'Software a medida', text: 'Paneles internos, integraciones y APIs para lo que no existe.' },
  ],
  steps: ['Entendemos tu negocio', 'Diseñamos la solución', 'Tú apruebas, empezamos', 'Entregamos y formamos', 'Seguimos contigo'],
  tags: ['React', 'Vite', 'GSAP', 'Lenis', 'Node', 'SQLite'],
  email: 'contacto@duoq.es',
  demo: 'https://duoqit.es',
};

export const work = [
  {
    role: 'Desarrollador y soporte IT',
    org: 'INTRAM',
    place: 'Praga, República Checa',
    date: 'Mar 2026 — Jun 2026',
    accent: 'm',
    points: [
      'Frontend con Angular y funcionalidades backend con Java.',
      'Entornos de desarrollo contenerizados con Docker.',
      'Artículos técnicos optimizados para SEO.',
      'Equipo internacional y multicultural, todo en inglés.',
    ],
  },
  {
    role: 'Desarrollador Java',
    org: 'Atos — Eviden',
    place: 'Sevilla',
    date: 'Abr 2025 — Jun 2025',
    accent: 'c',
    points: [
      'Formación intensiva en Java, Spring Boot, JPA y API REST.',
      'Scrum: sprints, dailies y revisiones de sprint.',
      'Colaboración con equipos de otros centros y áreas técnicas.',
    ],
  },
  {
    role: 'Operador informático',
    org: 'El Corte Inglés',
    place: 'Sevilla',
    date: 'Mar 2024 — Jun 2024',
    accent: 'y',
    points: [
      'Incidencias, puesta a punto de equipos, redes y administración de dominio.',
      'Proyecto Apollo: formateo de BIOS y actualización de todos los terminales del centro.',
      'Proyecto Zeus: plataformado y configuración de PDAs PAX y Zebra.',
    ],
  },
  {
    role: 'Inventarista e intérprete',
    org: 'SIT Spain',
    place: 'Sevilla',
    date: 'Veranos 2023 — 2026',
    accent: 'm',
    points: [
      'Control de inventario y traducción con clientes anglosajones.',
      'Transporte y manipulación de obras de arte: «De Rafael a Bacon», Las Santas de Zurbarán…',
      'Montaje de «Coleccionismo y Mecenazgo en la Casa de Alba» (Málaga).',
    ],
  },
];

export const studies = [
  { title: 'CFGS Desarrollo de Aplicaciones Web', org: 'IES Martínez Montañés', date: '2026 — 2027', now: true, accent: 'c' },
  { title: 'CFGS Desarrollo de Aplicaciones Multiplataforma', org: 'CDP Salesianas María Auxiliadora', date: '2024 — 2026', accent: 'm' },
  { title: 'CFGM Sistemas Microinformáticos y Redes', org: 'IES Ciudad Jardín', date: '2022 — 2024', accent: 'y' },
  { title: 'Educación Secundaria Obligatoria', org: 'IES San Pablo', date: '2017 — 2021', accent: 'c' },
];

export const certs = [
  { name: 'B2 First (FCE)', by: 'Cambridge', date: 'Jul 2025', icon: 'Languages' },
  { name: 'Introducción a la producción audiovisual', by: 'UNAM', date: 'Oct 2024', icon: 'Video' },
  { name: 'Fundamentos de la IA', by: 'OpenWebinars', date: 'Jun 2024', icon: 'Brain' },
  { name: 'Triage informático', by: 'OpenWebinars', date: 'Mar 2024', icon: 'Stethoscope' },
  { name: 'HTML5 y CSS3', by: 'OpenWebinars', date: 'Ene 2024', icon: 'Code' },
  { name: 'Introducción a la ciberseguridad', by: 'OpenWebinars', date: 'Dic 2023', icon: 'ShieldCheck' },
  { name: 'Responsive web design', by: 'OpenWebinars', date: 'Dic 2023', icon: 'Smartphone' },
  { name: 'CCNA: Introduction to Networks', by: 'Cisco', date: 'Jul 2023', icon: 'Network' },
];

export const extras = [
  {
    title: 'Productora independiente',
    by: 'Proyecto personal · 2026 — hoy',
    text: 'Estoy empezando con proyectos audiovisuales y montando, por hobby, una productora independiente. El cine me acompaña también en el código, como en Cine Archive.',
    accent: 'm',
    icon: 'Clapperboard',
  },
  {
    title: 'Finalista nacional Miniempresas',
    by: 'Junior Achievement · 2022',
    text: 'Con FreePark, una app para encontrar aparcamiento con sensores en cada plaza. Defensa del proyecto en el WiZink Center.',
    accent: 'y',
    icon: 'Trophy',
  },
  {
    title: 'Voluntario de sostenibilidad',
    by: 'Forever Green & OK Planet · 2022 — hoy',
    text: 'Proyectos de sostenibilidad y cuidado de espacios verdes, de la final de la Copa del Rey 2022 al Plogging ecoTour 2025 por el Guadalquivir.',
    accent: 'c',
    icon: 'Sprout',
  },
  {
    title: 'Inglés avanzado',
    by: 'B2 · Cambridge',
    text: 'Trabajo en inglés a diario: en Praga con un equipo internacional y cada verano con clientes anglosajones.',
    accent: 'm',
    icon: 'MessagesSquare',
  },
];

export const stack = [
  { group: 'Backend', items: ['Java', 'Spring Boot', 'JPA / Hibernate', 'MySQL', 'Node', 'Supabase'] },
  { group: 'Frontend', items: ['Angular', 'React', 'Astro', 'TypeScript', 'HTML', 'CSS / SCSS'] },
  { group: 'Herramientas', items: ['Git', 'Docker', 'Vite', 'Vercel', 'Scrum'] },
  { group: 'Otros', items: ['JavaFX', 'Android', 'MapLibre', 'GSAP', 'Redes (CCNA)'] },
];
