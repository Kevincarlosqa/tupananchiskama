/* ==========================================================================
   TUPANANCHISKAMA — CONTENIDO EDITABLE
   --------------------------------------------------------------------------
   Todo el texto, números, fotos y datos de contacto de la web viven aquí.
   Lo marcado con  // TODO: real  es contenido de ejemplo: reemplázalo con la
   información real del voluntariado cuando la tengas.
   ========================================================================== */

const img = (name) => `/img/${name}.webp`

/* ---------- Contacto y donaciones ---------- */
export const contact = {
  instagram: 'https://www.instagram.com/somostupananchiskama/',
  instagramUser: '@somostupananchiskama',
  // Número de WhatsApp con código de país, sin + ni espacios. // TODO: real
  whatsapp: '51999999999',
  whatsappDisplay: '+51 999 999 999',
  email: 'hola@tupananchiskama.org', // TODO: real
  city: 'Arequipa, Perú',
}

export const yape = {
  number: '999 999 999', // TODO: real
  holder: 'Valeria Huerta F.', // TODO: confirmar titular
  // Reemplaza /public/yape-qr.png con la imagen del QR real de Yape.
  qr: '/yape-qr.png',
}

/* ---------- Próxima misión ---------- */
export const nextMission = {
  place: 'Mosopuquio',
  district: 'Characato, Arequipa',
  title: 'Chocolatada Navideña en Mosopuquio',
  // Hora de Perú (UTC-5)
  date: '2026-12-20T07:00:00-05:00',
  dateLabel: 'Domingo 20 de diciembre',
  meetingPoint: 'Plaza de Armas de Arequipa · 6:30 a. m.', // TODO: real
  description:
    'Volvemos al lugar donde empezó todo. Esta Navidad queremos que cada niño y niña de Mosopuquio tenga su taza de chocolate caliente, su panetón y un regalo elegido con cariño. Y que cada abuelito reciba un abrigo para las noches frías de la campiña.',
  // Metas de la campaña. "current" = lo reunido hasta hoy. // TODO: real
  needs: [
    { label: 'Panetones', current: 124, goal: 200, unit: 'und.' },
    { label: 'Juguetes nuevos', current: 186, goal: 300, unit: 'und.' },
    { label: 'Leche y chocolate', current: 92, goal: 150, unit: 'litros' },
    { label: 'Frazadas', current: 41, goal: 80, unit: 'und.' },
    { label: 'Voluntarios', current: 29, goal: 40, unit: 'personas' },
  ],
  agenda: [
    { time: '06:30', title: 'Nos encontramos', text: 'Punto de encuentro, oración y salida en bus.' },
    { time: '08:00', title: 'Llegada a Mosopuquio', text: 'Armamos los espacios con la comunidad.' },
    { time: '09:00', title: 'Juegos y dinámicas', text: 'Pintacaritas, cuentos y mucha música.' },
    { time: '10:30', title: 'Chocolatada', text: 'Chocolate caliente y panetón para todos.' },
    { time: '11:30', title: 'Regalos', text: 'Cada niño recibe un regalo con su nombre.' },
    { time: '13:00', title: 'Almuerzo compartido', text: 'Comemos juntos, como familia.' },
    { time: '15:00', title: 'Hasta volvernos a encontrar', text: 'Retorno a Arequipa con el corazón lleno.' },
  ],
}

/* ---------- Impacto (cifras acumuladas) ---------- */ // TODO: real
export const stats = [
  { value: 1280, suffix: '+', label: 'personas alcanzadas', note: 'niños, abuelitos y familias' },
  { value: 74, suffix: '', label: 'voluntarios', note: 'corazones que dijeron sí' },
  { value: 5, suffix: '', label: 'misiones', note: 'y contando' },
  { value: 1650, suffix: ' kg', label: 'de víveres', note: 'entregados con cariño' },
  { value: 520, suffix: '', label: 'juguetes', note: 'nuevos, elegidos uno por uno' },
  { value: 860, suffix: ' km', label: 'recorridos', note: 'por la región Arequipa' },
]

