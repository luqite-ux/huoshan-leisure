export const ASSET = 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/huoshan-leisure/assets'

export const COMPANY = {
  name: 'Ningbo Haishu Huoshan Leisure Products Co., Ltd.',
  short: 'Huoshan Leisure',
  uscc: '913302037867984471',
  founded: '2006-06-06',
  address: '169 Huishi Road, Jishigang Town, Haishu District, Ningbo, Zhejiang, China',
  addressShort: '169 Huishi Road, Ningbo',
  phones: ['+86 13566303362', '13905744715'],
  email: 'info@huoshanpetsupplies.com',
}

export type CategoryId = 'dog-tunnels' | 'cat-tunnels' | 'pet-tents-beds-hammocks'

export interface Category {
  id: CategoryId
  title: string
  pill: string
  description: string
  coverFieldImage: string
  coverAlt: string
}

const a = (f: string) => `${ASSET}/${f}`

export const CATEGORIES: Category[] = [
  {
    id: 'dog-tunnels',
    title: 'Dog Agility Tunnels',
    pill: 'Dog Tunnels',
    description: 'Spring-framed Oxford tunnels in 5m club lengths and convertible multi-way formats.',
    coverFieldImage: a('outdoor-image14.webp'),
    coverAlt: 'Heavy-duty blue full-spring dog agility tunnel set up on outdoor turf',
  },
  {
    id: 'cat-tunnels',
    title: 'Cat Play Tunnels',
    pill: 'Cat Tunnels',
    description: 'Crinkle-lined foldable tunnels, donut beds and convertible plush-mat sets for indoor play.',
    coverFieldImage: a('outdoor-image19.webp'),
    coverAlt: 'Green printed soccer pattern crinkle cat tunnel with mesh peek window on lawn',
  },
  {
    id: 'pet-tents-beds-hammocks',
    title: 'Pet Tents, Beds & Hammocks',
    pill: 'Tents, Beds & Hammocks',
    description: 'Pop-up mesh tents, sponge lounge beds and clip-on small-pet hammocks.',
    coverFieldImage: a('outdoor-image25.webp'),
    coverAlt: 'Pair of printed polyester pop-up cat tents displayed outdoors on grass',
  },
]

export const resolveCategoryParam = (raw?: string | null): 'all' | CategoryId => {
  if (!raw) return 'all'
  const val = raw.trim().toLowerCase()
  if (val === 'dog' || val === 'dog-tunnels') return 'dog-tunnels'
  if (val === 'cat' || val === 'cat-tunnels') return 'cat-tunnels'
  if (val === 'tent' || val === 'pet-tents-beds-hammocks') return 'pet-tents-beds-hammocks'
  return 'all'
}

export const categoryTitle = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.title ?? ''

export interface Product {
  slug: string
  sku: string
  name: string
  category: CategoryId
  dims: string
  weight: string
  moq: 1000 | 2000
  materials: string[]
  img1: string
  img2: string
  outdoorScenes: number[]
  summary: string
  features: string[]
}

