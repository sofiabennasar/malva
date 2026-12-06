import type { Product } from './catalogue';

// Spanish text for products on the Argentina site, by product slug.
// Any field left out shows the English text from lib/catalogue.ts.
// Draft translation: review before publishing. Sizes are converted to
// centimetres, rounded.
export type ProductText = Partial<Pick<Product, 'name' | 'material' | 'size' | 'description' | 'madeIn' | 'care'>>;

const careLlama =
  'Limpiá zonas pequeñas con agua fría y un jabón suave. Para un lavado completo, lavá a mano con cuidado, sin frotar, retorcer ni escurrir. Quitá el exceso de agua presionando la pieza entre toallas limpias. Dale forma y secala en plano, en un lugar ventilado, lejos del calor directo y del sol. No usar lavandina, secarropas ni plancha. Es normal que la lana natural suelte algo de pelusa al principio; no la tires con la mano.';

const careChaguar =
  'Usá un paño suave y seco o un cepillo limpio de cerdas suaves para quitar el polvo de la superficie. Trabajá con suavidad sobre el tejido, sin tirar ni estirar las fibras. Evitá lavar, remojar o aplicar productos de limpieza líquidos. El chaguar suele teñirse con pigmentos vegetales naturales, que pueden cambiar o desteñir con el agua. Mantenelo lejos del sol directo prolongado, que con el tiempo puede decolorar las fibras y los pigmentos. Evitá los lugares húmedos y los cambios bruscos de temperatura o humedad, que pueden debilitar o deformar las fibras vegetales.\nSi la pieza se moja, absorbé con suavidad el exceso de humedad con un paño limpio. Dale forma si hace falta y dejala secar por completo a la sombra, en un lugar bien ventilado. No uses calor directo.';

export const productTextEs: Record<string, ProductText> = {
  'throw-001': {
    name: 'MANTA 001',
    material: 'Fibra de llama',
    size: '70 x 219 cm',
    description: 'Una manta liviana definida por su tejido estructural y su materialidad cruda. Tejida a mano en telares manuales de tensión con fibra de llama sin teñir, conserva su tono marfil natural y una sutil variación tonal. Las variaciones del tejido hacen que cada pieza sea única.',
    care: careLlama,
  },
  'throw-002': {
    name: 'MANTA 002',
    material: 'Fibra de chaguar',
    size: '128 x 98 cm',
    description: 'Una manta de estructura firme, anudada a mano con fibra de chaguar de recolección silvestre. Teñida con pigmentos de plantas nativas, tiene una superficie firme y táctil, y una densidad irregular que refleja la variación natural del material.',
    care: careChaguar,
  },
  'throw-003': {
    name: 'MANTA 003',
    material: 'Fibra de llama',
    size: '70 x 219 cm',
    description: 'Una manta liviana definida por su tejido estructural y su materialidad cruda. Tejida a mano en telares manuales de tensión con fibra de llama sin teñir, su paleta proviene por completo de la variación natural del color de la fibra, sin tintes sintéticos ni tratamientos químicos.',
    care: careLlama,
  },
};
