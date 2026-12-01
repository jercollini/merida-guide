import type { EmergencyContact } from '../types'

// 112, 091, 062: national numbers. Comisaría: sede.policia.gob.es.
// Hospital: address and switchboard consistent across health directories.
export const emergencyContacts: EmergencyContact[] = [
  {
    label: 'Emergencias (general, UE)',
    value: '112',
    phone: '112',
    info: 'Número único europeo. Sirve para policía, bomberos y ambulancia.',
  },
  {
    label: 'Policía Nacional',
    value: '091',
    phone: '091',
    info: 'Para robos, pérdidas de documentos o cualquier asunto de seguridad.',
  },
  {
    label: 'Comisaría de Policía Nacional de Mérida',
    value: 'Avenida de las Comunidades, s/n · 924 31 47 11',
    phone: '924314711',
    info: 'Para poner una denuncia en persona.',
  },
  {
    label: 'Guardia Civil',
    value: '062',
    phone: '062',
    info: 'Si os pasa algo en la carretera, fuera de la ciudad.',
  },
  {
    label: 'Hospital de Mérida',
    value: 'Avenida Don Antonio Campos Hoyos, 26 · 924 38 10 00',
    phone: '924381000',
    info: 'Hospital público con urgencias las 24 horas. El teléfono es la centralita.',
  },
]

export const emergencyTips: string[] = [
  'Llevad vuestra tarjeta sanitaria.',
  'En verano, agua, gorra y protección solar: el calor de Extremadura es muy fuerte a mediodía.',
  'Las farmacias tienen una cruz verde. Fuera de horario hay farmacias de guardia señalizadas en la puerta.',
  'Anotad el nombre y la dirección del alojamiento por si necesitáis pedir ayuda para volver.',
]
