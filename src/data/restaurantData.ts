export interface SignatureDish {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  ingredients: string[];
  price: string;
  image: string;
  alt: string;
  pairing: string;
}

export interface TimelineStage {
  step: string;
  title: string;
  caption: string;
  detail: string;
  image: string;
  alt: string;
}

export interface AtmosphereSpace {
  id: string;
  name: string;
  capacity: string;
  mood: string;
  description: string;
  image: string;
  alt: string;
}

export type MenuCategory =
  | 'Starters'
  | 'Main Course'
  | "Chef's Specials"
  | 'Desserts'
  | 'Beverages';

export type DietaryTag = 'V' | 'VG' | 'GF' | 'Signature' | 'Hearth-Fired';

export interface MenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  description: string;
  price: string;
  image: string;
  alt: string;
  dietary?: DietaryTag[];
}

export interface GuestNote {
  id: string;
  quote: string;
  guest: string;
  context: string;
  isSamplePlaceholder: boolean;
}

export const RESTAURANT_INFO = {
  name: 'SOLIS',
  tagline: 'Hearth, Craft & Table',
  address: '418 Mercer Courtyard, Arts District, New York, NY 10013',
  phone: '+1 (212) 555-0184',
  email: 'concierge@solishearth.example',
  eventsEmail: 'private@solishearth.example',
  hours: [
    { days: 'Tuesday – Thursday', time: '5:00 PM – 10:30 PM' },
    { days: 'Friday – Saturday', time: '5:00 PM – 11:30 PM' },
    { days: 'Sunday Brunch & Supper', time: '11:00 AM – 9:00 PM' },
    { days: 'Monday', time: 'Closed for Pantry Prep' },
  ],
  coordinatesLabel: '40.7209° N, 74.0007° W',
};

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'hearth-burger',
    name: 'The Hearth-Seared Brioche Burger',
    subtitle: 'Dry-Aged Chuck & Brisket',
    description:
      'Forty-day dry-aged beef seared over white oak embers, draped in cave-aged cheddar, vine-ripened heirloom tomato, shaved red onion, and crisp butter lettuce on toasted sesame brioche.',
    ingredients: [
      '40-Day Dry-Aged Beef',
      'Cave-Aged Vermont Cheddar',
      'Toasted Sesame Brioche',
      'Heirloom Beefsteak Tomato',
      'Charred Shallot Jus',
    ],
    price: '$28',
    image: '/images/hearth-brioche-burger.webp',
    alt: 'Dry-aged cheeseburger on a toasted sesame brioche bun with melted cheddar, crisp lettuce, and heirloom tomato in warm bar lighting',
    pairing: 'Pair with Smoked Rosemary Negroni',
  },
  {
    id: 'wood-fired-margherita',
    name: '90-Second Blistered Margherita',
    subtitle: '72-Hour Wild Sourdough',
    description:
      'Hand-stretched fermented dough baked at 850°F over almond wood until leopard-spotted, topped with crushed San Marzano DOP tomatoes, torn fior di latte, and sweet garden basil.',
    ingredients: [
      '72-Hour Levain Dough',
      'San Marzano DOP Tomatoes',
      'Fior di Latte Mozzarella',
      'Cold-Pressed Sicilian Olive Oil',
      'Fresh Sweet Basil',
    ],
    price: '$26',
    image: '/images/wood-fired-margherita.webp',
    alt: 'Wood-fired Neapolitan Margherita pizza with blistered crust, melted mozzarella, and fresh basil leaves',
    pairing: 'Pair with Etna Rosso Reserve',
  },
  {
    id: 'heirloom-bruschetta',
    name: 'Charred Sourdough & Heirloom Bruschetta',
    subtitle: 'Rosemary & Confit Garlic',
    description:
      'Thick-cut country levain brushed with roasted garlic oil and toasted over embers, piled high with macerated sungold and heirloom tomatoes, rosemary needles, and Maldon sea salt.',
    ingredients: [
      'Country Levain Toast',
      'Heirloom Tomato Tartare',
      'Wild Rosemary',
      'Confit Garlic Oil',
      'Flaky Maldon Sea Salt',
    ],
    price: '$19',
    image: '/images/heirloom-bruschetta.webp',
    alt: 'Toasted sourdough bruschetta topped with diced heirloom tomatoes and fresh rosemary on a matte black ceramic plate',
    pairing: 'Pair with Crisp Vermentino',
  },
  {
    id: 'fondue-frites',
    name: 'Truffled Gruyère Pour Frites',
    subtitle: 'Hand-Cut Kennebec Potatoes',
    description:
      'Twice-fried Kennebec batons crisped in herb-infused oil and finished tableside with a velvety warm pour of aged Gruyère, white cheddar, and cracked Tellicherry peppercorn.',
    ingredients: [
      'Kennebec Potatoes',
      'Aged Alpine Gruyère',
      'Sharp White Cheddar',
      'Tellicherry Peppercorn',
      'Sea Salt Crystals',
    ],
    price: '$18',
    image: '/images/fondue-fries-pour.webp',
    alt: 'Golden hand-cut fries with warm melted Gruyère cheese sauce pouring from a stoneware pitcher',
    pairing: 'Pair with Brut Crémant',
  },
];

