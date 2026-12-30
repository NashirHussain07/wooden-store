export const BUSINESS_INFO = {
  name: 'Mannar Timbers & Furniture',
  shortName: 'Mannar Timbers',
  phoneDisplay: '+91 97894 82502',
  phoneHref: 'tel:+919789482502',
  whatsappNumber: '919789482502',
  addressLines: [
    'Pandalkudi Road, Vellai Kottai',
    'Aruppukkottai, Tamil Nadu 626101',
  ],
  addressFull: 'Pandalkudi Road, Vellai Kottai, Aruppukkottai, Tamil Nadu 626101',
  mapsUrl: 'https://maps.app.goo.gl/T6m8EAoYCzfeDsHP6?g_st=iw',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Mannar+timbers+%26+furniture,+Pandail+kudi+road,+Vellai+Kottai,+Aruppukkottai,+Tamil+Nadu+626101&output=embed',
};

export const MEDIA = {
  ganeshaDoor: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.59.25_PM_5411e988.jpeg',
  yardMannarTruck: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.59.24_PM_3d3b6331.jpeg',
  truckLogsLoad: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.59.26_PM__2__99c1e3a5.jpeg',
  singleLogCut: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.59.26_PM__1__4098f52e.jpeg',
  palmYardLogs: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.59.26_PM_09e7cebb.jpeg',
  heavyTrunks: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_12.59.25_PM__1__4d1c449a.jpeg',
  cncPillarVideo: '/assets/aistudio/WhatsApp_Video_2026-12-30_at_12.59.17_PM_fec1e8b3.mp4',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type CatalogCategory =
  | 'All'
  | 'Carved Doors'
  | 'Furniture & Chairs'
  | 'Timber Logs'
  | 'Pillars & Millwork';

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  'All',
  'Carved Doors',
  'Furniture & Chairs',
  'Timber Logs',
  'Pillars & Millwork',
];

export type GlyphVariant = 'chair' | 'table' | 'cot' | 'frame';

