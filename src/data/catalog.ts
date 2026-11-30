export type GarmentCategory = 'Pants' | 'Shirt' | 'T-Shirt' | 'Hoodie' | 'Jacket';

export type GarmentTone = 'White' | 'Brown';

export type GarmentSize = 'XS' | 'S' | 'M' | 'L' | 'XL';

export interface ColorOption {
  name: string;
  hex: string;
  borderHex: string;
}

export interface Product {
  id: string;
  name: string;
  category: GarmentCategory;
  tone: GarmentTone;
  colorwayLabel: string;
  price: number;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  tag?: string;
  fabric: string;
  gsm: string;
  origin: string;
  description: string;
  fitNotes: string;
  sizes: GarmentSize[];
  colors: ColorOption[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'chestnut-zip-jacket',
    name: 'Chestnut Wool Zip Jacket',
    category: 'Jacket',
    tone: 'Brown',
    colorwayLabel: 'Chestnut Brown',
    price: 4650,
    image: '/src/assets/images/prod_brown_jacket_1796063319142.jpg',
    imageAlt: 'Tailored dark chestnut brown cropped wool-twill zip jacket with horn cuff buttons',
    tag: 'New Arrival',
    fabric: '100% Virgin Wool Twill',
    gsm: '400 GSM',
    origin: 'Woven in Biella, Italy',
    description:
      'Cropped architectural work jacket cut from dense chestnut wool twill with twin chest flap pockets, brushed metal zip, and horn cuff buttons.',
    fitNotes: 'Boxy cropped silhouette. True to size.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chestnut Brown', hex: '#4B2E1E', borderHex: '#4B2E1E' },
      { name: 'Chalk White', hex: '#F7F4EF', borderHex: '#C9BEB2' },
    ],
  },
  {
    id: 'ivory-cotton-shirt',
    name: 'Ivory Heavy Cotton Shirt',
    category: 'Shirt',
    tone: 'White',
    colorwayLabel: 'Ivory White',
    price: 2850,
    image: '/src/assets/images/prod_ivory_overshirt_1796062080260.jpg',
    imageAlt: 'Crisp ivory white heavy organic cotton shirt with dark brown horn buttons',
    tag: 'Essential',
    fabric: '100% Unbleached Organic Cotton',
    gsm: '380 GSM',
    origin: 'Milled in Porto, Portugal',
    description:
      'Structured everyday overshirt-cut shirt crafted from heavyweight undyed cotton canvas and finished with contrasting dark tortoise horn buttons.',
    fitNotes: 'Relaxed boxy fit with twin utility chest pockets.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ivory White', hex: '#F8F5F0', borderHex: '#C9BEB2' },
      { name: 'Roasted Umber', hex: '#5E3D28', borderHex: '#5E3D28' },
    ],
  },
  {
    id: 'chalk-boxy-tshirt',
    name: 'Chalk Heavyweight T-Shirt',
    category: 'T-Shirt',
    tone: 'White',
    colorwayLabel: 'Chalk White',
    price: 1450,
    image: '/src/assets/images/prod_white_tshirt_1796063318388.jpg',
    imageAlt: 'Heavyweight crisp chalk white organic cotton boxy crewneck t-shirt on travertine surface',
    fabric: '100% Combed Organic Cotton Jersey',
    gsm: '290 GSM',
    origin: 'Knitted in Barcelos, Portugal',
    description:
      'Substantial dry-hand jersey tee built with a high-density ribbed crew collar and clean dropped shoulders for crisp standalone wear.',
    fitNotes: 'Relaxed boxy drape. Pre-shrunk.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk White', hex: '#FFFFFF', borderHex: '#C9BEB2' },
      { name: 'Espresso Brown', hex: '#3E2516', borderHex: '#3E2516' },
    ],
  },
  {
    id: 'espresso-fleece-hoodie',
    name: 'Espresso Pullover Hoodie',
    category: 'Hoodie',
    tone: 'Brown',
    colorwayLabel: 'Espresso Brown',
    price: 3400,
    image: '/src/assets/images/prod_brown_hoodie_1796063319722.jpg',
    imageAlt: 'Heavyweight dark espresso brown organic fleece pullover hoodie folded on stone plinth',
    tag: 'Bestseller',
    fabric: '100% Loopback Organic Fleece',
    gsm: '460 GSM',
    origin: 'Knitted in Portugal',
    description:
      'Double-lined structured hood and dense brushed interior in deep roasted espresso, finished with tonal braided drawcords and metal aglets.',
    fitNotes: 'Slightly oversized shoulder with firm ribbed cuffs.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Espresso Brown', hex: '#362013', borderHex: '#362013' },
      { name: 'Warm Cream', hex: '#F2ECE4', borderHex: '#C9BEB2' },
    ],
  },
  {
    id: 'chalk-linen-pants',
    name: 'Chalk Pleated Linen Pants',
    category: 'Pants',
    tone: 'White',
    colorwayLabel: 'Chalk White',
    price: 2950,
    image: '/src/assets/images/prod_ecru_trousers_1796062082491.jpg',
    imageAlt: 'Wide-leg pleated chalk white linen pants paired with dark brown leather belt',
    fabric: '100% Heavyweight Belgian Linen',
    gsm: '320 GSM',
    origin: 'Tailored in Lisbon, Portugal',
    description:
      'Double front pleats and a wide straight leg create a clean vertical drape, finished with an interior horn-button waist tab and deep side pockets.',
    fitNotes: 'High-rise relaxed straight leg. Full length.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk White', hex: '#FAF8F5', borderHex: '#C9BEB2' },
      { name: 'Espresso Brown', hex: '#3E2516', borderHex: '#3E2516' },
    ],
  },
  {
    id: 'espresso-trench-jacket',
    name: 'Espresso Wool Trench Jacket',
    category: 'Jacket',
    tone: 'Brown',
    colorwayLabel: 'Espresso Brown',
    price: 5400,
    image: '/src/assets/images/prod_espresso_trench_1796062080483.jpg',
    imageAlt: 'Tailored dark espresso brown wool double-breasted trench jacket with horn buttons',
    tag: 'Signature Piece',
    fabric: '100% Virgin Merino Wool Twill',
    gsm: '410 GSM',
    origin: 'Woven in Biella, Italy',
    description:
      'Cut with a relaxed raglan shoulder and clean storm flap, our double-breasted wool trench layers effortlessly over crisp white shirting and tees.',
    fitNotes: 'Relaxed tailored fit for easy layering.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Espresso Brown', hex: '#3E2516', borderHex: '#3E2516' },
      { name: 'Chalk White', hex: '#F7F4EF', borderHex: '#C9BEB2' },
    ],
  },
  {
    id: 'espresso-pleated-pants',
    name: 'Espresso Pleated Wool Pants',
    category: 'Pants',
    tone: 'Brown',
    colorwayLabel: 'Espresso Brown',
    price: 3600,
    image: '/src/assets/images/prod_brown_pants_1796064096546.jpg',
    imageAlt: 'Tailored dark espresso brown straight-leg wool pleated pants folded on travertine stone',
    tag: 'New Arrival',
    fabric: '100% Australian Merino Gabardine',
    gsm: '310 GSM',
    origin: 'Tailored in Milan, Italy',
    description:
      'Sharp double pleats meet a relaxed straight drape in deep espresso gabardine, anchored by a reinforced waist curtain and horn button closure.',
    fitNotes: 'Mid-to-high rise straight tailored silhouette.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Espresso Brown', hex: '#3B2315', borderHex: '#3B2315' },
      { name: 'Warm Cream', hex: '#F4EFE8', borderHex: '#C9BEB2' },
    ],
  },
  {
    id: 'chalk-fleece-hoodie',
    name: 'Chalk Fleece Pullover Hoodie',
    category: 'Hoodie',
    tone: 'White',
    colorwayLabel: 'Chalk White',
    price: 3350,
    image: '/src/assets/images/prod_white_hoodie_1796064096699.jpg',
    imageAlt: 'Heavyweight chalk white organic cotton fleece pullover hoodie on travertine stone plinth',
    fabric: '100% Unbleached Organic Fleece',
    gsm: '460 GSM',
    origin: 'Knitted in Barcelos, Portugal',
    description:
      'Clean undyed chalk-white loopback fleece with a self-lined architectural hood, clean kangaroo pocket, and wide ribbed trim.',
    fitNotes: 'Relaxed boxy fit with dropped shoulders.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk White', hex: '#FAF8F4', borderHex: '#C9BEB2' },
      { name: 'Espresso Brown', hex: '#3E2516', borderHex: '#3E2516' },
    ],
  },
  {
    id: 'roasted-espresso-tshirt',
    name: 'Roasted Espresso T-Shirt',
    category: 'T-Shirt',
    tone: 'Brown',
    colorwayLabel: 'Espresso Brown',
    price: 1500,
    image: '/src/assets/images/prod_brown_tshirt_1796064096496.jpg',
    imageAlt: 'Heavyweight roasted espresso brown organic cotton crewneck t-shirt on stone surface',
    fabric: '100% Ring-Spun Organic Cotton',
    gsm: '290 GSM',
    origin: 'Knitted in Porto, Portugal',
    description:
      'Garment-dyed in deep roasted espresso for rich tonal depth, finished with a structured 2.5cm ribbed neckline that holds its shape.',
    fitNotes: 'Boxy contemporary cut. Pre-shrunk.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Espresso Brown', hex: '#432A1B', borderHex: '#432A1B' },
      { name: 'Chalk White', hex: '#FFFFFF', borderHex: '#C9BEB2' },
    ],
  },
  {
    id: 'chestnut-linen-shirt',
    name: 'Chestnut Belgian Linen Shirt',
    category: 'Shirt',
    tone: 'Brown',
    colorwayLabel: 'Chestnut Brown',
    price: 2750,
    image: '/src/assets/images/prod_brown_shirt_1796064097163.jpg',
    imageAlt: 'Relaxed chestnut brown Belgian linen button-down shirt with ivory mother-of-pearl buttons',
    fabric: '100% Washed Belgian Linen',
    gsm: '215 GSM',
    origin: 'Milled in Flanders, Belgium',
    description:
      'Breathable long-staple chestnut linen softened through an enzyme wash and detailed with luminous ivory mother-of-pearl buttons.',
    fitNotes: 'Relaxed straight cut with subtle curved hem.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chestnut Brown', hex: '#6A4128', borderHex: '#6A4128' },
      { name: 'Ivory White', hex: '#F8F5F0', borderHex: '#C9BEB2' },
    ],
  },
  {
    id: 'ivory-collar-jacket',
    name: 'Ivory Cropped Collar Jacket',
    category: 'Jacket',
    tone: 'White',
    colorwayLabel: 'Ivory White',
    price: 4400,
    image: '/src/assets/images/prod_ivory_jacket_1796064098051.jpg',
    imageAlt: 'Architectural ivory white cotton-twill cropped collar jacket with dark brown horn buttons',
    tag: 'Limited Run',
    fabric: '100% Brushed Cotton Bull Denim',
    gsm: '420 GSM',
    origin: 'Tailored in Lisbon, Portugal',
    description:
      'Crisp ivory cropped jacket anchored by welt handwarmer pockets, structured collar points, and dark espresso horn buttons.',
    fitNotes: 'Clean cropped waist length with tailored sleeves.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ivory White', hex: '#FBF9F5', borderHex: '#C9BEB2' },
      { name: 'Chestnut Brown', hex: '#4B2E1E', borderHex: '#4B2E1E' },
    ],
  },
  {
    id: 'cream-straight-chinos',
    name: 'Warm Cream Straight Chinos',
    category: 'Pants',
    tone: 'White',
    colorwayLabel: 'Warm Cream',
    price: 2650,
    image: '/src/assets/images/prod_cream_chinos_1796064098054.jpg',
    imageAlt: 'Relaxed straight-leg warm cream cotton twill chino pants with dark brown leather belt',
    fabric: '100% Organic Cotton Cavalry Twill',
    gsm: '340 GSM',
    origin: 'Milled in Porto, Portugal',
    description:
      'Everyday tailored chinos cut from dense warm-cream cavalry twill with reinforced belt loops, coin welt pocket, and corozo buttons.',
    fitNotes: 'Classic mid-rise straight leg.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Warm Cream', hex: '#F4EFE6', borderHex: '#C9BEB2' },
      { name: 'Espresso Brown', hex: '#3E2516', borderHex: '#3E2516' },
    ],
  },
];
