export type PropertyType = 'house' | 'apartment' | 'townhouse' | 'land' | 'farm' | 'commercial';
export type ListingType = 'sale' | 'rent' | 'development' | 'commercial';

export interface Property {
  id: string;
  title: string;
  address: string;
  suburb: string;
  city: string;
  province: string;
  price: number;
  priceDisplay: string;
  isRental: boolean;
  listingType: ListingType;
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  garages: number;
  parking: number;
  floorSize: number;
  erfSize?: number;
  description: string;
  features: string[];
  images: string[];
  agentId: string;
  agencyId: string;
  dateAdded: string;
  isVerified: boolean;
  isReduced?: boolean;
  isNew?: boolean;
  rates?: number;
  levies?: number;
  deposit?: number;
  petFriendly?: boolean;
  furnished?: boolean;
  availableDate?: string;
  hasSolar?: boolean;
  hasFibre?: boolean;
  hasPool?: boolean;
  hasGarden?: boolean;
  security?: string;
  refNumber: string;
}

export interface Agent {
  id: string;
  name: string;
  photo: string;
  agencyId: string;
  agencyName: string;
  agencyLogo: string;
  phone: string;
  whatsapp: string;
  email: string;
  areas: string[];
  specialities: string[];
  languages: string[];
  rating: number;
  reviewCount: number;
  activeListings: number;
  soldThisYear: number;
  yearsExperience: number;
  bio: string;
  qualifications: string[];
  responseTime: string;
  isVerified: boolean;
  ffc: string;
}

export interface Development {
  id: string;
  name: string;
  developer: string;
  location: string;
  city: string;
  province: string;
  status: 'under-construction' | 'completed' | 'pre-launch' | 'selling';
  priceFrom: number;
  priceTo: number;
  unitTypes: string[];
  totalUnits: number;
  availableUnits: number;
  completionDate: string;
  description: string;
  amenities: string[];
  images: string[];
  agentId: string;
}

export const agents: Agent[] = [
  {
    id: 'a1',
    name: 'Sipho Dlamini',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format',
    agencyId: 'ag1',
    agencyName: 'Pam Golding Properties',
    agencyLogo: '',
    phone: '+27 21 794 7200',
    whatsapp: '+27 82 456 7890',
    email: 'sipho.dlamini@pamgolding.co.za',
    areas: ['Atlantic Seaboard', 'City Bowl', 'Green Point', 'Sea Point'],
    specialities: ['Luxury Residential', 'Sectional Title', 'Buy to Let'],
    languages: ['English', 'Zulu', 'Xhosa'],
    rating: 4.9,
    reviewCount: 84,
    activeListings: 12,
    soldThisYear: 23,
    yearsExperience: 11,
    bio: "With over a decade of experience in the Cape Town luxury property market, I bring deep local knowledge and a genuine passion for matching clients with their ideal homes. My background in architecture gives me a unique perspective on value, design and investment potential.",
    qualifications: ['NQF4 Real Estate Certificate', 'PPRA Registered', 'CRS Designation'],
    responseTime: 'Within 1 hour',
    isVerified: true,
    ffc: 'FFC-2024-0047821'
  },
  {
    id: 'a2',
    name: 'Naledi Mokoena',
    photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b5fd?w=200&h=200&fit=crop&auto=format',
    agencyId: 'ag2',
    agencyName: 'Seeff Properties',
    agencyLogo: '',
    phone: '+27 11 807 6200',
    whatsapp: '+27 83 234 5678',
    email: 'naledi.mokoena@seeff.com',
    areas: ['Sandton', 'Fourways', 'Bryanston', 'Morningside'],
    specialities: ['Residential Sales', 'Estates', 'New Developments'],
    languages: ['English', 'Sotho', 'Tswana', 'Zulu'],
    rating: 4.8,
    reviewCount: 61,
    activeListings: 9,
    soldThisYear: 18,
    yearsExperience: 8,
    bio: "As a Johannesburg native, I understand the diverse neighbourhoods and investment opportunities across the metro. I pride myself on honest advice and transparent dealings — my clients become friends.",
    qualifications: ['NQF4 Real Estate Certificate', 'PPRA Registered'],
    responseTime: 'Within 2 hours',
    isVerified: true,
    ffc: 'FFC-2024-0052336'
  },
  {
    id: 'a3',
    name: 'Marco van der Berg',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&auto=format',
    agencyId: 'ag3',
    agencyName: 'Rawson Properties',
    agencyLogo: '',
    phone: '+27 21 887 0200',
    whatsapp: '+27 72 345 6789',
    email: 'marco.vanderberg@rawson.co.za',
    areas: ['Stellenbosch', 'Franschhoek', 'Somerset West', 'Paarl'],
    specialities: ['Wine Estate Properties', 'Luxury Residential', 'Farms'],
    languages: ['English', 'Afrikaans'],
    rating: 4.9,
    reviewCount: 47,
    activeListings: 7,
    soldThisYear: 15,
    yearsExperience: 14,
    bio: "The Cape Winelands is my backyard — I've been selling premium lifestyle properties here for 14 years. Whether it's a wine farm, a mountain-facing family home or a lock-up-and-go apartment, I have the connections and knowledge to get the deal done.",
    qualifications: ['NQF4 Real Estate Certificate', 'PPRA Registered', 'Farm Sales Specialist'],
    responseTime: 'Within 3 hours',
    isVerified: true,
    ffc: 'FFC-2024-0038904'
  },
  {
    id: 'a4',
    name: 'Priya Naidoo',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&auto=format',
    agencyId: 'ag4',
    agencyName: 'RE/MAX Umhlanga',
    agencyLogo: '',
    phone: '+27 31 561 2700',
    whatsapp: '+27 84 567 8901',
    email: 'priya.naidoo@remax.co.za',
    areas: ['Umhlanga', 'Ballito', 'La Lucia', 'Durban North'],
    specialities: ['Coastal Property', 'Apartments', 'Rental Management'],
    languages: ['English', 'Tamil', 'Zulu'],
    rating: 4.7,
    reviewCount: 39,
    activeListings: 11,
    soldThisYear: 21,
    yearsExperience: 9,
    bio: "KwaZulu-Natal's coastal property market is one of the most exciting in South Africa. I help buyers find their dream beach home and investors build high-yield portfolios along the Dolphin Coast.",
    qualifications: ['NQF4 Real Estate Certificate', 'PPRA Registered'],
    responseTime: 'Within 1 hour',
    isVerified: true,
    ffc: 'FFC-2024-0061247'
  }
];

