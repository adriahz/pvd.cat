import {
  BatteryCharging,
  Cable,
  ClipboardCheck,
  Factory,
  Home,
  Sun,
  ThermometerSun,
  Trees,
} from 'lucide-react';

export const contact = {
  tel: '972 604 330',
  phone: 'tel:+34972604330',
  email: 'info@pvd.cat',
  address: 'Ctra. de Barcelona, 51 · 17500 Ripoll (Girona)',
  company: 'Provide.app-Industria Connect 2019, SLU',
};

export const services = [
  {
    slug: 'fotovoltaica',
    name: 'Fotovoltaica residencial',
    icon: Sun,
    summary: 'Plaques solars per a cases, masies i comunitats de veïns.',
    intro:
      'Quantes plaques et convenen? Mirem a quines hores gastes electricitat i quina part del consum podràs cobrir directament amb el sol.',
    steps: [
      [
        'Consum i coberta',
        'Estudiem la corba de consum, les ombres i l’orientació de cada vessant. Reservem espai per accedir als mòduls i fer-ne el manteniment.',
      ],
      [
        'Disseny i muntatge',
        'Comparem la producció prevista amb la demanda de casa teva. Triem els mòduls, l’inversor i les proteccions i instal·lem el conjunt.',
      ],
      [
        'Posada en marxa',
        'Comprovem la producció, tramitem la legalització i t’ensenyem a llegir a l’aplicació què consumeixes, què produeixes i què aboques a la xarxa.',
      ],
    ],
    ask: 'Envia’ns una factura recent i una foto de la teulada. Si teniu previst instal·lar aerotèrmia o carregar un cotxe, explica’ns-ho també.',
    project: 5,
  },
  {
    slug: 'fotovoltaica-industrial',
    name: 'Fotovoltaica industrial',
    icon: Factory,
    summary: 'Autoconsum per a empreses, naus i equipaments municipals.',
    intro:
      'Ajustem la potència als horaris de l’activitat. Una coberta gran pot admetre més plaques de les que el negoci aprofitarà durant la jornada.',
    steps: [
      [
        'Perfil de càrrega',
        'Creuem les lectures horàries amb la producció solar prevista. Tenim en compte torns, caps de setmana i aturades de temporada.',
      ],
      [
        'Connexió i execució',
        'Definim la distribució dels mòduls, el punt de connexió i les condicions d’injecció. Planifiquem els treballs amb l’equip de planta.',
      ],
      [
        'Seguiment',
        'Verifiquem les mesures i la regulació dels inversors. Deixem la monitorització en servei per detectar desviacions de producció.',
      ],
    ],
    ask: 'Indica’ns el municipi, l’horari de treball i el consum anual. Si disposes de la corba de càrrega, la podem estudiar amb més detall.',
    project: 1,
  },
  {
    slug: 'aerotermia',
    name: 'Aerotèrmia',
    icon: ThermometerSun,
    summary: 'Calefacció i aigua calenta amb bomba de calor.',
    intro:
      'Abans de canviar la caldera, comprovem quanta calor perd l’habitatge i a quina temperatura han de treballar els radiadors els dies més freds.',
    steps: [
      [
        'Demanda tèrmica',
        'Valorem el clima del municipi, l’aïllament, les estances que s’utilitzen i el consum de combustible dels darrers hiverns.',
      ],
      [
        'Radiadors o terra radiant',
        'Revisem la potència dels emissors, els cabals i la temperatura d’impulsió. Així podem valorar què es pot conservar i què cal adaptar.',
      ],
      [
        'Instal·lació i regulació',
        'Dimensionem la bomba de calor i l’acumulació d’aigua calenta. Ajustem la corba de calefacció i els horaris segons l’ús de la casa.',
      ],
    ],
    ask: 'Explica’ns com escalfes ara la casa, quants metres quadrats utilitzes i quant gas, gasoil o llenya consumeixes a l’any.',
  },
  {
    slug: 'bateries',
    name: 'Bateries',
    icon: BatteryCharging,
    summary: 'Emmagatzematge d’excedents i alimentació de reserva.',
    intro:
      'Guardar energia per al vespre i mantenir el subministrament durant una apagada són dues necessitats diferents. Dissenyem el sistema segons el que vols cobrir.',
    steps: [
      [
        'Excedent disponible',
        'Comparem l’energia que aboques a la xarxa amb la que compres quan es fa fosc, tant a l’estiu com a l’hivern.',
      ],
      [
        'Capacitat i potència',
        'Calculem quants kWh et convé guardar i quants kW necessiten els aparells que poden funcionar alhora. Comprovem la compatibilitat amb l’inversor.',
      ],
      [
        'Reserva en cas de tall',
        'Si vols tenir servei durant una apagada, definim els circuits prioritaris i provem la commutació amb la instal·lació en funcionament.',
      ],
    ],
    ask: 'Envia’ns el model de l’inversor i una captura de la producció i el consum. Indica si necessites alimentació de reserva.',
    project: 4,
  },
  {
    slug: 'installacions-aillades',
    name: 'Instal·lacions aïllades',
    icon: Trees,
    summary: 'Electricitat per a finques i habitatges sense connexió a la xarxa.',
    intro:
      'En una masia aïllada, la setmana amb menys sol pot condicionar tot el disseny. Partim dels consums que s’han de poder mantenir cada dia.',
    steps: [
      [
        'Usos de la finca',
        'Distingim l’ús de cap de setmana de l’habitatge habitual. Identifiquem els consums continus i les arrencades de motors i bombes.',
      ],
      [
        'Autonomia',
        'Estudiem la producció d’hivern, les ombres del relleu i els dies de reserva. Dimensionem els panells, els inversors i les bateries en conjunt.',
      ],
      [
        'Suport i control',
        'Valorem la integració d’un grup electrogen i configurem els avisos de bateria baixa. Si hi ha connexió a internet, activem el seguiment remot.',
      ],
    ],
    ask: 'Indica’ns on és la finca, quan hi viviu i quins equips hi ha connectats. Una llista amb les hores d’ús ja ens ajuda a començar.',
    project: 2,
  },
  {
    slug: 'mobilitat-electrica',
    name: 'Mobilitat elèctrica',
    icon: Cable,
    summary: 'Punts de recàrrega amb control de potència i aprofitament solar.',
    intro:
      'Adaptem la càrrega del vehicle a la potència disponible a casa o a l’empresa i a les hores que el vehicle passa aparcat.',
    steps: [
      [
        'Recorregut del cable',
        'Revisem el quadre, el comptador i la distància fins a la plaça. En aparcaments compartits, estudiem el pas per les zones comunes.',
      ],
      [
        'Gestió de potència',
        'Valorem la regulació dinàmica perquè el carregador s’adapti al consum de la resta de la instal·lació. Si tens plaques, estudiem la càrrega amb excedents.',
      ],
      [
        'Proves de càrrega',
        'Muntem el punt i les proteccions, comprovem el funcionament amb el vehicle i deixem configurats els horaris de recàrrega.',
      ],
    ],
    ask: 'Digues quin vehicle tens, on aparques, quina potència tens contractada i a quina distància hi ha el comptador.',
  },
  {
    slug: 'enginyeria',
    name: 'Enginyeria i legalització',
    icon: ClipboardCheck,
    summary: 'Projectes elèctrics, documentació tècnica i tràmits de posada en servei.',
    intro:
      'Treballem des de l’estudi inicial fins a la posada en servei, tant en instal·lacions noves com en ampliacions d’instal·lacions existents.',
    steps: [
      [
        'Estudi de viabilitat',
        'Revisem les dades de partida, visitem l’emplaçament quan cal i comparem les alternatives tècniques i econòmiques.',
      ],
      [
        'Projecte i direcció',
        'Preparem els càlculs, els esquemes, els plànols i els amidaments. Coordinem l’execució i documentem els canvis d’obra.',
      ],
      [
        'Tramitació',
        'Identifiquem la documentació i els registres que corresponen a l’actuació i fem el seguiment dels tràmits amb l’administració i la distribuïdora.',
      ],
    ],
    ask: 'Explica’ns què vols instal·lar o ampliar i en quina fase et trobes. Si ja disposes de plànols o esquemes, els revisarem.',
    project: 7,
  },
  {
    slug: 'certificats-energetics-cae',
    name: 'Certificats energètics i CAE',
    icon: Home,
    summary: 'Certificació d’edificis i estudi de l’estalvi energètic de les obres.',
    intro:
      'El certificat d’eficiència energètica (CEE) qualifica l’edifici. Un certificat d’estalvi energètic (CAE) acredita estalvi d’energia final associat a una actuació concreta.',
    steps: [
      [
        'Abans de l’obra',
        'Revisem l’estat inicial i les dades que cal conservar. Si tens previst substituir finestres o una caldera, és un bon moment per consultar-nos.',
      ],
      [
        'Certificació de l’edifici',
        'Recollim les característiques de l’envolupant i les instal·lacions, fem el càlcul energètic i gestionem el registre del certificat.',
      ],
      [
        'Valoració de l’estalvi',
        'Estudiem si l’actuació encaixa en el sistema de CAE i quines evidències cal aportar. L’estimació inicial queda subjecta a la verificació de l’expedient.',
      ],
    ],
    ask: 'Indica si les obres estan previstes o ja s’han fet. Si tens el certificat anterior, ens servirà per començar.',
  },
];