/* ---------- Misiones realizadas ---------- */ // TODO: real (fechas, cifras y fotos)
export const missions = [
  {
    id: 'mosopuquio-2026',
    place: 'Mosopuquio',
    district: 'Characato',
    date: 'Agosto 2026',
    title: 'Donde empezó todo',
    text: 'Nuestra primera misión. Llegamos con abrigo, víveres y muchas ganas de jugar. Nos fuimos con la certeza de que esto recién empezaba.',
    image: img('misti-campina'),
    coords: [-16.4499, -71.3553],
    numbers: [
      ['140', 'niños'],
      ['22', 'voluntarios'],
    ],
  },
  {
    id: 'chiguata-2026',
    place: 'Chiguata',
    district: 'Arequipa',
    date: 'Septiembre 2026',
    title: 'Abrigo contra la helada',
    text: 'A más de 2,900 m.s.n.m. el frío no perdona. Entregamos frazadas, chompas y gorritos tejidos por mamás voluntarias.',
    image: img('salinas'),
    coords: [-16.4014, -71.3925],
    numbers: [
      ['210', 'frazadas'],
      ['18', 'voluntarios'],
    ],
  },
  {
    id: 'pocsi-2026',
    place: 'Pocsi',
    district: 'Arequipa',
    date: 'Octubre 2026',
    title: 'Útiles y sonrisas',
    text: 'Armamos kits escolares y una mañana de cuentacuentos en la plaza, frente a su hermosa iglesia blanca.',
    image: img('pocsi'),
    coords: [-16.5156, -71.3911],
    numbers: [
      ['95', 'kits escolares'],
      ['15', 'voluntarios'],
    ],
  },
  {
    id: 'yura-2026',
    place: 'Yura',
    district: 'Arequipa',
    date: 'Noviembre 2026',
    title: 'Pequeños lectores',
    text: 'Inauguramos un rincón de lectura con más de 300 libros donados y una tarde de juegos que nadie quería que terminara.',
    image: img('arequipa-vista'),
    coords: [-16.2522, -71.6797],
    numbers: [
      ['320', 'libros'],
      ['20', 'voluntarios'],
    ],
  },
  {
    id: 'chivay-2026',
    place: 'Chivay',
    district: 'Valle del Colca',
    date: 'Noviembre 2026',
    title: 'Frazadas en el Colca',
    text: 'Subimos al valle del Colca para acompañar a familias alpaqueras. Entre cóndores y andenes, aprendimos más de lo que llevamos.',
    image: img('chivay'),
    coords: [-15.6386, -71.6017],
    numbers: [
      ['180', 'familias'],
      ['16', 'voluntarios'],
    ],
  },
]

/* ---------- Galería ---------- */
export const gallery = [
  { src: img('ninos'), alt: 'Niños sonriendo a la cámara' },
  { src: img('alpacas'), alt: 'Alpacas pastando en el altiplano' },
  { src: img('voluntarios-cajas'), alt: 'Voluntarios organizando cajas de donaciones' },
  { src: img('misti'), alt: 'El volcán Misti al atardecer' },
  { src: img('grupo-abrazo'), alt: 'Voluntarios abrazados' },
  { src: img('chivay-familia'), alt: 'Mamá e hija con una alpaca en Chivay' },
  { src: img('manos-corazon'), alt: 'Manos formando un corazón' },
  { src: img('colca'), alt: 'Cañón del Colca' },
  { src: img('grupo-atardecer'), alt: 'Amigos abrazados al atardecer' },
  { src: img('condor'), alt: 'Cóndor volando sobre el Colca' },
  { src: img('donacion'), alt: 'Manos sosteniendo monedas para donar' },
  { src: img('alpacas-callalli'), alt: 'Rebaño de alpacas en Callalli' },
]