export const properties: Property[] = [
  {
    id: 'p1',
    title: 'Stunning Clifton Villa with Panoramic Ocean Views',
    address: '24 Beta Road, Clifton',
    suburb: 'Clifton',
    city: 'Cape Town',
    province: 'Western Cape',
    price: 18500000,
    priceDisplay: 'R 18 500 000',
    isRental: false,
    listingType: 'sale',
    type: 'house',
    bedrooms: 4,
    bathrooms: 3,
    garages: 2,
    parking: 2,
    floorSize: 420,
    erfSize: 680,
    description: "Perched above the iconic Clifton Beaches, this architecturally designed villa offers uninterrupted Atlantic Ocean views from every principal room. Floor-to-ceiling glazing, a seamless indoor-outdoor flow and a heated infinity pool make this an exceptional Cape Town trophy home.",
    features: ['Infinity pool', 'Home automation', 'Solar panels', 'Battery backup', 'Fibre internet', 'Double garage', 'Staff quarters', 'Security system', 'Underfloor heating', 'Wine cellar'],
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&h=800&fit=crop&auto=format',
    ],
    agentId: 'a1',
    agencyId: 'ag1',
    dateAdded: '2024-11-28',
    isVerified: true,
    isNew: false,
    rates: 8400,
    levies: 0,
    hasSolar: true,
    hasFibre: true,
    hasPool: true,
    hasGarden: true,
    security: 'Armed response, CCTV, electric fence',
    refNumber: 'CPT-CLF-00482'
  },
  {
    id: 'p2',
    title: 'Modern Apartment in The Heart of De Waterkant',
    address: 'Unit 14, The Waterfront Quarter, 8 Loader Street',
    suburb: 'De Waterkant',
    city: 'Cape Town',
    province: 'Western Cape',
    price: 3950000,
    priceDisplay: 'R 3 950 000',
    isRental: false,
    listingType: 'sale',
    type: 'apartment',
    bedrooms: 2,
    bathrooms: 2,
    garages: 1,
    parking: 1,
    floorSize: 110,
    description: "This stylish apartment in the sought-after De Waterkant Village offers a lock-up-and-go lifestyle in one of Cape Town's most vibrant neighbourhoods. Exposed brick, polished concrete floors and a private balcony with mountain views complete the picture.",
    features: ['Mountain views', 'Balcony', 'Fibre internet', 'Secure parking', 'Building gym', 'Rooftop terrace', 'Concierge'],
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&h=800&fit=crop&auto=format',
    ],
    agentId: 'a1',
    agencyId: 'ag1',
    dateAdded: '2024-12-02',
    isVerified: true,
    isNew: true,
    rates: 1800,
    levies: 3200,
    hasFibre: true,
    hasPool: false,
    security: 'Intercom, CCTV',
    refNumber: 'CPT-DWK-01104'
  },
  {
    id: 'p3',
    title: 'Executive Sandton Home in Bryanston Estate',
    address: '7 Leopard Drive, Bryanston Ext 12',
    suburb: 'Bryanston',
    city: 'Johannesburg',
    province: 'Gauteng',
    price: 7250000,
    priceDisplay: 'R 7 250 000',
    isRental: false,
    listingType: 'sale',
    type: 'house',
    bedrooms: 5,
    bathrooms: 4,
    garages: 3,
    parking: 4,
    floorSize: 650,
    erfSize: 1850,
    description: "Situated in a premier security estate, this executive family home has been extensively renovated to a standard that sets it apart. The triple volume entrance hall, chef's kitchen and resort-style entertainment area create effortless living for the discerning buyer.",
    features: ['Swimming pool', 'Solar panels 10kW', 'Inverter', 'Borehole', 'Staff quarters', 'Home theatre', 'Study', 'Bar', 'Fibre', 'Access controlled estate', 'CCTV', 'Electric perimeter fencing'],
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&h=800&fit=crop&auto=format',
    ],
    agentId: 'a2',
    agencyId: 'ag2',
    dateAdded: '2024-11-15',
    isVerified: true,
    isNew: false,
    isReduced: true,
    rates: 5200,
    levies: 4800,
    hasSolar: true,
    hasFibre: true,
    hasPool: true,
    hasGarden: true,
    security: 'Armed response, access control, CCTV',
    refNumber: 'JHB-BRY-00937'
  },
  {
    id: 'p4',
    title: 'Charming Cottage on Stellenbosch Wine Farm',
    address: 'Lot 4, Klein Rustenburg Farm, R44',
    suburb: 'Stellenbosch Rural',
    city: 'Stellenbosch',
    province: 'Western Cape',
    price: 5800000,
    priceDisplay: 'R 5 800 000',
    isRental: false,
    listingType: 'sale',
    type: 'farm',
    bedrooms: 3,
    bathrooms: 2,
    garages: 2,
    parking: 4,
    floorSize: 280,
    erfSize: 8500,
    description: "A rare opportunity to own a piece of the Cape Winelands. This lovingly restored Cape Dutch cottage sits on 8 500m² of vineyards and fynbos, with breathtaking mountain views and complete privacy. The property comes with a share in the larger farm's water rights and wine cellar.",
    features: ['Vineyard', 'Wine cellar', 'Mountain views', 'Cape Dutch architecture', 'JoJo tanks', 'Borehole', 'Solar', 'Stables', 'Fruit orchard'],
    images: [
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1602941525421-8f8b81d3edbb?w=1200&h=800&fit=crop&auto=format',
    ],
    agentId: 'a3',
    agencyId: 'ag3',
    dateAdded: '2024-10-30',
    isVerified: true,
    hasSolar: true,
    hasGarden: true,
    security: 'Electric fence, camera system',
    refNumber: 'STB-FRM-00215'
  },
  {
    id: 'p5',
    title: 'Luxury Beachfront Apartment — Umhlanga Ridge',
    address: 'Unit 801, The Ridge Towers, 12 Lighthouse Road',
    suburb: 'Umhlanga',
    city: 'Durban',
    province: 'KwaZulu-Natal',
    price: 32000,
    priceDisplay: 'R 32 000 per month',
    isRental: true,
    listingType: 'rent',
    type: 'apartment',
    bedrooms: 3,
    bathrooms: 2,
    garages: 2,
    parking: 2,
    floorSize: 175,
    description: "Spend every morning waking up to Indian Ocean views from this superbly appointed penthouse-level apartment. The open-plan living areas flow onto a wrap-around balcony, and the development's resort facilities include two pools, a gym and a clubhouse.",
    features: ['Ocean views', 'Wrap-around balcony', '2 communal pools', 'Gym', 'Clubhouse', 'Fibre', 'Underfloor heating', 'Concierge', 'Visitor parking'],
    images: [
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1571055107559-3e67626fa8be?w=1200&h=800&fit=crop&auto=format',
    ],
    agentId: 'a4',
    agencyId: 'ag4',
    dateAdded: '2024-12-01',
    isVerified: true,
    isNew: true,
    deposit: 64000,
    petFriendly: false,
    furnished: false,
    availableDate: '2025-02-01',
    hasFibre: true,
    hasPool: true,
    security: 'Access control, CCTV, 24hr security',
    refNumber: 'DBN-UMH-02341'
  },
  {
    id: 'p6',
    title: 'Trendy Two-Bed in Woodstock Creative Quarter',
    address: '42A Buitenkant Street, Woodstock',
    suburb: 'Woodstock',
    city: 'Cape Town',
    province: 'Western Cape',
    price: 18500,
    priceDisplay: 'R 18 500 per month',
    isRental: true,
    listingType: 'rent',
    type: 'apartment',
    bedrooms: 2,
    bathrooms: 1,
    garages: 0,
    parking: 1,
    floorSize: 85,
    description: "Beautifully renovated Victorian terrace apartment in the heart of Woodstock's creative district. Original pressed ceilings, custom kitchen, courtyard garden access. Walking distance to The Old Biscuit Mill, cafes and galleries.",
    features: ['Pressed ceilings', 'Courtyard garden', 'Fibre', 'Secure parking', 'Open plan kitchen', 'Original wooden floors'],
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&h=800&fit=crop&auto=format',
    ],
    agentId: 'a1',
    agencyId: 'ag1',
    dateAdded: '2024-12-05',
    isVerified: false,
    isNew: true,
    deposit: 37000,
    petFriendly: true,
    furnished: false,
    availableDate: '2025-01-15',
    hasFibre: true,
    hasGarden: true,
    security: 'Electric gate, intercom',
    refNumber: 'CPT-WDS-03872'
  },
  {
    id: 'p7',
    title: 'Brand-New Freestanding Home — Pretoria East',
    address: '18 Camellia Crescent, The Willows Ext 5',
    suburb: 'The Willows',
    city: 'Pretoria',
    province: 'Gauteng',
    price: 2850000,
    priceDisplay: 'R 2 850 000',
    isRental: false,
    listingType: 'sale',
    type: 'house',
    bedrooms: 4,
    bathrooms: 3,
    garages: 2,
    parking: 2,
    floorSize: 320,
    erfSize: 620,
    description: "A well-designed, newly built family home in a sought-after Pretoria East neighbourhood. The home features modern finishes throughout, a double automated garage, and a low-maintenance garden — ideal for the growing family seeking quality and security.",
    features: ['New build', 'Modern kitchen', 'Double garage', 'Solar geyser', 'Security estate', 'Fibre ready', 'Covered patio', 'Irrigation'],
    images: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=1200&h=800&fit=crop&auto=format',
    ],
    agentId: 'a2',
    agencyId: 'ag2',
    dateAdded: '2024-11-20',
    isVerified: true,
    isNew: true,
    rates: 1950,
    levies: 2100,
    hasSolar: false,
    hasFibre: true,
    hasPool: false,
    hasGarden: true,
    security: 'Access-controlled estate, armed response',
    refNumber: 'PTA-WLW-00681'
  },
  {
    id: 'p8',
    title: 'Garden Route Retreat — Knysna Lagoon Views',
    address: '3 Oyster Catcher Lane, Thesen Island',
    suburb: 'Thesen Island',
    city: 'Knysna',
    province: 'Western Cape',
    price: 9200000,
    priceDisplay: 'R 9 200 000',
    isRental: false,
    listingType: 'sale',
    type: 'house',
    bedrooms: 4,
    bathrooms: 3,
    garages: 2,
    parking: 3,
    floorSize: 380,
    erfSize: 780,
    description: "Exceptional waterfront home on the exclusive Thesen Islands with breathtaking Knysna Lagoon and Heads views. The contemporary design maximises the outlook with wraparound decks on both levels, a private jetty and a serene pool garden.",
    features: ['Private jetty', 'Lagoon views', 'Wraparound deck', 'Solar', 'Inverter', 'Swimming pool', 'Fibre', 'Staff quarters', 'Security estate'],
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1200&h=800&fit=crop&auto=format',
    ],
    agentId: 'a3',
    agencyId: 'ag3',
    dateAdded: '2024-10-18',
    isVerified: true,
    isReduced: true,
    rates: 5800,
    hasSolar: true,
    hasFibre: true,
    hasPool: true,
    hasGarden: true,
    security: 'Island security, CCTV',
    refNumber: 'KNA-TIS-00114'
  }
];