export const projects = [
  {
    id: 1,
    slug: 'pavello-mieres',
    name: 'Pavelló municipal',
    town: 'Mieres',
    region: 'Garrotxa',
    category: 'Equipaments',
    power: '177 kWp',
    spec: '120 kW nominals',
    extra: '100 kW d’injecció màxima',
    alt: 'Vista aèria de les fileres de plaques sobre la coberta vermella del pavelló de Mieres',
    text: 'La coberta del pavelló acull una instal·lació fotovoltaica per a la comunitat energètica de Mieres. El camp solar suma 177 kWp i els inversors tenen una potència nominal conjunta de 120 kW.',
    detail:
      'El sistema mesura el flux d’energia al punt de connexió i regula la producció per limitar a 100 kW la potència que s’injecta a la xarxa. La fotografia correspon a una fase anterior de l’obra.',
    service: 'fotovoltaica-industrial',
  },
  {
    id: 2,
    slug: 'masia-ripoll',
    name: 'Masia aïllada',
    town: 'Ripoll',
    region: 'Ripollès',
    category: 'Aïllades',
    power: '8 kW',
    spec: '30 kWh de bateria',
    extra: '22 mòduls',
    alt: 'Mòduls sobre una teulada de teula amb la vall de Ripoll al fons',
    text: 'Aquesta masia funciona sense connexió a la xarxa. Els 22 mòduls fotovoltaics produeixen electricitat durant el dia i carreguen les bateries per cobrir les hores sense sol.',
    detail:
      'El sistema combina 8 kW de potència amb 30 kWh d’emmagatzematge. L’autonomia disponible depèn dels aparells que es fan servir i de la producció dels dies anteriors.',
    service: 'installacions-aillades',
  },
  {
    id: 7,
    slug: 'fusteria-ripoll',
    name: 'Fusteria i habitatge',
    town: 'Ripoll',
    region: 'Ripollès',
    category: 'Industrial',
    power: '10 kW',
    spec: '23 mòduls',
    extra: 'Autoconsum',
    alt: 'Panells solars a la coberta de pissarra d’una fusteria i un habitatge a Ripoll',
    text: 'Una instal·lació d’autoconsum fotovoltaic en una finca que combina l’activitat d’una fusteria amb l’ús residencial.',
    detail:
      'Els 23 mòduls s’han distribuït sobre la coberta de pissarra, respectant els diferents vessants i les obertures de la teulada.',
    service: 'fotovoltaica-industrial',
  },
  {
    id: 5,
    slug: 'masia-ogassa',
    name: 'Masia de muntanya',
    town: 'Ogassa',
    region: 'Ripollès',
    category: 'Residencial',
    power: '4 kW',
    spec: '12 mòduls',
    extra: 'Autoconsum',
    alt: 'Plaques negres sobre la coberta del porxo d’una masia de pedra a Ogassa',
    text: 'A Ogassa vam aprofitar la teulada del porxo per generar electricitat per a l’habitatge. La instal·lació consta de 12 mòduls i té una potència nominal de 4 kW.',
    detail:
      'La disposició dels panells segueix el pendent de la teulada i deixa lliure la coberta principal de la masia.',
    service: 'fotovoltaica',
  },
  {
    id: 3,
    slug: 'masia-llaes',
    name: 'Masia de Llaés',
    town: 'Llaés',
    region: 'Ripollès',
    category: 'Residencial',
    power: '6 kW',
    spec: '12 mòduls',
    extra: 'Estructura a terra',
    alt: 'Camp de panells solars en una estructura a terra al costat d’un prat de Llaés',
    text: 'En aquesta finca de Llaés, els mòduls fotovoltaics s’han instal·lat al terreny adjacent a la masia.',
    detail:
      'L’estructura permet orientar els 12 panells independentment de la teulada. La instal·lació d’autoconsum té 6 kW de potència nominal.',
    service: 'fotovoltaica',
  },
  {
    id: 4,
    slug: 'reserva-ripoll',
    name: 'Habitatge amb reserva',
    town: 'Ripoll',
    region: 'Ripollès',
    category: 'Residencial',
    power: '6 kW',
    spec: '15 mòduls',
    extra: 'Alimentació de reserva',
    alt: 'Vista vertical de la coberta amb plaques fotovoltaiques d’un habitatge a Ripoll',
    text: 'A més de generar energia per a l’autoconsum, la instal·lació incorpora un sistema de reserva per als talls de subministrament.',
    detail:
      'En cas d’apagada, el sistema pot alimentar els circuits previstos per funcionar sense xarxa, dins dels límits de potència i energia disponibles.',
    service: 'bateries',
  },
  {
    id: 6,
    slug: 'habitatge-montesquiu',
    name: 'Habitatge unifamiliar',
    town: 'Montesquiu',
    region: 'Osona',
    category: 'Residencial',
    power: '6 kW',
    spec: '12 mòduls',
    extra: 'Autoconsum',
    alt: 'Inversor i quadres de protecció de la instal·lació de Montesquiu',
    text: 'Instal·lació fotovoltaica residencial de 6 kW amb 12 mòduls solars a Montesquiu.',
    detail:
      'A la imatge es veu la part interior de la instal·lació, amb l’inversor, els quadres de protecció i les canalitzacions accessibles per a les revisions.',
    service: 'fotovoltaica',
  },
];
export type Project = (typeof projects)[number];
export type Service = (typeof services)[number];
export const projectPath = (p: Project) => '/projectes/' + p.slug + '/';
export const servicePath = (s: Service) => '/' + s.slug + '/';
