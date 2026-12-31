import type { Lang } from '../lib/i18n';

export type MuimentaEvent = {
  date: string;
  title: string;
  lines: string[];
  slide: string;
  from: number;
  to: number;
};

export type MuimentaPress = {
  date: string;
  outlet: string;
  headline: string;
  image?: string;
};

export type MuimentaCopy = {
  kicker: string;
  title: string;
  subtitle: string;
  place: string;
  credit: string;
  photoCredit: string;
  stats: { value: string; label: string }[];
  tocLabel: string;
  sections: { id: string; label: string }[];
  start: {
    kicker: string;
    title: string;
    soughtTitle: string;
    sought: string;
    connector: string;
    visitCaption: string;
    source: string;
    modelKicker: string;
    modelTitle: string;
    modelLead: string;
    pillars: { title: string; image?: string }[];
  };
  brief: {
    kicker: string;
    title: string;
    asked: string;
    done: string;
    rows: { asked: string; done: string }[];
  };
  timeline: {
    kicker: string;
    title: string;
    months: { name: string; slidePhoto?: string; items: string[] }[];
  };
  encounters: {
    kicker: string;
    title: string;
    lead: string;
    items: MuimentaEvent[];
  };
  residencies: {
    kicker: string;
    title: string;
    lead: string;
    people: { name: string; image?: string }[];
    hostKicker: string;
    hostTitle: string;
    hostBody: string;
    hostFlow: string;
    hostCredit: string;
    hostNote: string;
    tableTitle: string;
    tableHead: [string, string, string, string];
    table: [string, string, string, string][];
  };
  neighbors: {
    kicker: string;
    title: string;
    lifeTitle: string;
    moments: { label: string; image: string }[];
    feastTitle: string;
    feastBody: string[];
    feastCaption: string;
    feastNote: string;
  };
  links: {
    kicker: string;
    title: string;
    lead: string;
    people: { name: string; image?: string }[];
    coworkTitle: string;
    coworkBody: string;
  };
  press: {
    kicker: string;
    earlyTitle: string;
    lateTitle: string;
    early: MuimentaPress[];
    late: MuimentaPress[];
    earlyAlso: string;
    lateAlso: string;
    tvTitle: string;
    tvHeadline: string;
    tvNote: string;
  };
  care: {
    kicker: string;
    title: string;
    lead: string;
    tasks: string[];
  };
  design: {
    kicker: string;
    title: string;
    body: string[];
    socialTitle: string;
    socialNote: string;
    social: { value: string; label: string }[];
  };
  visibility: {
    kicker: string;
    title: string;
    body: string;
    items: { title: string; note: string }[];
  };
  returns: {
    kicker: string;
    title: string;
    lead: string;
    cards: { title: string; body: string; image?: string }[];
  };
  impact: {
    kicker: string;
    title: string;
    items: { name: string; body: string; image?: string }[];
  };
  close: {
    title: string;
    body: string;
    partners: string;
    credit: string;
  };
};