export const developments: Development[] = [
  {
    id: 'd1',
    name: 'The Residences at Waterfall City',
    developer: 'Attacq Developments',
    location: 'Waterfall City, Midrand',
    city: 'Midrand',
    province: 'Gauteng',
    status: 'selling',
    priceFrom: 1950000,
    priceTo: 8500000,
    unitTypes: ['Studio', '1 Bedroom', '2 Bedroom', '3 Bedroom', 'Penthouse'],
    totalUnits: 240,
    availableUnits: 87,
    completionDate: 'Q3 2026',
    description: "A landmark mixed-use precinct at the heart of Waterfall City — Africa's smartest city. The Residences offers boutique apartments with hotel-grade amenities, direct access to retail, dining and the Mall of Africa.",
    amenities: ['Rooftop pool', 'Concierge', 'Gym', 'Sky lounge', 'Co-working space', 'EV charging', '24hr security', 'Fibre', 'Parking'],
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&h=800&fit=crop&auto=format',
    ],
    agentId: 'a2'
  },
  {
    id: 'd2',
    name: 'Cape Quarter Residences',
    developer: 'Rabie Property Group',
    location: 'Green Point, Cape Town',
    city: 'Cape Town',
    province: 'Western Cape',
    status: 'under-construction',
    priceFrom: 2800000,
    priceTo: 12000000,
    unitTypes: ['1 Bedroom', '2 Bedroom', '3 Bedroom', 'Duplex Penthouse'],
    totalUnits: 120,
    availableUnits: 44,
    completionDate: 'Q1 2027',
    description: "Nestled in the vibrant Cape Quarter precinct, this new-build development raises the bar for luxury apartment living in Cape Town. Floor-to-ceiling glazing, bespoke finishes and direct access to Cape Quarter's award-winning lifestyle offering.",
    amenities: ['Lap pool', 'Gym', 'Rooftop garden', 'Concierge', 'Underground parking', 'Fibre', 'Solar', 'Bicycle storage'],
    images: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&h=800&fit=crop&auto=format',
    ],
    agentId: 'a1'
  }
];

