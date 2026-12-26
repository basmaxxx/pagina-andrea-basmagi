/* ============================================================
   TODO EL CONTENIDO DEL SITIO SE EDITA ACÁ.
   Los textos van entre comillas. Lo que está vacío ('') no se muestra.
   ============================================================ */
const CONTENIDO = {

  // true  = se ven los avisos rosas de "Falta…".
  // false = sitio para mostrar o publicar: los avisos se ocultan.
  // A un trabajo se le puede agregar incompleto: true para que solo se vea en borrador.
  borrador: false,

  contacto: {
    whatsapp: '',   // solo números con código de país, ej: '5491155555555'
    email: '',
    instagram: '',  // solo el usuario, sin @
  },

  // Texto "Sobre Andrea": un párrafo por línea.
  bio: [],

  // La muestra que se anuncia en la pestaña grande.
  muestra: {
    fecha: 'Febrero 2027',
    titulo: '',
    lugar: '',
    texto: '',
  },

  // Trabajos: todo lo que no es una obra en venta.
  // tipo: 'Muestras', 'Curadurías', 'Talleres', 'Residencias' o 'Acciones y video'
  trabajos: [
    { tipo: 'Muestras', titulo: 'Cuerpos Fantásticos', lugar: '', anio: '', texto: 'Vista de montaje.',
      foto: ['img/montaje.webp', 1600, 1054], alt: 'Sala blanca con obras pequeñas en la pared y piezas apoyadas en el piso', falta: 'lugar, fecha y texto' },
    { tipo: 'Acciones y video', titulo: 'Desarmamos un ramo', lugar: '', anio: '', texto: 'Cuadros del video.',
      foto: ['img/obras/dr-05-g.webp', 1440, 806], alt: 'Dos brazos que se encuentran entre flores y hojas', enlace: ['Ver los cuadros', 'obras.html?serie=dr'], falta: 'fecha, créditos y enlace al video' },
    { tipo: 'Acciones y video', titulo: 'Cosas que recuerdan mientras sueñan', lugar: '', anio: '', texto: '',
      foto: ['img/cosas.webp', 568, 742], alt: 'Personas alrededor de una superficie rosada cubierta de flores', falta: 'lugar, fecha y texto' },
    { tipo: 'Residencias', titulo: 'Residencia', lugar: '', anio: '', texto: '',
      foto: ['img/residencia.webp', 1280, 960], alt: 'Triángulo de ramas con flores rojas sobre un salar', falta: 'nombre de la residencia, lugar y fecha' },
    { tipo: 'Curadurías', titulo: 'Curadurías', lugar: '', anio: '', texto: 'Próximamente.', foto: null, falta: 'listado de curadurías con título, artistas, lugar, fecha y fotos' },
    { tipo: 'Talleres', titulo: 'Talleres', lugar: '', anio: '', texto: 'Próximamente.', foto: null, falta: 'listado de talleres con nombre, modalidad, fechas y fotos' },
  ],

  // Series: nombre que aparece en los filtros y colores de fondo y de texto.
  series: {
    cf: { nombre: 'Cuerpos Fantásticos',     fondo: '#e4e3e2', tinta: '#111111', tapa: 'cf-10' },
    jn: { nombre: 'Jardín Nocturno',         fondo: '#000000', tinta: '#f3e9e4', tapa: 'jn-07' },
    sn: { nombre: 'Suspensiones naturales',  fondo: '#2c463b', tinta: '#eef5ea', tapa: 'sn-01' },
    ao: { nombre: 'Altares y ofrendas',      fondo: '#ecc9c4', tinta: '#1c0f0f', tapa: 'ao-01' },
    on: { nombre: 'Obra negra',              fondo: '#0d0b0a', tinta: '#efe9e2', tapa: 'on-02' },
    dr: { nombre: 'Desarmamos un ramo',      fondo: '#a9a3b0', tinta: '#111111', tapa: 'dr-01' },
    ot: { nombre: 'Otras obras',             fondo: '#ffffff', tinta: '#111111', tapa: 'ot-04' },
  },

  // Obras en venta.
  // precio: vacío muestra "Consultar precio".   estado: 'consultar', 'reservada' o 'vendida' (punto rojo)
  // fotos: [archivo en img/obras sin extensión, ancho, alto]. Cada foto son dos archivos:
  //        nombre.webp (chica, para la grilla) y nombre-g.webp (grande, para la ficha).
  obras: [
    { ref: 'cf-01', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-01", 994, 1494]], alt: "Figura de pie con el rostro cubierto de negro, sobre cartón recortado" },
    { ref: 'cf-02', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-02", 994, 1494]], alt: "Dos figuras rosadas, una con cabeza de pico negro y los brazos cruzados" },
    { ref: 'cf-03', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-03", 994, 1494]], alt: "Pintura con las palabras Comida y Fruta, una boca, un pie y un plato" },
    { ref: 'cf-04', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-04", 994, 1494]], alt: "Figura con un gran rectángulo negro en lugar del torso" },
    { ref: 'cf-05', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-05", 1494, 994]], alt: "Composición con cuerpos fragmentados, frutas rojas y formas negras" },
    { ref: 'cf-06', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-06", 994, 1494]], alt: "Torso y forma roja sobre papel blanco" },
    { ref: 'cf-07', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-07", 1494, 994]], alt: "Figura recostada en una mesa roja, sobre cartones superpuestos" },
    { ref: 'cf-08', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-08", 994, 1494]], alt: "Dos figuras con manchas de animal tomadas de la mano, una con cabeza de pájaro" },
    { ref: 'cf-09', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-09", 994, 1494]], alt: "Figura rosada sentada de espaldas con pelo negro largo" },
    { ref: 'cf-10', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-10", 994, 1494]], alt: "Dos figuras con cabeza de lobo se dan las manos bajo un sol rosado" },
    { ref: 'cf-11', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-11", 994, 1494]], alt: "Figura negra con cabeza de pájaro junto a una figura humana" },
    { ref: 'cf-12', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-12", 994, 1494]], alt: "Fragmento de piernas pintado sobre cartón" },
    { ref: 'cf-13', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-13", 1494, 994]], alt: "Cuatro figuras y un animal sobre campos azul, turquesa y rosa" },
    { ref: 'cf-14', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-14", 994, 1494]], alt: "Figura pálida inclinada con pelo negro sobre el rostro" },
    { ref: 'cf-15', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-15", 994, 1494]], alt: "Cuerpo y animal entrelazados con líneas rosadas" },
    { ref: 'cf-16', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-16", 1494, 994]], alt: "Figura coronada con racimos, un árbol y un felino" },
    { ref: 'cf-17', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-17", 994, 1494]], alt: "Figura rosada con los brazos extendidos" },
    { ref: 'cf-18', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-18", 1494, 993]], alt: "Figura rosada arqueada hacia el piso" },
    { ref: 'cf-19', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-19", 1494, 784]], alt: "Dibujo apaisado con maraña verde y roja y figuras con cabeza de pájaro" },
    { ref: 'cf-20', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-20", 1350, 1800]], alt: "Torso de perfil con trenza negra" },
    { ref: 'cf-21', serie: 'cf', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["cf-21", 1706, 1226]], alt: "Cuerpo arqueado hacia atrás bajo una nube negra" },
    { ref: 'jn-01', serie: 'jn', titulo: "Jardín Nocturno", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-01", 1800, 1260]], alt: "Flores borrosas en la oscuridad, rojo y verde" },
    { ref: 'jn-02', serie: 'jn', titulo: "Flores del Jardín Nocturno", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-02", 1013, 1800]], alt: "Flor blanca de zanahoria silvestre y flores rojas sobre negro" },
    { ref: 'jn-03', serie: 'jn', titulo: "Hombre pájaro", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-03", 1800, 1166]], alt: "Escultura de hombre pájaro entre piedras y flores secas sobre negro" },
    { ref: 'jn-04', serie: 'jn', titulo: "Nocturno", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-04", 1800, 1260]], alt: "Flores, piedras y carbones sobre tela negra" },
    { ref: 'jn-05', serie: 'jn', titulo: "Nocturno 2", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-05", 1200, 1800]], alt: "Flores secas, piedras y carbones sobre tela negra, vertical" },
    { ref: 'jn-06', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-06", 1800, 1013]], alt: "Jardín de flores, piedras y frutos naranjas sobre negro" },
    { ref: 'jn-07', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-07", 1800, 1262]], alt: "Camelias rojas y rosadas flotando sobre negro" },
    { ref: 'jn-08', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-08", 1260, 1800]], alt: "Ramo de camelias y fresias sobre negro" },
    { ref: 'jn-09', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-09", 1013, 1800]], alt: "Flor roja y flor blanca sobre fondo negro" },
    { ref: 'jn-10', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-10", 1013, 1800]], alt: "Flor roja, hojas y pétalos secos en penumbra" },
    { ref: 'jn-11', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-11", 1013, 1800]], alt: "Pétalo seco color crema entre tallos verdes" },
    { ref: 'jn-12', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-12", 1013, 1800]], alt: "Flores rojas intensas y pétalos claros sobre negro" },
    { ref: 'jn-13', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-13", 1013, 1800]], alt: "Figura de barro con orejas sobre pétalos secos" },
    { ref: 'jn-14', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-14", 1013, 1800]], alt: "Pétalos secos y flores rojas en penumbra" },
    { ref: 'jn-15', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-15", 1013, 1800]], alt: "Flores rojas y blancas sobre negro" },
    { ref: 'jn-16', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-16", 1800, 1200]], alt: "Hojas verdes y flor bordó en la oscuridad" },
    { ref: 'jn-17', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-17", 1200, 1800]], alt: "Flores en movimiento, verde sobre azul" },
    { ref: 'jn-18', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-18", 1800, 1200]], alt: "Flores verdes, amarillas y ladrillo sobre negro" },
    { ref: 'jn-19', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-19", 1800, 1200]], alt: "Flores en movimiento, naranja y verde sobre negro" },
    { ref: 'jn-20', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-20", 899, 1599]], alt: "Amapola rosada sobre fondo de flores oscuras" },
    { ref: 'jn-21', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-21", 1800, 1082]], alt: "Tallos secos sobre pared rosada con sombra diagonal" },
    { ref: 'jn-22', serie: 'jn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-22", 903, 1280]], alt: "Flores rosadas virando al negro" },
    { ref: 'jn-23', serie: 'jn', titulo: "Boca grande", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["jn-23", 1096, 1435]], alt: "Persona de camisa blanca con una máscara de yeso, sobre fondo bordó" },
    { ref: 'sn-01', serie: 'sn', titulo: "Acuática", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["sn-01", 1800, 1200]], alt: "Cuerpo y plantas suspendidos en agua iluminada" },
    { ref: 'sn-03', serie: 'sn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["sn-03", 1135, 1800]], alt: "Figura entre hojas, vista a través de agua verde" },
    { ref: 'sn-04', serie: 'sn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["sn-04", 1013, 1800]], alt: "Rectángulo de agua verde iluminada en la noche, con una figura" },
    { ref: 'sn-05', serie: 'sn', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["sn-05", 1024, 1594]], alt: "Plantas suspendidas en agua verde" },
    { ref: 'sn-06', serie: 'sn', titulo: "Bosque, siesta", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["sn-06", 850, 1134]], alt: "Figura tendida al pie de un pino en el bosque" },
    { ref: 'sn-07', serie: 'sn', titulo: "Bosque", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["sn-07", 709, 992]], alt: "Figura detrás del tronco de un pino" },
    { ref: 'sn-08', serie: 'sn', titulo: "Bosque", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["sn-08", 1200, 1800]], alt: "Figura de espaldas apoyada en un pino, blanco y negro" },
    { ref: 'sn-09', serie: 'sn', titulo: "Diderot", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["sn-09", 1439, 1800]], alt: "Mano que sostiene una rosa pálida contra una remera negra" },
    { ref: 'sn-02', serie: 'sn', titulo: "Díptico", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["sn-02", 1684, 420], ["sn-02-2", 1800, 1013]], alt: "Díptico de cuerpo y plantas en el agua" },
    { ref: 'ao-01', serie: 'ao', titulo: "Gran ofrenda", medidas: '30 × 42 cm', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ao-01", 1350, 1800]], alt: "Flores rojas de tela entre piedras modeladas rosadas y blancas" },
    { ref: 'ao-02', serie: 'ao', titulo: "Tótem", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ao-02", 1800, 1616]], alt: "Tres piezas modeladas rosadas y blancas apiladas" },
    { ref: 'ao-03', serie: 'ao', titulo: "Tótem y flor", medidas: '40 cm de altura', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ao-03", 1200, 1600]], alt: "Tótem rojo con cintas y rama sobre base blanca" },
    { ref: 'ao-04', serie: 'ao', titulo: "Amuleto Flor de Sal", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ao-04", 656, 877]], alt: "Amuleto modelado blanco y rosa con cadena" },
    { ref: 'ao-05', serie: 'ao', titulo: "Amuleto amor", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ao-05", 594, 892]], alt: "Amuleto con forma de figura humana, cinta rosa y cadena" },
    { ref: 'ao-06', serie: 'ao', titulo: "Amuleto fragmento con rosa", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ao-06", 510, 878]], alt: "Amuleto rosado con cadena" },
    { ref: 'ao-07', serie: 'ao', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ao-07", 496, 847]], alt: "Amuleto rojo y blanco con triángulo de madera y cadena" },
    { ref: 'ao-08', serie: 'ao', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ao-08", 1800, 1201]], alt: "Pieza modelada blanca con flores rosadas incrustadas" },
    { ref: 'ao-09', serie: 'ao', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ao-09", 1800, 1201]], alt: "Pieza modelada rosa y crema con una rosa" },
    { ref: 'ao-10', serie: 'ao', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ao-10", 1800, 1200], ["ao-10-2", 1800, 1200]], alt: "Triángulo de fragmentos rosados en el piso con una flor en la punta" },
    { ref: 'ao-11', serie: 'ao', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ao-11", 1800, 1643], ["ao-11-2", 1800, 1334]], alt: "Pirámide de cobre con piezas de cerámica, flores y eucalipto" },
    { ref: 'ao-12', serie: 'ao', titulo: "Pirámide, detalle", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ao-12", 768, 1024]], alt: "Vela encendida, pieza dorada y claveles dentro de una estructura de cobre" },
    { ref: 'ao-13', serie: 'ao', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ao-13", 1200, 1600], ["ao-13-2", 1200, 1600]], alt: "Repisa de piedra con flores y piezas modeladas" },
    { ref: 'ao-14', serie: 'ao', titulo: "Ofrenda, obra I", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ao-14", 576, 1024]], alt: "Fotografía de una persona de camisa blanca cubierta de flores" },
    { ref: 'ao-15', serie: 'ao', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ao-15", 1660, 1071]], alt: "Pieza de cerámica quebrada con una rosa roja encima" },
    { ref: 'ao-16', serie: 'ao', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ao-16", 1280, 960]], alt: "Triángulo de ramas con flores rojas sobre un salar" },
    { ref: 'on-01', serie: 'on', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["on-01", 1200, 1800]], alt: "Mujer de negro agachada ante siete huevos blancos" },
    { ref: 'on-02', serie: 'on', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["on-02", 1200, 1800]], alt: "Brazos en alto que sostienen un huevo" },
    { ref: 'on-03', serie: 'on', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["on-03", 1200, 1800]], alt: "Un huevo blanco sobre negro" },
    { ref: 'on-04', serie: 'on', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["on-04", 1056, 1800]], alt: "Figura invertida con huevos en el regazo" },
    { ref: 'on-05', serie: 'on', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["on-05", 1200, 1800]], alt: "Mujer arrodillada de perfil con un huevo en la mano" },
    { ref: 'dr-01', serie: 'dr', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["dr-01", 1440, 804]], alt: "Dos figuras, una con pico negro y el torso cubierto de flores" },
    { ref: 'dr-02', serie: 'dr', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["dr-02", 1440, 804]], alt: "Brazo cubierto de flores y hojas" },
    { ref: 'dr-03', serie: 'dr', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["dr-03", 1440, 804]], alt: "Dos cuerpos cruzados con flores proyectadas" },
    { ref: 'dr-04', serie: 'dr', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["dr-04", 1440, 804]], alt: "Figura con el brazo extendido cubierto de hojas" },
    { ref: 'dr-05', serie: 'dr', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["dr-05", 1440, 804]], alt: "Dos brazos que se encuentran entre flores" },
    { ref: 'dr-06', serie: 'dr', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["dr-06", 1440, 804]], alt: "Dos figuras, una de pie cubierta de hojas" },
    { ref: 'dr-07', serie: 'dr', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["dr-07", 1440, 804]], alt: "Rostro cubierto de hojas" },
    { ref: 'dr-08', serie: 'dr', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["dr-08", 1440, 804]], alt: "Dos figuras con hojas sobre el rostro y el pecho" },
    { ref: 'dr-09', serie: 'dr', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["dr-09", 1440, 804]], alt: "Dos cabezas juntas cubiertas de flores" },
    { ref: 'dr-10', serie: 'dr', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["dr-10", 1440, 804]], alt: "Dos figuras con un cono negro y flores" },
    { ref: 'dr-11', serie: 'dr', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["dr-11", 953, 543]], alt: "Ramo de flores acostado sobre blanco" },
    { ref: 'ot-01', serie: 'ot', titulo: "Cómo hacer nacer un cuerpo", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ot-01", 1178, 1790]], alt: "Cuerpo articulado en piezas recortadas color piel" },
    { ref: 'ot-02', serie: 'ot', titulo: "Cómo hacer nacer un cuerpo I", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ot-02", 1248, 1782]], alt: "Piernas recortadas en relieve sobre fondo blanco" },
    { ref: 'ot-03', serie: 'ot', titulo: "Cercanía del volcán al lago, del lago al pequeño volcán", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ot-03", 1182, 828]], alt: "Paisaje pálido con volcán y lago oscuro" },
    { ref: 'ot-04', serie: 'ot', titulo: "Pileta", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ot-04", 1800, 1593]], alt: "Nadador en una pileta celeste, pintura con marco dorado" },
    { ref: 'ot-05', serie: 'ot', titulo: "KISS", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ot-05", 1071, 1342]], alt: "Dos personas abrazadas de espaldas en un banco" },
    { ref: 'ot-06', serie: 'ot', titulo: "Boca abierta", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ot-06", 974, 1246]], alt: "Primer plano de una boca abierta" },
    { ref: 'ot-07', serie: 'ot', titulo: "Proteger", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ot-07", 950, 956]], alt: "Brazos rosados en espejo sobre un paisaje gris" },
    { ref: 'ot-08', serie: 'ot', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ot-08", 899, 1347]], alt: "Figura rosada invertida sobre azul" },
    { ref: 'ot-09', serie: 'ot', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ot-09", 1800, 1200]], alt: "Dos personas con máscaras de pájaro negras en un bosque" },
    { ref: 'ot-10', serie: 'ot', titulo: "Sin título", medidas: '', tecnica: '', anio: '', precio: '', estado: 'consultar', fotos: [["ot-10", 672, 840]], alt: "Conjunto de dibujos y collages sobre la pared" },
  ],
};
