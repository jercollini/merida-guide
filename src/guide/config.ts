import type { GuideConfig } from '../types'
import { places } from './places'

export const guide: GuideConfig = {
  design: 'revista',
  brand: 'Viajes J.R. Collini',
  city: 'Mérida',
  country: 'España',
  days: 2,
  repo: 'merida-guide',
  tagline: 'La Roma de Hispania, a pie y sin prisas.',
  heroImage: places.find((p) => p.id === 'teatro')!.image,
  coords: { lat: 38.9161, lng: -6.3437 },
  timezone: 'Europe/Madrid',
  mapZoom: 15,
  language: 'español',
  intro: {
    itinerary:
      'Dos días agrupados por zonas: el gran conjunto del teatro y el museo el primero, el río y el acueducto el segundo. Ojo: los lunes cierran los monumentos y el museo.',
    places:
      'Lo imprescindible de la antigua Augusta Emerita. Una entrada conjunta da acceso a casi todos los recintos; el museo va aparte. Toca «Cómo llegar» para abrir la ruta en el mapa.',
    food:
      'Cocina extremeña de dehesa y de pastores: jamón, queso, migas y cordero. Platos contundentes para recuperar fuerzas entre ruina y ruina.',
    transport: 'Mérida es pequeña y llana: casi todo se hace andando.',
    phrases:
      'Aquí se habla español. Os dejamos las palabras que veréis en los carteles de las ruinas y alguna de la tierra.',
    emergency: 'Teléfonos importantes. Toca «Llamar» para marcar directamente.',
  },
}