export const PRODUCTS: Product[] = [
  {
    slug: 'dog-tunnel-chute-5m',
    sku: 'CW-GT-01-1',
    name: 'Two-Tone Dog Agility Chute Tunnel 5m',
    category: 'dog-tunnels',
    dims: 'Φ58×500/300 cm',
    weight: '1400/1050g',
    moq: 1000,
    materials: ['Oxford', 'Spring Steel'],
    img1: a('studio-dog-tunnel-chute-5m-1.webp'),
    img2: a('studio-dog-tunnel-chute-5m-2.webp'),
    outdoorScenes: [11, 12],
    summary: 'A rigid barrel section paired with a long fabric chute in contrasting colors, built for club and competition training.',
    features: ['Rigid barrel with long fabric chute', 'Two-tone Oxford for clear visual contrast', 'Folds flat into a carry bag'],
  },
  {
    slug: 'oxford-full-spring-dog-tunnel-5m',
    sku: 'CW-GT-03-1',
    name: 'Full-Spring Heavy-Duty Oxford Dog Tunnel 5m',
    category: 'dog-tunnels',
    dims: 'Φ58×500/300 cm',
    weight: '2800/1300g',
    moq: 1000,
    materials: ['Oxford', 'Spring Steel'],
    img1: a('studio-oxford-full-spring-dog-tunnel-5m-1.webp'),
    img2: a('studio-oxford-full-spring-dog-tunnel-5m-2.webp'),
    outdoorScenes: [13, 14],
    summary: 'A continuous spring-steel frame along the full 5m length for a consistent round profile on outdoor training grounds.',
    features: ['Full-length spring steel framing', 'Tear-resistant Oxford shell', 'Anchor loops for ground stakes'],
  },
  {
    slug: 'multi-way-convertible-dog-tunnel-bed',
    sku: 'CW-GT-06-1',
    name: 'Multi-Way Convertible Dog Tunnel & Lounger',
    category: 'dog-tunnels',
    dims: 'Φ45×90×4/Φ45×150 cm',
    weight: '1700/1500g',
    moq: 1000,
    materials: ['Oxford', 'Spring Steel'],
    img1: a('studio-multi-way-convertible-dog-tunnel-bed-1.webp'),
    img2: a('studio-multi-way-convertible-dog-tunnel-bed-2.webp'),
    outdoorScenes: [15, 16],
    summary: 'A four-segment tunnel that reconfigures into a lounger, giving retailers one SKU with two use cases.',
    features: ['Four 90cm segments', 'Converts between tunnel and lounger', 'Folds flat for compact packing'],
  },
  {
    slug: 'cat-head-donut-tunnel-bed',
    sku: 'CW-MT-00-01-1',
    name: 'Cat-Ear Donut Crinkle Cat Tunnel Bed',
    category: 'cat-tunnels',
    dims: 'Φ25×99×95/100×150 cm',
    weight: '800/1100g',
    moq: 1000,
    materials: ['Crinkle', 'Plush', 'Spring Steel'],
    img1: a('studio-cat-head-donut-tunnel-bed-1.webp'),
    img2: a('studio-cat-head-donut-tunnel-bed-2.webp'),
    outdoorScenes: [17, 18],
    summary: 'A ring-shaped crinkle tunnel with a plush center bed, giving cats a place to hide, play and rest in one piece.',
    features: ['Ring tunnel around a plush bed', 'Crinkle lining for sensory play', 'Zip-open access windows'],
  },
  {
    slug: 'printed-soccer-cat-tunnel',
    sku: 'CW-MT-01-07-1',
    name: 'Printed Field & Soccer Crinkle Cat Tunnel',
    category: 'cat-tunnels',
    dims: 'Φ25×48/Φ25×90 cm',
    weight: '170/240g',
    moq: 2000,
    materials: ['Crinkle', 'Spring Steel'],
    img1: a('studio-printed-soccer-cat-tunnel-1.webp'),
    img2: a('studio-printed-soccer-cat-tunnel-2.webp'),
    outdoorScenes: [19, 20],
    summary: 'A lightweight printed crinkle tunnel with a mesh peek window and hanging ball, suited to custom-print programs.',
    features: ['Printed soccer field pattern', 'Mesh peek window', 'Hanging play ball'],
  },
  {
    slug: 'multi-way-convertible-cat-tunnel-mat',
    sku: 'CW-MT-04-01-2',
    name: 'Multi-Way Convertible Cat Tunnel & Plush Mat',
    category: 'cat-tunnels',
    dims: 'Φ25×95×70/Φ25×50×50×50 cm',
    weight: '145/310g',
    moq: 2000,
    materials: ['Crinkle', 'Plush', 'Spring Steel'],
    img1: a('studio-multi-way-convertible-cat-tunnel-mat-2.webp'),
    img2: a('studio-multi-way-convertible-cat-tunnel-mat-1.webp'),
    outdoorScenes: [21, 22],
    summary: 'A multi-branch crinkle tunnel with a detachable plush mat, folded flat for e-commerce-friendly packaging.',
    features: ['Multi-branch layout', 'Detachable plush mat', 'Flat-fold storage'],
  },
  {
    slug: 'printed-polyester-cat-tent',
    sku: 'CW-MZ-02-1',
    name: 'Printed Polyester Pop-Up Cat Tent',
    category: 'pet-tents-beds-hammocks',
    dims: '40×40×36/40×65×43 cm',
    weight: '470/415g',
    moq: 2000,
    materials: ['Twill', 'Spring Steel'],
    img1: a('studio-printed-polyester-cat-tent-1.webp'),
    img2: a('studio-printed-polyester-cat-tent-2.webp'),
    outdoorScenes: [25, 26],
    summary: 'A pop-up tent with a printed polyester twill shell and a tunnel add-on, ready to open without tools.',
    features: ['Pop-up spring frame', 'Printed polyester twill shell', 'Attached play tunnel'],
  },
  {
    slug: 'striped-pet-lounge-bed',
    sku: 'CW-XW-01-1',
    name: 'Compact Striped Cozy Pet Bed & Cave',
    category: 'pet-tents-beds-hammocks',
    dims: '27×20×10/32×17×19 cm',
    weight: '75/85g',
    moq: 2000,
    materials: ['Plush', 'Sponge'],
    img1: a('studio-striped-pet-lounge-bed-1.webp'),
    img2: a('studio-striped-pet-lounge-bed-2.webp'),
    outdoorScenes: [24, 27],
    summary: 'A compact sponge-filled lounge bed with a plush lining and striped outer, sized for small pets.',
    features: ['Sponge-filled bolster', 'Plush inner lining', 'Striped printed outer'],
  },
  {
    slug: 'strawberry-small-pet-hammock',
    sku: 'CW-XC-02-1',
    name: 'Printed Small Pet Hanging Hammock & Pod',
    category: 'pet-tents-beds-hammocks',
    dims: '45×45/Φ10×10 cm',
    weight: '50/90g',
    moq: 2000,
    materials: ['Twill'],
    img1: a('studio-strawberry-small-pet-hammock-1.webp'),
    img2: a('studio-strawberry-small-pet-hammock-2.webp'),
    outdoorScenes: [23, 28],
    summary: 'A clip-on hanging hammock with a full-color print and compact pod, built for cages and small-pet enclosures.',
    features: ['Clip-on hanging straps', 'Full-color printed face', 'Packs down into a pod'],
  },
]

