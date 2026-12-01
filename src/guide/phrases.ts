import type { PhraseGroup } from '../types'

// Mérida habla español: en lugar de traducir, explicamos las palabras de las
// ruinas y alguna de la tierra. "local" es la palabra, "es" su significado y
// "pron" una nota de uso.
export const phraseGroups: PhraseGroup[] = [
  {
    group: 'Para entender las ruinas',
    items: [
      { es: 'El nombre romano de Mérida', local: 'Augusta Emerita', pron: 'Fundada en el 25 a. C. para los veteranos de Augusto' },
      { es: 'Fachada del escenario, con dos pisos de columnas', local: 'Scaenae frons', pron: 'Lo más famoso del teatro' },
      { es: 'Graderío donde se sentaba el público', local: 'Cavea', pron: 'En teatro, anfiteatro y circo' },
      { es: 'Pasillo de entrada y salida del público', local: 'Vomitorio', pron: 'Lo veréis en el anfiteatro' },
      { es: 'Muro central de la pista del circo', local: 'Spina', pron: 'Las cuadrigas daban vueltas a su alrededor' },
      { es: 'Casa romana de una familia acomodada', local: 'Domus', pron: 'Como la Casa del Mitreo' },
      { es: 'Tumba con nichos para las urnas', local: 'Columbario', pron: 'Los Columbarios, junto a la Casa del Mitreo' },
    ],
  },
  {
    group: 'De la tierra',
    items: [
      { es: 'De Mérida', local: 'Emeritense', pron: 'El gentilicio, de Emerita' },
      { es: 'De la provincia de Badajoz', local: 'Pacense', pron: 'Mérida es de Badajoz, aunque es la capital de Extremadura' },
      { es: 'Muchacho, colega', local: 'Acho', pron: 'Muy coloquial' },
      { es: 'Helado de frío', local: 'Arrecío', pron: 'Para las mañanas de invierno' },
    ],
  },
]