export interface CatalogItem {
  id: string;
  title: string;
  category: Exclude<CatalogCategory, 'All'>;
  subtitle: string;
  description: string;
  specLine: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  glyph?: GlyphVariant;
  isVideo?: boolean;
  videoSrc?: string;
  availability: string;
  whatsappPrompt: string;
}

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'ganesha-main-door',
    title: 'Carved Ganesha Main Door',
    category: 'Carved Doors',
    subtitle: 'Hand-carved solid hardwood',
    description:
      'Traditional entrance door featuring Lord Ganesha, twin peacocks, Om emblem, ceremonial lamps, and elephants sculpted in deep relief.',
    specLine: 'Custom height & width · Natural raw finish or polish',
    image: MEDIA.ganeshaDoor,
    imageAlt: 'Intricately hand-carved wooden Ganesha main door in the Mannar workshop',
    imagePosition: 'object-center',
    availability: 'Made to order · Quote on request',
    whatsappPrompt:
      'Hello Mannar Timbers & Furniture, I would like a quote for the Carved Ganesha Main Door. Please share wood options and lead time.',
  },
  {
    id: 'solid-wood-chairs',
    title: 'Solid Wood Chairs',
    category: 'Furniture & Chairs',
    subtitle: 'Dining, armchair & verandah seating',
    description:
      'Hand-built chairs crafted with mortise-and-tenon joinery from seasoned timber for homes, halls, and front verandahs.',
    specLine: 'Single or set orders · Photos shared on WhatsApp',
    glyph: 'chair',
    availability: 'Custom build · Quote on request',
    whatsappPrompt:
      'Hello Mannar Timbers & Furniture, I am interested in custom Solid Wood Chairs. Could you share available designs and pricing?',
  },
  {
    id: 'cnc-carved-pillar',
    title: 'Rotary Carved Pillars',
    category: 'Pillars & Millwork',
    subtitle: 'Precision CNC wooden columns',
    description:
      'Symmetrical architectural pillars for traditional porticoes, pooja mandapams, and courtyard homes carved cleanly from solid round logs.',
    specLine: 'Full-length columns · Custom motif profiles',
    isVideo: true,
    videoSrc: MEDIA.cncPillarVideo,
    availability: 'Custom dimensions · Quote on request',
    whatsappPrompt:
      'Hello Mannar Timbers & Furniture, I would like details and a quote for Rotary CNC Carved Wooden Pillars.',
  },
  {
    id: 'stacked-hardwood-lot',
    title: 'Seasoned Round Timber Logs',
    category: 'Timber Logs',
    subtitle: 'Direct yard stock · Aruppukkottai',
    description:
      'Large-girth orange heartwood logs freshly stocked at our Pandalkudi Road yard for custom sawing into beams, frames, and doors.',
    specLine: 'Wholesale & retail cut sizes · Local delivery',
    image: MEDIA.yardMannarTruck,
    imageAlt: 'Stacked orange heartwood timber logs beside the Mannar delivery truck in Aruppukkottai',
    imagePosition: 'object-center',
    availability: 'Available in yard · Quote per cubic ft',
    whatsappPrompt:
      'Hello Mannar Timbers & Furniture, I would like to inquire about Seasoned Round Timber Logs from your yard.',
  },
  {
    id: 'dining-tables',
    title: 'Dining & Center Tables',
    category: 'Furniture & Chairs',
    subtitle: 'Heavy plank & turned-leg builds',
    description:
      'Sturdy family dining tables and coffee tables milled from dense single-source timber planks with smooth oil or PU polish.',
    specLine: '4, 6 & 8-seater sizing · Custom leg profiles',
    glyph: 'table',
    availability: 'Custom build · Quote on request',
    whatsappPrompt:
      'Hello Mannar Timbers & Furniture, I am looking for a custom solid wood Dining or Center Table. Please share options.',
  },
  {
    id: 'door-window-frames',
    title: 'Door & Window Frames',
    category: 'Pillars & Millwork',
    subtitle: 'Structural vasakal & shutters',
    description:
      'Accurate square-sawn hardwood frames built to house dimensions with clean rebating, seasoned against warping and shrinkage.',
    specLine: 'Built to site measurements · Teak & hardwood',
    glyph: 'frame',
    availability: 'Made to order · Quote on request',
    whatsappPrompt:
      'Hello Mannar Timbers & Furniture, I need a quote for solid wood Door and Window Frames (Vasakal).',
  },
  {
    id: 'cots-and-beds',
    title: 'Solid Wood Cots & Beds',
    category: 'Furniture & Chairs',
    subtitle: 'Queen, king & carved headboards',
    description:
      'Quiet, squeak-free hardwood bed frames crafted for long-term daily strength with clean panel or traditional carved headboards.',
    specLine: 'Single, Queen & King sizes · Optional storage',
    glyph: 'cot',
    availability: 'Custom build · Quote on request',
    whatsappPrompt:
      'Hello Mannar Timbers & Furniture, please share designs and quotes for Solid Wood Cots and Beds.',
  },
  {
    id: 'heavy-truckload-timber',
    title: 'Bulk Timber Supply',
    category: 'Timber Logs',
    subtitle: 'Contractor & residential lots',
    description:
      'Full truckload logs sourced directly from plantations for builders, carpenters, and new home construction across Virudhunagar district.',
    specLine: 'Direct lorry transport · Mixed girth grades',
    image: MEDIA.truckLogsLoad,
    imageAlt: 'Hardwood timber logs stacked on a transport truck',
    imagePosition: 'object-center',
    availability: 'Bulk inquiry · Quote on request',
    whatsappPrompt:
      'Hello Mannar Timbers & Furniture, I would like a quote for bulk timber log supply.',
  },
  {
    id: 'heartwood-cross-section',
    title: 'Selected Dense Heartwood',
    category: 'Timber Logs',
    subtitle: 'Tight-grain structural logs',
    description:
      'Mature heartwood trunks inspected individually for grain density, minimal sapwood, and natural durability before sawmill conversion.',
    specLine: 'Ideal for main doors, pillars & load frames',
    image: MEDIA.singleLogCut,
    imageAlt: 'Fresh cut face of a dense hardwood timber log outdoors',
    imagePosition: 'object-center',
    availability: 'Yard selection · Visit to inspect',
    whatsappPrompt:
      'Hello Mannar Timbers & Furniture, I would like to visit your yard and inspect available heartwood timber logs.',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  locationLabel: string;
  whatsappPrompt: string;
}