const gl: MuimentaCopy = {
  kicker: 'Informe · Fase Cero',
  title: 'Muimenta Viva',
  subtitle: 'Fase Cero · 15 xuño – 15 decembro 2026',
  place: 'Carballeda de Avia, 2026',
  credit: 'Informe elaborado por Lucía Fernández Abuchdid · A Rede',
  photoCredit: 'Foto: Rebeca (dron)',
  stats: [
    { value: '24', label: 'encontros' },
    { value: '7', label: residenciasLabel('gl') },
    { value: '87', label: 'publicacións en 26 semanas' },
  ],
  tocLabel: 'O informe',
  sections: [
    { id: 'partida', label: 'O punto de partida' },
    { id: 'encargo', label: 'O encargo' },
    { id: 'tempo', label: 'Liña do tempo' },
    { id: 'encontros', label: 'Encontros' },
    { id: 'residencias', label: 'Residencias' },
    { id: 'vecinanza', label: 'A veciñanza' },
    { id: 'enlaces', label: 'Enlaces' },
    { id: 'prensa', label: 'Prensa' },
    { id: 'xestions', label: 'Xestións' },
    { id: 'deseño', label: 'Deseño e redes' },
    { id: 'visibilidade', label: 'Visibilidade' },
    { id: 'retorno', label: 'Retorno' },
    { id: 'impacto', label: 'Impacto' },
  ],
  start: {
    kicker: '01 · O punto de partida',
    title: 'O que se buscaba',
    soughtTitle: 'O que se buscaba',
    sought:
      'Unha residencia para aprender a xestionar un espazo e convivir con persoas creativas e emprendedoras.',
    connector:
      'A Persoa Conectora vive en Muimenta, coordina os encontros, acompaña as residencias e tece rede coa veciñanza.',
    visitCaption: 'Primeira visita, antes da mudanza',
    source: 'Fonte: convocatoria Muimenta Viva · Fase Cero',
    modelKicker: '01 · O punto de partida',
    modelTitle: 'Muimenta, aldea modelo',
    modelLead: 'Unha estratexia para devolver vida á aldea',
    pillars: [
      {
        title: 'Reactivar os espazos produtivos',
        image: 'diapo03_02_Reactivar_os_espazos_produtivos.jpg',
      },
      {
        title: 'Reducir o risco de incendio',
        image: 'diapo03_03_Reducir_o_risco_de_incendio.jpg',
      },
      { title: 'Recuperar o patrimonio construído' },
      {
        title: 'Fixar poboación',
        image: 'diapo03_05_Fixar_poboacion.jpg',
      },
    ],
  },
  brief: {
    kicker: '02 · O encargo',
    title: 'Pedíase / Fíxose',
    asked: 'Pedíase',
    done: 'Fíxose',
    rows: [
      { asked: '5 encontros de comunidade', done: '24 encontros · 40 actividades' },
      { asked: '2–4 residencias creativas', done: '7 residencias' },
      {
        asked: 'Mínimo 1 post semanal en Instagram',
        done: '87 publicacións no perfil en 26 semanas',
      },
      { asked: 'Foto e vídeo propios', done: 'Arquivo propio de cada actividade' },
      {
        asked: 'Provedores locais',
        done: 'Comercio local, inclusión e proximidade',
      },
      {
        asked: 'Presenza continuada',
        done: 'Vivindo en Muimenta, xuño–decembro',
      },
    ],
  },
  timeline: {
    kicker: '03 · Liña do tempo',
    title: 'Seis meses en Muimenta',
    months: [
      {
        name: 'Xuño',
        slidePhoto: 'diapo05_02_Xuno.jpg',
        items: [
          '21 · Un domingo en Muimenta',
          '25 · MuiGastroMenta: empanadillas argentinas',
        ],
      },
      {
        name: 'Xullo',
        slidePhoto: 'diapo05_03_Xullo.jpg',
        items: [
          '2 · Fundación RIA',
          '7 · Ultreia',
          '13 · Inauguración do Centro Social',
          '15 · Encontro veciñal',
        ],
      },
      {
        name: 'Agosto',
        slidePhoto: 'diapo05_04_IMG_1384.jpg',
        items: [
          '1 · Concurso de Tortilla e poesía',
          '12 · MuiGastroMenta Pizzas e eclipse',
        ],
      },
      {
        name: 'Setembro',
        items: [
          '2 · Finsa',
          '6 · Polbo e «Mulleres que contan»',
          '10 · Socios de honra RIA',
          '10 · GastroMenta momos',
          '18 · Conecta Ourense',
          '22 e 28 · Mmmojar',
          '26 · Churrascada',
          '27 · Xuntanza Fixar',
        ],
      },
      {
        name: 'Outubro',
        slidePhoto: 'diapo05_06_Outubro.jpg',
        items: [
          '2 · De Vella a Bella Fest',
          '14 · Fío a fío',
          '20 · Ioga',
          '21 · Polo de emprendemento',
          '28 · Merenda con As Marondas',
        ],
      },
      {
        name: 'Novembro',
        slidePhoto: 'diapo05_07_Novembro.jpg',
        items: ['19 · Activa Verde', '26 · Adornos de Nadal'],
      },
      {
        name: 'Decembro',
        slidePhoto: 'diapo05_08_Decembro.jpg',
        items: ['2 · MuiTecnoMenta'],
      },
    ],
  },
  encounters: {
    kicker: 'Encontros',
    title: '24 encontros, 40 actividades',
    lead: 'Cada encontro ábrese coa súa data, o que pasou e as fotos desa xornada.',
    items: [
      {
        date: '21.06',
        title: 'Un domingo en Muimenta',
        lines: [
          'Primeiro encontro aberto da Fase Cero.',
          'Cantidade de persoas: 70',
          'Catering: Mmmojar',
        ],
        slide: '06',
        from: 0,
        to: 4,
      },
      {
        date: '25.06',
        title: 'MuiGastroMenta: empanadillas argentinas',
        lines: ['Cociña compartida no centro social.', 'Cantidade de persoas: 30'],
        slide: '06',
        from: 4,
        to: 8,
      },
      {
        date: '02.07',
        title: 'Fundación RIA',
        lines: [
          'Xornada coa Fundación RIA en Muimenta.',
          'Cantidade de persoas: 30',
        ],
        slide: '07',
        from: 0,
        to: 4,
      },
      {
        date: '07.07',
        title: 'Ultreia',
        lines: [
          'Consello asesor de Ultreia Galicia en Muimenta.',
          'Cantidade de persoas: 30',
        ],
        slide: '07',
        from: 4,
        to: 8,
      },
      {
        date: '13.07',
        title: 'Inauguración do Centro Social',
        lines: [
          'Inauguración do centro social co vicepresidente da Xunta.',
          'Música en directo: Sara Casas',
          'Cantidade de persoas: 20',
        ],
        slide: '08',
        from: 0,
        to: 4,
      },
      {
        date: '15.07',
        title: 'Encontro veciñal',
        lines: [
          'Presentación de Ana Solla á veciñanza. No encontro veciñal, xunto cos arquitectos en prácticas, propuxemos poñer un banco ao carón da poza. A veciñanza dixo que non e finalmente non se fixo. Ese foi o primeiro voto de confianza que lle deron ao proxecto.',
          'Cantidade de persoas: 20',
        ],
        slide: '08',
        from: 4,
        to: 8,
      },
      {
        date: '01.08',
        title: 'Concurso de Tortilla e poesía',
        lines: [
          'Versos de Area veu desde Ponteareas para coñecer Muimenta. Celebramos un concurso de tortillas e, por primeira vez, as veciñas cociñaron nun evento do programa. O primeiro premio foron dous bonos do Balneario de Mondariz, doados polo seu Consello.',
          'Cantidade de persoas: 25',
        ],
        slide: '09',
        from: 0,
        to: 4,
      },
      {
        date: '12.08',
        title: 'MuiGastroMenta Pizzas e eclipse',
        lines: [
          'Lourdes Oyanguren fixo pizzas para compartir o día do eclipse, a raíz da visita de Julio, de As Palliñas, un bosque de creación artística a 30 minutos da aldea. Tamén participaron veciños que viven fóra, en Pamplona e Navarra, e puideron visitar o centro social.',
        ],
        slide: '09',
        from: 4,
        to: 8,
      },
      {
        date: '02.09',
        title: 'Visita de Finsa',
        lines: ['Visita de Finsa a Muimenta.', 'Cantidade de persoas: 15'],
        slide: '10',
        from: 0,
        to: 4,
      },
      {
        date: '06.09',
        title: 'Polbo veciñal',
        lines: [
          'Encontro veciñal arredor do polbo.',
          'Cantidade de persoas: 40',
        ],
        slide: '10',
        from: 4,
        to: 8,
      },
      {
        date: '06.09',
        title: '«Mulleres que contan»',
        lines: [
          'Proxección do documental ao aire libre.',
          'Cantidade de persoas: 20',
        ],
        slide: '11',
        from: 0,
        to: 4,
      },
      {
        date: '10.09',
        title: 'Socios de honra da Fundación RIA',
        lines: ['Visita e xantar cos socios de honra da Fundación RIA.'],
        slide: '11',
        from: 4,
        to: 8,
      },
      {
        date: '4 e 10.09',
        title: 'Sementes, luz e dumplings',
        lines: [
          'Encontro aberto sobre as sementes e as súas historias. Taller de fotografía sen cámara, con lumen e antotipia con cúrcuma, e cada persoa trouxo a planta que nunca faltaría no seu xardín. Para rematar, nun MuigastroMenta compartimos pratos caseiros e cociñamos dumplings xuntas.',
          'Cantidade de persoas: 25',
        ],
        slide: '12',
        from: 0,
        to: 5,
      },
      {
        date: '18.09',
        title: 'Conecta Ourense',
        lines: [
          'Encontro con CEO e AJE en Muimenta.',
          'Catering: Mmmojar',
          'Cantidade de persoas: 50',
        ],
        slide: '12',
        from: 5,
        to: 9,
      },
      {
        date: '22.09',
        title: 'Mmmojar: laboratorio de receitas',
        lines: [
          'Laboratorio de receitas coa residencia Mmmojar, aberto á veciñanza.',
          'Cantidade de persoas: 20',
        ],
        slide: '13',
        from: 0,
        to: 4,
      },
      {
        date: '27.09',
        title: 'Xuntanza Fixar',
        lines: [
          'Xuntanza do programa Fixar en Muimenta.',
          'Cantidade de persoas: 70',
        ],
        slide: '13',
        from: 4,
        to: 9,
      },
      {
        date: '28.09',
        title: 'Chocolatada con Mmmojar',
        lines: [
          'Chocolatada coa residencia Mmmojar, aberta á veciñanza.',
          'Cantidade de persoas: 25',
        ],
        slide: '14',
        from: 0,
        to: 4,
      },
      {
        date: '02.10',
        title: 'De Vella a Bella Fest',
        lines: [
          'Festa arredor das historias de vida recollidas por Ana Solla (#DeVellaBella).',
          'Concerto: Lucien',
          'Cantidade de persoas: 30',
        ],
        slide: '14',
        from: 4,
        to: 9,
      },
      {
        date: '14.10',
        title: 'Fío a fío: un cadro de lá entre todas',
        lines: [
          'Obradoiro de la con Bárbara Valentín e as veciñas.',
          'Cantidade de persoas: 10',
        ],
        slide: '15',
        from: 0,
        to: 5,
      },
      {
        date: '20.10',
        title: 'Ioga',
        lines: [
          'Primeira sesión de ioga con Alba Ermida no centro social, con aforo completo.',
          'Cantidade de persoas: 10',
        ],
        slide: '15',
        from: 5,
        to: 10,
      },
      {
        date: '21.10',
        title: 'Polo de emprendemento',
        lines: [
          'Visita do Polo de emprendemento.',
          'Cantidade de persoas: 35',
        ],
        slide: '16',
        from: 0,
        to: 4,
      },
      {
        date: '28.10',
        title: 'MUIgastroMENTA',
        lines: [
          'Alba Casas, As Marondas e as veciñas na cociña comunitaria. Unha merenda para traer o teu don culinario, compartir con @asmarondas e escoitar a @alb.casas: “Ritos e contraculturas rurais”.',
          'Cantidade de persoas: 15',
        ],
        slide: '16',
        from: 4,
        to: 9,
      },
      {
        date: '19.11',
        title: 'ActivaVerde',
        lines: [
          'O 19 de novembro o Centro Social de Muimenta acolleu a xornada de presentación de ActivaVerde, un proxecto sobre adaptación climática e bioeconomía agroforestal.',
        ],
        slide: '17',
        from: 0,
        to: 3,
      },
      {
        date: '26.09',
        title: 'Churrascada',
        lines: [
          'A veciñanza organizouse e preparamos entre todas unha churrascada colectiva.',
          'Cantidade de persoas: 50',
        ],
        slide: '17',
        from: 3,
        to: 7,
      },
      {
        date: '26.11',
        title: 'Obradoiro de nadal',
        lines: [
          'Compartimos unha comida con emprendedoras e artistas da zona e fixemos un obradoiro de adornos de Nadal con Bárbara Valentín e as veciñas.',
          'Cantidade de persoas: 15',
        ],
        slide: '18',
        from: 0,
        to: 4,
      },
      {
        date: '02.12',
        title: 'MuiTecnoMenta',
        lines: [
          'Sara e Anabel: obradoiro para aprender a usar o móbil.',
          'Cantidade de persoas: 5',
        ],
        slide: '18',
        from: 4,
        to: 7,
      },
    ],
  },
  residencies: {
    kicker: '04 · Residencias',
    title: '7 residencias',
    lead: 'Persoas creadoras que habitaron e activaron Muimenta.',
    people: [
      { name: 'Ana Solla', image: 'diapo19_02_Ana_Solla.jpg' },
      { name: 'Lourdes Oyanguren', image: 'diapo19_03_Lourdes_Oyanguren.jpg' },
      { name: 'Situated Cinema', image: 'diapo19_04_Situated_Cinema.jpg' },
      { name: 'Mmmojar', image: 'diapo19_05_IMG_4548.jpg' },
      { name: 'Bárbara Valentín' },
      { name: 'Alba Casas', image: 'diapo19_07_Alba_Casas.jpg' },
      { name: 'Sara e Anabel', image: 'diapo19_08_Sara_e_Anabel.jpg' },
    ],
    hostKicker: '04 · Residencias',
    hostTitle: 'A figura da anfitriona',
    hostBody:
      'Cada residente ten unha anfitriona: unha veciña que lle ensina, polo menos unha hora á semana, as tarefas da casa e do campo.',
    hostFlow: 'Residentes ⇄ Veciñas. Dobre fluxo de aprendizaxe.',
    hostCredit: 'Unha figura creada por Lucía.',
    hostNote:
      'No informe orixinal esta páxina ía acompañada dun vídeo da residencia. Aquí quedan as fotos desa xornada.',
    tableTitle: 'As anfitrionas',
    tableHead: [
      'Residencia',
      'Anfitriona',
      'Actividade',
      'O que aprendeu de Muimenta',
    ],
    table: [
      [
        'Ana Solla',
        'Anita',
        'Debullar millo e facer bica coa fariña da súa horta',
        'Construción de memoria histórica',
      ],
      [
        'Lourdes Oyanguren',
        'Aínda non existía a figura',
        'Decorar o escaparate e montar o set de DJ e karaoke nas festas da aldea',
        'Pizzas caseiras',
      ],
      [
        'Situated Cinema',
        'Teresa',
        'Apañar patacas e vendimar',
        'Obradoiro de cianotipia e cociña de momos',
      ],
      [
        'Mmmojar',
        'Marisol',
        'Rescatar un gato, acompañalo ao veterinario e amorear leña',
        'Receitas e construción comunitaria de coñecemento gastronómico',
      ],
      [
        'Bárbara Valentín',
        'Sen anfitrioa',
        '—',
        'Obradoiros de arte con la',
      ],
      [
        'Alba Casas',
        'Marisa',
        'A historia de Muimenta',
        'Presentación de As Marondas',
      ],
      [
        'Sara e Anabel',
        'Victoria',
        'Facer chulas de cabaza',
        'Obradoiro de tecnoloxía',
      ],
    ],
  },
  neighbors: {
    kicker: '05 · A veciñanza',
    title: 'Na vida de Muimenta',
    lifeTitle: 'Na vida de Muimenta',
    moments: [
      { label: 'San Xoán · 24.06', image: 'diapo22_02_San_Xoan_24.06.jpg' },
      { label: 'Sardiñada · 27.06', image: 'diapo22_03_Sardinada_27.06.jpg' },
      {
        label: 'Churrascada no centro social',
        image: 'diapo22_04_Churrascada_no_centro_social.jpg',
      },
      {
        label: 'Primeira vez da veciñanza no centro social · 26.09',
        image: 'diapo22_05_Primeira_vez_da_vecinanza_no_centro_social.jpg',
      },
      {
        label: 'Samaín / Día de todos os santos',
        image: 'diapo22_06_na_vida_de_muimenta.jpg',
      },
      {
        label: 'Adornos de Nadal na escola · 02.12',
        image: 'diapo22_07_Adornos_de_Nadal_na_escola_02.12.jpg',
      },
      {
        label: 'Ruta e xogos coas veciñas · 05.12',
        image: 'diapo22_08_Ruta_e_xogos_coas_vecinas_05.12.jpg',
      },
      {
        label: 'Cea de fin de ano · 06.12',
        image: 'diapo22_09_Cea_de_fin_de_ano_06.12.jpg',
      },
    ],
    feastTitle: 'Bom Xesús',
    feastBody: [
      'Pedíronme deseñar o cartel das festas, e fíxeno.',
      'O primeiro día das festas fun DJ e levei o karaoke.',
    ],
    feastCaption: 'Cartel do Bom Xesús',
    feastNote:
      'O informe incluía un vídeo do primeiro día das festas. Aquí quedan as fotos do cartel, da procesión e da decoración das casas.',
  },
  links: {
    kicker: '06 · Enlaces',
    title: 'Persoas que viñeron a Muimenta',
    lead: 'Ao longo da Fase Cero pasaron pola aldea arquitectos, músicos, educadoras, emprendedoras e outros profesionais.',
    people: [
      { name: 'Guille e Teresa', image: 'diapo24_01_IMG_9308.jpg' },
      { name: 'Eduardo Dipre', image: 'diapo24_02_Eduardo_Dipre.jpg' },
      { name: 'Adrián Riveiro', image: 'diapo24_03_Adrian_Riveiro.jpg' },
      { name: 'Glenn, arquitecto suízo', image: 'diapo24_04_Glenn_arquitecto_suizo.jpg' },
      {
        name: 'Javier Fernández Fuerte, arquitecto',
        image: 'diapo24_05_Javier_Fernandez_Fuerte_arquitecto.jpg',
      },
      { name: 'Juampi, músico', image: 'diapo24_06_Juampi_musico.jpg' },
      { name: 'Porta Azul e Mmmojar', image: 'diapo24_07_Porta_Azul_e_Mmmojar.jpg' },
      {
        name: 'Yolanda Castro, emprendedora',
        image: 'diapo24_08_persoas_que_vineron.jpg',
      },
      {
        name: 'Ola Caracola, Lía González e Mei',
        image: 'diapo24_09_Ola_Caracola_Lia_Gonzalez_e_Mei.jpg',
      },
      { name: 'Estudantes', image: 'diapo24_10_Estudantes.jpg' },
      {
        name: 'Juan Lage e Giovanni Peixoto',
        image: 'diapo24_11_Juan_Lage_e_Giovanni_Peixoto.jpg',
      },
      {
        name: 'Fundación RIA vén filmar',
        image: 'diapo24_12_Fundacion_RIA_ven_filmar.jpg',
      },
      {
        name: 'Alva Alejandro, educadora social',
        image: 'diapo24_13_Alva_Alejandro_educadora_social.jpg',
      },
      {
        name: 'Presentación de hortas, Adrián',
        image: 'diapo24_14_Presentacion_de_hortas_Adrian.jpg',
      },
      {
        name: 'Eva (Polo do Carballiño) e Bárbara Fiando o Fío',
        image: 'diapo24_15_Eva_Polo_do_Carballino_e_Barbara_Fiando.jpg',
      },
      {
        name: 'Mel. alegriadeestaraqui. Yoga',
        image: 'diapo24_16_IMG_5484.jpg',
      },
    ],
    coworkTitle: 'Uso do coworking',
    coworkBody:
      'Profesionais doutros programas usaron o coworking para traballar dende a aldea. Tamén pasaron por Muimenta a Cooperativa Actua SCCL e Gerard Guillem Gimenez, concelleiro de Educación, Juventud e Infancia do Ayuntamiento de El Palau d’Anglesola.',
  },
  press: {
    kicker: '07 · Visibilidade',
    earlyTitle: 'Na prensa · xuño–setembro',
    lateTitle: 'Na prensa · setembro–decembro',
    early: [
      {
        date: '22.06',
        outlet: 'La Voz de Galicia',
        headline:
          '«Muimenta Viva activa el proyecto de dinamización de la aldea de Carballeda de Avia»',
        image: 'diapo26_01_22.06_La_Voz_de_Galicia.jpg',
      },
      {
        date: '23.06',
        outlet: 'Fundación RIA',
        headline: '«Muimenta viva pone en marcha su primera residencia»',
        image: 'diapo26_02_23.06_Fundacion_RIA.jpg',
      },
      {
        date: '08.07',
        outlet: 'La Región',
        headline: '«Muimenta se erige en modelo para el emprendimiento rural»',
        image: 'diapo26_03_08.07_La_Region.jpg',
      },
      {
        date: '13.07',
        outlet: 'Diario de Santiago',
        headline:
          '«El nuevo centro social de Muimenta refuerza la red de equipamientos sociales del rural gallego»',
        image: 'diapo26_04_13.07_Diario_de_Santiago.jpg',
      },
      {
        date: '14.07',
        outlet: 'La Voz de Galicia',
        headline:
          '«La aldea de Muimenta estrena un centro social premiado para revitalizar el rural»',
        image: 'diapo26_05_14.07_La_Voz_de_Galicia.jpg',
      },
      {
        date: '14.07',
        outlet: 'La Región',
        headline:
          '«Un centro social refuerza el proyecto rural de Muimenta, en Carballeda de Avia»',
        image: 'diapo26_06_14.07_La_Region.jpg',
      },
      {
        date: '15.07',
        outlet: 'Prensa escrita',
        headline: '«Muimenta, la aldea modelo que aspira a ser cosmopolita»',
        image: 'diapo26_07_15.07_Prensa_escrita_medio_pendente.jpg',
      },
      {
        date: '06.09',
        outlet: 'Diario de Santiago',
        headline:
          '«El ‘coliving’ de Muimenta atrae talento creativo para dinamizar el rural de Carballeda de Avia»',
        image: 'diapo26_08_06.09_Diario_de_Santiago.jpg',
      },
    ],
    late: [
      {
        date: '09.12',
        outlet: 'La Región',
        headline:
          '«Hasta 20 "colivings" en aldeas de Galicia con un piloto de 715.000 euros en Muimenta»',
        image: 'diapo27_03_09.12_La_Region.jpg',
      },
      {
        date: '09.12',
        outlet: 'GaliciaPress',
        headline:
          '«La Xunta invertirá 715.000 € en un coliving en Muimenta»',
        image: 'diapo27_04_09.12_GaliciaPress.jpg',
      },
      {
        date: '10.12',
        outlet: 'Ourense.com',
        headline:
          '«Carballeda de Avia estrenará el primer coliving público de Galicia para atraer teletrabajadores al rural»',
        image: 'diapo27_05_10.12_Ourense.com.jpg',
      },
      {
        date: '10.12',
        outlet: 'Galiciae',
        headline:
          '«Galicia creará una red de 20 colivings en el rural para atraer a 550 nómadas digitales»',
        image: 'diapo27_06_10.12_Galiciae.jpg',
      },
      {
        date: '11.12',
        outlet: 'La Voz de Galicia',
        headline:
          '«La aldea de Muimenta, en Carballeda de Avia, estrenará el plan de Emprego para atraer a 550 nómadas digitales al rural gallego»',
        image: 'diapo27_07_11.12_La_Voz_de_Galicia.jpg',
      },
    ],
    earlyAlso:
      'Tamén: Xunta de Galicia (21.06, 07.07, 06.09) · La Voz de Galicia (07.09): «Dos creadoras inician una residencia artística en el coliving rural de Carballeda de Avia»',
    lateAlso:
      'Tamén: Xunta de Galicia (09.12): «Rueda anuncia un plan pionero de colivings con una inversión de 9 M€ hasta 2031…»',
    tvTitle: '12.09 · G24.gal (TVG)',
    tvHeadline:
      '«Muimenta acolle xente emprendedora con ganas de compartir experiencias»',
    tvNote:
      'A reportaxe da TVG formaba parte do informe en vídeo. Aquí queda o titular e o recorte de prensa dese período.',
  },
  care: {
    kicker: '08 · Xestións',
    title: 'Coidar o espazo',
    lead: 'Para que as residencias e os encontros fosen posibles:',
    tasks: [
      'Bombonas de gas para o forno da cociña comunitaria',
      'Listaxe centralizada de equipamento para o Concello',
      'Seguimento da wifi e da reparación da habitación',
    ],
  },
  design: {
    kicker: '09 · Deseño e redes',
    title: 'Unha identidade para Muimenta Viva',
    body: [
      'Partiu da proposta de Edo. Engadín o amarelo, o logo de iniciais e mellorei a lexibilidade.',
      'Sinalética propia para os encontros ata que chegaron os sinais oficiais.',
    ],
    socialTitle: '@muimenta.viva',
    socialNote: 'Datos públicos do perfil a 17.12.2026',
    social: [
      { value: '2.107', label: 'seguidores' },
      { value: '87', label: 'publicacións' },
      { value: '7.400', label: 'visitas ao perfil · alcance xuño–decembro' },
      { value: '0 → 2.100', label: 'crecemento de seguidores' },
    ],
  },
  visibility: {
    kicker: '10 · Visibilidade',
    title: 'O que xurdiu grazas á visibilidade',
    body: 'Grazas á visibilidade de Muimenta Viva chegaron propostas que ninguén tiña previstas. Carlos Saburido trouxo a súa exposición ao Centro Social, e Mouchi, a marca galega de roupa infantil que Alex fundou en Pontevedra, escolleu este espazo para fotografar a súa colección de inverno. Son dúas mostras de que, cando se conta o que pasa en Muimenta, a xente quere vir e formar parte.',
    items: [
      {
        title: 'Exposición de Carlos Saburido',
        note: 'No informe orixinal esta peza ía en vídeo. A exposición chegou ao Centro Social grazas á visibilidade do proxecto.',
      },
      {
        title: 'Mouchi escolleu o centro social para fotografar a súa colección de inverno · 17.10',
        note: 'A sesión de fotos tamén estaba recollida en vídeo no informe. Queda aquí o feito e a data.',
      },
    ],
  },
  returns: {
    kicker: '11 · Retorno',
    title: 'Un modelo con retorno',
    lead: 'Todas as persoas que participaron cobraron polo seu traballo: investimento con retorno, non precariedade.',
    cards: [
      { title: 'Comercio local', body: 'Arela' },
      {
        title: 'Inclusión',
        body: 'EVD Galicia no xantar cos socios de honra da Fundación RIA. EVD Galicia é un centro de referencia en Crecente en muller e discapacidade, polo seu alto impacto na creación de emprego na zona.',
        image: 'diapo32_03_EVD_Galicia_no_xantar_cos_socios_de_honra_da_Funda.jpg',
      },
      {
        title: 'Emprendemento',
        body: 'Mmmojar',
        image: 'diapo32_04_Mmmojar.jpg',
      },
      {
        title: 'Proximidade',
        body: 'Gastrobar de Ribadavia',
        image: 'diapo32_05_1793183325057.jpg',
      },
    ],
  },
  impact: {
    kicker: '12 · Impacto',
    title: 'A metodoloxía e o seu impacto',
    items: [
      {
        name: 'Lucien',
        body: 'Asinou un aluguer dun ano para vivir en Muimenta.',
      },
      {
        name: 'Alba Ermida',
        body: 'A raíz da masterclass que difundín, Alba ten agora un novo grupo de ioga cada martes no centro social, e iso supón unha nova fonte de ingresos.',
        image: 'diapo33_03_Alba.jpg',
      },
      {
        name: 'Marina (CEO)',
        body: 'Enviou unha mensaxe sobre a súa experiencia de Muimenta nos eventos do CEO e de ActivaVerde.',
        image: 'diapo33_04_Marina_CEO.jpg',
      },
      {
        name: 'Elena',
        body: 'En prácticas, decidiu facer o seu TFG sobre o traballo comunitario.',
        image: 'diapo33_06_Elena.jpg',
      },
    ],
  },
  close: {
    title: 'Grazas',
    body: 'á veciñanza de Muimenta, ás residentes e a todas as persoas que viñeron.',
    partners:
      'Emprego Galicia (Xunta de Galicia) · Fundación RIA · Concello de Carballeda de Avia · Sende · Anceu Coliving',
    credit: 'Informe elaborado por Lucía Fernández Abuchdid · A Rede',
  },
};

