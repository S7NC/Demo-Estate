export interface Property {
  id: number
  slug: string
  title: string
  location: string
  address: string
  price: number
  intent: 'sale' | 'rent'
  type: 'House' | 'Apartment' | 'Townhouse' | 'Industrial' | 'Land'
  bedrooms: number
  bathrooms: number
  area: number
  image: string
  images: string[]
  description: string
  features: string[]
  featured: boolean
  isNew: boolean
  agent: {
    name: string
    role: string
    phone: string
    image: string
  }
  coordinates: {
    lat: number
    lng: number
  }
}

export const properties: Property[] = [
  {
    id: 1,
    slug: 'the-art-of-coastal-living-camps-bay',
    title: 'The art of coastal living',
    location: 'Camps Bay, Cape Town',
    address: '18 Hely Hutchinson Avenue, Camps Bay, Cape Town, 8005',
    price: 8950000,
    intent: 'sale',
    type: 'House',
    bedrooms: 4,
    bathrooms: 4,
    area: 365,
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'Sculptural lines, generous glazing and an ocean-facing terrace make this modern Camps Bay home a quiet retreat above the coast. Open-plan living flows to a private pool, while four en-suite bedrooms offer room for family and visiting friends. The beach promenade and its restaurants are a short drive away.',
    features: [
      'Ocean views',
      'Private swimming pool',
      'Four en-suite bedrooms',
      'Double garage',
      'Solar inverter system',
      'Covered entertainment terrace',
    ],
    featured: true,
    isNew: true,
    agent: {
      name: 'Sarah Jacobs',
      role: 'Atlantic Seaboard Property Specialist',
      phone: '+27 82 555 0141',
      image:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -33.9583, lng: 18.3846 },
  },
  {
    id: 2,
    slug: 'sunlit-seaside-apartment-sea-point',
    title: 'A little sunshine by the sea',
    location: 'Sea Point, Cape Town',
    address: 'Apartment 402, 26 Hall Road, Sea Point, Cape Town, 8005',
    price: 24500,
    intent: 'rent',
    type: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    area: 96,
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'Morning light fills this contemporary apartment just a few blocks from the Sea Point promenade. A sheltered balcony, practical kitchen and two comfortable bedrooms make everyday coastal living easy. Offered unfurnished on a twelve-month lease, with electricity and water billed separately.',
    features: [
      'Sunny private balcony',
      'Secure basement parking',
      'Lift access',
      'Fibre-ready connection',
      'Access-controlled building',
      'Walk to the promenade',
    ],
    featured: true,
    isNew: true,
    agent: {
      name: 'Sarah Jacobs',
      role: 'Atlantic Seaboard Property Specialist',
      phone: '+27 82 555 0141',
      image:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -33.9184, lng: 18.3891 },
  },
  {
    id: 3,
    slug: 'garden-sanctuary-constantia',
    title: 'A garden sanctuary in Constantia',
    location: 'Constantia, Cape Town',
    address: '12 Monterey Drive, Constantia, Cape Town, 7806',
    price: 6750000,
    intent: 'sale',
    type: 'House',
    bedrooms: 4,
    bathrooms: 3,
    area: 340,
    image:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'Set within a leafy garden, this generous family home pairs relaxed living spaces with a covered patio overlooking the pool. A separate study provides a peaceful work-from-home space. Constantia Village, established schools and the valley wine estates are within easy driving distance.',
    features: [
      'Established private garden',
      'Swimming pool',
      'Dedicated home office',
      'Covered braai patio',
      'Double garage',
      'Rainwater storage tanks',
    ],
    featured: true,
    isNew: false,
    agent: {
      name: 'Daniel Petersen',
      role: 'Southern Suburbs Property Specialist',
      phone: '+27 83 555 0182',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -34.0256, lng: 18.4439 },
  },
  {
    id: 4,
    slug: 'city-hideaway-gardens',
    title: 'Your city hideaway',
    location: 'Gardens, Cape Town',
    address: 'Apartment 8, 34 Maynard Street, Gardens, Cape Town, 8001',
    price: 2395000,
    intent: 'sale',
    type: 'Apartment',
    bedrooms: 2,
    bathrooms: 1,
    area: 78,
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      "High ceilings and warm timber floors bring character to this well-positioned Gardens apartment. The living room opens to a small balcony with a mountain outlook, and both bedrooms have built-in cupboards. Local coffee shops, Gardens Centre and the Company's Garden are close by.",
    features: [
      'Mountain outlook',
      'Original timber floors',
      'Private balcony',
      'Allocated parking bay',
      'Built-in cupboards',
      'Fibre-ready connection',
    ],
    featured: false,
    isNew: true,
    agent: {
      name: 'Sarah Jacobs',
      role: 'Atlantic Seaboard Property Specialist',
      phone: '+27 82 555 0141',
      image:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -33.9341, lng: 18.4168 },
  },
  {
    id: 5,
    slug: 'mountain-framed-retreat-hout-bay',
    title: 'Framed by the mountains',
    location: 'Hout Bay, Cape Town',
    address: '9 Baviaanskloof Road, Hout Bay, Cape Town, 7806',
    price: 42000,
    intent: 'rent',
    type: 'House',
    bedrooms: 3,
    bathrooms: 3,
    area: 285,
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'Enjoy mountain views and unhurried weekends in this light-filled Hout Bay home. Sliding doors connect the living area to a pool deck and enclosed garden, with a separate study for working days. Available unfurnished for a long-term lease; utilities and garden services are additional.',
    features: [
      'Mountain views',
      'Private pool deck',
      'Enclosed garden',
      'Separate study',
      'Double garage',
      'Inverter backup power',
    ],
    featured: true,
    isNew: false,
    agent: {
      name: 'Daniel Petersen',
      role: 'Southern Suburbs Property Specialist',
      phone: '+27 83 555 0182',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -34.0447, lng: 18.3615 },
  },
  {
    id: 6,
    slug: 'canalside-townhouse-century-city',
    title: 'Easy living beside the canals',
    location: 'Century City, Cape Town',
    address: 'Townhouse 14, 8 Waterstone Drive, Century City, Cape Town, 7441',
    price: 3450000,
    intent: 'sale',
    type: 'Townhouse',
    bedrooms: 3,
    bathrooms: 2,
    area: 168,
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'This contemporary townhouse offers a low-maintenance base in a secure Century City development. Open-plan living leads to a private courtyard, with three bedrooms upstairs and direct access from the garage. Canal walking routes, offices and Canal Walk are conveniently nearby.',
    features: [
      'Access-controlled estate',
      'Private courtyard',
      'Direct-access garage',
      'Main bedroom en suite',
      'Fibre-ready connection',
      'Nearby canal walking paths',
    ],
    featured: false,
    isNew: true,
    agent: {
      name: 'Thabo Williams',
      role: 'Northern Suburbs and Commercial Specialist',
      phone: '+27 82 555 0163',
      image:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -33.8875, lng: 18.5115 },
  },
  {
    id: 7,
    slug: 'winelands-family-home-stellenbosch',
    title: 'Room to grow in the Winelands',
    location: 'Dalsig, Stellenbosch',
    address: '21 Buitekring Road, Dalsig, Stellenbosch, 7600',
    price: 5250000,
    intent: 'sale',
    type: 'House',
    bedrooms: 4,
    bathrooms: 3,
    area: 310,
    image:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'A welcoming family home in established Dalsig, with generous living rooms and a garden made for outdoor afternoons. The kitchen includes a separate scullery, while a guest bedroom has its own bathroom. Central Stellenbosch, local schools and mountain trails are a short drive away.',
    features: [
      'Large enclosed garden',
      'Covered braai area',
      'Separate scullery',
      'Guest bedroom suite',
      'Double garage',
      'Solar water heating',
    ],
    featured: true,
    isNew: false,
    agent: {
      name: 'Daniel Petersen',
      role: 'Southern Suburbs Property Specialist',
      phone: '+27 83 555 0182',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -33.9523, lng: 18.8621 },
  },
  {
    id: 8,
    slug: 'atlantic-outlook-bloubergstrand',
    title: 'An Atlantic outlook',
    location: 'Bloubergstrand, Cape Town',
    address: 'Apartment 503, 12 Coral Road, Bloubergstrand, Cape Town, 7441',
    price: 19500,
    intent: 'rent',
    type: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    area: 88,
    image:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'Set just back from the beachfront, this bright apartment enjoys an ocean outlook from its covered balcony. Two bedrooms and two bathrooms suit a couple sharing a home office or a small household. Available unfurnished on a twelve-month lease, with prepaid electricity and metered water.',
    features: [
      'Ocean-facing balcony',
      'Two secure parking bays',
      'Main bedroom en suite',
      'Lift access',
      'Prepaid electricity',
      'Walk to the beach',
    ],
    featured: false,
    isNew: true,
    agent: {
      name: 'Sarah Jacobs',
      role: 'Atlantic Seaboard Property Specialist',
      phone: '+27 82 555 0141',
      image:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -33.8178, lng: 18.4795 },
  },
  {
    id: 9,
    slug: 'quiet-corner-durbanville',
    title: 'A quiet corner to call home',
    location: 'Durbanville, Cape Town',
    address: 'Townhouse 6, 15 Lubbe Street, Durbanville, Cape Town, 7550',
    price: 2795000,
    intent: 'sale',
    type: 'Townhouse',
    bedrooms: 3,
    bathrooms: 2,
    area: 154,
    image:
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'Single-level living and an easy-care garden make this townhouse an appealing choice for downsizers or a young family. The open-plan kitchen and dining area connect to an enclosed braai room. Set in a small gated development near Durbanville village and everyday amenities.',
    features: [
      'Single-level layout',
      'Enclosed braai room',
      'Private easy-care garden',
      'Double garage',
      'Gated development',
      'Main bedroom en suite',
    ],
    featured: true,
    isNew: false,
    agent: {
      name: 'Thabo Williams',
      role: 'Northern Suburbs and Commercial Specialist',
      phone: '+27 82 555 0163',
      image:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -33.8314, lng: 18.6508 },
  },
  {
    id: 10,
    slug: 'design-led-loft-de-waterkant',
    title: 'A loft with a different perspective',
    location: 'De Waterkant, Cape Town',
    address: 'Apartment 305, 24 Prestwich Street, De Waterkant, Cape Town, 8001',
    price: 3650000,
    intent: 'sale',
    type: 'Apartment',
    bedrooms: 1,
    bathrooms: 1,
    area: 92,
    image:
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'Double-volume living and a mezzanine bedroom give this city loft an airy, individual feel. A generous kitchen island anchors the main floor, with space for dining and a dedicated work corner. Enjoy De Waterkant coffee shops and easy access to the city centre and Waterfront.',
    features: [
      'Double-volume living area',
      'Mezzanine bedroom',
      'Kitchen island',
      'Secure parking bay',
      'Concierge reception',
      'Fibre-ready connection',
    ],
    featured: false,
    isNew: false,
    agent: {
      name: 'Sarah Jacobs',
      role: 'Atlantic Seaboard Property Specialist',
      phone: '+27 82 555 0141',
      image:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -33.9151, lng: 18.4195 },
  },
  {
    id: 11,
    slug: 'slow-living-noordhoek',
    title: 'Space for a slower kind of living',
    location: 'Noordhoek, Cape Town',
    address: '7 Sea Cottage Drive, Noordhoek, Cape Town, 7979',
    price: 7950000,
    intent: 'sale',
    type: 'House',
    bedrooms: 4,
    bathrooms: 3,
    area: 380,
    image:
      'https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'Wide lawns, mountain scenery and generous indoor-outdoor spaces define this relaxed Noordhoek home. A separate garden studio offers flexibility for creative work, while the main house has four well-proportioned bedrooms. The farm village, beach and peninsula routes are a short drive away.',
    features: [
      'Mountain views',
      'Separate garden studio',
      'Swimming pool',
      'Wood-burning fireplace',
      'Double garage',
      'Borehole irrigation',
    ],
    featured: true,
    isNew: true,
    agent: {
      name: 'Daniel Petersen',
      role: 'Southern Suburbs Property Specialist',
      phone: '+27 83 555 0182',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -34.1086, lng: 18.3812 },
  },
  {
    id: 12,
    slug: 'park-side-apartment-green-point',
    title: 'Between the park and the promenade',
    location: 'Green Point, Cape Town',
    address: 'Apartment 204, 16 Wessels Road, Green Point, Cape Town, 8005',
    price: 28000,
    intent: 'rent',
    type: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    area: 105,
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'A broad covered balcony extends the living space of this furnished Green Point apartment. Two bedrooms, two bathrooms and a well-equipped kitchen make it a comfortable long-term city base. Available on a twelve-month lease, excluding utilities and internet service.',
    features: [
      'Fully furnished',
      'Covered balcony',
      'Secure basement parking',
      'Lift access',
      'Main bedroom en suite',
      'Walk to local restaurants',
    ],
    featured: false,
    isNew: false,
    agent: {
      name: 'Sarah Jacobs',
      role: 'Atlantic Seaboard Property Specialist',
      phone: '+27 82 555 0141',
      image:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -33.9111, lng: 18.4102 },
  },
  {
    id: 13,
    slug: 'winelands-townhouse-paarl',
    title: 'A fresh start in Paarl',
    location: 'Courtrai, Paarl',
    address: 'Townhouse 11, 6 Nantes Street, Courtrai, Paarl, 7646',
    price: 17500,
    intent: 'rent',
    type: 'Townhouse',
    bedrooms: 3,
    bathrooms: 2,
    area: 142,
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'This neatly finished townhouse offers easy everyday living in southern Paarl. The open-plan lounge leads to a sheltered patio and enclosed garden, with three bedrooms and two bathrooms completing the home. Offered unfurnished on an annual lease; utilities are billed separately.',
    features: [
      'Gated complex',
      'Enclosed garden',
      'Covered patio',
      'Single garage',
      'Prepaid electricity',
      'Air-conditioned living room',
    ],
    featured: false,
    isNew: true,
    agent: {
      name: 'Thabo Williams',
      role: 'Northern Suburbs and Commercial Specialist',
      phone: '+27 82 555 0163',
      image:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -33.7685, lng: 18.9618 },
  },
  {
    id: 14,
    slug: 'leafy-family-home-rondebosch',
    title: 'At home beneath the trees',
    location: 'Rondebosch, Cape Town',
    address: '25 Sandown Road, Rondebosch, Cape Town, 7700',
    price: 32500,
    intent: 'rent',
    type: 'House',
    bedrooms: 3,
    bathrooms: 2,
    area: 225,
    image:
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      "A welcoming family rental on a leafy Rondebosch street, with timber floors and a comfortable lounge centred on a fireplace. The dining room opens to a covered patio and enclosed back garden. Available unfurnished for twelve months, with utilities and garden maintenance for the tenant's account.",
    features: [
      'Enclosed back garden',
      'Wood-burning fireplace',
      'Covered patio',
      'Separate laundry',
      'Garage and off-street parking',
      'Alarm system',
    ],
    featured: false,
    isNew: false,
    agent: {
      name: 'Daniel Petersen',
      role: 'Southern Suburbs Property Specialist',
      phone: '+27 83 555 0182',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -33.9721, lng: 18.4848 },
  },
  {
    id: 15,
    slug: 'surfside-starter-muizenberg',
    title: 'A place by the surf',
    location: 'Muizenberg, Cape Town',
    address: 'Apartment 12, 8 Atlantic Road, Muizenberg, Cape Town, 7945',
    price: 1695000,
    intent: 'sale',
    type: 'Apartment',
    bedrooms: 2,
    bathrooms: 1,
    area: 72,
    image:
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      "An inviting first home or coastal base within walking distance of Muizenberg's beachfront cafes and surf shops. The practical layout includes two bedrooms, an updated bathroom and an open-plan kitchen and living space. A secure parking bay adds everyday convenience.",
    features: [
      'Walk to Surfers Corner',
      'Secure parking bay',
      'Updated bathroom',
      'Built-in cupboards',
      'Fibre-ready connection',
      'Access-controlled entrance',
    ],
    featured: false,
    isNew: true,
    agent: {
      name: 'Daniel Petersen',
      role: 'Southern Suburbs Property Specialist',
      phone: '+27 83 555 0182',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -34.1068, lng: 18.4705 },
  },
  {
    id: 16,
    slug: 'logistics-base-montague-gardens',
    title: 'A strategic base for your next chapter',
    location: 'Montague Gardens, Cape Town',
    address: '42 Marconi Road, Montague Gardens, Cape Town, 7441',
    price: 8950000,
    intent: 'sale',
    type: 'Industrial',
    bedrooms: 0,
    bathrooms: 4,
    area: 1250,
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'A freestanding warehouse with a dedicated office component in established Montague Gardens. Two roller-shutter doors and a secure yard support receiving and dispatch, with convenient access to the N7 and major distribution routes. The asking price excludes VAT where applicable.',
    features: [
      'Three-phase power',
      'Two roller-shutter doors',
      'Secure loading yard',
      'Seven-metre eaves height',
      'Reception and office component',
      'Staff kitchen and ablutions',
    ],
    featured: true,
    isNew: false,
    agent: {
      name: 'Thabo Williams',
      role: 'Northern Suburbs and Commercial Specialist',
      phone: '+27 82 555 0163',
      image:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -33.8632, lng: 18.5216 },
  },
  {
    id: 17,
    slug: 'urban-workspace-paarden-eiland',
    title: 'Connected space for a growing business',
    location: 'Paarden Eiland, Cape Town',
    address: 'Unit 3, 18 Section Street, Paarden Eiland, Cape Town, 7405',
    price: 48500,
    intent: 'rent',
    type: 'Industrial',
    bedrooms: 0,
    bathrooms: 2,
    area: 650,
    image:
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'A versatile warehouse unit with street-facing offices and practical loading access in Paarden Eiland. The position suits storage, light manufacturing or trade distribution, with access to the harbour precinct and N1. Monthly rental excludes VAT, utilities and operating costs; a three-year lease is preferred.',
    features: [
      'Three-phase power',
      'Roller-shutter access',
      'Street-facing offices',
      'Six-metre eaves height',
      'Dedicated parking bays',
      'Staff kitchen and ablutions',
    ],
    featured: false,
    isNew: true,
    agent: {
      name: 'Thabo Williams',
      role: 'Northern Suburbs and Commercial Specialist',
      phone: '+27 82 555 0163',
      image:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -33.9181, lng: 18.4743 },
  },
  {
    id: 18,
    slug: 'distribution-hub-airport-industria',
    title: 'Built to keep your business moving',
    location: 'Airport Industria, Cape Town',
    address: 'Unit 5, 22 Manhattan Street, Airport Industria, Cape Town, 7490',
    price: 126000,
    intent: 'rent',
    type: 'Industrial',
    bedrooms: 0,
    bathrooms: 4,
    area: 1800,
    image:
      'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'A substantial distribution facility with generous internal clearance and a dedicated dispatch yard near Cape Town International Airport. The office component provides reception, meeting space and staff facilities. Monthly rental excludes VAT, utilities and operating costs, with lease terms available on application.',
    features: [
      'Eight-metre eaves height',
      'Three roller-shutter doors',
      'Truck-accessible yard',
      'Three-phase power',
      'Office and meeting rooms',
      'Access-controlled industrial park',
    ],
    featured: true,
    isNew: true,
    agent: {
      name: 'Thabo Williams',
      role: 'Northern Suburbs and Commercial Specialist',
      phone: '+27 82 555 0163',
      image:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -33.9697, lng: 18.5926 },
  },
  {
    id: 19,
    slug: 'owner-occupier-warehouse-brackenfell',
    title: 'Make room for your ambition',
    location: 'Brackenfell Industria, Cape Town',
    address: '16 Gemini Street, Brackenfell Industria, Cape Town, 7560',
    price: 4950000,
    intent: 'sale',
    type: 'Industrial',
    bedrooms: 0,
    bathrooms: 2,
    area: 720,
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'An accessible owner-occupier opportunity in Brackenfell Industria, combining a clear-span warehouse with tidy front offices. A fenced forecourt provides loading space and on-site parking. The property is offered with vacant occupation, and the asking price excludes VAT where applicable.',
    features: [
      'Clear-span warehouse',
      'Three-phase power',
      'High roller-shutter door',
      'Fenced loading forecourt',
      'Reception and private offices',
      'On-site parking',
    ],
    featured: false,
    isNew: false,
    agent: {
      name: 'Thabo Williams',
      role: 'Northern Suburbs and Commercial Specialist',
      phone: '+27 82 555 0163',
      image:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -33.8857, lng: 18.7006 },
  },
  {
    id: 20,
    slug: 'mountain-view-stand-somerset-west',
    title: 'A blank canvas beneath the Helderberg',
    location: 'Heldervue, Cape Town',
    address: '28 Abelia Street, Heldervue, Somerset West, Cape Town, 7130',
    price: 2250000,
    intent: 'sale',
    type: 'Land',
    bedrooms: 0,
    bathrooms: 0,
    area: 920,
    image:
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'Create a home around the mountain outlook on this gently sloping residential stand in established Heldervue. The generous erf offers room to consider a garden and outdoor living areas alongside your design. Building plans, service connections and any subdivision remain subject to municipal approval.',
    features: [
      '920 m2 residential erf',
      'Mountain outlook',
      'Gentle slope',
      'Established neighbourhood',
      'Road frontage',
      'No existing structures',
    ],
    featured: false,
    isNew: true,
    agent: {
      name: 'Daniel Petersen',
      role: 'Southern Suburbs Property Specialist',
      phone: '+27 83 555 0182',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -34.0596, lng: 18.8234 },
  },
  {
    id: 21,
    slug: 'country-canvas-wellington',
    title: 'Your own corner of the Winelands',
    location: 'Berg en Dal, Wellington',
    address: '14 Berg en Dal Road, Berg en Dal, Wellington, 7655',
    price: 1450000,
    intent: 'sale',
    type: 'Land',
    bedrooms: 0,
    bathrooms: 0,
    area: 1450,
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'An expansive residential plot on the quieter edge of Wellington, with open skies and a mountain backdrop. There is space to imagine a single-level home, a productive garden and generous outdoor living. All development proposals and service connections are subject to the relevant municipal approvals.',
    features: [
      '1450 m2 residential plot',
      'Mountain backdrop',
      'Generous road frontage',
      'Quiet residential setting',
      'No existing structures',
      'Space for a large garden',
    ],
    featured: false,
    isNew: false,
    agent: {
      name: 'Thabo Williams',
      role: 'Northern Suburbs and Commercial Specialist',
      phone: '+27 82 555 0163',
      image:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
    },
    coordinates: { lat: -33.6331, lng: 19.0038 },
  },
]

export function formatPrice(property: Pick<Property, 'price'>): string {
  return property.price.toLocaleString('en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  })
}

export function formatNumber(value: number): string {
  return value.toLocaleString('en-US')
}