export const ASSEMBLY_LAYERS = [
  {
    id: 'base',
    label: '01 · Foundation',
    title: '72-Hour Sourdough & Sesame Brioche',
    detail:
      'Baked fresh each morning with stone-milled heritage wheat and brushed with cultured brown butter before kissing the cast-iron hearth.',
  },
  {
    id: 'crust',
    label: '02 · The Sear',
    title: 'Oak-Ember Seared Dry-Aged Cut',
    detail:
      'Coarse-ground prime chuck and brisket rested in house-cured salt, seared at 700°F for a caramelized crust and tender, juicy center.',
  },
  {
    id: 'melt',
    label: '03 · The Melt',
    title: '18-Month Cave-Aged Cheddar Ribbon',
    detail:
      'Slowly draped over the resting sear so nutty, sharp cheddar cascades naturally down the edges.',
  },
  {
    id: 'finish',
    label: '04 · Garden & Acid',
    title: 'Heirloom Tomato, Red Onion & Crisp Greens',
    detail:
      'Finished with thick-cut market tomato, razor-thin red onion, and chilled butter lettuce for brightness and crunch.',
  },
];

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    step: '01',
    title: 'Morning Harvest & Pantry',
    caption: '06:30 AM · Prep Table',
    detail:
      'Vine-ripened heirloom tomatoes, wild rosemary, garlic cloves, and stone-milled sourdough flour arrive from Hudson Valley growers before the ovens are lit.',
    image: '/images/prep-ingredients.jpg',
    alt: 'Fresh heirloom tomatoes, rosemary sprigs, garlic, sea salt, and dusted flour on dark slate',
  },
  {
    step: '02',
    title: 'Aroma, Texture & Hand-Shaping',
    caption: '11:00 AM · Dough & Herbs',
    detail:
      'Cold-fermented dough is hand-stretched on seasoned timber while rosemary and sweet basil are torn by hand to preserve their essential oils.',
    image: '/images/artisan-pizza-board.webp',
    alt: 'Artisan pizza on wooden board surrounded by fresh cherry tomatoes, garlic, and rosemary',
  },
  {
    step: '03',
    title: 'The Chef’s Precision',
    caption: '04:45 PM · Open Hearth',
    detail:
      'Every plate is composed with quiet focus—balancing temperature, texture, and micro-herbs inches from the glowing copper and oak-fire line.',
    image: '/images/chef-craft.jpg',
    alt: 'Executive chef in dark linen apron carefully garnishing a plated dish in a warm kitchen',
  },
  {
    step: '04',
    title: 'Heat, Velvet & Emulsion',
    caption: '07:15 PM · Service',
    detail:
      'Blistered sourdough emerges from the 850°F hearth while warm Alpine cheese emulsions are poured tableside at peak viscosity.',
    image: '/images/fondue-fries-pour.webp',
    alt: 'Warm golden cheese sauce pouring over crispy hand-cut fries on a dark plate',
  },
  {
    step: '05',
    title: 'Beyond the Plate',
    caption: '08:00 PM · At Your Table',
    detail:
      'Presented on matte stoneware under warm amber light—simple, honest ingredients elevated into a moment worth lingering over.',
    image: '/images/heirloom-bruschetta.webp',
    alt: 'Finished heirloom tomato and rosemary bruschetta on matte black stoneware',
  },
];

