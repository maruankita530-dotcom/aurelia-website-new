import { CollectionItem, Handbag, HandbagCategory, JournalArticle } from '../types';

export const IMAGE_CAMILLE = '/src/assets/images/bag_camille_structured_1798550927971.jpg';
export const IMAGE_SERAPHINE = '/src/assets/images/bag_seraphine_hobo_1798550925139.jpg';
export const IMAGE_MARGAUX = '/src/assets/images/bag_margaux_shoulder_1798550926584.jpg';
export const IMAGE_COLETTE = '/src/assets/images/bag_colette_crossbody_1798550928009.jpg';
export const IMAGE_ELISE = '/src/assets/images/bag_elise_mini_1798550927444.jpg';
export const IMAGE_VIVIENNE = '/src/assets/images/bag_vivienne_evening_1798550928369.jpg';

export const HANDBAG_CATEGORIES: HandbagCategory[] = [
  'Shoulder Bags',
  'Crossbody Bags',
  'Mini Bags',
  'Structured Bags',
  'Hobo Bags',
  'Tote Bags',
  'Evening Bags',
];

export const HANDBAGS: Handbag[] = [
  {
    id: 'camille-structured',
    name: 'The Camille Structured Handle',
    subtitle: 'Architectural bridle leather top-handle',
    category: 'Structured Bags',
    collection: 'Atelier Classics',
    price: 1680,
    currency: 'EUR',
    image: IMAGE_CAMILLE,
    imageAlt: 'AURELIA Camille dark chocolate brown vegetable-tanned leather structured top-handle luxury handbag on an antique ivory limestone pedestal',
    material: 'Vegetable-tanned French bridle leather',
    lining: 'Warm cream lambskin suede',
    hardware: 'Brushed antique solid brass turn-lock',
    dimensions: '26 × 19 × 10.5 cm',
    strapDrop: '9 cm handle · 52 cm detachable strap',
    weight: '740 g',
    origin: 'Hand-assembled in Florence, Italy',
    editionNote: 'Signature Archive Silhouette',
    description:
      'Built on a reinforced gusset frame that retains its poised silhouette whether full or empty, The Camille balances crisp architectural lines with hand-burnished edges and a whisper-soft suede interior.',
    careNote: 'Store upright inside the unbleached cotton dust bag with acid-free tissue paper.',
    colorways: [
      { name: 'Chocolate Brown', hex: '#4A332B' },
      { name: 'Burgundy Wine', hex: '#632C3B' },
      { name: 'Antique Ivory', hex: '#EDE3D8' },
    ],
    availability: 'Available to Enquire',
    featured: true,
  },
  {
    id: 'margaux-shoulder',
    name: 'The Margaux Crescent Shoulder',
    subtitle: 'Burgundy box-calfskin day bag',
    category: 'Shoulder Bags',
    collection: 'Atelier Classics',
    price: 1290,
    currency: 'EUR',
    image: IMAGE_MARGAUX,
    imageAlt: 'AURELIA Margaux deep burgundy box-calfskin crescent women’s shoulder bag resting on warm cream Belgian linen beside a dried rose',
    material: 'Full-grain Italian box calfskin',
    lining: 'Muted blush twill cotton',
    hardware: 'Cast antique brass roller buckle',
    dimensions: '24 × 17 × 7.5 cm',
    strapDrop: '24 cm – 31 cm adjustable',
    weight: '510 g',
    origin: 'Hand-stitched in Tuscany, Italy',
    editionNote: 'Parisian Day Silhouette',
    description:
      'Tucked neatly beneath the arm, The Margaux curves softly against wool coats and linen tailoring alike. Its elongated saddle flap fastens with a single understated brass buckle.',
    careNote: 'Buff gently with a dry flannel cloth to deepen the natural lustre of box calfskin.',
    colorways: [
      { name: 'Burgundy Wine', hex: '#632C3B' },
      { name: 'Chocolate Brown', hex: '#4A332B' },
      { name: 'Dusty Rose', hex: '#D8B9B5' },
    ],
    availability: 'Available to Enquire',
    featured: true,
  },
  {
    id: 'colette-crossbody',
    name: 'The Colette Quilted Crossbody',
    subtitle: 'Dusty rose lambskin flap satchel',
    category: 'Crossbody Bags',
    collection: 'Bridal & Ivory',
    price: 1420,
    currency: 'EUR',
    image: IMAGE_COLETTE,
    imageAlt: 'AURELIA Colette dusty rose quilted lambskin crossbody flap handbag with antique brass chain strap on pale travertine stone',
    material: 'Diamond-quilted plongé lambskin',
    lining: 'Dusty rose tonal calfskin',
    hardware: 'Leather-woven antique brass chain',
    dimensions: '22 × 15 × 6.5 cm',
    strapDrop: '54 cm crossbody · 29 cm doubled',
    weight: '480 g',
    origin: 'Crafted in Paris & Milan',
    editionNote: 'Limited Seasonal Tint',
    description:
      'Designed for unhurried movement from gallery mornings to candlelit dinners, The Colette pairs feather-light quilted lambskin with a convertible brass-and-leather strap.',
    careNote: 'Lay chain strap inside tissue wraps to avoid pressure marks on soft quilted lambskin.',
    colorways: [
      { name: 'Dusty Rose', hex: '#D8B9B5' },
      { name: 'Antique Ivory', hex: '#F5EFE7' },
      { name: 'Burgundy Wine', hex: '#632C3B' },
    ],
    availability: 'Available to Enquire',
    featured: true,
  },
  {
    id: 'elise-mini',
    name: 'The Élise Silk-Ribbon Mini',
    subtitle: 'Petite ivory drawstring bucket',
    category: 'Mini Bags',
    collection: 'Bridal & Ivory',
    price: 980,
    currency: 'EUR',
    image: IMAGE_ELISE,
    imageAlt: 'AURELIA Élise antique ivory pebbled leather mini drawstring bucket bag with dusty rose silk ribbon top handle beside a vintage glass perfume bottle',
    material: 'Supple pebbled calfskin & Lyons silk twill',
    lining: 'Raw antique linen',
    hardware: 'Weighted brass drawstring aglets',
    dimensions: '15 × 17 × 11 cm',
    strapDrop: '12 cm tied silk ribbon · 50 cm leather strap',
    weight: '320 g',
    origin: 'Atelier Edition, Lyon & Florence',
    editionNote: 'Small-Batch Atelier Piece',
    description:
      'Proof that romance lives in small gestures. The Élise holds a cardholder, keys, and silk lipstick tube beneath a hand-knotted dusty rose ribbon handle that can be swapped seasonally.',
    careNote: 'Untie and steam the silk ribbon gently from the reverse side if creased.',
    colorways: [
      { name: 'Antique Ivory', hex: '#EDE3D8' },
      { name: 'Dusty Rose', hex: '#D8B9B5' },
      { name: 'Soft Sage', hex: '#A6A58C' },
    ],
    availability: 'Private Allocation',
    featured: false,
  },
  {
    id: 'seraphine-hobo',
    name: 'The Séraphine Suede Hobo',
    subtitle: 'Soft sage Italian suede crescent',
    category: 'Hobo Bags',
    collection: 'Italian Suede',
    price: 1360,
    currency: 'EUR',
    image: IMAGE_SERAPHINE,
    imageAlt: 'AURELIA Séraphine soft sage Italian suede crescent hobo everyday handbag draped gracefully over a vintage walnut wooden chair',
    material: 'Velvety water-resistant Tuscan calf suede',
    lining: 'Natural ivory cotton canvas',
    hardware: 'Satin-finished antique brass zip & rings',
    dimensions: '34 × 27 × 12 cm',
    strapDrop: '28 cm – 34 cm shoulder drop',
    weight: '590 g',
    origin: 'Tanned & sewn in Arezzo, Italy',
    editionNote: 'Journal Featured Piece',
    description:
      'Defined by a fluid crescent drape that softens gently to the body, The Séraphine offers generous interior volume for a paperback, scarf, and daily essentials without rigid bulk.',
    careNote: 'Refresh suede nap periodically with a soft crepe brush and keep away from prolonged rain.',
    colorways: [
      { name: 'Soft Sage', hex: '#A6A58C' },
      { name: 'Chocolate Brown', hex: '#4A332B' },
      { name: 'Warm Sand', hex: '#EDE3D8' },
    ],
    availability: 'Available to Enquire',
    featured: true,
  },
  {
    id: 'celeste-tote',
    name: 'The Céleste Linen & Saddle Tote',
    subtitle: 'Belgian linen carryall framed in bridle leather',
    category: 'Tote Bags',
    collection: 'Italian Suede',
    price: 1180,
    currency: 'EUR',
    plateCode: 'PLATE NO. 06',
    imageAlt: 'Archival line illustration of the AURELIA Céleste heavyweight Belgian linen and bridle leather everyday tote handbag with measurements',
    material: 'Heavyweight Belgian linen & bridle leather trim',
    lining: 'Unbleached woven flax with leather zip pocket',
    hardware: 'Solid antique brass collar studs & protective feet',
    dimensions: '41 × 30 × 15 cm',
    strapDrop: '26 cm rolled shoulder straps',
    weight: '820 g',
    origin: 'Woven in Kortrijk, finished in Florence',
    editionNote: 'Made to Order — 3 Weeks',
    description:
      'The quiet anchor of long studio days and weekend rail journeys. Unbleached heavyweight Belgian linen framed by full-grain chocolate saddle leather keeps a generous carryall unmistakably tailored.',
    careNote: 'Spot clean linen panels lightly with lukewarm water and neutral Marseille soap.',
    colorways: [
      { name: 'Raw Linen & Chocolate', hex: '#4A332B' },
      { name: 'Raw Linen & Burgundy', hex: '#632C3B' },
      { name: 'Warm Cream & Sage', hex: '#A6A58C' },
    ],
    availability: 'Made to Order',
    featured: false,
  },
  {
    id: 'vivienne-evening',
    name: 'The Vivienne Silk Kiss-Lock',
    subtitle: 'Burgundy duchesse satin evening clutch',
    category: 'Evening Bags',
    collection: 'Twilight Silk & Velvet',
    price: 1120,
    currency: 'EUR',
    image: IMAGE_VIVIENNE,
    imageAlt: 'AURELIA Vivienne deep burgundy duchesse silk satin evening handbag clutch with sculpted antique brass kiss-lock clasp on warm cream velvet',
    material: 'Heavyweight Italian duchesse silk satin',
    lining: 'Champagne silk crêpe de Chine',
    hardware: 'Filigree sculpted antique brass kiss-lock frame',
    dimensions: '21 × 13 × 6 cm',
    strapDrop: 'Concealed 46 cm fine brass snake chain',
    weight: '295 g',
    origin: 'Hand-pleated in Como & Paris',
    editionNote: 'Twilight Capsule',
    description:
      'Reserved for candlelit gatherings and formal evenings, The Vivienne drapes lustrous burgundy duchesse silk into soft architectural pleats crowned by a floral-engraved kiss-lock clasp.',
    careNote: 'Avoid perfume contact with silk satin; wrap loosely in archival silk tissue after wear.',
    colorways: [
      { name: 'Burgundy Satin', hex: '#632C3B' },
      { name: 'Antique Ivory Satin', hex: '#F5EFE7' },
      { name: 'Espresso Velvet', hex: '#4A332B' },
    ],
    availability: 'Private Allocation',
    featured: true,
  },
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'atelier-classics',
    slug: 'atelier-classics',
    title: 'Atelier Classics',
    season: 'Permanent Archive',
    subtitle: 'Architectural leathers built to gather patina across decades.',
    description:
      'Anchored by The Camille top-handle and The Margaux crescent shoulder bag, our permanent edit pairs vegetable-tanned bridle hides and box calfskin with solid antique brass fittings.',
    categories: ['Structured Bags', 'Shoulder Bags'],
    heroImage: IMAGE_CAMILLE,
    heroAlt: 'AURELIA Camille chocolate brown structured bridle leather handbag on an antique ivory limestone pedestal',
    featuredBagId: 'camille-structured',
    palette: [
      { name: 'Chocolate Brown', hex: '#4A332B' },
      { name: 'Burgundy Wine', hex: '#632C3B' },
      { name: 'Antique Ivory', hex: '#F5EFE7' },
    ],
  },
  {
    id: 'italian-suede',
    slug: 'italian-suede',
    title: 'Italian Suede & Linen',
    season: 'Autumn / Winter Edit',
    subtitle: 'Unhurried silhouettes crafted in velvety Arezzo suede and Belgian flax.',
    description:
      'Soft shapes made for generous daily carrying—from the slouchy crescent drape of The Séraphine hobo to the structured proportions of The Céleste linen tote.',
    categories: ['Hobo Bags', 'Tote Bags'],
    heroImage: IMAGE_SERAPHINE,
    heroAlt: 'AURELIA Séraphine soft sage Italian suede hobo bag draped over a vintage walnut chair',
    featuredBagId: 'seraphine-hobo',
    palette: [
      { name: 'Soft Sage', hex: '#A6A58C' },
      { name: 'Warm Cream', hex: '#EDE3D8' },
      { name: 'Chocolate Brown', hex: '#4A332B' },
    ],
  },
  {
    id: 'bridal-ivory',
    slug: 'bridal-ivory',
    title: 'Bridal & Ivory',
    season: 'Spring Salon',
    subtitle: 'Luminous pale calfskin, quilted lambskin, and knotted silk ribbons.',
    description:
      'Delicate daytime proportions designed for garden ceremonies, sunlit travels, and heirloom gifting, rendered in dusty rose and antique ivory tones.',
    categories: ['Crossbody Bags', 'Mini Bags'],
    heroImage: IMAGE_ELISE,
    heroAlt: 'AURELIA Élise antique ivory leather mini bucket handbag with dusty rose silk ribbon handle',
    featuredBagId: 'elise-mini',
    palette: [
      { name: 'Antique Ivory', hex: '#F5EFE7' },
      { name: 'Dusty Rose', hex: '#D8B9B5' },
      { name: 'Muted Blush', hex: '#E8D5D1' },
    ],
  },
  {
    id: 'twilight-silk',
    slug: 'twilight-silk',
    title: 'Twilight Silk & Velvet',
    season: 'Evening Capsule',
    subtitle: 'Duchesse silk satin framed in sculpted antique brass.',
    description:
      'An intimate evening study in sheen, drapery, and tactile hardware, made exclusively in small numbered runs for twilight occasions.',
    categories: ['Evening Bags'],
    heroImage: IMAGE_VIVIENNE,
    heroAlt: 'AURELIA Vivienne deep burgundy duchesse silk satin evening handbag clutch with antique brass clasp',
    featuredBagId: 'vivienne-evening',
    palette: [
      { name: 'Burgundy Satin', hex: '#632C3B' },
      { name: 'Warm Cream', hex: '#EDE3D8' },
      { name: 'Espresso Velvet', hex: '#4A332B' },
    ],
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: '7-timeless-handbag-styles',
    slug: '7-timeless-handbag-styles',
    section: 'The Archive',
    title: 'The Handbag Edit: 7 Timeless Styles Every Woman Should Know.',
    shortTitle: '7 Timeless Handbag Styles Every Woman Should Know',
    shareTitle: '7 Timeless Handbag Styles Every Woman Should Know | AURELIA',
    shareDescription:
      'From structured top-handles and crescent shoulder bags to silk evening clutches—discover the seven enduring women’s handbag silhouettes worth knowing.',
    excerpt:
      'Explore the seven foundational handbag silhouettes that endure across decades—from sculpted shoulder bags and quilted crossbodies to duchesse silk evening clutches.',
    author: 'By the AURELIA Editorial Atelier',
    readTime: '7 Minute Read',
    publishedDate: 'Autumn 2026',
    heroImage: IMAGE_CAMILLE,
    heroAlt: 'AURELIA Camille dark chocolate brown structured top-handle luxury handbag on an antique ivory pedestal',
    heroCaption:
      'The Camille Structured Handle — an architectural classic built in vegetable-tanned bridle leather.',
    blocks: [
      {
        type: 'paragraph',
        text: 'Trends arrive with fanfare and fade by the next season, yet seven foundational handbag silhouettes have endured across decades of European fashion. Understanding each shape allows you to build a thoughtful, romantic handbag wardrobe where every piece serves a distinct purpose.',
      },
      { type: 'heading', text: '1. Shoulder Bags' },
      {
        type: 'paragraph',
        text: 'Tucked neatly beneath the arm, the classic ',
        linkedCategory: 'Shoulder Bags',
        linkedText: 'shoulder bag',
      },
      { type: 'heading', text: '2. Crossbody Bags' },
      {
        type: 'paragraph',
        text: 'Designed for movement, a ',
        linkedCategory: 'Crossbody Bags',
        linkedText: 'crossbody bag',
      },
      { type: 'heading', text: '3. Mini Bags' },
      {
        type: 'paragraph',
        text: 'Proof that romance lives in small gestures, ',
        linkedCategory: 'Mini Bags',
        linkedText: 'mini bags',
      },
      { type: 'heading', text: '4. Structured Handbags' },
      {
        type: 'paragraph',
        text: 'Characterised by crisp lines, reinforced bases, and top handles, ',
        linkedCategory: 'Structured Bags',
        linkedText: 'structured handbags',
      },
      {
        type: 'figure',
        image: IMAGE_SERAPHINE,
        imageAlt: 'AURELIA Séraphine soft sage Italian suede hobo handbag draped over a vintage wooden chair',
        caption: 'The Séraphine Suede Hobo — soft sage Italian suede with an unhurried crescent drape.',
        featuredBagId: 'seraphine-hobo',
      },
      { type: 'heading', text: '5. Hobo Bags' },
      {
        type: 'paragraph',
        text: 'Defined by a soft, slouchy crescent curve, ',
        linkedCategory: 'Hobo Bags',
        linkedText: 'hobo bags',
      },
      { type: 'heading', text: '6. Tote Bags' },
      {
        type: 'paragraph',
        text: 'The backbone of busy workdays, college lectures, and weekend getaways, ',
        linkedCategory: 'Tote Bags',
        linkedText: 'tote bags',
      },
      { type: 'heading', text: '7. Evening Bags' },
      {
        type: 'paragraph',
        text: 'Reserved for twilight and celebration, ',
        linkedCategory: 'Evening Bags',
        linkedText: 'evening bags',
      },
      { type: 'heading', text: 'Conclusion' },
      {
        type: 'paragraph',
        text: 'A curated collection does not require dozens of bags—only the right silhouettes crafted with lasting care. Visit our ',
        linkToShop: true,
        shopLinkText: 'full handbag catalogue',
      },
    ],
    relatedIds: ['choosing-perfect-handbag', 'day-to-night-styling'],
  },
  {
    id: 'choosing-perfect-handbag',
    slug: 'choosing-perfect-handbag',
    section: 'Guide',
    title: 'The Art of Choosing the Perfect Handbag',
    shortTitle: 'The Art of Choosing the Perfect Handbag',
    shareTitle: 'How to Choose the Perfect Luxury Handbag | AURELIA Journal',
    shareDescription:
      'Proportion, leather grain, antique brass patina, and handbag care—an atelier guide to selecting elegant everyday handbags built to last.',
    excerpt:
      'Proportion, hide grain, strap drop, and patina—a quiet atelier guide to selecting a leather companion meant to be carried for decades.',
    author: 'By the AURELIA Editorial Atelier',
    readTime: '5 Minute Read',
    publishedDate: 'Late Summer 2026',
    heroImage: IMAGE_MARGAUX,
    heroAlt: 'AURELIA Margaux burgundy box-calfskin women’s crescent shoulder bag resting on warm cream Belgian linen',
    heroCaption: 'The Margaux Crescent Shoulder — hand-stitched in full-grain Italian box calfskin.',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Choosing a lasting handbag begins long before colour catches the eye. At our fitting tables in Paris and London, we encourage guests to consider three quiet qualities first: proportion against the coat you wear most, the tactile weight of the leather when unfilled, and how the interior welcomes the objects you truly carry.',
      },
      { type: 'heading', text: 'Proportion & Everyday Rhythm' },
      {
        type: 'paragraph',
        text: 'A bag that overwhelms the shoulder invites fatigue, while one too slight forces constant compromise. Measure your everyday essentials flat across a linen cloth—wallet, spectacles, keys, and perhaps a slender notebook—and let that footprint guide your choice between a structured 26 cm top-handle and a forgiving hobo curve.',
      },
      {
        type: 'quote',
        text: 'True elegance reveals itself after the fiftieth carry, when the handle softens to the palm and the brass clasps take on a quiet warmth.',
        attribution: 'AURELIA Master Patternmaker, Florence',
      },
      { type: 'heading', text: 'Reading Leather Character' },
      {
        type: 'callout',
        items: [
          {
            label: 'Bridle & Box Calfskin',
            detail: 'Smooth, dense grain that holds crisp architectural lines and develops a luminous patina with gentle buffing.',
          },
          {
            label: 'Tuscan Calf Suede',
            detail: 'Brushed velvety nap offering rich tonal depth in muted sages, warm sands, and espresso browns.',
          },
          {
            label: 'Plongé Lambskin',
            detail: 'Feather-light softness suited to diamond quilting and close-to-the-body crossbody satchels.',
          },
        ],
      },
      {
        type: 'figure',
        image: IMAGE_COLETTE,
        imageAlt: 'AURELIA Colette dusty rose quilted lambskin crossbody flap handbag with antique brass chain on travertine',
        caption: 'The Colette Quilted Crossbody — dusty rose plongé lambskin paired with woven antique brass.',
        featuredBagId: 'colette-crossbody',
      },
      { type: 'heading', text: 'Hardware That Ages Gracefully' },
      {
        type: 'paragraph',
        text: 'Uncoated or lightly patinated solid brass ages alongside vegetable-tanned leather rather than peeling or flashing harshly under natural light. Listen for the reassuring click of a well-fitted turn-lock and inspect the stitching cadence along gusset stress points.',
      },
      {
        type: 'paragraph',
        text: 'When you are ready to compare silhouettes in person or online, browse our ',
        linkToShop: true,
        shopLinkText: 'complete atelier catalogue',
      },
    ],
    relatedIds: ['7-timeless-handbag-styles', 'day-to-night-styling'],
  },
  {
    id: 'day-to-night-styling',
    slug: 'day-to-night-styling',
    section: 'Styling',
    title: 'From Day to Night: Styling Your Handbag for Every Occasion',
    shortTitle: 'From Day to Night: Styling Your Handbag for Every Occasion',
    shareTitle: 'From Day to Night: Handbag Styling Guide | AURELIA Journal',
    shareDescription:
      'Effortless handbag styling tips to transition from structured daytime totes and shoulder bags to luminous silk evening handbags after twilight.',
    excerpt:
      'How subtle transitions in texture, strap length, and silhouette carry your wardrobe effortlessly from morning light to twilight gatherings.',
    author: 'By the AURELIA Editorial Atelier',
    readTime: '6 Minute Read',
    publishedDate: 'Early Autumn 2026',
    heroImage: IMAGE_VIVIENNE,
    heroAlt: 'AURELIA Vivienne burgundy duchesse silk evening handbag clutch with sculpted antique brass kiss-lock clasp on cream velvet',
    heroCaption: 'The Vivienne Silk Kiss-Lock — pleated burgundy duchesse satin photographed at twilight.',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'The most composed wardrobes rarely rely on dramatic costume changes. Moving gracefully from morning appointments into an evening supper is often a matter of shortening a strap, trading supple canvas for duchesse silk, and paring your carry down to what belongs in candlelight.',
      },
      { type: 'heading', text: 'Morning: Room & Architecture' },
      {
        type: 'paragraph',
        text: 'Begin the day with calm structure. A bridle leather top-handle or framed Belgian linen tote anchors relaxed knitwear and tailored wool trousers alike, offering generous room for papers and sunglasses without losing composure.',
      },
      { type: 'heading', text: 'Afternoon: Hands-Free Ease' },
      {
        type: 'paragraph',
        text: 'As daylight shifts warmer and itineraries turn toward galleries or cafés, a quilted crossbody or tucked shoulder bag keeps silhouettes fluid. Muted blush, sage, and wine tones pair harmoniously with oatmeal cashmere, cream silk, and navy outerwear.',
      },
      {
        type: 'figure',
        image: IMAGE_ELISE,
        imageAlt: 'AURELIA Élise antique ivory leather mini bucket handbag with dusty rose silk ribbon handle beside a fluted perfume bottle',
        caption: 'The Élise Silk-Ribbon Mini — antique ivory pebbled calfskin with detachable Lyons silk tie.',
        featuredBagId: 'elise-mini',
      },
      { type: 'heading', text: 'Twilight: Luminous Restraint' },
      {
        type: 'paragraph',
        text: 'When evening arrives, allow texture rather than scale to speak. Tuck the fine snake chain inside a silk satin kiss-lock clutch and carry it lightly against dark velvet, black silk, or champagne satin. What remains inside is deliberately poetic: keys, silk powder, and a deep rose lip colour.',
      },
      {
        type: 'paragraph',
        text: 'Explore silhouettes conceived specifically for evening and twilight occasions inside our ',
        linkToShop: true,
        shopLinkText: 'Evening Bags archive',
        linkedCategory: 'Evening Bags',
      },
    ],
    relatedIds: ['7-timeless-handbag-styles', 'choosing-perfect-handbag'],
  },
];