export const popularLocations = [
  { name: 'Cape Town', slug: 'cape-town', count: 4823, image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=400&h=300&fit=crop&auto=format' },
  { name: 'Johannesburg', slug: 'johannesburg', count: 6741, image: 'https://images.unsplash.com/photo-1577948000111-9c970dfe3743?w=400&h=300&fit=crop&auto=format' },
  { name: 'Pretoria', slug: 'pretoria', count: 3290, image: 'https://images.unsplash.com/photo-1591086429082-7b6e11a12e50?w=400&h=300&fit=crop&auto=format' },
  { name: 'Durban', slug: 'durban', count: 2847, image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=400&h=300&fit=crop&auto=format' },
  { name: 'Stellenbosch', slug: 'stellenbosch', count: 847, image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&h=300&fit=crop&auto=format' },
  { name: 'Umhlanga', slug: 'umhlanga', count: 1203, image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=400&h=300&fit=crop&auto=format' },
  { name: 'Garden Route', slug: 'garden-route', count: 932, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&auto=format' },
];

export const propertyTypes = [
  { label: 'Houses', slug: 'house', icon: '🏠', count: 8420 },
  { label: 'Apartments', slug: 'apartment', icon: '🏢', count: 5831 },
  { label: 'Townhouses', slug: 'townhouse', icon: '🏘️', count: 2947 },
  { label: 'Vacant Land', slug: 'land', icon: '🌿', count: 1823 },
  { label: 'Farms', slug: 'farm', icon: '🌾', count: 644 },
  { label: 'Student Acc.', slug: 'student', icon: '🎓', count: 312 },
  { label: 'Commercial', slug: 'commercial', icon: '🏪', count: 1540 },
];

export const formatPrice = (price: number, isRental: boolean): string => {
  if (isRental) return `R ${price.toLocaleString('en-ZA')} /mo`;
  if (price >= 1000000) {
    const m = price / 1000000;
    return `R ${m % 1 === 0 ? m.toFixed(0) : m.toFixed(1)}m`;
  }
  return `R ${price.toLocaleString('en-ZA')}`;
};