export const ATMOSPHERE_SPACES: AtmosphereSpace[] = [
  {
    id: 'main-room',
    name: 'The Main Dining Room',
    capacity: '48 Guests · Candlelit Oak Tables',
    mood: 'Intimate, warm, unhurried',
    description:
      'Hand-turned walnut tables, linen drapery, and low-hung amber pendants frame the glow of the open hearth. Designed for long conversations over shared plates.',
    image: '/images/dining-atmosphere.jpg',
    alt: 'Intimate luxury bistro dining room with warm pendant lights, stoneware plates, and candlelight',
  },
  {
    id: 'hearth-bar',
    name: 'The Spirits & Hearth Bar',
    capacity: '16 Seats · Walnut Counter',
    mood: 'Lively, smoky, aromatic',
    description:
      'Pull up a stool along the salvaged walnut bar for front-row views of our cocktail program, charred botanical infusions, and late-evening hearth bites.',
    image: '/images/craft-cocktail.jpg',
    alt: 'Smoked rosemary and blood orange craft cocktail on a dark walnut bar with warm bokeh',
  },
  {
    id: 'kitchen-pass',
    name: 'The Chef’s Kitchen Pass',
    capacity: '6 Seats · Tasting Counter',
    mood: 'Immersive, tactile, theatrical',
    description:
      'Seated directly beside the plating pass, watch our culinary team finish seasonal courses with wood embers, tweezers, and warm reductions.',
    image: '/images/chef-craft.jpg',
    alt: 'Chef plating a signature dish with herbs at the warm kitchen pass',
  },
  {
    id: 'supper-table',
    name: 'The Courtyard Table',
    capacity: '12 Guests · Private Gatherings',
    mood: 'Convivial, celebratory, warm',
    description:
      'A dedicated communal table for celebratory dinners, family-style wood-fired feasts, and curated cellar pairings.',
    image: '/images/hearth-brioche-burger.webp',
    alt: 'Signature hearth burger served on rustic wood table with warm bar lights behind',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Main Course',
  "Chef's Specials",
  'Desserts',
  'Beverages',
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'st-1',
    category: 'Starters',
    name: 'Charred Sourdough Bruschetta',
    description:
      'Country levain, macerated heirloom tomatoes, wild rosemary, confit garlic oil, Maldon sea salt.',
    price: '$19',
    image: '/images/heirloom-bruschetta.webp',
    alt: 'Heirloom tomato bruschetta on charred sourdough',
    dietary: ['VG', 'Signature'],
  },
  {
    id: 'st-2',
    category: 'Starters',
    name: 'Crispy Halloumi & Polenta Batons',
    description:
      'Golden crusted sheep’s milk halloumi & herb polenta, smoky charred tomato coulis, aged Parmigiano dust.',
    price: '$17',
    image: '/images/crispy-halloumi-batons.webp',
    alt: 'Stacked crispy golden halloumi batons with tomato coulis',
    dietary: ['V'],
  },
  {
    id: 'st-3',
    category: 'Starters',
    name: 'Truffled Gruyère Pour Frites',
    description:
      'Hand-cut Kennebec potatoes, warm tableside Alpine Gruyère & white cheddar fondue, cracked pepper.',
    price: '$18',
    image: '/images/fondue-fries-pour.webp',
    alt: 'Crispy fries with warm Gruyère cheese pour',
    dietary: ['V', 'GF'],
  },
  {
    id: 'st-4',
    category: 'Starters',
    name: 'Smoked Bacon & Aged Cheddar Frites',
    description:
      'Crisp hearth-fried potatoes, 18-month cheddar melt, applewood-smoked lardons, shaved scallions.',
    price: '$20',
    image: '/images/loaded-cheddar-fries.webp',
    alt: 'Loaded cheddar fries with crispy bacon and scallions',
    dietary: ['GF'],
  },

  // Main Course
  {
    id: 'mc-1',
    category: 'Main Course',
    name: 'The Hearth-Seared Brioche Burger',
    description:
      '40-day dry-aged beef, cave-aged Vermont cheddar, heirloom tomato, red onion, butter lettuce, sesame brioche.',
    price: '$28',
    image: '/images/hearth-brioche-burger.webp',
    alt: 'Hearth-seared dry-aged cheeseburger on sesame brioche',
    dietary: ['Signature', 'Hearth-Fired'],
  },
  {
    id: 'mc-2',
    category: 'Main Course',
    name: '90-Second Blistered Margherita',
    description:
      '72-hour wild levain crust, San Marzano DOP tomato, fior di latte mozzarella, sweet garden basil.',
    price: '$26',
    image: '/images/wood-fired-margherita.webp',
    alt: 'Wood-fired Neapolitan Margherita pizza',
    dietary: ['V', 'Hearth-Fired'],
  },
  {
    id: 'mc-3',
    category: 'Main Course',
    name: 'Caramelized Sourdough Three-Cheese Melt',
    description:
      'Thick-cut country sourdough griddled in cultured butter with Comté, aged cheddar, and caramelized shallot jam.',
    price: '$23',
    image: '/images/sourdough-grilled-cheese.webp',
    alt: 'Caramelized sourdough grilled cheese sandwich with melted cheese pull',
    dietary: ['V'],
  },
  {
    id: 'mc-4',
    category: 'Main Course',
    name: 'Rosemary & Roasted Garlic Hearth Pie',
    description:
      'Wood-fired flatbread with roasted sweet garlic, blistered cherry tomatoes, fresh mozzarella, and rosemary.',
    price: '$27',
    image: '/images/artisan-pizza-board.webp',
    alt: 'Artisan rosemary and cherry tomato pizza on wooden board',
    dietary: ['V', 'Hearth-Fired'],
  },

  // Chef's Specials
  {
    id: 'cs-1',
    category: "Chef's Specials",
    name: 'Chef’s Hearth Tasting Flight',
    description:
      'A curated progression of seasonal pantry bites, blistered sourdough, dry-aged hearth cuts, and tableside pairings.',
    price: '$78',
    image: '/images/chef-craft.jpg',
    alt: 'Chef plating a seasonal tasting course',
    dietary: ['Signature'],
  },
  {
    id: 'cs-2',
    category: "Chef's Specials",
    name: 'Heirloom Pantry & Warm Fondue Table',
    description:
      'Designed for two: charred levain bruschetta, crispy halloumi batons, and truffled Gruyère pour frites.',
    price: '$48',
    image: '/images/prep-ingredients.jpg',
    alt: 'Fresh heirloom ingredients prepared on dark slate',
    dietary: ['V', 'Signature'],
  },

  // Desserts
  {
    id: 'ds-1',
    category: 'Desserts',
    name: 'Caramelized Brioche Pain Perdu',
    description:
      'Custard-soaked brioche seared in brown butter, warm Vermont amber maple, cultured butter, wild blueberries.',
    price: '$17',
    image: '/images/brioche-french-toast.webp',
    alt: 'Golden brioche French toast with butter, maple syrup, and blueberries',
    dietary: ['V', 'Signature'],
  },
  {
    id: 'ds-2',
    category: 'Desserts',
    name: 'Whipped Hazelnut & Dark Cacao Tartine',
    description:
      'Warm toasted milk bread, house-ground Piedmont hazelnut gianduja, toasted hazelnut nibs, flaky sea salt.',
    price: '$15',
    image: '/images/hazelnut-cacao-tartine.webp',
    alt: 'Toasted artisan bread with whipped hazelnut cacao spread and crushed hazelnuts',
    dietary: ['V'],
  },

  // Beverages
  {
    id: 'bv-1',
    category: 'Beverages',
    name: 'Smoked Rosemary & Blood Orange Negroni',
    description:
      'Small-batch botanical gin, charred blood orange, bitter aperitivo, smoked over rosemary embers.',
    price: '$19',
    image: '/images/craft-cocktail.jpg',
    alt: 'Smoked rosemary and blood orange cocktail on walnut bar',
    dietary: ['Signature'],
  },
  {
    id: 'bv-2',
    category: 'Beverages',
    name: 'Zero-Proof Charred Citrus & Thyme Spritz',
    description:
      'Pressed blood orange, rosemary-infused verjus, sparkling mineral water, dehydrated citrus wheel.',
    price: '$14',
    image: '/images/craft-cocktail.jpg',
    alt: 'Artisanal citrus spritz with charred herbs',
    dietary: ['VG', 'GF'],
  },
];

export const GUEST_NOTES: GuestNote[] = [
  {
    id: 'gn-1',
    quote:
      'From the moment the rosemary smoke drifts from the bar, you know this isn’t an ordinary dinner. The 90-second Margherita crust had the most delicate char I’ve tasted outside Naples.',
    guest: 'Elena M.',
    context: 'Sample Guest Reflection · Placeholder for Verified Review',
    isSamplePlaceholder: true,
  },
  {
    id: 'gn-2',
    quote:
      'We sat at the Kitchen Pass and watched the team plate with effortless calm. The Truffled Gruyère pour and Hearth Burger made the whole table go quiet for five minutes.',
    guest: 'Marcus & Priya T.',
    context: 'Sample Guest Reflection · Placeholder for Verified Review',
    isSamplePlaceholder: true,
  },
  {
    id: 'gn-3',
    quote:
      'Warm lighting, unhurried pacing, and brioche pain perdu that feels like Sunday morning distilled onto a stoneware plate.',
    guest: 'Julian K.',
    context: 'Sample Guest Reflection · Placeholder for Verified Review',
    isSamplePlaceholder: true,
  },
];