// Full paragraph continuation copy matching the exact Stitch export for the flagship article
export const FLAGSHIP_PARAGRAPH_ENDINGS: Record<string, { afterLink: string }> = {
  'Shoulder Bags': {
    afterLink:
      ' is the emblem of effortless Parisian chic. Whether sculpted in a sleek crescent or a soft flap silhouette, it balances comfort and polish from morning meetings to dinner.',
  },
  'Crossbody Bags': {
    afterLink:
      ' distributes weight evenly across the torso while keeping your hands free. Look for quilted lambskin or vintage-inspired satchel flaps with adjustable leather-and-brass straps.',
  },
  'Mini Bags': {
    afterLink:
      ' distil your carry to pure essentials—a lipstick, keys, and cardholder. Silk-ribbon top handles and petite drawstring buckets add whimsical charm to both daytime dresses and evening tailoring.',
  },
  'Structured Bags': {
    afterLink:
      ' hold their architectural form whether full or empty. They bring quiet authority to formal occasions and tailored coats.',
  },
  'Hobo Bags': {
    afterLink:
      ' mould gently to the body. Crafted in velvety suede or supple grained calfskin, they offer generous interior room with an unmistakably bohemian-romantic sensibility.',
  },
  'Tote Bags': {
    afterLink:
      ' pair open, accessible capacity with refined proportions. Heavyweight Belgian linen framed in saddle leather keeps a large carryall looking tailored rather than utilitarian.',
  },
  'Evening Bags': {
    afterLink:
      ' trade everyday leather for luminous duchesse silk satin, plush velvet, and sculpted antique-brass kiss-lock frames.',
  },
};

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
}