export const YARD_GALLERY: GalleryPhoto[] = [
  {
    id: 'yard-stack',
    src: MEDIA.yardMannarTruck,
    alt: 'Large stack of freshly cut orange heartwood timber logs next to the Mannar truck',
    title: 'Freshly Stocked Yard & Dispatch',
    caption: 'Direct lorry loads stacked beside our Mannar transport truck ready for customer inspection and custom sawing.',
    locationLabel: 'Pandalkudi Road Yard',
    whatsappPrompt: 'Hello Mannar Timbers & Furniture, I saw your stacked yard logs photo and would like to ask about stock and pricing.',
  },
  {
    id: 'truck-load',
    src: MEDIA.truckLogsLoad,
    alt: 'Large round hardwood logs packed cleanly on a delivery lorry',
    title: 'Direct Plantation Sourcing',
    caption: 'Cleanly cut mature trunks brought straight from harvest sites to maintain grain integrity and fair yard pricing.',
    locationLabel: 'Inbound Timber Load',
    whatsappPrompt: 'Hello Mannar Timbers & Furniture, I would like to inquire about fresh timber log arrivals.',
  },
  {
    id: 'heavy-trunks',
    src: MEDIA.heavyTrunks,
    alt: 'Long solid hardwood trunks resting on the yard ground before cutting',
    title: 'Long-Span Structural Trunks',
    caption: 'Full-length logs reserved for verandah pillars, beam rafters, and tall temple entrance frames.',
    locationLabel: 'Structural Reserve',
    whatsappPrompt: 'Hello Mannar Timbers & Furniture, do you have long-span timber trunks available for pillars and beams?',
  },
  {
    id: 'palm-yard',
    src: MEDIA.palmYardLogs,
    alt: 'Seasoned hardwood logs resting in the palm-lined timber yard',
    title: 'Open-Air Seasoning Yard',
    caption: 'Logs air-settled before precision milling to reduce movement, splitting, and seasonal warp in finished woodwork.',
    locationLabel: 'Vellai Kottai Yard',
    whatsappPrompt: 'Hello Mannar Timbers & Furniture, I would like to visit your Vellai Kottai yard to choose timber.',
  },
  {
    id: 'heartwood-face',
    src: MEDIA.singleLogCut,
    alt: 'Close view of rich brown hardwood rings on a freshly felled log',
    title: 'Tight-Ring Heartwood Inspection',
    caption: 'Dense inner grain inspected at the cut end so every main door and chair starts from sound timber.',
    locationLabel: 'Grain Selection',
    whatsappPrompt: 'Hello Mannar Timbers & Furniture, please share current timber varieties available at your yard.',
  },
  {
    id: 'carved-door',
    src: MEDIA.ganeshaDoor,
    alt: 'Hand-carved wooden Ganesha main door with peacocks and elephants standing inside the workshop',
    title: 'Workshop Carving Showcase',
    caption: 'Finished solid-wood entrance door carved with Lord Ganesha, peacocks, and ceremonial motifs before polishing.',
    locationLabel: 'Carving Workshop',
    whatsappPrompt: 'Hello Mannar Timbers & Furniture, I would like a custom carved main door similar to your Ganesha workshop piece.',
  },
];

export const PROCESS_STEPS = [
  {
    index: '01.',
    title: 'Log Selection & Seasoning',
    body: 'Every commission starts at our Pandalkudi Road yard, where we inspect cut grain density and select mature hardwood logs suited to your door, chair, or pillar.',
  },
  {
    index: '02.',
    title: 'Milling & Precision Carving',
    body: 'Timber is cut accurately to your site measurements. Decorative columns are turned on rotary CNC machinery, while deity panels and detailing are deeply sculpted.',
  },
  {
    index: '03.',
    title: 'Finishing & Local Delivery',
    body: 'Joints are fitted tightly, surfaces are sanded smooth for natural or glossy polish, and finished woodwork is dispatched safely from Aruppukkottai.',
  },
];

export const QUOTE_CATEGORIES = [
  'Solid Wood Chairs',
  'Carved Main Door',
  'Rotary Carved Pillars',
  'Door & Window Frames (Vasakal)',
  'Dining & Center Tables',
  'Solid Wood Cots & Beds',
  'Seasoned Timber Logs (Retail / Bulk)',
  'Custom Carpentry Order',
];
