import type { Product } from './catalogue';
import { purseSizes } from './purseSizes';

// Spanish text for products on the Argentina site, by product slug.
// Any field left out shows the English text from lib/catalogue.ts.
// Draft translation: review before publishing. Sizes are converted to
// centimetres, rounded.
export type ProductText = Partial<Pick<Product, 'name' | 'material' | 'size' | 'description' | 'madeBy' | 'madeIn' | 'care'>>;

const careLlama =
  'Limpiá zonas pequeñas con agua fría y un jabón suave. Para un lavado completo, lavá a mano con cuidado, sin frotar, retorcer ni escurrir. Quitá el exceso de agua presionando la pieza entre toallas limpias. Dale forma y secala en plano, en un lugar ventilado, lejos del calor directo y del sol. No usar lavandina, secarropas ni plancha. Es normal que la lana natural suelte algo de pelusa al principio; no la tires con la mano.';

const careChaguar =
  'Usá un paño suave y seco o un cepillo limpio de cerdas suaves para quitar el polvo de la superficie. Trabajá con suavidad sobre el tejido, sin tirar ni estirar las fibras. Evitá lavar, remojar o aplicar productos de limpieza líquidos. El chaguar suele teñirse con pigmentos vegetales naturales, que pueden cambiar o desteñir con el agua. Mantenelo lejos del sol directo prolongado, que con el tiempo puede decolorar las fibras y los pigmentos. Evitá los lugares húmedos y los cambios bruscos de temperatura o humedad, que pueden debilitar o deformar las fibras vegetales.\nSi la pieza se moja, absorbé con suavidad el exceso de humedad con un paño limpio. Dale forma si hace falta y dejala secar por completo a la sombra, en un lugar bien ventilado. No uses calor directo.';

// Extra care note that the English text of some scarves carries.
const careDelicate =
  'En las piezas que incorporan plástico reciclado o seda, evitá la fricción, los objetos filosos y las superficies ásperas que puedan enganchar o tirar del tejido. Mantenelas lejos del calor directo: las temperaturas altas pueden deformar el plástico reciclado y debilitar las fibras de seda. No planchar, no usar vapor ni colgar por períodos prolongados.';

// Bag 005 and the chaguar purses share this text.
const bag005Es: ProductText = {
  material: 'Fibra de chaguar y alpaca',
  size: '28 x 19 cm',
  description: 'Un bolso estructurado, anudado a mano con fibra de chaguar y terminado con una placa de alpaca moldeada a medida. El tejido táctil contrasta con la superficie lisa del metal y reúne dos tradiciones materiales del norte argentino.',
  care: `${careChaguar}\nEvitá sobrecargarlo o llevar objetos demasiado pesados, ya que esto puede estirar el tejido anudado a mano. Guardalo en plano o ligeramente relleno con papel de seda limpio y libre de ácido para ayudar a conservar su forma.`,
};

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
  'scarf-001': {
    name: 'BUFANDA 001',
    material: 'Fibra de llama',
    size: '41–46 x 200 cm',
    description: 'Una bufanda liviana, tejida a mano en telares manuales de tensión con fibra de llama sin teñir. Tonos marrón cálido, marfil y carbón profundo forman una composición gráfica en bloques de color, terminada con flecos en contraste. La paleta proviene por completo de la variación natural del color de la fibra, sin tintes sintéticos ni tratamientos químicos.',
    care: `${careLlama} ${careDelicate}`,
  },
  'scarf-002': {
    name: 'BUFANDA 002',
    material: 'Fibra de llama y bambú',
    size: '41–46 x 200 cm',
    description: 'Una bufanda liviana, tejida a mano en telares manuales de tensión con fibra de llama marfil sin teñir y sutiles detalles de bambú integrados en el tejido. Su superficie en tonos marfil se acentúa con variaciones cálidas y termina en flecos, con una caída suave y una textura delicada.',
    care: careLlama,
  },
  'scarf-003': {
    name: 'BUFANDA 003',
    material: 'Fibra de llama y lana de oveja',
    size: '41–46 x 200 cm',
    description: 'Una bufanda tejida a mano en telares manuales de tensión con una mezcla de fibra de llama y lana de oveja sin teñir. Su paleta de marrón profundo y negro proviene por completo de la variación natural del color de las fibras, sin tintes sintéticos ni tratamientos químicos.',
    care: `${careLlama} ${careDelicate}`,
  },
  'bag-005': bag005Es,
  'rug-001': {
    name: 'ALFOMBRA 001',
    material: 'Lana de oveja',
    size: '61 x 91 cm',
    description: 'Tejida en telar con lana de oveja cruda, con la técnica tradicional de baetón, y teñida con pigmentos botánicos y minerales. Bloques alternados en terracota, rosa pálido y beige crean una composición rítmica, con campos de color equilibrados que realzan la textura del tejido.',
    care: careLlama,
  },
  'rug-002': {
    name: 'ALFOMBRA 002',
    material: 'Lana de oveja',
    size: '61 x 91 cm',
    description: 'Tejida en telar con lana de oveja cruda, con la técnica tradicional de baetón, y teñida con pigmentos botánicos y minerales. Franjas negras que se repiten sobre tonos rosa pálido y blanco cálido crean una composición estructurada, de ritmo gráfico marcado.',
    care: careLlama,
  },
  'rug-003': {
    name: 'ALFOMBRA 003',
    material: 'Lana de oveja',
    size: '122 x 183 cm',
    description: 'Tejida en telar con lana de oveja cruda, con la técnica tradicional de baetón, y teñida con pigmentos botánicos y minerales. Motivos negros contrastan con un fondo blanco cálido y crean una composición gráfica que equilibra la técnica tradicional con una mirada contemporánea.',
    care: careLlama,
  },
};

// CHAGUAR 001–012 keep their names in Spanish.
for (let i = 1; i <= 12; i++) {
  const n = String(i).padStart(3, '0');
  productTextEs[`chaguar-${n}`] = { ...bag005Es, madeBy: 'Luisa & Sayani', size: purseSizes[n][1] };
}