export const getProduct = (slugOrSku: string) => {
  const key = slugOrSku.trim().toLowerCase()
  return PRODUCTS.find((p) => p.slug === key || p.sku.toLowerCase() === key)
}

export const MATERIAL_OPTIONS = ['Oxford', 'Spring Steel', 'Twill', 'Crinkle', 'Plush', 'Sponge']

export const OUTDOOR = (n: number) => a(`outdoor-image${n}.webp`)

export interface FieldSceneItem {
  n: number
  src: string
  slug: string
  sku: string
  title: string
  setting: string
}

export const FIELD_SCENES_DATA: FieldSceneItem[] = [
  { n: 11, src: OUTDOOR(11), slug: 'dog-tunnel-chute-5m', sku: 'CW-GT-01-1', title: 'Red & Blue Chute Tunnel on Club Turf', setting: 'Outdoor Agility Lawn' },
  { n: 12, src: OUTDOOR(12), slug: 'dog-tunnel-chute-5m', sku: 'CW-GT-01-1', title: 'Yellow & Blue Chute Extension View', setting: 'Outdoor Training Field' },
  { n: 13, src: OUTDOOR(13), slug: 'oxford-full-spring-dog-tunnel-5m', sku: 'CW-GT-03-1', title: '5m Heavy-Duty Blue Full-Spring Tunnel', setting: 'Outdoor Club Grounds' },
  { n: 14, src: OUTDOOR(14), slug: 'oxford-full-spring-dog-tunnel-5m', sku: 'CW-GT-03-1', title: 'Full-Length Oxford Pitch Detail', setting: 'Outdoor Agility Course' },
  { n: 15, src: OUTDOOR(15), slug: 'multi-way-convertible-dog-tunnel-bed', sku: 'CW-GT-06-1', title: '4-Way Cross Dog Agility Tunnel Setup', setting: 'Multi-Dog Lawn Play' },
  { n: 16, src: OUTDOOR(16), slug: 'multi-way-convertible-dog-tunnel-bed', sku: 'CW-GT-06-1', title: 'Beige Convertible Y-Shaped Tunnel & Lounger', setting: 'Residential Yard Setup' },
  { n: 17, src: OUTDOOR(17), slug: 'cat-head-donut-tunnel-bed', sku: 'CW-MT-00-01-1', title: 'Spotted Cat-Ear Donut Tunnel & Plush Cushion', setting: 'Apartment & Garden Play' },
  { n: 18, src: OUTDOOR(18), slug: 'cat-head-donut-tunnel-bed', sku: 'CW-MT-00-01-1', title: 'Twin-Ear Textured Donut Cat Bed Ring', setting: 'Indoor-Outdoor Lounge' },
  { n: 19, src: OUTDOOR(19), slug: 'printed-soccer-cat-tunnel', sku: 'CW-MT-01-07-1', title: 'Soccer Field Printed Crinkle Cat Tunnel', setting: 'Lawn Enrichment' },
  { n: 20, src: OUTDOOR(20), slug: 'printed-soccer-cat-tunnel', sku: 'CW-MT-01-07-1', title: 'Custom-Printed Comic Crinkle Tunnel with Peek Hole', setting: 'Retail ODM Sample' },
  { n: 21, src: OUTDOOR(21), slug: 'multi-way-convertible-cat-tunnel-mat', sku: 'CW-MT-04-01-2', title: 'Curved Blue Cat Tunnel with Detachable Plush Mat', setting: 'Home Cat Corner' },
  { n: 22, src: OUTDOOR(22), slug: 'multi-way-convertible-cat-tunnel-mat', sku: 'CW-MT-04-01-2', title: '5-Way Multi-Branch Cat Tunnel Hub', setting: 'Multi-Cat Play Area' },
  { n: 23, src: OUTDOOR(23), slug: 'strawberry-small-pet-hammock', sku: 'CW-XC-02-1', title: 'Clip-On Strawberry Print Small-Pet Hammock', setting: 'Cage & Enclosure Hang' },
  { n: 24, src: OUTDOOR(24), slug: 'striped-pet-lounge-bed', sku: 'CW-XW-01-1', title: 'Striped Bolster Sponge Bed with Lime Plush Liner', setting: 'Small Pet Lounge' },
  { n: 25, src: OUTDOOR(25), slug: 'printed-polyester-cat-tent', sku: 'CW-MZ-02-1', title: 'Twin Geometric Pop-Up Polyester Cat Tents', setting: 'Outdoor Patio Shade' },
  { n: 26, src: OUTDOOR(26), slug: 'printed-polyester-cat-tent', sku: 'CW-MZ-02-1', title: 'Green Pop-Up Tent Connected to Play Tunnel', setting: 'Backyard Play Set' },
  { n: 27, src: OUTDOOR(27), slug: 'striped-pet-lounge-bed', sku: 'CW-XW-01-1', title: 'Printed Blossom Hideaway Cave Bed', setting: 'Small Animal Retreat' },
  { n: 28, src: OUTDOOR(28), slug: 'strawberry-small-pet-hammock', sku: 'CW-XC-02-1', title: 'Foldable Color-Block Cube Hideout Pod', setting: 'Travel Enclosure Accessory' },
]