/* ---------- Blog / historias ---------- */ // TODO: real (todas son historias de ejemplo)
export const posts = [
  {
    slug: 'mosopuquio-donde-empezo-todo',
    category: 'Crónicas',
    title: 'Mosopuquio: donde empezó todo',
    excerpt: 'La mañana en que un sueño de años se convirtió en una misión real, a los pies del Misti.',
    date: '24 ago 2026',
    read: '5 min',
    author: 'Valeria Huerta',
    image: img('misti-campina'),
    body: [
      'Salimos de Arequipa cuando todavía estaba oscuro. Éramos veintidós, con cajas que olían a pan, bolsas llenas de chompas y una guitarra que nadie sabía tocar muy bien. Nadie durmió en el bus.',
      'Mosopuquio nos recibió con la campiña verde, los andenes de siempre y el Misti mirándonos de frente, como dando permiso. Los niños se acercaron primero con timidez, luego con curiosidad y, a los diez minutos, ya nos habían ganado en todos los juegos.',
      'Ese día entregamos abrigo y víveres, pero lo que más recuerdo es a una abuelita que nos tomó de las manos y nos dijo: "vuelvan, hijitos". Ahí entendimos el nombre que habíamos elegido: Tupananchiskama, hasta volvernos a encontrar.',
      'Volvimos a casa cansados, con polvo hasta en las pestañas y el corazón lleno. Esa noche, en el grupo de WhatsApp, alguien escribió: "¿cuándo es la próxima?". Y así empezó todo.',
    ],
  },
  {
    slug: 'tu-primera-mision',
    category: 'Guía',
    title: 'Cómo vivir tu primera misión como voluntario',
    excerpt: 'Qué llevar, qué esperar y por qué no necesitas experiencia: solo un corazón dispuesto.',
    date: '02 sep 2026',
    read: '4 min',
    author: 'Equipo Tupananchiskama',
    image: img('voluntarios-cajas'),
    body: [
      'Lo primero: no necesitas experiencia. Necesitas puntualidad, buena actitud y ganas de compartir. Antes de cada misión hacemos una reunión breve donde explicamos el plan del día y formamos equipos.',
      'Lleva ropa cómoda y abrigadora (en la sierra arequipeña el sol quema y el viento enfría), bloqueador, gorro, agua y tu DNI. Si tienes algún talento —música, dibujo, cuentos, primeros auxilios— cuéntanos: siempre hay un espacio para él.',
      'Durante la misión, lo más importante es escuchar. Las comunidades nos reciben en su casa; vamos a compartir, no a imponer. Pedimos permiso antes de tomar fotos y cuidamos especialmente la imagen de los niños.',
      'Y al final… prepárate para volver distinto. Casi todos los que vienen una vez, vuelven.',
    ],
  },
  {
    slug: 'que-significa-tupananchiskama',
    category: 'Nuestra esencia',
    title: '¿Qué significa Tupananchiskama?',
    excerpt: 'Una palabra quechua que es despedida y promesa a la vez.',
    date: '15 sep 2026',
    read: '3 min',
    author: 'Valeria Huerta',
    image: img('chivay-familia'),
    body: [
      'Tupananchiskama es una expresión quechua que se usa al despedirse. Se traduce como "hasta volvernos a encontrar". No es un adiós: es la promesa de un reencuentro.',
      'Elegimos este nombre porque así entendemos el voluntariado. No llegamos una vez y desaparecemos; volvemos, acompañamos, construimos relaciones. Cada misión termina con un "tupananchiskama" que cumplimos regresando.',
      'También es una forma de honrar la cultura andina de nuestra región y a las familias que nos abren sus puertas. La llama y el niño abrazados en nuestro logo representan eso: ternura, cuidado mutuo y raíces.',
    ],
  },
  {
    slug: 'frazadas-en-el-colca',
    category: 'Crónicas',
    title: 'Frazadas en el Colca: crónica desde Chivay',
    excerpt: 'Cuatro horas de carretera, 3,600 metros de altura y 180 familias que nos enseñaron a resistir.',
    date: '18 nov 2026',
    read: '6 min',
    author: 'Equipo Tupananchiskama',
    image: img('colca'),
    body: [
      'El valle del Colca es uno de los lugares más bellos del mundo, pero también uno de los más fríos en las noches de invierno. Muchas familias alpaqueras duermen a temperaturas bajo cero.',
      'Gracias a sus donaciones, llevamos frazadas, chompas y kits de abrigo para niños y adultos mayores. Coordinamos con autoridades locales para llegar a quienes más lo necesitaban.',
      'Vimos cóndores, sí. Pero lo que más nos marcó fue la hospitalidad: una familia que tenía muy poco nos invitó una sopa caliente "para el frío del camino".',
      'Volvimos con una lista de pendientes: útiles escolares, medicinas básicas, más abrigo. El Colca nos espera de nuevo.',
    ],
  },
  {
    slug: 'lo-que-llevamos-y-lo-que-trajimos',
    category: 'Reflexiones',
    title: 'Lo que llevamos y lo que nos trajimos',
    excerpt: 'Llevamos cajas. Nos trajimos historias, nombres y una forma distinta de mirar.',
    date: '29 nov 2026',
    read: '3 min',
    author: 'Voluntaria del equipo',
    image: img('manos-corazon'),
    body: [
      'Cuando empiezas a hacer voluntariado crees que vas a "dar". Y sí, das: tiempo, víveres, juguetes. Pero pronto te das cuenta de que recibes mucho más.',
      'Recibes la risa de un niño que gana la carrera de costales. Recibes la paciencia de una mamá que te enseña a tejer. Recibes el silencio enorme de la sierra, que te ordena por dentro.',
      'No se trata solamente de dar, sino también de aprender, compartir y crecer juntos. Esa frase la escribimos el primer día, y cada misión la vuelve más verdadera.',
    ],
  },
  {
    slug: 'transparencia',
    category: 'Transparencia',
    title: 'Así usamos cada sol que nos confías',
    excerpt: 'Rendimos cuentas después de cada misión. Aquí te contamos cómo.',
    date: '05 dic 2026',
    read: '4 min',
    author: 'Equipo Tupananchiskama',
    image: img('donacion'),
    body: [
      'La confianza es lo más valioso que tenemos. Por eso, después de cada misión publicamos en nuestras redes un resumen con lo recaudado, lo comprado y lo entregado, con fotos de las boletas.',
      'Aproximadamente el 80% de lo donado se destina directamente a víveres, abrigo, juguetes y útiles. El resto cubre transporte para llegar a las comunidades, que muchas veces están a varias horas de la ciudad.',
      'Nadie en Tupananchiskama recibe un sueldo: todos somos voluntarios. Si quieres ver el detalle de alguna misión, escríbenos y con gusto te lo compartimos.',
    ],
  },
]

