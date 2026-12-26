import type { NoturaCopy } from "./types";

export const es: NoturaCopy = {
  ui: {
    skip: "Ir al contenido",
    language: "Idioma",
    menu: "Notura",
    footer: "Páginas de Notura",
    nav: { how: "Cómo funciona", explore: "Ideas de comidas", plans: "Gratis y Premium", privacy: "Privacidad" },
    privacy: "Política de privacidad",
    terms: "Condiciones de uso",
    deleteAccount: "Eliminar cuenta",
    studio: "Todas las apps de Sarper Studios",
    updated: "Última actualización: 26 de diciembre de 2026",
    contents: "En esta página",
    tagline: "Contador de calorías y diario de comidas para Android.",
  },
  home: {
    meta: {
      title: "Notura: contador de calorías con foto y diario de comidas",
      description:
        "Haz una foto del plato, descríbelo o escanea el código de barras. Notura estima calorías, proteína, carbohidratos y grasa. Pronto en Google Play.",
    },
    hero: {
      question: "¿Qué comiste?",
      lead: "Notura es un contador de calorías y diario de comidas para Android, creado por Sarper Studios. Haz una foto de tu plato o descríbelo con tus palabras. La IA estima las calorías, la proteína, los carbohidratos y la grasa; tú revisas el resultado y lo sumas a tu día.",
      soon: "Pronto en Google Play",
      how: "Mira cómo funciona",
    },
    shots: {
      today: "Pantalla Hoy de Notura: calorías restantes, proteína, carbohidratos y grasa, y debajo el desayuno y el almuerzo con sus fotos",
      explore: "Pantalla Explorar de Notura: una idea para la cena con su foto, sus calorías y su proteína",
      progress: "Pantalla Progreso de Notura: calorías de los últimos siete días y media diaria",
      account: "Pantalla Cuenta de Notura, con Eliminar cuenta al final",
      note: "Pantallas de la app con datos de ejemplo. Las imágenes de las comidas se crearon con IA.",
    },
    ways: {
      heading: "Responde como te venga mejor.",
      intro: "No todas las comidas son iguales, así que hay más de una forma de anotarlas.",
      items: [
        { name: "Haz una foto", text: "Fotografía tu plato o elige una imagen que ya tengas. La IA reconoce los alimentos y estima las cantidades." },
        { name: "Cuéntalo", text: "Basta con «un plato de avena y un plátano». Escríbelo como se lo dirías a alguien." },
        { name: "Escanea el código", text: "Para productos envasados. Los datos vienen de Open Food Facts, una base de datos pública." },
        { name: "Busca", text: "Encuentra el alimento en español y elige la porción." },
        { name: "Elige entre los tuyos", text: "Tus favoritos, lo más reciente y lo que comes a menudo, a un toque." },
        { name: "Escribe los valores", text: "¿Tienes la etiqueta delante? Introduce los números tú." },
      ],
      after: "Con foto y texto ves primero el resultado. Cambia una cantidad o quita un alimento, y luego añádelo a tu día.",
    },
    explore: {
      heading: "¿Qué puedo comer ahora?",
      intro: "Explorar te propone comidas que encajan con lo que te queda del día. Empieza por lo que se cocina donde vives y tiene más de 300 comidas, cada una con sus calorías y su proteína.",
      more: "¿Quieres algo más personal? Pide ideas a la IA según lo que te queda hoy.",
      protein: (grams) => `${grams} g de proteína`,
      note: "Los valores son para una porción estándar en la app. Las imágenes de las comidas se crearon con IA.",
    },
    progress: {
      heading: "Mira cómo fue tu semana.",
      intro: "Las vistas diaria, semanal y mensual ponen tus registros junto a tus objetivos. Un día sin registros queda vacío: nunca cuenta como cero.",
      items: [
        { name: "Agua y peso", text: "Anota los dos en el mismo sitio y sigue la tendencia." },
        { name: "Recordatorios", text: "Para las comidas, el agua o la báscula, los días y a las horas que elijas." },
        { name: "Informe PDF", text: "Convierte un periodo en un documento para guardarlo o enseñárselo a tu nutricionista." },
      ],
    },
    estimate: {
      heading: "Una estimación es una estimación.",
      body: [
        "Una foto no muestra cuánto aceite llevaba la sartén. La IA puede equivocarse de alimento, de porción o de calorías, así que revisa el resultado antes de guardarlo.",
        "Notura es un diario, no un médico, y no da consejo médico. Si tienes un problema de salud, estás embarazada o has tenido un trastorno alimentario, consulta antes con tu médico o nutricionista.",
      ],
    },
    plans: {
      heading: "Gratis, y Premium si quieres más.",
      intro: "El diario, el agua, el peso, los recordatorios y las ideas de comidas son gratis.",
      feature: "Función",
      free: "Gratis",
      premium: "Premium",
      rows: [
        { feature: "Comidas, agua, peso y recordatorios", free: "yes", premium: "yes" },
        { feature: "Ideas de comidas en Explorar", free: "yes", premium: "yes" },
        { feature: "Usos de IA", free: "15 al día, 100 al mes", premium: "30 al día, 500 al mes" },
        { feature: "Informes PDF", free: "2 al mes, de 7 días", premium: "De 1 a 60 días, sin límite mensual" },
        { feature: "Diario de comidas en el informe", free: "no", premium: "yes" },
        { feature: "Evaluación de un periodo con IA", free: "no", premium: "yes" },
      ],
      included: "Incluido",
      notIncluded: "No incluido",
      notes: [
        "Foto, texto, ideas de la IA y comentarios sobre tus comidas comparten los mismos usos.",
        "Premium es una suscripción mensual o anual. El precio cambia según el país; Google Play te muestra el tuyo antes de comprar.",
      ],
    },
    data: {
      heading: "Tu diario es tuyo.",
      intro: "Esto es lo esencial. El resto está en la política de privacidad.",
      items: [
        { name: "Sin anuncios", text: "En Notura no hay anuncios y no vendemos tus datos." },
        { name: "IA solo cuando la usas", text: "Una foto o un texto llega a la IA cuando lo envías a analizar. Tu nombre y tu correo no van con él." },
        { name: "Llévatelo", text: "Exporta tus registros en un archivo cuando quieras." },
        { name: "Bórralo", text: "Elimina tu cuenta en la app y todo lo que contiene se borra también de nuestro servidor." },
      ],
    },
    questions: {
      heading: "Preguntas frecuentes",
      items: [
        { name: "¿Se pueden contar calorías con una foto?", text: "Sí, como estimación. Haces una foto del plato y la IA de Notura reconoce los alimentos y estima las cantidades y las calorías. Antes de guardar puedes cambiar una cantidad o quitar un alimento." },
        { name: "¿Qué precisión tiene?", text: "Es una estimación. El aceite, las salsas y las cantidades que no se ven en la foto cambian el resultado. En productos envasados, fíate de la etiqueta: los datos del código de barras vienen de una base de datos pública y pueden estar desactualizados." },
        { name: "¿Notura es gratis?", text: "El diario, el escáner de códigos de barras y el registro de agua y peso son gratis. Con el plan gratuito puedes usar la IA 15 veces al día y hasta 100 al mes; Premium amplía esos límites." },
        { name: "¿Hay versión para iPhone?", text: "No, Notura es solo para Android." },
      ],
    },
    facts: {
      heading: "Conviene saber",
      rows: [
        { label: "Teléfono", value: "Android" },
        { label: "Estado", value: "Pronto en Google Play" },
        { label: "Acceso", value: "Con una cuenta de Google" },
        { label: "Internet", value: "Necesario para guardar comidas y usar la IA" },
        { label: "Edad", value: "A partir de 18 años" },
        { label: "Idiomas", value: "Español, inglés, turco, alemán, francés, italiano y portugués de Brasil" },
        { label: "Editor", value: "Sarper Studios" },
        { label: "Contacto", value: "[email](email)" },
      ],
    },
  },
  privacy: {
    meta: {
      title: "Política de privacidad de Notura",
      description: "Qué datos recoge Notura, qué recibe la IA, dónde se guardan tus datos y cómo borrarlos.",
    },
    heading: "Política de privacidad",
    intro:
      "Notura es un diario de comidas, agua y peso para Android. Aquí explicamos qué datos recoge la app, para qué, quién los trata y cómo puedes borrarlos. Se aplica a la versión 1 de Notura.",
    glance: {
      heading: "De un vistazo",
      what: "Qué",
      where: "Adónde va",
      rows: [
        { what: "Nombre, correo y dirección de tu foto de perfil de Google", where: "Nuestro servidor" },
        { what: "Dirección IP e información del dispositivo", where: "Nuestro servidor" },
        { what: "Perfil, objetivos, comidas, agua y peso", where: "Tu teléfono y nuestro servidor" },
        { what: "Fotos de comidas que guardas", where: "Tu teléfono y un espacio privado en nuestro servidor" },
        { what: "Foto o texto que envías a analizar", where: "OpenAI, a través de nuestro servidor" },
        { what: "Número del código de barras", where: "Open Food Facts" },
        { what: "Recorda\u00ADtorios e informes PDF guardados", where: "Solo tu teléfono" },
        { what: "Datos de tu tarjeta", where: "Google Play; nunca los vemos" },
      ],
    },
    sections: [
      {
        id: "responsible",
        heading: "Quién es el responsable",
        body: ["Sarper Studios publica Notura. Para cualquier pregunta o solicitud sobre tus datos, escribe a [email](email)."],
      },
      {
        id: "sign-in",
        heading: "Acceso con Google",
        body: [
          "Entras con tu cuenta de Google. Google nos da tu correo, tu nombre, la dirección de tu foto de perfil y un identificador de tu cuenta. Los usamos para crear tu cuenta de Notura y reconocerte cuando vuelves.",
          "Cuando inicias sesión, nuestro servidor guarda en el registro de la sesión tu dirección IP y datos técnicos de la app o del dispositivo. Sirven para mantener tu sesión abierta y proteger tu cuenta. Estos registros se borran con tu cuenta.",
          "No recibimos tu contraseña de Google ni podemos ver tu Gmail, tus contactos o tus archivos.",
        ],
      },
      {
        id: "diary",
        heading: "Lo que anotas",
        body: [
          {
            list: [
              "Perfil: género, año de nacimiento, altura y nivel de actividad.",
              "Objetivos: tipo de objetivo, peso deseado, ritmo semanal y tus metas de calorías, nutrientes y agua. También guardamos tus metas de calorías anteriores.",
              "Comidas: nombre, cantidad, calorías, proteína, carbohidratos, grasa, hora y cómo las añadiste. En los productos envasados, también el código de barras.",
              "Registros de agua y peso, y los alimentos que marcas como favoritos.",
              "Ajustes: tu idioma y tus unidades.",
            ],
          },
          "Parte de esto dice algo sobre tu salud. Lo usamos para que la app funcione para ti: calcular tus objetivos, mostrarte tu diario y tu progreso, y recuperar tus registros cuando entras en otro teléfono.",
        ],
      },
      {
        id: "photos",
        heading: "Fotos de tus comidas",
        body: [
          "Puedes hacer una foto o elegir una de tu galería. La app la reduce antes de enviarla a analizar.",
          "Si añades la comida a tu diario, la foto se guarda con ella: una copia en tu teléfono y otra en un espacio privado de nuestro servidor que solo tu cuenta puede abrir. Al borrar la comida se borra también la copia del servidor. La copia de tu teléfono desaparece la próxima vez que abres la app, o un día después si la foto es reciente.",
          "Procura que en la imagen no salgan personas ni documentos.",
        ],
      },
      {
        id: "ai",
        heading: "Qué recibe la IA",
        body: [
          "La IA solo funciona cuando tú la usas. La petición pasa por nuestro servidor y llega a OpenAI, que la trata en nuestro nombre. Lo que se envía depende de la función:",
          {
            list: [
              "Foto: la foto y el idioma de tu app.",
              "Texto: lo que escribiste y el idioma de tu app.",
              "Ideas de comidas: qué comida es, las calorías y los nutrientes que te quedan del día, hasta ocho alimentos que comiste hace poco, las ideas ya mostradas y el país configurado en tu teléfono.",
              "Comentarios sobre una comida: nombre, hora, contenido y valores de la comida, tus metas y tu tipo de objetivo, y la media de calorías, proteína y grasa de esa comida en las dos últimas semanas.",
              "Comentarios sobre el día: nombres, horas, contenido y valores de las comidas del día, el agua del día, tus metas y tu tipo de objetivo, y medias de tus últimos siete días sin nombres de alimentos.",
              "Evaluación de un periodo (Premium): medias del periodo y de cada semana, reparto de las calorías entre comidas, tus metas, agua, tu peso al principio, por semana y al final, y tu tipo de objetivo. Sin nombres de alimentos.",
            ],
          },
          "No añadimos tu nombre, tu correo ni el identificador de tu cuenta a estas peticiones. Aun así, lo que escribes o fotografías puede contener datos personales: deja fuera lo que no quieras enviar.",
          "OpenAI indica que, por defecto, no usa los datos enviados por esta vía para entrenar sus modelos y que conserva registros hasta 30 días para detectar abusos, o más tiempo si la ley lo exige. Consulta [la página de datos de OpenAI](openaiData).",
          "Nuestro servidor guarda la respuesta y un registro técnico de la petición (tipo, hora, modelo, tamaño, posible error y una huella irreversible) para no contar dos veces una petición repetida. La foto y el texto no se guardan ahí. Ese registro caduca a los 30 minutos y se borra la próxima vez que usas la IA o cuando eliminas tu cuenta. También contamos cuántas veces usas la IA para aplicar los límites.",
          "Si informas de un resultado de la IA, recibimos el motivo, tu nota, parte del texto de la IA, la función de la que procede, el idioma y la versión de la app, pero ninguna foto. Usamos estos avisos para corregir errores y los borramos a los 12 meses o cuando eliminas tu cuenta.",
        ],
      },
      {
        id: "barcode",
        heading: "Códigos de barras",
        body: [
          "Cuando escaneas o escribes un código, tu teléfono envía el número a [Open Food Facts](openFoodFacts), una base de datos pública de alimentos, para encontrar el producto. Como cualquier sitio web, puede ver tu dirección IP.",
          "ML Kit de Google lee la imagen de la cámara en tu teléfono; nosotros no la enviamos a ningún sitio. Según Google, ML Kit recoge información del dispositivo y de la app, un identificador de instalación y datos de rendimiento para diagnóstico y análisis de uso. Consulta [la página de Google sobre ML Kit](mlkit).",
        ],
      },
      {
        id: "premium",
        heading: "Compra de Premium",
        body: [
          "El pago lo gestiona Google Play y nunca vemos los datos de tu tarjeta. Para activar Premium recibimos y guardamos el código de compra, el producto, el estado de la suscripción y la fecha de renovación o de fin, y los comprobamos con Google.",
        ],
      },
      {
        id: "permissions",
        heading: "Permisos en tu teléfono",
        body: [
          {
            list: [
              "Cámara: para fotografiar comidas y escanear códigos de barras.",
              "Notificaciones, vibración e inicio con el teléfono: para los recordatorios que activas. Se programan en tu teléfono, no se envían desde nuestro servidor.",
              "Internet y estado de la red: para entrar, guardar tu diario y usar la IA.",
              "Facturación de Google Play: para Premium.",
            ],
          },
          "El paquete de la app también incluye permisos de huella dactilar que vienen con una biblioteca de Android. Notura no usa tu huella.",
        ],
      },
      {
        id: "where",
        heading: "Dónde están tus datos y quién los trata",
        body: [
          "Tu cuenta y tu diario están en servidores de Irlanda, en la Unión Europea. Estas empresas tratan datos para que la app funcione:",
          {
            list: [
              "[Supabase](supabase): acceso, base de datos y almacenamiento de fotos.",
              "[OpenAI](openai): peticiones de IA.",
              "[Google](google): acceso, pagos en Google Play y lector de códigos de barras.",
              "[Open Food Facts](openFoodFacts): búsqueda de productos.",
            ],
          },
          "Pueden tratar datos en otros países, incluido Estados Unidos. También compartimos datos si la ley nos obliga.",
          "En Notura no hay anuncios, y no hemos incluido ninguna herramienta de publicidad ni de análisis de uso. No vendemos tus datos.",
        ],
      },
      {
        id: "phone",
        heading: "Lo que queda en tu teléfono",
        body: [
          "La app guarda una copia de tu diario en tu teléfono. Al cerrar sesión se borra, junto con las copias de tus fotos de comidas. Los informes PDF se quedan hasta que los borras en la app o eliminas tu cuenta.",
          "Los datos de Notura no entran en las copias de seguridad de Android ni en el traspaso de un teléfono a otro. Tu diario vuelve cuando inicias sesión.",
        ],
      },
      {
        id: "retention",
        heading: "Cuánto tiempo los guardamos",
        body: [
          "Guardamos tus datos mientras tu cuenta esté abierta. Puedes borrar comidas y registros de agua y peso uno a uno cuando quieras.",
          "Cuando eliminas tu cuenta, borramos de nuestro servidor la cuenta, todo lo vinculado a ella y tus fotos. Las copias de seguridad y los registros técnicos de nuestro proveedor de alojamiento pueden contener todavía una parte hasta que se sobrescriban o se borren. Consulta [cómo eliminar tu cuenta](delete).",
        ],
      },
      {
        id: "rights",
        heading: "Tus opciones y derechos",
        body: [
          "En la app puedes corregir tu perfil y tus registros, exportarlos en **Perfil** → **Datos y privacidad** → **Exporta tus datos** y eliminar tu cuenta.",
          "Según dónde vivas, leyes como el RGPD, el RGPD del Reino Unido, la KVKK en Turquía o la LGPD en Brasil pueden darte derecho a ver tus datos, corregirlos o borrarlos, recibir una copia, limitar su uso u oponerte a él. Escribe a [email](email). También puedes reclamar ante la autoridad de protección de datos de tu país.",
        ],
      },
      {
        id: "age",
        heading: "Edad",
        body: ["Notura es para mayores de 18 años; la app te pregunta tu año de nacimiento. Si crees que alguien más joven tiene una cuenta, escríbenos: lo comprobaremos y la borraremos."],
      },
      {
        id: "security",
        heading: "Seguridad",
        body: ["Las conexiones van cifradas, cada cuenta solo llega a sus propios registros y los enlaces a las fotos caducan en una hora. Ningún servicio es del todo seguro. Si ves un problema, escríbenos."],
      },
      {
        id: "website",
        heading: "Este sitio web",
        body: ["Las páginas de Notura no usan cookies y no miden las visitas. Cloudflare, que aloja el sitio, trata datos normales de conexión, como tu dirección IP, para servirlas, y añade un pequeño script que oculta nuestro correo a los bots."],
      },
      {
        id: "changes",
        heading: "Cambios",
        body: ["Si la app empieza a recoger o usar los datos de otra forma, actualizaremos esta página y la fecha de arriba."],
      },
    ],
  },
  terms: {
    meta: {
      title: "Condiciones de uso de Notura",
      description: "Las reglas para usar Notura: edad, salud, estimaciones de la IA, plan gratis, Premium y cancelación.",
    },
    heading: "Condiciones de uso",
    intro: "Estas son las reglas para usar Notura. Al usar la app, las aceptas.",
    sections: [
      {
        id: "service",
        heading: "Qué es Notura",
        body: ["Notura es un diario de comidas, agua y peso, con objetivos, ideas de comidas e informes de progreso. Lo publica Sarper Studios."],
      },
      {
        id: "account",
        heading: "Quién puede usarla",
        body: ["Debes tener al menos 18 años y entrar con tu propia cuenta de Google. Cuídala: respondes de lo que se haga con tu cuenta de Notura."],
      },
      {
        id: "health",
        heading: "No es consejo médico",
        body: [
          "Notura da información general. No es un producto sanitario, no diagnostica ni trata nada. Tus objetivos salen de fórmulas generales que no conocen tu estado de salud.",
          "Habla con tu médico o nutricionista antes de cambiar tu alimentación, sobre todo si estás embarazada, tienes una enfermedad como la diabetes, tomas medicamentos o has tenido un trastorno alimentario.",
          "Notura no comprueba alérgenos. Lee siempre la etiqueta.",
        ],
      },
      {
        id: "estimates",
        heading: "Los valores son estimaciones",
        body: ["La IA puede equivocarse de alimento, de cantidad o de calorías. Los datos de productos vienen de Open Food Facts y los demás valores, de bases de datos de alimentos y recetas típicas; también pueden ser incorrectos o estar desactualizados. Revisa el resultado antes de guardarlo."],
      },
      {
        id: "content",
        heading: "Lo que añades sigue siendo tuyo",
        body: ["Tus registros y fotos te pertenecen. Nos permites guardarlos y tratarlos solo para que la app funcione para ti. Usa únicamente fotos que tengas derecho a usar."],
      },
      {
        id: "fair-use",
        heading: "Uso correcto",
        body: ["No intentes entrar en cuentas ajenas, saltarte los límites, sobrecargar el servicio ni usar Notura para algo ilegal. Podemos restringir o cerrar las cuentas que lo hagan."],
      },
      {
        id: "plans",
        heading: "Gratis y Premium",
        body: [
          "El plan gratis incluye 15 usos de IA al día, hasta 100 al mes, y dos informes PDF al mes de 7 días cada uno.",
          "Premium incluye 30 usos de IA al día, hasta 500 al mes, informes PDF de 1 a 60 días con el diario de comidas y evaluaciones de un periodo con IA.",
          "Los usos se renuevan cada día y cada mes natural según la hora UTC. Los que no gastas no se acumulan.",
        ],
      },
      {
        id: "billing",
        heading: "Suscripción y pago",
        body: [
          "Premium es una suscripción mensual o anual que se vende en Google Play. Google Play te muestra el precio de tu país antes de pagar. La suscripción se renueva sola hasta que la canceles.",
          "Puedes cancelarla en Google Play cuando quieras y conservar Premium hasta el final del periodo pagado. Los reembolsos siguen las reglas de Google Play y la ley del lugar donde vives.",
          "Desinstalar la app o eliminar tu cuenta de Notura no cancela la suscripción. Cancélala antes en Google Play.",
        ],
      },
      {
        id: "leaving",
        heading: "Dejar Notura",
        body: ["Puedes dejar de usar Notura cuando quieras y [eliminar tu cuenta](delete)."],
      },
      {
        id: "availability",
        heading: "Disponibilidad",
        body: ["Trabajamos para que Notura funcione, pero no podemos prometer que esté siempre disponible o libre de errores. Las funciones pueden cambiar o desaparecer."],
      },
      {
        id: "liability",
        heading: "Nuestra responsabilidad",
        body: ["Hasta donde la ley lo permite, no respondemos de las pérdidas causadas por confiar en estimaciones o por interrupciones. Nada de esto te quita los derechos que la ley te da como consumidor ni limita la responsabilidad que la ley no permite limitar."],
      },
      {
        id: "changes",
        heading: "Cambios y contacto",
        body: ["Si estas condiciones cambian, actualizaremos esta página y la fecha de arriba. Cómo tratamos tus datos está en la [política de privacidad](privacy). Si tienes preguntas, escribe a [email](email)."],
      },
    ],
  },
  deletion: {
    meta: {
      title: "Eliminar tu cuenta de Notura",
      description: "Cómo eliminar tu cuenta de Notura en la app o por correo, qué se borra y qué no.",
    },
    heading: "Eliminar tu cuenta de Notura",
    intro: "Puedes eliminar tu cuenta y sus datos en la app. Si no puedes entrar, escríbenos y lo hacemos por ti.",
    sections: [
      {
        id: "in-app",
        heading: "En la app",
        body: [
          {
            steps: [
              "Abre Notura y toca **Perfil**.",
              "Toca tu nombre, arriba, para abrir **Cuenta**.",
              "En **Gestión de la cuenta**, toca **Eliminar cuenta**.",
              "Toca **Continuar** y después **Eliminar definitivamente**.",
            ],
          },
          "Tu cuenta se elimina al momento y no se puede recuperar. Si quieres conservar tus registros, usa antes **Exporta tus datos** en **Perfil**.",
          "¿Aún estás configurando la app? El icono de cuenta de la parte superior abre la misma pantalla.",
        ],
      },
      {
        id: "by-email",
        heading: "Si no puedes entrar en la app",
        body: [
          "Escribe a [email](email) con el asunto «Eliminar mi cuenta de Notura», a ser posible desde el correo que usas en Notura. Si escribes desde otro, dinos cuál es el de la cuenta.",
          "Antes de borrar nada comprobaremos que la cuenta es tuya. La eliminaremos en un plazo máximo de 30 días desde que recibamos tu solicitud. No envíes contraseñas, códigos de acceso, fotos de comidas ni datos de salud.",
        ],
      },
      {
        id: "deleted",
        heading: "Qué se borra",
        body: [
          {
            list: [
              "De nuestro servidor: tu cuenta y tus datos de acceso, perfil, objetivos, comidas, favoritos, registros de agua y peso, fotos de comidas, registros y contadores de IA, contadores de informes y el registro de Premium.",
              "Del teléfono en el que la eliminas: la copia de tu diario, las copias de tus fotos de comidas, los informes PDF guardados y los ajustes de recordatorios.",
            ],
          },
          "No conservamos una copia de tu diario. Las copias de seguridad y los registros técnicos de nuestro proveedor de alojamiento pueden contener todavía algunos datos, como el identificador de tu cuenta, hasta que se sobrescriban o se borren.",
        ],
      },
      {
        id: "not-deleted",
        heading: "Lo que tienes que quitar tú",
        body: [
          {
            list: [
              "Una suscripción Premium: cancélala en Google Play, en **Pagos y suscripciones**, o seguirá renovándose. Google Play guarda su propio historial de compras.",
              "Los archivos que hayas exportado o compartido.",
            ],
          },
          "Tu cuenta de Google no cambia.",
        ],
      },
      {
        id: "without-account",
        heading: "Borrar solo una parte de tus datos",
        body: ["Para eso no hace falta cerrar la cuenta. En la app puedes borrar comidas, registros de agua y peso e informes PDF guardados, uno a uno. Al borrar una comida se borra también su foto de nuestro servidor."],
      },
    ],
    mailSubject: "Eliminar mi cuenta de Notura",
    mailButton: "Escríbenos",
  },
};