export const OUTDOOR_VERIFIED = [11, 13, 15, 19, 25, 23]
export const OUTDOOR_ALL = Array.from({ length: 18 }, (_, i) => i + 11)

export const COMPANY_PHOTOS = Array.from({ length: 8 }, (_, i) => a(`company-${i + 1}.webp`))

export const FACTORY_DEPARTMENTS = [
  {
    title: 'Office & Order Desk',
    text: 'Specifications, custom artwork checks and sample approvals are coordinated by our dedicated Ningbo sales and production desk.',
    photos: [0, 1, 2],
    metric: '7–10 day sample scheduling',
  },
  {
    title: 'Cutting & Material Prep',
    text: 'Rolls of Oxford, twill, crinkle film and plush are inspected, stacked and cut to pattern alongside boxed high-manganese spring-steel wire coils.',
    photos: [3, 7],
    metric: '200+ active patterns',
  },
  {
    title: 'High-Speed Sewing',
    text: 'Multi-station industrial sewing operators reinforce spring sleeves, join printed body panels and lock perimeter bindings.',
    photos: [4],
    metric: '2,018 m² integrated floor',
  },
  {
    title: 'Sorting, QC & Dispatch',
    text: 'Completed tunnels are folded flat, sorted by SKU lot and staged for carton loading.',
    photos: [5, 6],
    metric: '50,000 pcs/mo | 1M RMB/mo value',
  },
]

