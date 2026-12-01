import type { Dish } from '../types'

// Extremaduran classics; no restaurant spots: none is famous enough for one dish.
export const dishes: Dish[] = [
  {
    id: 'migas',
    name: 'Migas extremeñas',
    nameEs: 'pan frito con ajo y torreznos',
    kind: 'Plato',
    description:
      'Pan del día anterior desmigado y frito con ajo, pimentón y aceite, con torreznos, chorizo y pimientos. Comida de pastores, contundente y sabrosa.',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Migas.PNG/960px-Migas.PNG',
    tip: 'Se toma como primer plato o como ración para compartir. A veces llevan uvas o un huevo frito encima.',
  },
  {
    id: 'caldereta',
    name: 'Caldereta de cordero',
    nameEs: 'guiso de cordero',
    kind: 'Plato',
    description:
      'Cordero guisado a fuego lento con pimiento, ajo, laurel y pimentón. Uno de los platos más representativos de la cocina extremeña.',
    tip: 'Es plato de cuchara y de comida, no de cena: pedidlo a mediodía.',
  },
  {
    id: 'torta-casar',
    name: 'Torta del Casar',
    nameEs: 'queso cremoso de oveja',
    kind: 'Para picar',
    description:
      'Queso de leche de oveja merina con Denominación de Origen, tan cremoso que se come a cucharadas. Se elabora en los llanos de Cáceres.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Torta_del_Casar.jpg',
    tip: 'Se sirve entera: se corta la tapa de arriba y se unta en pan o picos. Pedidla a temperatura ambiente.',
  },
  {
    id: 'jamon',
    name: 'Jamón ibérico de bellota',
    nameEs: 'Dehesa de Extremadura',
    kind: 'Para picar',
    description:
      'Extremadura es tierra de dehesas y de cerdo ibérico criado con bellota. El jamón con Denominación de Origen Dehesa de Extremadura es de los mejores de España.',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Jam%C3%B3n_bellota_Mu%C3%B1ana.jpeg/960px-Jam%C3%B3n_bellota_Mu%C3%B1ana.jpeg',
    tip: 'Pedid media ración para probarlo y acompañadlo de pan y un vino de la tierra.',
  },
  {
    id: 'zorongollo',
    name: 'Zorongollo',
    nameEs: 'ensalada de pimientos asados',
    kind: 'Plato',
    description:
      'Pimientos rojos asados y en tiras, con aceite de oliva, ajo y a veces cebolla y huevo duro. Fresco y sencillo, ideal en los meses de calor.',
    tip: 'Funciona muy bien de entrante para compartir antes de las migas o la caldereta.',
  },
  {
    id: 'perrunillas',
    name: 'Perrunillas',
    nameEs: 'galletas de manteca',
    kind: 'Dulce',
    description:
      'Pastas de manteca, harina y azúcar que se deshacen en la boca. El dulce extremeño más extendido, de pueblo y de toda la vida.',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Perrunillas-Salamanca.JPG/960px-Perrunillas-Salamanca.JPG',
    tip: 'Se venden por peso en pastelerías y panaderías: buen recuerdo para llevar a casa.',
  },
  {
    id: 'tecula',
    name: 'Técula mécula',
    nameEs: 'tarta de almendra y yema',
    kind: 'Dulce',
    description:
      'Pastel de almendra, yema de huevo y manteca de cerdo, típico de Olivenza, en la provincia de Badajoz, con influencia portuguesa.',
    tip: 'Es muy dulce: una porción pequeña con el café es suficiente.',
  },
  {
    id: 'vino',
    name: 'Vino Ribera del Guadiana',
    nameEs: 'vino de la tierra',
    kind: 'Bebida',
    description:
      'La Denominación de Origen de los vinos de Extremadura, con viñedos a lo largo del Guadiana. Tintos con cuerpo y blancos frescos.',
    tip: 'Pedid «un tinto de la tierra» en cualquier bar: suele ser de aquí.',
  },
]