/* ---------- Testimonios ---------- */ // TODO: real
export const testimonials = [
  {
    quote:
      'Fui a mi primera misión sin conocer a nadie. Volví con amigos para toda la vida y con ganas de que llegue la siguiente.',
    name: 'Camila R.',
    role: 'Voluntaria desde Mosopuquio',
  },
  {
    quote:
      'Mis hijos todavía hablan del día de los juegos. Gracias por venir hasta acá y por tratarnos con tanto cariño.',
    name: 'Señora Juana',
    role: 'Mamá de la comunidad',
  },
  {
    quote:
      'Doné por Yape desde Lima y al día siguiente vi en Instagram las frazadas llegando al Colca. Eso no tiene precio.',
    name: 'Diego M.',
    role: 'Donante',
  },
  {
    quote:
      'Es increíble lo que se logra cuando un grupo de jóvenes arequipeños decide hacer algo en lugar de solo mirar.',
    name: 'Prof. Rosa T.',
    role: 'Docente en Pocsi',
  },
]

/* ---------- Muro de corazones (donantes) ---------- */ // TODO: real (con permiso de cada persona)
export const donors = [
  'Familia Quispe', 'Andrea L.', 'Promo 2015 · Colegio de Arequipa', 'Luis F.', 'Mariela & Jorge', 'Panadería del Barrio',
  'Fernanda C.', 'Los Chachani Runners', 'Abuelita Carmen', 'Rodrigo P.', 'Familia Huerta', 'Sofía V.',
  'Club de Lectura Yanahuara', 'José Antonio', 'Lucía y Mateo', 'Anónimo con corazón', 'Daniela G.', 'Familia Zegarra',
]