export const WORKSHOP_ARCHIVE_ITEMS = [
  { src: a('company-1.webp'), title: 'Plant Entrance & Stairway Access', caption: 'Direct facility access at 169 Huishi Road, Ningbo' },
  { src: a('company-2.webp'), title: 'Order Management Office', caption: 'Commercial coordination and buyer order confirmation desk' },
  { src: a('company-3.webp'), title: 'Sample & Merchandising Room', caption: 'Production planning and client sample tracking' },
  { src: a('company-4.webp'), title: 'Cutting Hall & Bulk Fabric Rolls', caption: 'Stacked textile bolts and wide cutting tables' },
  { src: a('company-5.webp'), title: 'High-Speed Sewing Floor', caption: 'Industrial lockstitch and sleeve-binding stations' },
  { src: a('company-6.webp'), title: 'Finished Tunnel Sorting Zone', caption: 'Completed agility tunnels checked and grouped by batch' },
  { src: a('company-7.webp'), title: 'Folded Inventory & Rack Staging', caption: 'Bagged units organized prior to outer carton packing' },
  { src: a('company-8.webp'), title: 'Spring-Steel Wire Inventory', caption: 'Coiled high-manganese steel rings staged for framing' },
]

export const BUYERS = [
  {
    title: 'Outdoor Dog Agility Clubs',
    text: '5m tunnels and chutes with full-spring framing for repeated club setup on turf and grass.',
  },
  {
    title: 'Home Multi-Cat Play & Enrichment',
    text: 'Crinkle tunnels, donut beds and convertible mats sized for apartments and multi-cat households.',
  },
  {
    title: 'Travel & Cage Small-Pet Brands',
    text: 'Clip-on hammocks, compact beds and hideout pods that fold small and ship flat.',
  },
  {
    title: 'Wholesale Pet Supply Chains & Importers',
    text: 'Container-based programs with private-label printing, carton specification and test reports on request.',
  },
]

export interface FaqItem {
  topic: string
  q: string
  a: string
}

export const FAQ_TOPICS = [
  'Product & Specifications',
  'MOQ & Pricing',
  'Samples & Prototyping',
  'Production & Lead Time',
  'Quality & Inspection',
]

