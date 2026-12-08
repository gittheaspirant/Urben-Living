/**
 * Urben Living — Product Catalog Data
 * Contains 24 curated furniture pieces across 5 categories:
 * Beds, Dining, Seating, Tables, Storage
 * All prices are illustrative in Indian Rupees (INR) for an academic project.
 */

const PRODUCTS = [
  // ===================== BEDS (5) =====================
  {
    id: "ul-bed-01",
    name: "Jaipur Carved Sheesham Bed",
    category: "Beds",
    room: "Bedroom",
    price: 54999,
    originalPrice: 64999,
    material: "Sheesham",
    materialsList: "Solid Sheesham Wood, Navy Cotton Velvet, Brushed Brass Inlay",
    finish: "Warm Honey Sheesham Gloss",
    dimensions: "L 216 cm × W 192 cm × H 122 cm (King)",
    weight: "98 kg",
    warranty: "5-Year Structural Timber Warranty",
    delivery: "Free White-Glove Delivery & Assembly in 7–10 Days",
    care: "Dust wood surfaces weekly with a soft dry cloth. Vacuum velvet panels gently with a soft brush attachment.",
    description: "Inspired by Rajasthan's heritage woodwork, the Jaipur Carved Sheesham Bed pairs hand-carved floral footboard panels with plush navy velvet vertical channeling framed by slim brass inlay strips.",
    images: [
      "assets/images/beds/jaipur-carved-sheesham-bed.jpg",
      "assets/images/storage/cane-weave-bedside-table.jpg"
    ],
    tags: ["bestseller", "featured", "solid-wood", "velvet"],
    popularity: 99,
    isNew: false,
    inStock: true
  },
  {
    id: "ul-bed-02",
    name: "Heritage Four-Poster Canopy Bed",
    category: "Beds",
    room: "Bedroom",
    price: 72999,
    originalPrice: 84999,
    material: "Walnut",
    materialsList: "Seasoned Solid Teak & Walnut Wood, Cream Linen Upholstery",
    finish: "Rich Colonial Walnut Stain",
    dimensions: "L 220 cm × W 190 cm × H 214 cm (King)",
    weight: "118 kg",
    warranty: "5-Year Structural Timber Warranty",
    delivery: "Free White-Glove Delivery & Assembly in 10–14 Days",
    care: "Avoid direct prolonged sunlight. Wipe timber with a lightly dampened microfiber cloth and buff dry immediately.",
    description: "An architectural centrepiece featuring lathe-turned fluted canopy posts, delicate finial caps, and a curved ivory linen-upholstered headboard designed for serene master suites.",
    images: [
      "assets/images/beds/heritage-four-poster-bed.jpg",
      "assets/images/storage/colonial-three-drawer-nightstand.jpg"
    ],
    tags: ["bestseller", "featured", "canopy"],
    popularity: 95,
    isNew: false,
    inStock: true
  },
  {
    id: "ul-bed-03",
    name: "Jodhpur Cane-Back Platform Bed",
    category: "Beds",
    room: "Bedroom",
    price: 46999,
    originalPrice: 52999,
    material: "Rattan",
    materialsList: "Solid Walnut Wood Frame, Handwoven Natural Rattan Cane, Brass Caps",
    finish: "Natural Matte Walnut",
    dimensions: "L 214 cm × W 168 cm × H 108 cm (Queen)",
    weight: "74 kg",
    warranty: "5-Year Structural Timber Warranty",
    delivery: "Free White-Glove Delivery & Assembly in 7–10 Days",
    care: "Brush rattan webbing lightly with a soft dry brush. Condition solid wood every 12 months with beeswax polish.",
    description: "Softly rounded walnut corners frame twin panels of airy handwoven cane webbing, resting on tapered legs finished with brushed brass ferrules.",
    images: [
      "assets/images/beds/jodhpur-cane-platform-bed.jpg",
      "assets/images/storage/cane-weave-bedside-table.jpg"
    ],
    tags: ["new", "featured", "rattan"],
    popularity: 92,
    isNew: true,
    inStock: true
  },
  {
    id: "ul-bed-04",
    name: "Udaipur Wingback Velvet Bed",
    category: "Beds",
    room: "Bedroom",
    price: 58999,
    originalPrice: 66999,
    material: "Velvet",
    materialsList: "Deep Navy Performance Velvet, Solid Sheesham Trim, Brass Ferrules",
    finish: "Honey Sheesham & Deep Navy",
    dimensions: "L 218 cm × W 188 cm × H 124 cm (King)",
    weight: "88 kg",
    warranty: "5-Year Structural Warranty",
    delivery: "Free White-Glove Delivery & Assembly in 7–10 Days",
    care: "Blot spills immediately with a clean absorbent cloth. Keep velvet away from direct heat sources.",
    description: "Tailored vertical channel quilting in deep indigo-navy velvet meets a solid sheesham perimeter plinth and tapered brass-capped feet.",
    images: [
      "assets/images/beds/udaipur-wingback-velvet-bed.jpg",
      "assets/images/beds/jaipur-carved-sheesham-bed.jpg"
    ],
    tags: ["new", "velvet"],
    popularity: 88,
    isNew: true,
    inStock: true
  },
  {
    id: "ul-bed-05",
    name: "Awadh Low-Profile Sheesham Bed",
    category: "Beds",
    room: "Bedroom",
    price: 39999,
    originalPrice: 45999,
    material: "Sheesham",
    materialsList: "100% Kiln-Dried Solid Sheesham Wood",
    finish: "Natural Honey Teak Oil",
    dimensions: "L 212 cm × W 166 cm × H 94 cm (Queen)",
    weight: "72 kg",
    warranty: "5-Year Structural Timber Warranty",
    delivery: "Free White-Glove Delivery & Assembly in 5–8 Days",
    care: "Wipe with a dry cloth along the wood grain; avoid abrasive chemical cleaners.",
    description: "Clean horizontal slats and visible mortise-and-tenon joinery highlight the rich organic grain of sustainably sourced Indian sheesham.",
    images: [
      "assets/images/beds/awadh-low-profile-bed.svg"
    ],
    tags: ["minimalist", "solid-wood"],
    popularity: 81,
    isNew: false,
    inStock: true
  },

  // ===================== DINING (5) =====================
  {
    id: "ul-din-01",
    name: "Nizam Oval Cross-Base Dining Table",
    category: "Dining",
    room: "Dining",
    price: 42999,
    originalPrice: 49999,
    material: "Sheesham",
    materialsList: "Solid Sheesham Oval Top, Powder-Coated Matte Steel X-Base",
    finish: "Warm Amber Sheesham & Matte Black Steel",
    dimensions: "L 180 cm × W 105 cm × H 76 cm (Seats 6)",
    weight: "64 kg",
    warranty: "5-Year Frame & Top Warranty",
    delivery: "Free White-Glove Delivery & Assembly in 7–10 Days",
    care: "Use placemats and coasters for hot dishes. Wipe spills promptly with a damp cloth and dry.",
    description: "A sculptural oval solid-wood tabletop encourages conversation, anchored by an architectural matte-black steel X-pedestal for generous legroom.",
    images: [
      "assets/images/dining/nizam-oval-dining-table.jpg"
    ],
    tags: ["bestseller", "featured", "dining"],
    popularity: 97,
    isNew: false,
    inStock: true
  },
  {
    id: "ul-din-02",
    name: "Deccan Live-Edge Walnut Dining Table",
    category: "Dining",
    room: "Dining",
    price: 68999,
    originalPrice: 78999,
    material: "Walnut",
    materialsList: "Solid Acacia-Walnut Live-Edge Slab, Interlocking Timber X-Base",
    finish: "Deep Roasted Walnut Matte Seal",
    dimensions: "L 215 cm × W 100 cm × H 76 cm (Seats 6–8)",
    weight: "86 kg",
    warranty: "5-Year Structural Timber Warranty",
    delivery: "Free White-Glove Delivery & Assembly in 10–12 Days",
    care: "Maintain indoor humidity between 40–60%. Re-oil edges annually with food-safe wood oil.",
    description: "Hand-selected organic live-edge timber meets precision-milled interlocking walnut X-base joinery—built to anchor grand family gatherings.",
    images: [
      "assets/images/dining/deccan-live-edge-dining-table.jpg",
      "assets/images/dining/walnut-x-base-joinery.jpg"
    ],
    tags: ["bestseller", "featured", "craftsmanship"],
    popularity: 98,
    isNew: false,
    inStock: true
  },
  {
    id: "ul-din-03",
    name: "Bistro Carrara Marble Cafe Table",
    category: "Dining",
    room: "Cafe & Hospitality",
    price: 22999,
    originalPrice: 26999,
    material: "Marble",
    materialsList: "Honed White Indian Marble Top, Cast-Iron Pedestal Base",
    finish: "Natural Honed Marble & Antique Black Iron",
    dimensions: "Dia 80 cm × H 75 cm (Seats 2)",
    weight: "38 kg",
    warranty: "3-Year Structural Warranty",
    delivery: "Free Delivery in 5–7 Days",
    care: "Clean marble with pH-neutral stone cleaner only; avoid acidic citrus or vinegar cleaners.",
    description: "A timeless European-inspired cafe silhouette featuring a bevelled white marble top balanced on a heritage cast-iron scrolled base.",
    images: [
      "assets/images/dining/carrara-marble-bistro-table.jpg"
    ],
    tags: ["bestseller", "cafe", "marble"],
    popularity: 94,
    isNew: false,
    inStock: true
  },
  {
    id: "ul-din-04",
    name: "Noir Marble High Bar Table",
    category: "Dining",
    room: "Cafe & Hospitality",
    price: 26499,
    originalPrice: 30999,
    material: "Marble",
    materialsList: "Black Veined Marble Top, Powder-Coated Steel Pedestal",
    finish: "Polished Noir Marble & Satin Black Steel",
    dimensions: "Dia 75 cm × H 105 cm (Bar Height)",
    weight: "42 kg",
    warranty: "3-Year Structural Warranty",
    delivery: "Free Delivery in 5–7 Days",
    care: "Wipe marble surface with a soft damp cloth after use; use coasters under chilled glassware.",
    description: "Designed for boutique hospitality lounges and apartment breakfast corners, pairing dramatic black marble veining with a sleek column base.",
    images: [
      "assets/images/dining/noir-marble-bar-table.jpg"
    ],
    tags: ["new", "cafe", "marble"],
    popularity: 87,
    isNew: true,
    inStock: true
  },
  {
    id: "ul-din-05",
    name: "Malabar 6-Seater Sheesham Dining Table",
    category: "Dining",
    room: "Dining",
    price: 44999,
    originalPrice: 51999,
    material: "Sheesham",
    materialsList: "Solid Sheesham Wood, Flush Antique Brass Corner Inlays",
    finish: "Warm Honey Walnut",
    dimensions: "L 175 cm × W 90 cm × H 76 cm (Seats 6)",
    weight: "62 kg",
    warranty: "5-Year Structural Timber Warranty",
    delivery: "Free White-Glove Delivery & Assembly in 7–10 Days",
    care: "Dust regularly and polish with a dry lint-free cloth. Use trivets under hot cookware.",
    description: "Clean-lined rectangular dining table crafted from seasoned sheesham with softly chamfered edges and subtle flush brass corner inlays.",
    images: [
      "assets/images/dining/malabar-sheesham-dining-table.jpg",
      "assets/images/dining/walnut-x-base-joinery.jpg"
    ],
    tags: ["solid-wood", "dining"],
    popularity: 84,
    isNew: false,
    inStock: true
  },

  // ===================== SEATING (6) =====================
  {
    id: "ul-sea-01",
    name: "Amber Velvet & Cane Lounge Armchair",
    category: "Seating",
    room: "Living",
    price: 24999,
    originalPrice: 28999,
    material: "Velvet",
    materialsList: "Mustard-Amber Velvet, Curved Walnut Armrests, Handwoven Rattan Cane, Brass Caps",
    finish: "Dark Walnut & Amber Gold",
    dimensions: "W 70 cm × D 74 cm × H 82 cm",
    weight: "18 kg",
    warranty: "3-Year Frame & Upholstery Warranty",
    delivery: "Free Delivery in 5–7 Days",
    care: "Lightly vacuum upholstery weekly. Brush cane side panels gently with a soft dry brush.",
    description: "Our signature accent chair blends plush mustard-amber velvet cushioning with sculpted walnut wrap-around arms inset with breathable natural cane.",
    images: [
      "assets/images/seating/amber-velvet-cane-armchair.jpg"
    ],
    tags: ["bestseller", "featured", "velvet", "rattan", "cafe"],
    popularity: 99,
    isNew: false,
    inStock: true
  },
  {
    id: "ul-sea-02",
    name: "Saddle Woven-Back Dining Chair (Set of 2)",
    category: "Seating",
    room: "Dining",
    price: 19999,
    originalPrice: 23999,
    material: "Walnut",
    materialsList: "Ebonized Solid Wood Frame, Vegetable-Tanned Leather Strap Back & Seat",
    finish: "Ebonized Charcoal & Cognac Tan",
    dimensions: "W 50 cm × D 53 cm × H 81 cm (Each)",
    weight: "15 kg (Pair)",
    warranty: "3-Year Structural Warranty",
    delivery: "Free Delivery in 5–7 Days",
    care: "Condition leather straps every 6 months with neutral leather balm; wipe wood frame dry.",
    description: "Crafted with hand-woven cognac saddle leather backrests and tailored padded seats, designed to pair effortlessly with our Deccan and Nizam tables.",
    images: [
      "assets/images/seating/saddle-woven-dining-chair.jpg",
      "assets/images/dining/deccan-live-edge-dining-table.jpg"
    ],
    tags: ["new", "dining"],
    popularity: 90,
    isNew: true,
    inStock: true
  },
  {
    id: "ul-sea-03",
    name: "Parisian Seagrass Bistro Chair (Set of 2)",
    category: "Seating",
    room: "Cafe & Hospitality",
    price: 14999,
    originalPrice: 17999,
    material: "Rattan",
    materialsList: "Matte Black Solid Wood Frame, Hand-Twisted Natural Seagrass Seat",
    finish: "Satin Ebony Black & Natural Seagrass",
    dimensions: "W 47 cm × D 50 cm × H 80 cm (Each)",
    weight: "12 kg (Pair)",
    warranty: "2-Year Structural Warranty",
    delivery: "Free Delivery in 4–6 Days",
    care: "Keep seagrass dry and dust with a soft brush. Spot clean spills immediately without soaking.",
    description: "Lightweight yet commercial-grade cafe seating combining curved black hardwood backrests with tactile handwoven seagrass seats.",
    images: [
      "assets/images/seating/parisian-seagrass-chair.jpg",
      "assets/images/dining/carrara-marble-bistro-table.jpg"
    ],
    tags: ["cafe", "dining"],
    popularity: 86,
    isNew: false,
    inStock: true
  },
  {
    id: "ul-sea-04",
    name: "Ivory Boucle Counter Bar Stool (Set of 2)",
    category: "Seating",
    room: "Cafe & Hospitality",
    price: 21499,
    originalPrice: 24999,
    material: "Steel",
    materialsList: "Textured Ivory Boucle Upholstery, Powder-Coated Steel Frame",
    finish: "Matte Black Steel & Ivory Boucle",
    dimensions: "W 52 cm × D 50 cm × H 98 cm (Seat H 72 cm)",
    weight: "17 kg (Pair)",
    warranty: "3-Year Frame Warranty",
    delivery: "Free Delivery in 5–7 Days",
    care: "Spot clean boucle fabric with mild upholstery foam cleaner; wipe steel legs with dry cloth.",
    description: "Minimalist architectural steel lines cradle curved ivory bolster backrests and high-resilience cushioned seats for kitchen islands and cocktail bars.",
    images: [
      "assets/images/seating/ivory-boucle-bar-stool.jpg",
      "assets/images/dining/noir-marble-bar-table.jpg"
    ],
    tags: ["new", "cafe"],
    popularity: 83,
    isNew: true,
    inStock: true
  },
  {
    id: "ul-sea-05",
    name: "Rajputana 3-Seater Velvet Sofa",
    category: "Seating",
    room: "Living",
    price: 64999,
    originalPrice: 74999,
    material: "Velvet",
    materialsList: "Deep Navy Performance Velvet, Solid Walnut & Cane Frame, Brass Tips",
    finish: "Deep Navy & Warm Walnut",
    dimensions: "L 210 cm × D 88 cm × H 82 cm",
    weight: "58 kg",
    warranty: "5-Year Frame & Spring Warranty",
    delivery: "Free White-Glove Delivery in 7–12 Days",
    care: "Rotate bench cushions monthly for even wear. Vacuum velvet gently with a soft brush nozzle.",
    description: "A jewel-toned living room anchor featuring deep navy velvet upholstery wrapped in a sculpted walnut and woven cane outer cradle.",
    images: [
      "assets/images/seating/rajputana-velvet-sofa.jpg"
    ],
    tags: ["bestseller", "featured", "velvet"],
    popularity: 96,
    isNew: true,
    inStock: true
  },
  {
    id: "ul-sea-06",
    name: "Kochi Rattan & Teak Lounge Chair",
    category: "Seating",
    room: "Living",
    price: 21999,
    originalPrice: 25499,
    material: "Rattan",
    materialsList: "Solid Teak Wood Frame, Natural Rattan Cane Back, Cream Cotton-Linen Cushions",
    finish: "Natural Honey Teak",
    dimensions: "W 68 cm × D 76 cm × H 78 cm",
    weight: "15 kg",
    warranty: "3-Year Structural Warranty",
    delivery: "Free Delivery in 5–7 Days",
    care: "Zip-off cushion covers are dry-clean friendly. Dust teak frame and cane regularly.",
    description: "Breezy coastal modernism expressed through angled solid teak armrests, an airy rattan backrest, and sink-in oatmeal linen cushions.",
    images: [
      "assets/images/seating/kochi-rattan-lounge-chair.svg"
    ],
    tags: ["rattan", "living"],
    popularity: 89,
    isNew: false,
    inStock: true
  },

  // ===================== TABLES (4) =====================
  {
    id: "ul-tab-01",
    name: "Solapur Fluted Walnut Coffee Table",
    category: "Tables",
    room: "Living",
    price: 23999,
    originalPrice: 27999,
    material: "Walnut",
    materialsList: "Solid Walnut Wood, Brushed Brass Plinth Trim",
    finish: "Satin Natural Walnut",
    dimensions: "Dia 90 cm × H 40 cm",
    weight: "24 kg",
    warranty: "5-Year Structural Timber Warranty",
    delivery: "Free Delivery in 5–7 Days",
    care: "Always use coasters under hot or icy mugs. Dust fluted grooves with a soft dry brush.",
    description: "A tactile round drum coffee table sculpted with vertical fluted walnut tambour detailing and grounded by a subtle brushed brass base ring.",
    images: [
      "assets/images/tables/solapur-fluted-coffee-table.svg"
    ],
    tags: ["new", "living"],
    popularity: 91,
    isNew: true,
    inStock: true
  },
  {
    id: "ul-tab-02",
    name: "Bikaner Marble & Brass Nesting Tables",
    category: "Tables",
    room: "Living",
    price: 18999,
    originalPrice: 22499,
    material: "Marble",
    materialsList: "Honed White Banswara Marble Tops, Antique Brushed Brass Steel Frames",
    finish: "Honed White Marble & Antique Brass",
    dimensions: "Large: Dia 60 × H 46 cm | Small: Dia 45 × H 40 cm",
    weight: "21 kg (Set of 2)",
    warranty: "3-Year Frame Warranty",
    delivery: "Free Delivery in 4–6 Days",
    care: "Wipe marble tops with mild stone soap; buff brass frames with a dry microfiber cloth.",
    description: "Two versatile circular tables crafted from natural Indian marble and slim antique-brass frames that tuck together or style separately.",
    images: [
      "assets/images/tables/bikaner-marble-nesting-tables.svg"
    ],
    tags: ["marble", "living"],
    popularity: 85,
    isNew: false,
    inStock: true
  },
  {
    id: "ul-tab-03",
    name: "Varanasi Cane-Shelf Console Table",
    category: "Tables",
    room: "Living",
    price: 24499,
    originalPrice: 28999,
    material: "Sheesham",
    materialsList: "Solid Sheesham Wood, Woven Rattan Lower Shelf, Solid Brass Knobs",
    finish: "Warm Honey Sheesham",
    dimensions: "L 125 cm × D 38 cm × H 78 cm",
    weight: "26 kg",
    warranty: "5-Year Structural Timber Warranty",
    delivery: "Free Delivery in 5–8 Days",
    care: "Wipe wood surface dry; avoid overloading upper drawers beyond 10 kg each.",
    description: "Designed for refined foyers and sofa backs, combining twin utility drawers, brass pulls, and an open handwoven cane lower display shelf.",
    images: [
      "assets/images/tables/varanasi-cane-console-table.svg"
    ],
    tags: ["rattan", "solid-wood"],
    popularity: 82,
    isNew: false,
    inStock: true
  },
  {
    id: "ul-tab-04",
    name: "Jaipur Solid Wood Study Desk",
    category: "Tables",
    room: "Living",
    price: 27999,
    originalPrice: 32999,
    material: "Sheesham",
    materialsList: "Solid Sheesham Wood, Rattan Cane Drawer Fronts, Brass Tips & Pulls",
    finish: "Honey Teak Matte",
    dimensions: "L 130 cm × D 62 cm × H 75 cm",
    weight: "31 kg",
    warranty: "5-Year Structural Timber Warranty",
    delivery: "Free Delivery & Assembly in 6–8 Days",
    care: "Use a desk mat for heavy writing; wipe wood grain along its natural direction.",
    description: "An inspiring home-office desk featuring smoothly rounded corners, two cane-front storage drawers, and brass-capped mid-century legs.",
    images: [
      "assets/images/tables/jaipur-sheesham-study-desk.svg"
    ],
    tags: ["new", "solid-wood"],
    popularity: 87,
    isNew: true,
    inStock: true
  },

  // ===================== STORAGE / BEDSIDE (4) =====================
  {
    id: "ul-sto-01",
    name: "Cane Weave 2-Drawer Bedside Table",
    category: "Storage",
    room: "Bedroom",
    price: 13499,
    originalPrice: 15999,
    material: "Rattan",
    materialsList: "Solid Wood Rounded Frame, Handwoven Rattan Drawer Fronts, Brass Knobs & Leg Tips",
    finish: "Warm Honey Oak-Sheesham",
    dimensions: "W 48 cm × D 40 cm × H 56 cm",
    weight: "14 kg",
    warranty: "3-Year Structural Warranty",
    delivery: "Free Delivery in 4–6 Days (No Assembly Required)",
    care: "Dust drawers with a dry cloth; gently vacuum cane webbing with a soft brush attachment.",
    description: "Our signature bedside companion crafted with smoothly radiused solid wood edges, two airy handwoven cane drawers, brushed brass knobs, and gold-tipped tapered legs.",
    images: [
      "assets/images/storage/cane-weave-bedside-table.jpg",
      "assets/images/beds/jaipur-carved-sheesham-bed.jpg"
    ],
    tags: ["bestseller", "featured", "rattan"],
    popularity: 99,
    isNew: false,
    inStock: true
  },
  {
    id: "ul-sto-02",
    name: "Colonial 3-Drawer Walnut Nightstand",
    category: "Storage",
    room: "Bedroom",
    price: 15999,
    originalPrice: 18999,
    material: "Walnut",
    materialsList: "Solid Walnut Wood, Antique Brass Ring Pulls, Turned Bun Feet",
    finish: "Heritage Colonial Walnut",
    dimensions: "W 52 cm × D 42 cm × H 64 cm",
    weight: "19 kg",
    warranty: "5-Year Structural Timber Warranty",
    delivery: "Free Delivery in 5–7 Days",
    care: "Polish periodically with natural wax; keep away from damp walls.",
    description: "The matching companion to our Heritage Four-Poster Bed, offering three dovetailed drawers with bevelled fronts and classic antique brass pulls.",
    images: [
      "assets/images/storage/colonial-three-drawer-nightstand.jpg",
      "assets/images/beds/heritage-four-poster-bed.jpg"
    ],
    tags: ["solid-wood", "bedroom"],
    popularity: 86,
    isNew: false,
    inStock: true
  },
  {
    id: "ul-sto-03",
    name: "Surya Cane & Sheesham Sideboard",
    category: "Storage",
    room: "Dining",
    price: 41999,
    originalPrice: 48999,
    material: "Sheesham",
    materialsList: "Solid Sheesham Wood, Woven Rattan Door Panels, Brushed Brass Hardware",
    finish: "Warm Honey Sheesham",
    dimensions: "L 160 cm × D 45 cm × H 78 cm",
    weight: "52 kg",
    warranty: "5-Year Structural Timber Warranty",
    delivery: "Free White-Glove Delivery in 7–10 Days",
    care: "Adjust internal shelf pegs when empty; clean glass/ceramics before placing inside.",
    description: "A spacious 4-door dining credenza offering generous tableware storage behind breathable handwoven cane panels and rounded solid wood framing.",
    images: [
      "assets/images/storage/surya-cane-sideboard.svg"
    ],
    tags: ["bestseller", "rattan", "dining"],
    popularity: 93,
    isNew: true,
    inStock: true
  },
  {
    id: "ul-sto-04",
    name: "Darbar Tall Sheesham Bookshelf",
    category: "Storage",
    room: "Living",
    price: 34999,
    originalPrice: 39999,
    material: "Sheesham",
    materialsList: "Solid Sheesham Wood, Lower Rattan Cane Cabinet Doors, Brass Pulls",
    finish: "Rich Walnut-Sheesham",
    dimensions: "W 95 cm × D 38 cm × H 185 cm",
    weight: "48 kg",
    warranty: "5-Year Structural Timber Warranty",
    delivery: "Free White-Glove Delivery & Wall-Anchor Setup in 7–10 Days",
    care: "Distribute heavy books evenly across shelves; use included anti-tip wall strap.",
    description: "Four generous open display tiers sit above a concealed twin-door cane cabinet—merging library elegance with clutter-free living storage.",
    images: [
      "assets/images/storage/darbar-sheesham-bookshelf.svg"
    ],
    tags: ["solid-wood", "living"],
    popularity: 80,
    isNew: false,
    inStock: true
  }
];

/**
 * Format numeric INR price with Indian numbering system (e.g., ₹54,999)
 */
function formatINR(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}

/**
 * Find a product by its ID
 */
function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id) || null;
}