function residenciasLabel(lang: Lang): string {
  return lang === 'gl' ? 'residencias' : 'residencias';
}

const es: MuimentaCopy = {
  ...gl,
  kicker: 'Informe · Fase Cero',
  subtitle: 'Fase Cero · 15 junio – 15 diciembre 2026',
  credit: 'Informe elaborado por Lucía Fernández Abuchdid · A Rede',
  stats: [
    { value: '24', label: 'encuentros' },
    { value: '7', label: 'residencias' },
    { value: '87', label: 'publicaciones en 26 semanas' },
  ],
  tocLabel: 'El informe',
  sections: [
    { id: 'partida', label: 'El punto de partida' },
    { id: 'encargo', label: 'El encargo' },
    { id: 'tempo', label: 'Línea de tiempo' },
    { id: 'encontros', label: 'Encuentros' },
    { id: 'residencias', label: 'Residencias' },
    { id: 'vecinanza', label: 'El vecindario' },
    { id: 'enlaces', label: 'Enlaces' },
    { id: 'prensa', label: 'Prensa' },
    { id: 'xestions', label: 'Gestiones' },
    { id: 'deseño', label: 'Diseño y redes' },
    { id: 'visibilidade', label: 'Visibilidad' },
    { id: 'retorno', label: 'Retorno' },
    { id: 'impacto', label: 'Impacto' },
  ],
  start: {
    kicker: '01 · El punto de partida',
    title: 'Lo que se buscaba',
    soughtTitle: 'Lo que se buscaba',
    sought:
      'Una residencia para aprender a gestionar un espacio y convivir con personas creativas y emprendedoras.',
    connector:
      'La Persona Conectora vive en Muimenta, coordina los encuentros, acompaña las residencias y teje red con el vecindario.',
    visitCaption: 'Primera visita, antes de la mudanza',
    source: 'Fuente: convocatoria Muimenta Viva · Fase Cero',
    modelKicker: '01 · El punto de partida',
    modelTitle: 'Muimenta, aldea modelo',
    modelLead: 'Una estrategia para devolver vida a la aldea',
    pillars: [
      { title: 'Reactivar los espacios productivos', image: 'diapo03_02_Reactivar_os_espazos_produtivos.jpg' },
      { title: 'Reducir el riesgo de incendio', image: 'diapo03_03_Reducir_o_risco_de_incendio.jpg' },
      { title: 'Recuperar el patrimonio construido' },
      { title: 'Fijar población', image: 'diapo03_05_Fixar_poboacion.jpg' },
    ],
  },
  brief: {
    kicker: '02 · El encargo',
    title: 'Se pedía / Se hizo',
    asked: 'Se pedía',
    done: 'Se hizo',
    rows: [
      { asked: '5 encuentros de comunidad', done: '24 encuentros · 40 actividades' },
      { asked: '2–4 residencias creativas', done: '7 residencias' },
      {
        asked: 'Mínimo 1 post semanal en Instagram',
        done: '87 publicaciones en el perfil en 26 semanas',
      },
      { asked: 'Foto y vídeo propios', done: 'Archivo propio de cada actividad' },
      { asked: 'Proveedores locales', done: 'Comercio local, inclusión y proximidad' },
      { asked: 'Presencia continuada', done: 'Viviendo en Muimenta, junio–diciembre' },
    ],
  },
  timeline: {
    kicker: '03 · Línea de tiempo',
    title: 'Seis meses en Muimenta',
    months: [
      {
        name: 'Junio',
        slidePhoto: 'diapo05_02_Xuno.jpg',
        items: ['21 · Un domingo en Muimenta', '25 · MuiGastroMenta: empanadillas argentinas'],
      },
      {
        name: 'Julio',
        slidePhoto: 'diapo05_03_Xullo.jpg',
        items: [
          '2 · Fundación RIA',
          '7 · Ultreia',
          '13 · Inauguración del Centro Social',
          '15 · Encuentro vecinal',
        ],
      },
      {
        name: 'Agosto',
        slidePhoto: 'diapo05_04_IMG_1384.jpg',
        items: ['1 · Concurso de Tortilla y poesía', '12 · MuiGastroMenta Pizzas y eclipse'],
      },
      {
        name: 'Septiembre',
        items: [
          '2 · Finsa',
          '6 · Pulpo y «Mulleres que contan»',
          '10 · Socios de honor RIA',
          '10 · GastroMenta momos',
          '18 · Conecta Ourense',
          '22 y 28 · Mmmojar',
          '26 · Churrascada',
          '27 · Xuntanza Fixar',
        ],
      },
      {
        name: 'Octubre',
        slidePhoto: 'diapo05_06_Outubro.jpg',
        items: [
          '2 · De Vella a Bella Fest',
          '14 · Fío a fío',
          '20 · Yoga',
          '21 · Polo de emprendimiento',
          '28 · Merienda con As Marondas',
        ],
      },
      {
        name: 'Noviembre',
        slidePhoto: 'diapo05_07_Novembro.jpg',
        items: ['19 · Activa Verde', '26 · Adornos de Navidad'],
      },
      {
        name: 'Diciembre',
        slidePhoto: 'diapo05_08_Decembro.jpg',
        items: ['2 · MuiTecnoMenta'],
      },
    ],
  },
  encounters: {
    kicker: 'Encuentros',
    title: '24 encuentros, 40 actividades',
    lead: 'Cada encuentro se abre con su fecha, lo que ocurrió y las fotos de esa jornada.',
    items: gl.encounters.items,
  },
  residencies: {
    kicker: '04 · Residencias',
    title: '7 residencias',
    lead: 'Personas creadoras que habitaron y activaron Muimenta.',
    people: gl.residencies.people.map((person) => ({
      ...person,
      name: person.name === 'Sara e Anabel' ? 'Sara y Anabel' : person.name,
    })),
    hostKicker: '04 · Residencias',
    hostTitle: 'La figura de la anfitriona',
    hostBody:
      'Cada residente tiene una anfitriona: una vecina que le enseña, al menos una hora a la semana, las tareas de la casa y del campo.',
    hostFlow: 'Residentes ⇄ Vecinas. Doble flujo de aprendizaje.',
    hostCredit: 'Una figura creada por Lucía.',
    hostNote:
      'En el informe original esta página iba acompañada de un vídeo de la residencia. Aquí quedan las fotos de esa jornada.',
    tableTitle: 'Las anfitrionas',
    tableHead: ['Residencia', 'Anfitriona', 'Actividad', 'Lo que aprendió de Muimenta'],
    table: [
      ['Ana Solla', 'Anita', 'Desgranar maíz y hacer bica con la harina de su huerta', 'Construcción de memoria histórica'],
      ['Lourdes Oyanguren', 'Aún no existía la figura', 'Decorar el escaparate y montar el set de DJ y karaoke en las fiestas de la aldea', 'Pizzas caseras'],
      ['Situated Cinema', 'Teresa', 'Recoger patatas y vendimiar', 'Taller de cianotipia y cocina de momos'],
      ['Mmmojar', 'Marisol', 'Rescatar un gato, acompañarlo al veterinario y amontonar leña', 'Recetas y construcción comunitaria de conocimiento gastronómico'],
      ['Bárbara Valentín', 'Sin anfitriona', '—', 'Talleres de arte con lana'],
      ['Alba Casas', 'Marisa', 'La historia de Muimenta', 'Presentación de As Marondas'],
      ['Sara y Anabel', 'Victoria', 'Hacer chulas de calabaza', 'Taller de tecnología'],
    ],
  },
  neighbors: {
    kicker: '05 · El vecindario',
    title: 'En la vida de Muimenta',
    lifeTitle: 'En la vida de Muimenta',
    moments: [
      { label: 'San Xoán · 24.06', image: 'diapo22_02_San_Xoan_24.06.jpg' },
      { label: 'Sardinada · 27.06', image: 'diapo22_03_Sardinada_27.06.jpg' },
      { label: 'Churrascada en el centro social', image: 'diapo22_04_Churrascada_no_centro_social.jpg' },
      { label: 'Primera vez del vecindario en el centro social · 26.09', image: 'diapo22_05_Primeira_vez_da_vecinanza_no_centro_social.jpg' },
      { label: 'Samaín / Día de todos los santos', image: 'diapo22_06_na_vida_de_muimenta.jpg' },
      { label: 'Adornos de Navidad en la escuela · 02.12', image: 'diapo22_07_Adornos_de_Nadal_na_escola_02.12.jpg' },
      { label: 'Ruta y juegos con las vecinas · 05.12', image: 'diapo22_08_Ruta_e_xogos_coas_vecinas_05.12.jpg' },
      { label: 'Cena de fin de año · 06.12', image: 'diapo22_09_Cea_de_fin_de_ano_06.12.jpg' },
    ],
    feastTitle: 'Bom Xesús',
    feastBody: [
      'Me pidieron diseñar el cartel de las fiestas, y lo hice.',
      'El primer día de las fiestas fui DJ y llevé el karaoke.',
    ],
    feastCaption: 'Cartel del Bom Xesús',
    feastNote:
      'El informe incluía un vídeo del primer día de las fiestas. Aquí quedan las fotos del cartel, de la procesión y de la decoración de las casas.',
  },
  links: {
    kicker: '06 · Enlaces',
    title: 'Personas que vinieron a Muimenta',
    lead: 'A lo largo de la Fase Cero pasaron por la aldea arquitectos, músicos, educadoras, emprendedoras y otros profesionales.',
    people: [
      { name: 'Guille y Teresa', image: 'diapo24_01_IMG_9308.jpg' },
      { name: 'Eduardo Dipre', image: 'diapo24_02_Eduardo_Dipre.jpg' },
      { name: 'Adrián Riveiro', image: 'diapo24_03_Adrian_Riveiro.jpg' },
      { name: 'Glenn, arquitecto suizo', image: 'diapo24_04_Glenn_arquitecto_suizo.jpg' },
      { name: 'Javier Fernández Fuerte, arquitecto', image: 'diapo24_05_Javier_Fernandez_Fuerte_arquitecto.jpg' },
      { name: 'Juampi, músico', image: 'diapo24_06_Juampi_musico.jpg' },
      { name: 'Porta Azul y Mmmojar', image: 'diapo24_07_Porta_Azul_e_Mmmojar.jpg' },
      { name: 'Yolanda Castro, emprendedora', image: 'diapo24_08_persoas_que_vineron.jpg' },
      { name: 'Ola Caracola, Lía González y Mei', image: 'diapo24_09_Ola_Caracola_Lia_Gonzalez_e_Mei.jpg' },
      { name: 'Estudiantes', image: 'diapo24_10_Estudantes.jpg' },
      { name: 'Juan Lage y Giovanni Peixoto', image: 'diapo24_11_Juan_Lage_e_Giovanni_Peixoto.jpg' },
      { name: 'Fundación RIA viene a filmar', image: 'diapo24_12_Fundacion_RIA_ven_filmar.jpg' },
      { name: 'Alva Alejandro, educadora social', image: 'diapo24_13_Alva_Alejandro_educadora_social.jpg' },
      { name: 'Presentación de huertas, Adrián', image: 'diapo24_14_Presentacion_de_hortas_Adrian.jpg' },
      { name: 'Eva (Polo de O Carballiño) y Bárbara Fiando o Fío', image: 'diapo24_15_Eva_Polo_do_Carballino_e_Barbara_Fiando.jpg' },
      { name: 'Mel. alegriadeestaraqui. Yoga', image: 'diapo24_16_IMG_5484.jpg' },
    ],
    coworkTitle: 'Uso del coworking',
    coworkBody:
      'Profesionales de otros programas usaron el coworking para trabajar desde la aldea. También pasaron por Muimenta la Cooperativa Actua SCCL y Gerard Guillem Gimenez, concejal de Educación, Juventud e Infancia del Ayuntamiento de El Palau d’Anglesola.',
  },
  press: {
    ...gl.press,
    kicker: '07 · Visibilidad',
    earlyTitle: 'En la prensa · junio–septiembre',
    lateTitle: 'En la prensa · septiembre–diciembre',
    earlyAlso:
      'También: Xunta de Galicia (21.06, 07.07, 06.09) · La Voz de Galicia (07.09): «Dos creadoras inician una residencia artística en el coliving rural de Carballeda de Avia»',
    lateAlso:
      'También: Xunta de Galicia (09.12): «Rueda anuncia un plan pionero de colivings con una inversión de 9 M€ hasta 2031…»',
    tvNote:
      'El reportaje de la TVG formaba parte del informe en vídeo. Aquí queda el titular y el recorte de prensa de ese periodo.',
  },
  care: {
    kicker: '08 · Gestiones',
    title: 'Cuidar el espacio',
    lead: 'Para que las residencias y los encuentros fueran posibles:',
    tasks: [
      'Bombonas de gas para el horno de la cocina comunitaria',
      'Listado centralizado de equipamiento para el Concello',
      'Seguimiento de la wifi y de la reparación de la habitación',
    ],
  },
  design: {
    kicker: '09 · Diseño y redes',
    title: 'Una identidad para Muimenta Viva',
    body: [
      'Partió de la propuesta de Edo. Añadí el amarillo, el logo de iniciales y mejoré la legibilidad.',
      'Señalética propia para los encuentros hasta que llegaron las señales oficiales.',
    ],
    socialTitle: '@muimenta.viva',
    socialNote: 'Datos públicos del perfil a 17.12.2026',
    social: [
      { value: '2.107', label: 'seguidores' },
      { value: '87', label: 'publicaciones' },
      { value: '7.400', label: 'visitas al perfil · alcance junio–diciembre' },
      { value: '0 → 2.100', label: 'crecimiento de seguidores' },
    ],
  },
  visibility: {
    kicker: '10 · Visibilidad',
    title: 'Lo que surgió gracias a la visibilidad',
    body: 'Gracias a la visibilidad de Muimenta Viva llegaron propuestas que nadie tenía previstas. Carlos Saburido trajo su exposición al Centro Social, y Mouchi, la marca gallega de ropa infantil que Alex fundó en Pontevedra, eligió este espacio para fotografiar su colección de invierno. Son dos muestras de que, cuando se cuenta lo que pasa en Muimenta, la gente quiere venir y formar parte.',
    items: [
      {
        title: 'Exposición de Carlos Saburido',
        note: 'En el informe original esta pieza iba en vídeo. La exposición llegó al Centro Social gracias a la visibilidad del proyecto.',
      },
      {
        title: 'Mouchi eligió el centro social para fotografiar su colección de invierno · 17.10',
        note: 'La sesión de fotos también estaba recogida en vídeo en el informe. Queda aquí el hecho y la fecha.',
      },
    ],
  },
  returns: {
    kicker: '11 · Retorno',
    title: 'Un modelo con retorno',
    lead: 'Todas las personas que participaron cobraron por su trabajo: inversión con retorno, no precariedad.',
    cards: [
      { title: 'Comercio local', body: 'Arela' },
      {
        title: 'Inclusión',
        body: 'EVD Galicia en la comida con los socios de honor de la Fundación RIA. EVD Galicia es un centro de referencia en Crecente en mujer y discapacidad, por su alto impacto en la creación de empleo en la zona.',
        image: 'diapo32_03_EVD_Galicia_no_xantar_cos_socios_de_honra_da_Funda.jpg',
      },
      { title: 'Emprendimiento', body: 'Mmmojar', image: 'diapo32_04_Mmmojar.jpg' },
      { title: 'Proximidad', body: 'Gastrobar de Ribadavia', image: 'diapo32_05_1793183325057.jpg' },
    ],
  },
  impact: {
    kicker: '12 · Impacto',
    title: 'La metodología y su impacto',
    items: [
      { name: 'Lucien', body: 'Firmó un alquiler de un año para vivir en Muimenta.' },
      {
        name: 'Alba Ermida',
        body: 'A raíz de la masterclass que difundí, Alba tiene ahora un nuevo grupo de yoga cada martes en el centro social, y eso supone una nueva fuente de ingresos.',
        image: 'diapo33_03_Alba.jpg',
      },
      {
        name: 'Marina (CEO)',
        body: 'Envió un mensaje sobre su experiencia de Muimenta en los eventos del CEO y de ActivaVerde.',
        image: 'diapo33_04_Marina_CEO.jpg',
      },
      {
        name: 'Elena',
        body: 'En prácticas, decidió hacer su TFG sobre el trabajo comunitario.',
        image: 'diapo33_06_Elena.jpg',
      },
    ],
  },
  close: {
    title: 'Gracias',
    body: 'al vecindario de Muimenta, a las residentes y a todas las personas que vinieron.',
    partners:
      'Emprego Galicia (Xunta de Galicia) · Fundación RIA · Concello de Carballeda de Avia · Sende · Anceu Coliving',
    credit: 'Informe elaborado por Lucía Fernández Abuchdid · A Rede',
  },
};