/* ---------- Puntos de acopio ---------- */ // TODO: real
export const dropPoints = [
  { name: 'Cercado', detail: 'Coordinar entrega por WhatsApp' },
  { name: 'Yanahuara', detail: 'Sábados de 9:00 a 13:00' },
  { name: 'Cayma', detail: 'Recojo a domicilio en donaciones grandes' },
]

/* ---------- Calculadora de impacto (costos referenciales) ---------- */
export const impactUnits = [
  { cost: 5, singular: 'chocolatada con panetón', plural: 'chocolatadas con panetón', icon: 'Coffee' },
  { cost: 15, singular: 'juguete nuevo', plural: 'juguetes nuevos', icon: 'Gift' },
  { cost: 25, singular: 'kit escolar', plural: 'kits escolares', icon: 'BookOpen' },
  { cost: 35, singular: 'frazada para el frío', plural: 'frazadas para el frío', icon: 'BedDouble' },
]

/* ---------- Preguntas frecuentes ---------- */
export const faqs = [
  {
    q: '¿Necesito experiencia para ser voluntario?',
    a: 'Para nada. Solo necesitas ganas, puntualidad y respeto. Antes de cada misión hacemos una pequeña inducción y te asignamos a un equipo.',
  },
  {
    q: '¿Cómo sé que mi donación realmente llega?',
    a: 'Después de cada misión publicamos en Instagram un resumen con lo recaudado, lo comprado (con boletas) y fotos de la entrega. Si quieres más detalle, escríbenos por WhatsApp.',
  },
  {
    q: '¿Qué cosas puedo donar?',
    a: 'Panetones, leche, chocolate, juguetes nuevos, frazadas, ropa abrigadora en buen estado, útiles escolares y víveres no perecibles. Para esta Navidad lo que más necesitamos son juguetes y panetones.',
  },
  {
    q: '¿Puedo ayudar si no vivo en Arequipa?',
    a: '¡Claro! Puedes donar por Yape desde cualquier parte del Perú y compartir nuestras campañas. Compartir también es ayudar: cada persona nueva que nos conoce puede sumar.',
  },
  {
    q: '¿Puedo ir con mis hijos o si soy menor de edad?',
    a: 'Los menores de 18 años pueden participar acompañados de un adulto responsable o con autorización firmada por sus padres. Escríbenos y te enviamos el formato.',
  },
  {
    q: '¿Quién organiza Tupananchiskama?',
    a: 'Tupananchiskama – Corazones en Acción fue fundado por Valeria Huerta Fernández en Arequipa. Hoy es un equipo de jóvenes voluntarios que comparten el mismo sueño: sembrar amor donde haga falta.',
  },
]

/* ---------- Créditos de fotos (requerido por sus licencias) ---------- */
export const photoCredits = [
  'Volcán Misti y campiña — Diego Delso, CC BY-SA 4.0 (Wikimedia Commons)',
  'Vista de Arequipa y Reserva de Salinas — Diego Delso, CC BY-SA 4.0',
  'El Misti al atardecer — Josep M. Gracia, CC BY-SA 4.0',
  'Misti desde Arequipa — Mojnsen, CC BY-SA 4.0',
  'Chivay desde lo alto — Claudiangulo, CC BY-SA 4.0',
  'Llama y alpaca en Chivay — Molly McHugh, CC BY-SA 3.0',
  'Alpacas en Callalli — Tobias Deml, CC BY-SA 4.0',
  'Iglesia de Pocsi — Daniel.coaguila, CC BY-SA 4.0',
  'Cañón del Colca y cóndor — Nad Hemnani y Loïc Mermilliod, CC0',
  'Alpacas pastando — Peter Hershey, CC0',
  'Otras fotos de personas — Unsplash (licencia Unsplash)',
]