export const FAQS: FaqItem[] = [
  { topic: FAQ_TOPICS[0], q: 'Which product families do you manufacture?', a: 'We manufacture pet agility tunnels for dogs, foldable cat tunnels, pop-up mesh tents, sponge lounge beds and clip-on small-pet hammocks. All of them are produced in our own Ningbo plant.' },
  { topic: FAQ_TOPICS[0], q: 'How many models and specifications can you supply?', a: 'The factory runs 200+ configurable specifications. This catalog presents nine core SKUs across three families; additional sizes, fabrics and structures are available on request.' },
  { topic: FAQ_TOPICS[0], q: 'What frame materials do you use?', a: 'Tunnels and pop-up frames use spring steel. Heavy-duty dog tunnels use a full-length high-manganese spring steel frame. Exact frame specifications appear on each product spec sheet.' },
  { topic: FAQ_TOPICS[0], q: 'Which fabrics are available?', a: 'We work with Oxford and cationic fabrics for outdoor tunnels, twill for tents and hammocks, crinkle liners for cat tunnels, and plush linings for beds and mats.' },
  { topic: FAQ_TOPICS[0], q: 'Do the tunnels fold flat for shipping?', a: 'Yes. Spring-frame tunnels twist and fold flat into a compact carry bag, which keeps carton volume low for container loading.' },
  { topic: FAQ_TOPICS[0], q: 'Where can I find dimensions and weights?', a: 'Each product page includes a printable specification table with open and folded dimensions, net weight, MOQ and materials. Additional data is available through an inquiry.' },

  { topic: FAQ_TOPICS[1], q: 'What is your minimum order quantity?', a: 'MOQ is 1000 pcs per SKU for dog tunnels and the cat-ear donut tunnel bed, and 2000 pcs per SKU for most cat tunnels, tents, beds and hammocks. The MOQ is shown on every product card.' },
  { topic: FAQ_TOPICS[1], q: 'Can I mix several SKUs in one order?', a: 'Mixed container programs can be discussed. Tell us the SKUs and quantities in your inquiry and we will confirm how MOQs apply.' },
  { topic: FAQ_TOPICS[1], q: 'How is pricing quoted?', a: 'Pricing depends on SKU, quantity, fabric, print and packaging. Add your SKUs to the Quote Tray and send an inquiry; we will prepare a quotation based on your specification.' },
  { topic: FAQ_TOPICS[1], q: 'Is a lower trial MOQ possible for custom printing?', a: 'Custom print programs start from the listed MOQ. If you need a smaller first trial, share your artwork and quantity and we will review it case by case.' },
  { topic: FAQ_TOPICS[1], q: 'Which trade terms can you quote?', a: 'We can prepare quotations for the trade term and destination port you prefer. Include them in your inquiry.' },

  { topic: FAQ_TOPICS[2], q: 'How long do samples take?', a: 'Samples and prototypes are typically ready in 7–10 days after the specification is confirmed.' },
  { topic: FAQ_TOPICS[2], q: 'Is the sample fee refundable?', a: 'Yes. The sample fee is refunded once a bulk production order is settled.' },
  { topic: FAQ_TOPICS[2], q: 'Can you develop a sample from my drawing or reference?', a: 'Yes. We customize size, material, color and craft process from a drawing, reference photo or existing sample.' },
  { topic: FAQ_TOPICS[2], q: 'Do you support OEM and ODM projects?', a: 'Both are supported. Supply your own artwork and branding, or adapt one of our existing tunnel or tent structures.' },
  { topic: FAQ_TOPICS[2], q: 'What should I send to start a custom sample?', a: 'Send artwork or reference photos, target dimensions, preferred fabric and color, and your expected order quantity.' },

  { topic: FAQ_TOPICS[3], q: 'What is the typical production lead time?', a: 'General turnaround is around 20 days; standard orders take 30–45 days depending on quantity, print and packaging.' },
  { topic: FAQ_TOPICS[3], q: 'How long does container fulfillment take?', a: 'Container programs run on 20–45 day lead times, confirmed when order specifications are finalized.' },
  { topic: FAQ_TOPICS[3], q: 'What is your monthly output?', a: 'The plant produces about 50,000 pcs per month across cutting, high-speed sewing, sorting and packing.' },
  { topic: FAQ_TOPICS[3], q: 'Can you print private-label packaging?', a: 'Yes. Carton marks, hang tags and retail packaging can be produced to your brand artwork.' },
  { topic: FAQ_TOPICS[3], q: 'Where is the factory located?', a: '169 Huishi Road, Jishigang Town, Haishu District, Ningbo, Zhejiang, China, close to Ningbo port.' },

  { topic: FAQ_TOPICS[4], q: 'How do you control quality during production?', a: 'In-process QC checks are performed at cutting, sewing and finishing stations before cartons are packed.' },
  { topic: FAQ_TOPICS[4], q: 'Do you accept third-party inspection?', a: 'Yes. Third-party pre-shipment inspections are welcome at our facility, with lots staged for sampling.' },
  { topic: FAQ_TOPICS[4], q: 'Can I request test reports?', a: 'Pre-shipment inspection and testing reports are available on request. Mention which tests your destination market requires.' },
  { topic: FAQ_TOPICS[4], q: 'What happens if an issue is found after delivery?', a: 'We work collaboratively on verified quality issues: review batch photos and order details together to agree on a prompt next step.' },
  { topic: FAQ_TOPICS[4], q: 'Can I visit the factory?', a: 'Plant visits are welcome by appointment. Contact us with your schedule to arrange a walkthrough.' },
]