const eventEs: Record<string, { title: string; lines: string[] }> = {
  'Un domingo en Muimenta': {
    title: 'Un domingo en Muimenta',
    lines: ['Primer encuentro abierto de la Fase Cero.', 'Cantidad de personas: 70', 'Catering: Mmmojar'],
  },
  'MuiGastroMenta: empanadillas argentinas': {
    title: 'MuiGastroMenta: empanadillas argentinas',
    lines: ['Cocina compartida en el centro social.', 'Cantidad de personas: 30'],
  },
  'Fundación RIA': {
    title: 'Fundación RIA',
    lines: ['Jornada con la Fundación RIA en Muimenta.', 'Cantidad de personas: 30'],
  },
  Ultreia: {
    title: 'Ultreia',
    lines: ['Consejo asesor de Ultreia Galicia en Muimenta.', 'Cantidad de personas: 30'],
  },
  'Inauguración do Centro Social': {
    title: 'Inauguración del Centro Social',
    lines: [
      'Inauguración del centro social con el vicepresidente de la Xunta.',
      'Música en directo: Sara Casas',
      'Cantidad de personas: 20',
    ],
  },
  'Encontro veciñal': {
    title: 'Encuentro vecinal',
    lines: [
      'Presentación de Ana Solla al vecindario. En el encuentro vecinal, junto con los arquitectos en prácticas, propusimos poner un banco junto a la poza. El vecindario dijo que no y finalmente no se hizo. Ese fue el primer voto de confianza que le dieron al proyecto.',
      'Cantidad de personas: 20',
    ],
  },
  'Concurso de Tortilla e poesía': {
    title: 'Concurso de Tortilla y poesía',
    lines: [
      'Versos de Area vino desde Ponteareas para conocer Muimenta. Celebramos un concurso de tortillas y, por primera vez, las vecinas cocinaron en un evento del programa. El primer premio fueron dos bonos del Balneario de Mondariz, donados por su Consejo.',
      'Cantidad de personas: 25',
    ],
  },
  'MuiGastroMenta Pizzas e eclipse': {
    title: 'MuiGastroMenta Pizzas y eclipse',
    lines: [
      'Lourdes Oyanguren hizo pizzas para compartir el día del eclipse, a raíz de la visita de Julio, de As Palliñas, un bosque de creación artística a 30 minutos de la aldea. También participaron vecinos que viven fuera, en Pamplona y Navarra, y pudieron visitar el centro social.',
    ],
  },
  'Visita de Finsa': {
    title: 'Visita de Finsa',
    lines: ['Visita de Finsa a Muimenta.', 'Cantidad de personas: 15'],
  },
  'Polbo veciñal': {
    title: 'Pulpo vecinal',
    lines: ['Encuentro vecinal alrededor del pulpo.', 'Cantidad de personas: 40'],
  },
  '«Mulleres que contan»': {
    title: '«Mulleres que contan»',
    lines: ['Proyección del documental al aire libre.', 'Cantidad de personas: 20'],
  },
  'Socios de honra da Fundación RIA': {
    title: 'Socios de honor de la Fundación RIA',
    lines: ['Visita y comida con los socios de honor de la Fundación RIA.'],
  },
  'Sementes, luz e dumplings': {
    title: 'Semillas, luz y dumplings',
    lines: [
      'Encuentro abierto sobre las semillas y sus historias. Taller de fotografía sin cámara, con lumen y antotipia con cúrcuma, y cada persona trajo la planta que nunca faltaría en su jardín. Para terminar, en un MuigastroMenta compartimos platos caseros y cocinamos dumplings juntas.',
      'Cantidad de personas: 25',
    ],
  },
  'Conecta Ourense': {
    title: 'Conecta Ourense',
    lines: ['Encuentro con CEO y AJE en Muimenta.', 'Catering: Mmmojar', 'Cantidad de personas: 50'],
  },
  'Mmmojar: laboratorio de receitas': {
    title: 'Mmmojar: laboratorio de recetas',
    lines: ['Laboratorio de recetas con la residencia Mmmojar, abierto al vecindario.', 'Cantidad de personas: 20'],
  },
  'Xuntanza Fixar': {
    title: 'Xuntanza Fixar',
    lines: ['Encuentro del programa Fixar en Muimenta.', 'Cantidad de personas: 70'],
  },
  'Chocolatada con Mmmojar': {
    title: 'Chocolatada con Mmmojar',
    lines: ['Chocolatada con la residencia Mmmojar, abierta al vecindario.', 'Cantidad de personas: 25'],
  },
  'De Vella a Bella Fest': {
    title: 'De Vella a Bella Fest',
    lines: [
      'Fiesta alrededor de las historias de vida recogidas por Ana Solla (#DeVellaBella).',
      'Concierto: Lucien',
      'Cantidad de personas: 30',
    ],
  },
  'Fío a fío: un cadro de lá entre todas': {
    title: 'Fío a fío: un cuadro de lana entre todas',
    lines: ['Taller de lana con Bárbara Valentín y las vecinas.', 'Cantidad de personas: 10'],
  },
  Ioga: {
    title: 'Yoga',
    lines: [
      'Primera sesión de yoga con Alba Ermida en el centro social, con aforo completo.',
      'Cantidad de personas: 10',
    ],
  },
  'Polo de emprendemento': {
    title: 'Polo de emprendimiento',
    lines: ['Visita del Polo de emprendimiento.', 'Cantidad de personas: 35'],
  },
  MUIgastroMENTA: {
    title: 'MUIgastroMENTA',
    lines: [
      'Alba Casas, As Marondas y las vecinas en la cocina comunitaria. Una merienda para traer tu don culinario, compartir con @asmarondas y escuchar a @alb.casas: “Ritos e contraculturas rurais”.',
      'Cantidad de personas: 15',
    ],
  },
  ActivaVerde: {
    title: 'ActivaVerde',
    lines: [
      'El 19 de noviembre el Centro Social de Muimenta acogió la jornada de presentación de ActivaVerde, un proyecto sobre adaptación climática y bioeconomía agroforestal.',
    ],
  },
  Churrascada: {
    title: 'Churrascada',
    lines: [
      'El vecindario se organizó y preparamos entre todas una churrascada colectiva.',
      'Cantidad de personas: 50',
    ],
  },
  'Obradoiro de nadal': {
    title: 'Taller de Navidad',
    lines: [
      'Compartimos una comida con emprendedoras y artistas de la zona e hicimos un taller de adornos de Navidad con Bárbara Valentín y las vecinas.',
      'Cantidad de personas: 15',
    ],
  },
  MuiTecnoMenta: {
    title: 'MuiTecnoMenta',
    lines: ['Sara y Anabel: taller para aprender a usar el móvil.', 'Cantidad de personas: 5'],
  },
};

function translateEvent(item: MuimentaEvent): MuimentaEvent {
  const translated = eventEs[item.title];
  if (!translated) return item;
  return { ...item, title: translated.title, lines: translated.lines };
}

export function getMuimenta(lang: Lang): MuimentaCopy {
  if (lang !== 'es') return gl;
  return {
    ...es,
    encounters: {
      ...es.encounters,
      items: gl.encounters.items.map((item) => translateEvent(item)),
    },
  };
}
