import type { ItineraryDay } from '../types'

// Grouped by area: east side (theatre, museum, circus) on day 1, river and
// south side on day 2. Monuments and the museum close on Mondays.
export const itinerary: ItineraryDay[] = [
  {
    day: 1,
    title: 'El teatro y la Mérida de los espectáculos',
    summary: 'El gran conjunto romano, el museo que lo explica y el circo de las carreras de cuadrigas.',
    stops: [
      { time: 'Mañana', text: 'Empezad a primera hora en el Teatro, con la entrada conjunta. Es lo más impresionante de la ciudad.', placeId: 'teatro' },
      { time: 'Mañana', text: 'En el mismo recinto, el Anfiteatro de los gladiadores.', placeId: 'anfiteatro' },
      { time: 'Mediodía', text: 'Cruzad la calle al Museo Nacional de Arte Romano: mosaicos, estatuas y la mejor explicación de lo que acabáis de ver.', placeId: 'mnar' },
      { time: 'Tarde', text: 'Después de comer, paseo hasta el Circo Romano, donde corrían las cuadrigas.', placeId: 'circo' },
      { time: 'Tarde', text: 'Vuelta hacia el centro pasando por la Basílica de Santa Eulalia y su cripta.', placeId: 'santa-eulalia' },
      { time: 'Noche', text: 'Templo de Diana iluminado y cena de tapas por la Plaza de España y sus calles.', placeId: 'templo-diana' },
    ],
  },
  {
    day: 2,
    title: 'El río, la Alcazaba y el acueducto',
    summary: 'De la casa romana al Guadiana, y el atardecer en los arcos de los Milagros.',
    stops: [
      { time: 'Mañana', text: 'Casa del Mitreo y los Columbarios: mosaicos de una casa romana y las tumbas de al lado.', placeId: 'casa-mitreo' },
      { time: 'Mañana', text: 'Alcazaba árabe, con su aljibe, y paseo por el Puente Romano sobre el Guadiana.', placeId: 'puente-romano' },
      { time: 'Mediodía', text: 'Comida por la Plaza de España: migas, caldereta o una tabla de jamón y Torta del Casar.' },
      { time: 'Tarde', text: 'Arco de Trajano y, al caer la tarde, el Acueducto de los Milagros, con un paseo por el parque del río Albarregas.', placeId: 'acueducto' },
    ],
  },
]
