import type { Content } from './types';

export const es: Content = {
  ui: {
    title: 'Santo Rosario',
    today: 'Hoy es ',
    start: 'Desliza para iniciar',
    motiveTitle: 'Motivo del rosario',
    cont: 'Desliza para continuar',
    litanyOpt: 'Rezar las letanías al final',
    home: 'Inicio',
    audioTitle: 'Reflexión en audio',
    config: 'Configuración',
    about: 'Acerca de la aplicación',
    language: 'Idioma',
    colors: 'Colores',
    jacTitle: 'Jaculatorias',
    jacHelp: 'Marca las que quieres rezar al final de cada misterio, según el motivo.',
    done: 'Listo',
    hide: 'Ocultar oración',
    show: 'Mostrar oración',
    finish: 'Terminar',
    next: 'Siguiente',
    nextMystery: 'Siguiente misterio',
    closing: 'Oraciones finales',
    rosary: 'Rosario con una imagen de la Virgen al centro',
    back: 'Anterior',
    resume: 'Continuar el rosario',
    mysteriesLabel: 'Misterios',
    mysteriesToday: 'Hoy: ',
    appearance: 'Apariencia',
    themes: { auto: 'Automático', light: 'Claro', dark: 'Oscuro' },
    textSize: 'Tamaño de letra',
    sizes: { normal: 'Normal', large: 'Grande', xlarge: 'Muy grande' },
    versesNote: 'Citas bíblicas: adaptación propia de la traducción de Félix Torres Amat.',
  },
  about: {
    installTitle: 'Crear un acceso directo',
    installText: 'Agrégala a la pantalla de tu teléfono y ábrela como cualquier otra aplicación.',
    iphone: {
      name: 'iPhone, con Safari',
      steps: [
        'Abre rosario.urdalab.dev',
        'Toca Compartir',
        'Elige «Agregar a pantalla de inicio»',
      ],
    },
    android: {
      name: 'Android, con Chrome',
      steps: [
        'Abre rosario.urdalab.dev',
        'Toca el menú',
        'Elige «Agregar a la pantalla principal» o «Instalar»',
      ],
    },
    installNote: 'El nombre de cada opción puede cambiar un poco según tu teléfono.',
    offlineTitle: 'Funciona sin internet',
    offlineText:
      'Ábrela una vez con conexión y espera unos segundos. Después puedes rezar en cualquier lugar, aunque no tengas internet.',
    setupTitle: 'A tu manera',
    mysteries: {
      name: 'Misterios del día',
      text: 'La aplicación te muestra los que corresponden según el día de la semana.',
    },
    motive: {
      name: 'Motivo del rosario',
      text: 'Antes de empezar, elige tu intención: el rosario del día, los difuntos, los enfermos o la familia. Cada una tiene sus jaculatorias.',
    },
    settingsText:
      'Cambia el idioma y los colores, añade las letanías y marca qué jaculatorias quieres rezar.',
    whyTitle: 'Por qué la hice',
    why: [
      'Cada vez que quería rezar el rosario, buscaba una guía en el teléfono. Encontraba páginas viejas, PDF sin gracia y anuncios que hacían engorrosa la experiencia.',
      'Por eso diseñé una aplicación simple, fácil de usar y de configurar, para facilitar el rezo. Solo hay que deslizar la pantalla con el dedo.',
    ],
  },
  days: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
  sets: {
    gozosos: 'Misterios gozosos',
    dolorosos: 'Misterios dolorosos',
    gloriosos: 'Misterios gloriosos',
    luminosos: 'Misterios luminosos',
  },
  setNames: { gozosos: 'Gozosos', luminosos: 'Luminosos', dolorosos: 'Dolorosos', gloriosos: 'Gloriosos' },
  palettes: { azul: 'Azul', rosa: 'Rosa', oliva: 'Oliva', vino: 'Vino' },
  motives: {
    dia: { name: 'Rosario del día', note: 'Las oraciones tradicionales' },
    difuntos: { name: 'Por los difuntos', note: 'Por quienes ya partieron' },
    enfermos: { name: 'Por los enfermos', note: 'Termina con Bajo tu amparo' },
    familia: { name: 'Por la familia', note: 'Termina con el Acordaos' },
  },
  ordinals: [
    'Primer misterio',
    'Segundo misterio',
    'Tercer misterio',
    'Cuarto misterio',
    'Quinto misterio',
  ],
  mysteries: {
    gozosos: [
      'La Encarnación del Hijo de Dios',
      'La Visitación de María a su prima Isabel',
      'El Nacimiento de Jesús en Belén',
      'La Presentación de Jesús en el Templo',
      'El Niño Jesús perdido y hallado en el Templo',
    ],
    dolorosos: [
      'La Oración de Jesús en el Huerto',
      'La Flagelación del Señor',
      'La Coronación de espinas',
      'Jesús carga con la Cruz',
      'La Crucifixión y muerte del Señor',
    ],
    gloriosos: [
      'La Resurrección del Señor',
      'La Ascensión del Señor al cielo',
      'La venida del Espíritu Santo',
      'La Asunción de María al cielo',
      'La Coronación de María como Reina',
    ],
    luminosos: [
      'El Bautismo de Jesús en el Jordán',
      'Las bodas de Caná',
      'El anuncio del Reino de Dios',
      'La Transfiguración',
      'La institución de la Eucaristía',
    ],
  },
  verses: {
    gozosos: [
      {
        quote: 'Concebirás en tu seno y darás a luz un hijo, a quien pondrás por nombre Jesús.',
        ref: 'Lucas 1, 31',
        summary: 'El ángel anuncia a María que será la madre de Jesús.',
      },
      {
        quote: 'Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre.',
        ref: 'Lucas 1, 42',
        summary: 'Isabel recibe a María y reconoce al Hijo que lleva.',
      },
      {
        quote:
          'Dio a luz a su Hijo primogénito, lo envolvió en pañales y lo acostó en un pesebre, porque no había lugar para ellos en la posada.',
        ref: 'Lucas 2, 7',
        summary:
          'Jesús nace en Belén y es acostado en un pesebre, porque no había lugar para ellos.',
      },
      {
        quote:
          'Cuando se cumplió el tiempo de la purificación, según la ley de Moisés, llevaron al niño a Jerusalén para presentarlo al Señor.',
        ref: 'Lucas 2, 22',
        summary: 'María y José llevan al Niño a Jerusalén para presentarlo al Señor.',
      },
      {
        quote:
          'Al cabo de tres días lo encontraron en el Templo, sentado en medio de los maestros, escuchándolos y haciéndoles preguntas.',
        ref: 'Lucas 2, 46',
        summary: 'Lo encuentran en el Templo, escuchando y preguntando a los maestros.',
      },
    ],
    luminosos: [
      {
        quote: 'Este es mi Hijo querido, en quien tengo puesta toda mi complacencia.',
        ref: 'Mateo 3, 17',
        summary: 'En el bautismo, el Padre presenta a Jesús como su Hijo amado.',
      },
      {
        quote: 'Hagan lo que él les diga.',
        ref: 'Juan 2, 5',
        summary: 'María pide confiar en Jesús y hacer lo que él diga.',
      },
      {
        quote:
          'Se ha cumplido el tiempo y el reino de Dios está cerca: conviértanse y crean en el Evangelio.',
        ref: 'Marcos 1, 15',
        summary: 'Jesús invita a cambiar de vida y a creer en la buena noticia.',
      },
      {
        quote:
          'Se transfiguró delante de ellos: su rostro resplandeció como el sol y sus vestidos se volvieron blancos como la luz.',
        ref: 'Mateo 17, 2',
        summary: 'Jesús deja ver su gloria ante sus discípulos.',
      },
      {
        quote:
          'Jesús tomó el pan, lo bendijo, lo partió y lo dio a sus discípulos, diciendo: “Tomen y coman: esto es mi cuerpo”.',
        ref: 'Mateo 26, 26',
        summary: 'En la Última Cena, Jesús entrega el pan como su cuerpo.',
      },
    ],
    dolorosos: [
      {
        quote:
          'Padre, si quieres, aleja de mí este cáliz; pero no se haga mi voluntad, sino la tuya.',
        ref: 'Lucas 22, 42',
        summary: 'En su angustia, Jesús confía en la voluntad del Padre.',
      },
      {
        quote: 'Entonces Pilato tomó a Jesús y mandó azotarlo.',
        ref: 'Juan 19, 1',
        summary: 'Jesús sufre los azotes.',
      },
      {
        quote:
          'Trenzaron una corona de espinas, se la pusieron en la cabeza y le colocaron una caña en la mano derecha. Se arrodillaban ante él y se burlaban, diciendo: “¡Salve, rey de los judíos!”.',
        ref: 'Mateo 27, 29',
        summary: 'Los soldados se burlan de Jesús como rey.',
      },
      {
        quote:
          'Cargando él mismo con su cruz, salió hacia el lugar llamado Calvario, en hebreo Gólgota.',
        ref: 'Juan 19, 17',
        summary: 'Jesús carga su cruz hasta el Calvario.',
      },
      {
        quote: 'Padre, en tus manos encomiendo mi espíritu.',
        ref: 'Lucas 23, 46',
        summary: 'Jesús muere entregándose al Padre.',
      },
    ],
    gloriosos: [
      {
        quote: 'No está aquí: ha resucitado.',
        ref: 'Lucas 24, 6',
        summary: 'Las mujeres reciben la noticia: Jesús está vivo.',
      },
      {
        quote:
          'Dicho esto, se fue elevando a la vista de ellos, hasta que una nube lo ocultó a sus ojos.',
        ref: 'Hechos 1, 9',
        summary: 'Jesús es elevado al cielo a la vista de sus discípulos, y una nube lo oculta.',
      },
      {
        quote:
          'Todos quedaron llenos del Espíritu Santo y comenzaron a hablar en diversas lenguas, según el Espíritu les concedía expresarse.',
        ref: 'Hechos 2, 4',
        summary: 'Todos quedan llenos del Espíritu Santo y comienzan a hablar en otras lenguas.',
      },
      {
        quote: 'El Todopoderoso ha hecho en mí cosas grandes; su nombre es santo.',
        ref: 'Lucas 1, 49',
        summary:
          'María alaba a Dios. La Asunción no se narra en la Biblia; este texto acompaña la meditación.',
      },
      {
        quote:
          'Apareció en el cielo un gran prodigio: una mujer vestida del sol, con la luna bajo sus pies y una corona de doce estrellas sobre su cabeza.',
        ref: 'Apocalipsis 12, 1',
        summary: 'La tradición ve en esta imagen a María coronada como Reina.',
      },
    ],
  },
  prayers: {
    cross:
      'Por la señal de la santa Cruz, de nuestros enemigos líbranos, Señor, Dios nuestro.\nEn el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.',
    creed:
      'Creo en Dios, Padre todopoderoso, creador del cielo y de la tierra. Creo en Jesucristo, su único Hijo, nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, nació de santa María Virgen, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado, descendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos. Creo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén.',
    our: 'Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo.\nDanos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén.',
    hail: 'Dios te salve, María, llena eres de gracia, el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús.\nSanta María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.',
    glory:
      'Gloria al Padre, y al Hijo, y al Espíritu Santo.\nComo era en el principio, ahora y siempre, por los siglos de los siglos. Amén.',
    salve:
      'Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra; Dios te salve. A ti llamamos los desterrados hijos de Eva; a ti suspiramos, gimiendo y llorando en este valle de lágrimas. Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; y después de este destierro, muéstranos a Jesús, fruto bendito de tu vientre. Oh clementísima, oh piadosa, oh dulce Virgen María.',
    amparo:
      'Bajo tu amparo nos acogemos, santa Madre de Dios; no deseches las súplicas que te dirigimos en nuestras necesidades; antes bien, líbranos siempre de todo peligro, oh Virgen gloriosa y bendita. Amén.',
    memorare:
      'Acordaos, oh piadosísima Virgen María, que jamás se ha oído decir que ninguno de los que han acudido a vuestra protección, implorando vuestra asistencia y reclamando vuestro socorro, haya sido abandonado de vos. Animado con esta confianza, a vos también acudo, oh Madre, Virgen de las vírgenes; y gimiendo bajo el peso de mis pecados me atrevo a comparecer ante vuestra presencia soberana. No desechéis mis súplicas, antes bien, escuchadlas y acogedlas benignamente. Amén.',
    amen: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.',
  },
  titles: {
    cross: 'Señal de la Cruz',
    creed: 'Credo',
    our: 'Padre Nuestro',
    hail: 'Ave María',
    of: ' de ',
    glory: 'Gloria',
    salve: 'La Salve',
    litany: 'Letanías ',
    amparo: 'Bajo tu amparo',
    memorare: 'Acordaos',
    amen: 'Amén',
  },
  sections: { start: 'Inicio', end: 'Final', sick: 'Por los enfermos', family: 'Por la familia' },
  jaculatories: {
    fatima: {
      title: 'Oh Jesús mío',
      text: 'Oh Jesús mío, perdona nuestros pecados, líbranos del fuego del infierno, lleva al cielo a todas las almas, especialmente a las más necesitadas de tu misericordia.',
    },
    maria: {
      title: 'María, Madre de gracia',
      text: 'María, Madre de gracia, Madre de misericordia, defiéndenos de nuestros enemigos y ampáranos ahora y en la hora de nuestra muerte. Amén.',
    },
    corazon: { title: 'Sagrado Corazón', text: 'Sagrado Corazón de Jesús, en vos confío.' },
    inmaculada: {
      title: 'Sin pecado concebida',
      text: 'Oh María, sin pecado concebida, rogad por nosotros que recurrimos a vos.',
    },
    descanso: {
      title: 'Descanso eterno',
      text: 'Dales, Señor, el descanso eterno, y brille para ellos la luz perpetua.\nQue descansen en paz. Amén.',
    },
    piadoso: {
      title: 'Piadoso Señor Jesús',
      text: 'Piadoso Señor Jesús, dales el descanso eterno.',
    },
    salud: {
      title: 'Salud de los enfermos',
      text: 'María, salud de los enfermos, ruega por nosotros.',
    },
    jjm: {
      title: 'Jesús, José y María',
      text: 'Jesús, José y María, os doy el corazón y el alma mía.',
    },
    reina: { title: 'Reina de la familia', text: 'Reina de la familia, ruega por nosotros.' },
  },
  litanies: [
    {
      response: 'Responde como se indica',
      lines: [
        'Señor, ten piedad.',
        'Cristo, ten piedad.',
        'Señor, ten piedad.',
        'Cristo, óyenos.',
        'Cristo, escúchanos.',
        '',
        'A cada una: ten piedad de nosotros',
        'Dios, Padre celestial.',
        'Dios, Hijo, Redentor del mundo.',
        'Dios, Espíritu Santo.',
        'Santísima Trinidad, un solo Dios.',
      ],
    },
    {
      response: 'Responde: ruega por nosotros',
      lines: [
        'Santa María',
        'Santa Madre de Dios',
        'Santa Virgen de las Vírgenes',
        'Madre de Cristo',
        'Madre de la Iglesia',
        'Madre de la misericordia',
        'Madre de la divina gracia',
        'Madre de la esperanza',
        'Madre purísima',
        'Madre castísima',
        'Madre siempre virgen',
        'Madre inmaculada',
        'Madre amable',
        'Madre admirable',
        'Madre del buen consejo',
        'Madre del Creador',
        'Madre del Salvador',
      ],
    },
    {
      response: 'Responde: ruega por nosotros',
      lines: [
        'Virgen prudentísima',
        'Virgen digna de veneración',
        'Virgen digna de alabanza',
        'Virgen poderosa',
        'Virgen clemente',
        'Virgen fiel',
        'Espejo de justicia',
        'Trono de sabiduría',
        'Causa de nuestra alegría',
        'Vaso espiritual',
        'Vaso digno de honor',
        'Vaso de insigne devoción',
      ],
    },
    {
      response: 'Responde: ruega por nosotros',
      lines: [
        'Rosa mística',
        'Torre de David',
        'Torre de marfil',
        'Casa de oro',
        'Arca de la Alianza',
        'Puerta del cielo',
        'Estrella de la mañana',
        'Salud de los enfermos',
        'Refugio de los pecadores',
        'Consuelo de los migrantes',
        'Consoladora de los afligidos',
        'Auxilio de los cristianos',
      ],
    },
    {
      response: 'Responde: ruega por nosotros',
      lines: [
        'Reina de los Ángeles',
        'Reina de los Patriarcas',
        'Reina de los Profetas',
        'Reina de los Apóstoles',
        'Reina de los Mártires',
        'Reina de los Confesores',
        'Reina de las Vírgenes',
        'Reina de todos los Santos',
        'Reina concebida sin pecado original',
        'Reina asunta a los cielos',
        'Reina del Santísimo Rosario',
        'Reina de la familia',
        'Reina de la paz',
      ],
    },
    {
      response: 'Conclusión',
      lines: [
        'Cordero de Dios, que quitas el pecado del mundo, perdónanos, Señor.',
        'Cordero de Dios, que quitas el pecado del mundo, escúchanos, Señor.',
        'Cordero de Dios, que quitas el pecado del mundo, ten misericordia de nosotros.',
        '',
        'V. Ruega por nosotros, santa Madre de Dios.',
        'R. Para que seamos dignos de alcanzar las promesas de Cristo.',
        '',
        'Oremos. Te rogamos, Señor, que nos concedas a nosotros, tus siervos, gozar de perpetua salud de alma y cuerpo y, por la gloriosa intercesión de la bienaventurada Virgen María, vernos libres de las tristezas presentes y disfrutar de las alegrías eternas. Por Cristo nuestro Señor. Amén.',
      ],
    },
  ],
};
