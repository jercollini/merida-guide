import type { Place } from '../types'

// Coordinates and photos from es.wikipedia; addresses from consorciomerida.org
// and tourism guides. The joint ticket (entrada conjunta) covers theatre and
// amphitheatre, circus, Alcazaba, Casa del Mitreo and the Santa Eulalia crypt.
export const places: Place[] = [
  {
    id: 'teatro',
    name: 'Teatro Romano',
    category: 'Monumento',
    description:
      'El símbolo de Mérida: un teatro de época de Augusto con su fachada escénica de columnas casi intacta. Patrimonio de la Humanidad y, en verano, escenario del Festival de Teatro Clásico.',
    address: 'Plaza Margarita Xirgu, s/n',
    lat: 38.9154,
    lng: -6.3387,
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Ancient_Roman_theatre_in_M%C3%A9rida_2023.jpg/960px-Ancient_Roman_theatre_in_M%C3%A9rida_2023.jpg',
    tip: 'Id a primera hora, antes que los grupos. Comprad la entrada conjunta: incluye casi todos los recintos y se amortiza enseguida.',
  },
  {
    id: 'anfiteatro',
    name: 'Anfiteatro Romano',
    category: 'Monumento',
    description:
      'Junto al teatro y en el mismo recinto: aquí luchaban los gladiadores y las fieras ante miles de espectadores. Se entra por los vomitorios, como el público romano.',
    address: 'Plaza Margarita Xirgu, s/n (mismo recinto que el teatro)',
    lat: 38.9162,
    lng: -6.3377,
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/VR_Merida_02-Amphitheatre.jpg/960px-VR_Merida_02-Amphitheatre.jpg',
  },
  {
    id: 'mnar',
    name: 'Museo Nacional de Arte Romano',
    category: 'Museo',
    description:
      'Un edificio de ladrillo de Rafael Moneo, inspirado en los arcos romanos, con mosaicos, estatuas y objetos de la ciudad antigua. Ayuda mucho a entender las ruinas.',
    address: 'Calle José Ramón Mélida, 2',
    lat: 38.9173,
    lng: -6.3399,
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/MNAR_%28M%C3%A9rida%29_Exterior_01.jpg/960px-MNAR_%28M%C3%A9rida%29_Exterior_01.jpg',
    tip: 'No entra en la entrada conjunta. Cierra los lunes y los domingos por la tarde.',
  },
  {
    id: 'circo',
    name: 'Circo Romano',
    category: 'Monumento',
    description:
      'Uno de los circos romanos mejor conservados: una pista de más de 400 metros donde corrían las cuadrigas. Su centro de interpretación lo explica muy bien.',
    address: 'Avenida de Juan Carlos I, s/n',
    lat: 38.9198,
    lng: -6.3323,
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/VR_Merida_03-Circo_Romano.jpg/960px-VR_Merida_03-Circo_Romano.jpg',
    tip: 'Hay poca sombra: mejor a última hora de la tarde si hace calor.',
  },
  {
    id: 'santa-eulalia',
    name: 'Basílica de Santa Eulalia',
    category: 'Iglesia',
    description:
      'La iglesia de la patrona de Mérida, levantada sobre su tumba. Bajo ella, una cripta con restos romanos, paleocristianos y visigodos.',
    address: 'Avenida de Extremadura, junto a la Rambla de Santa Eulalia',
    lat: 38.9206,
    lng: -6.3422,
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Bas%C3%ADlica_de_Santa_Eulalia_edited.jpg/960px-Bas%C3%ADlica_de_Santa_Eulalia_edited.jpg',
    tip: 'La cripta (el yacimiento) entra en la entrada conjunta.',
  },
  {
    id: 'templo-diana',
    name: 'Templo de Diana',
    category: 'Monumento',
    description:
      'Un templo romano en pleno centro, rodeado de casas y calles comerciales. Sus columnas de granito sobrevivieron porque se usó como palacio en el siglo XVI.',
    address: 'Calle Romero Leal, 17',
    lat: 38.9164,
    lng: -6.3442,
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Temple_of_Diana_in_M%C3%A9rida.jpg/960px-Temple_of_Diana_in_M%C3%A9rida.jpg',
    tip: 'Se ve desde la calle, sin entrada. Es precioso iluminado por la noche.',
  },
  {
    id: 'arco-trajano',
    name: 'Arco de Trajano',
    category: 'Monumento',
    description:
      'Un arco de granito de casi 15 metros de altura que cruza una calle del centro. Era la puerta de un recinto sagrado de la ciudad romana.',
    address: 'Calle Trajano',
    lat: 38.9176,
    lng: -6.3464,
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Merida_Arco_de_Trajano.JPG/960px-Merida_Arco_de_Trajano.JPG',
    tip: 'Se ve gratis, a dos calles del Templo de Diana.',
  },
  {
    id: 'casa-mitreo',
    name: 'Casa del Mitreo y Columbarios',
    category: 'Yacimiento',
    description:
      'Una gran casa romana con mosaicos, entre ellos el Mosaico Cosmológico, y a pocos pasos los Columbarios, dos tumbas familiares con un recorrido sobre los ritos funerarios.',
    address: 'Calle Oviedo, s/n',
    lat: 38.9112,
    lng: -6.3412,
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/MERIDA_%286412480387%29.jpg/960px-MERIDA_%286412480387%29.jpg',
    tip: 'Está junto a la plaza de toros, algo apartada: id a primera hora y seguid desde aquí hacia el río.',
  },
  {
    id: 'alcazaba',
    name: 'Alcazaba',
    category: 'Fortaleza',
    description:
      'Fortaleza árabe del siglo IX junto al puente romano, la más antigua de su tipo en la Península. Lo más curioso es su aljibe, al que se baja por unas escaleras.',
    address: 'Plaza del Rastro, s/n',
    lat: 38.9144,
    lng: -6.3467,
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Alcazaba_de_Merida_Spain.jpg/960px-Alcazaba_de_Merida_Spain.jpg',
    tip: 'Desde la muralla hay buenas vistas del puente y del río.',
  },
  {
    id: 'puente-romano',
    name: 'Puente Romano',
    category: 'Monumento',
    description:
      'Uno de los puentes más largos que construyeron los romanos, con decenas de arcos sobre el Guadiana. Hoy es peatonal.',
    address: 'Sobre el río Guadiana, junto a la Alcazaba',
    lat: 38.9131,
    lng: -6.3508,
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Roman_Bridge_of_M%C3%A9rida_2023.jpg/960px-Roman_Bridge_of_M%C3%A9rida_2023.jpg',
    tip: 'Cruzadlo entero y volved por la orilla: desde el otro lado se ve la mejor foto de la ciudad.',
  },
  {
    id: 'acueducto',
    name: 'Acueducto de los Milagros',
    category: 'Monumento',
    description:
      'Los arcos de granito y ladrillo que traían el agua a la ciudad desde el embalse de Proserpina, a unos cinco kilómetros. Imponentes sobre el valle del Albarregas.',
    address: 'Junto al río Albarregas, cerca de la estación de tren',
    lat: 38.9244,
    lng: -6.3481,
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/El_acueducto_de_Los_Milagros.jpg/960px-El_acueducto_de_Los_Milagros.jpg',
    tip: 'Al aire libre y sin entrada. El atardecer es el mejor momento; suele haber cigüeñas en lo alto de los pilares.',
  },
]
