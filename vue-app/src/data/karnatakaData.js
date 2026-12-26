export const BRAND = {
  name: 'Karunadu',
  watermark: 'KARUNADU',
  tagline: 'Karnataka Travel & Expeditions',
  phone: '+91 80 4128 9420',
  whatsapp: '+91 98450 77210',
  email: 'journeys@karunadutravels.in',
  address: '42, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038'
};

export const CATEGORIES = [
  'All',
  'Trekking',
  'Heritage',
  'Royal & Culture',
  'Hill Stations',
  'Waterfalls',
  'Wildlife'
];

export const PICKUP_CITIES = [
  { id: 'Bengaluru', label: 'Bengaluru (Indiranagar / Majestic / Yeshwantpur)', fee: 0 },
  { id: 'Mysuru', label: 'Mysuru (Suburban Bus Stand / Railway Station)', fee: 0 },
  { id: 'Mangaluru', label: 'Mangaluru (Central / Hampankatta)', fee: 450 },
  { id: 'Hubballi', label: 'Hubballi (Old Bus Stand / Airport)', fee: 650 },
  { id: 'Self', label: 'Direct Check-in at Base Camp / Hotel', fee: -600 }
];

export const ROOM_OPTIONS = [
  { id: 'triple', label: 'Triple Sharing', desc: 'Budget-friendly dorm or group cottage', perPersonDelta: 0 },
  { id: 'twin', label: 'Twin Sharing', desc: 'Comfortable deluxe room for two', perPersonDelta: 1200 },
  { id: 'private', label: 'Private / Couple Suite', desc: 'Boutique stay with private balcony', perPersonDelta: 2800 }
];

export const ADDONS = [
  { id: 'gear', name: 'Trek & Rain Gear Kit', desc: 'Pole, headlamp, rain poncho & gaiters', price: 450 },
  { id: 'historian', name: 'Certified Storyteller Guide', desc: 'Deep-dive heritage & ecology commentary', price: 900 },
  { id: 'reel', name: 'Photo & Drone Highlight Reel', desc: 'Edited 60-sec vertical reel + 20 stills', price: 1400 },
  { id: 'transfers', name: 'Doorstep Sedan Pickup', desc: 'Private cab transfer within city limits', price: 1100 }
];

export const PROMO_CODES = {
  KARUNADU10: { type: 'percent', value: 10, label: '10% off base package fare' },
  FIRSTTRIP: { type: 'flat', value: 500, label: '₹500 instant welcome discount' },
  GROUP5: { type: 'percent', value: 12, label: '12% off for 4+ travelers', minGuests: 4 }
};

export const HERO_SPOTLIGHTS = [
  {
    packageId: 'kumaraparvatha-summit',
    shortName: 'Kumaraparvatha',
    location: 'Pushpagiri, Karnataka',
    title: 'Kumaraparvatha Summit Trek',
    rating: 4.9,
    image: '/images/kumaraparvatha.jpg',
    caption:
      'Conquer misty Western Ghats ridges, royal Vijayanagara ruins, and glowing palace courtyards crafted for Indian explorers.'
  },
  {
    packageId: 'hampi-heritage-escape',
    shortName: 'Hampi',
    location: 'Vijayanagara, Karnataka',
    title: 'Hampi Heritage Escape',
    rating: 4.9,
    image: '/images/hampi.jpg',
    caption:
      'Wake to sunrise behind the iconic Stone Chariot, coracle rides on the Tungabhadra, and golden boulder sunsets.'
  },
  {
    packageId: 'mysuru-royal-weekend',
    shortName: 'Mysuru',
    location: 'Mysuru, Karnataka',
    title: 'Mysuru Royal Palaces',
    rating: 4.8,
    image: '/images/mysuru.jpg',
    caption:
      'Witness 97,000 bulbs ignite Amba Vilas Palace, silk weaving looms, filter coffee alleys, and heritage stepwells.'
  },
  {
    packageId: 'kabini-wildlife-safari',
    shortName: 'Kabini',
    location: 'Nagarhole, Karnataka',
    title: 'Kabini Backwaters Safari',
    rating: 4.9,
    image: '/images/kabini.jpg',
    caption:
      'Track Asian elephant herds and elusive black panthers across shimmering teak-lined Kabini riverbanks at dusk.'
  }
];

export const STORY_STATS = [
  {
    value: '35+',
    label: 'Karnataka Destinations',
    bg: 'bg-[#FBE1D4]',
    text: 'text-[#0F1E36]'
  },
  {
    value: '15+',
    label: 'Years of Excellence',
    bg: 'bg-[#EFF9D3]',
    text: 'text-[#0F1E36]'
  },
  {
    value: '12k+',
    label: 'Happy Indian Travelers',
    bg: 'bg-[#E3EBFE]',
    text: 'text-[#0F1E36]'
  },
  {
    value: '98%',
    label: '5-Star Trip Rating',
    bg: 'bg-[#FBE0F0]',
    text: 'text-[#0F1E36]'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'Tailor-Made Itineraries',
    desc: 'Every Karnataka route is thoughtfully paced around sunrise viewpoints, authentic Malnad meals, and unhurried exploration.',
    bg: 'bg-[#EFF9D3]',
    iconBg: 'bg-white/80',
    icon: 'compass'
  },
  {
    title: 'Handpicked Stays & Comfort',
    desc: 'Stay in heritage wadas, misty coffee estate homestays, boutique riverside lodges, and clean private forest camps.',
    bg: 'bg-[#FBE1D4]',
    iconBg: 'bg-white/80',
    icon: 'hotel'
  },
  {
    title: 'Local Karnataka Experts',
    desc: 'Led by Kannada, Hindi & English-speaking trek leads, historians, and naturalists born in the regions you visit.',
    bg: 'bg-[#E3EBFE]',
    iconBg: 'bg-white/80',
    icon: 'shield'
  },
  {
    title: 'Customize Any Trip',
    desc: 'Weekend backpacker batch, family pilgrimage + heritage loop, or private honeymoon — send an inquiry in seconds with transparent pricing.',
    bg: 'bg-[#FBE0F0]',
    iconBg: 'bg-white/80',
    icon: 'sliders'
  }
];

export const TOUR_PACKAGES = [
  {
    id: 'kumaraparvatha-summit',
    title: 'Kumaraparvatha Summit Trek',
    shortLabel: 'Kumaraparvatha',
    location: 'Kukke Subramanya, Karnataka',
    region: 'Dakshina Kannada & Kodagu',
    category: 'Trekking',
    duration: '2 Days / 1 Night',
    days: 2,
    price: 4999,
    originalPrice: 6499,
    rating: 4.9,
    reviewsCount: 418,
    difficulty: 'Moderate–Challenging',
    bestSeason: 'Oct – Feb',
    groupSize: 'Max 16',
    badge: 'Most Booked',
    image: '/images/kumaraparvatha.jpg',
    pickupCities: ['Bengaluru', 'Mysuru', 'Mangaluru'],
    nextBatches: ['2027-01-09', '2027-01-16', '2027-01-23', '2027-02-06', '2027-02-20'],
    summary:
      'Summit Karnataka’s second-highest peak at 1,712 m from Kukke Subramanya via Bhattara Mane, dense shola forest, and sweeping cloud-sea ridges.',
    highlights: [
      'Guided summit climb to Shesha Parvatha & Kumaraparvatha peak',
      'Authentic Malnad vegetarian meals at Bhattara Mane & camp',
      'Forest department entry permits & first-aid trained trek leads',
      'Comfortable AC pushback transport from Bengaluru & Mysuru'
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Kukke Subramanya to Bhattara Mane & Kallu Mantapa',
        details:
          'Arrive at Kukke base by 6:00 AM, freshen up and enjoy hot idli-sambar. Begin the scenic forest ascent through bamboo groves to Bhattara Mane (5.5 km) for lunch, then continue to the forest checkpost and campsite watching sunset over the Western Ghats.'
      },
      {
        day: 'Day 2',
        title: 'Sunrise Summit Push & Descent to Base',
        details:
          'Start at 4:30 AM with headlamps past Kallu Mantapa and Shesha Parvatha ridge. Reach the misty Kumaraparvatha summit for panoramic views above the clouds. Descend cleanly back to Kukke base, freshen up, dinner en route, and return overnight.'
      }
    ],
    inclusions: [
      'AC Tempo Traveller / bus transfers round-trip',
      'Forest Department trekking permit & guide fees',
      '2 Breakfasts, 1 Packed Lunch & 1 Hot Dinner',
      'Tented / homestay accommodation & sleeping bags',
      'Certified Karunadu trek lead & wilderness first-aid kit'
    ],
    exclusions: [
      'Personal snacks, energy bars & bottled water',
      'Day 2 return highway dinner',
      'Optional trek gear rental & personal insurance'
    ],
    reviews: [
      {
        name: 'Rohan Kulkarni',
        city: 'Bengaluru',
        rating: 5,
        date: 'Nov 2026',
        comment:
          'Hands down the best organized KP trek I have done. Our lead Manoj kept the group paced safely and the sunrise at Shesha Parvatha was unreal.'
      },
      {
        name: 'Ananya Deshmukh',
        city: 'Pune',
        rating: 5,
        date: 'Oct 2026',
        comment:
          'Traveled solo from Pune. Met an amazing group, spotless tents, warm rasam-rice at camp, and super smooth Bengaluru pickup.'
      }
    ]
  },
  {
    id: 'hampi-heritage-escape',
    title: 'Hampi Heritage Escape',
    shortLabel: 'Hampi',
    location: 'Hampi, Karnataka',
    region: 'Vijayanagara District',
    category: 'Heritage',
    duration: '3 Days / 2 Nights',
    days: 3,
    price: 8499,
    originalPrice: 10999,
    rating: 4.9,
    reviewsCount: 536,
    difficulty: 'Easy',
    bestSeason: 'Oct – Mar',
    groupSize: 'Max 14',
    badge: 'Editor’s Pick',
    image: '/images/hampi.jpg',
    pickupCities: ['Bengaluru', 'Hubballi', 'Mysuru'],
    nextBatches: ['2027-01-08', '2027-01-15', '2027-01-22', '2027-02-05', '2027-02-19'],
    summary:
      'Step inside the UNESCO Vijayanagara empire — Vittala Stone Chariot at sunrise, Virupaksha gopuram, Hippie Island boulder cafes, and Tungabhadra coracle rides.',
    highlights: [
      'Golden-hour private storytelling walk at Vittala Temple',
      'Traditional bamboo coracle ride across Tungabhadra River',
      'Anjanadri Hill (575 steps) sunset panorama over boulder fields',
      'Boutique heritage courtyard stay with pool & South Indian breakfast'
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Royal Enclosure, Virupaksha & Hemakuta Sunset',
        details:
          'Check into your boutique Hampi retreat, fuel up with benne dosa, and explore Virupaksha Temple, Lotus Mahal, Elephant Stables, and Queen’s Bath. End the day watching the sky turn tangerine from Hemakuta Hill.'
      },
      {
        day: 'Day 2',
        title: 'Vittala Stone Chariot Sunrise & Coracle Crossing',
        details:
          'Beat the crowds at 6:30 AM at the iconic Vittala Temple Stone Chariot and musical pillars. Cross the Tungabhadra on a bamboo coracle to explore Anegundi village, rice paddies, and climb Anjanadri Hill for twilight.'
      },
      {
        day: 'Day 3',
        title: 'Matanga Hill Dawn, Local Crafts & Return',
        details:
          'Optional brisk climb up Matanga Hill for Hampi’s highest 360° sunrise view. Pick up banana-fibre crafts and Hampi spices, check out after breakfast, and board your comfortable return ride.'
      }
    ],
    inclusions: [
      '2 Nights boutique heritage resort / homestay',
      'Daily breakfast & 1 traditional North Karnataka jolada rotti thali',
      'Guided ASI monument walks & coracle ride tickets',
      'AC ground transfers & inter-site travel',
      'All parking, tolls & temple entry coordination'
    ],
    exclusions: [
      'Monuments camera / videography fee if applicable',
      'Lunches & dinners not listed above',
      'Personal shopping & moped rental on free evening'
    ],
    reviews: [
      {
        name: 'Meenakshi Iyer',
        city: 'Chennai',
        rating: 5,
        date: 'Nov 2026',
        comment:
          'Our historian guide brought 14th-century Vijayanagara alive! Arriving at the Stone Chariot before 7 AM gave us golden photos with zero crowds.'
      },
      {
        name: 'Siddharth Rao',
        city: 'Hyderabad',
        rating: 5,
        date: 'Oct 2026',
        comment:
          'Took my parents and kids — everyone loved the slow pace, boutique stay, and the authentic jolada rotti feast.'
      }
    ]
  },
  {
    id: 'mysuru-royal-weekend',
    title: 'Mysuru Royal Palaces',
    shortLabel: 'Mysuru',
    location: 'Mysuru, Karnataka',
    region: 'Old Mysuru Region',
    category: 'Royal & Culture',
    duration: '2 Days / 1 Night',
    days: 2,
    price: 5899,
    originalPrice: 7499,
    rating: 4.8,
    reviewsCount: 382,
    difficulty: 'Easy',
    bestSeason: 'Year-Round',
    groupSize: 'Max 18',
    badge: 'Family Favorite',
    image: '/images/mysuru.jpg',
    pickupCities: ['Bengaluru', 'Mysuru'],
    nextBatches: ['2027-01-02', '2027-01-09', '2027-01-16', '2027-01-23', '2027-02-06'],
    summary:
      'Immerse in Karnataka’s cultural capital with illuminated Amba Vilas Palace evenings, heritage silk looms, Chamundi Hill, and iconic Mysuru culinary trails.',
    highlights: [
      'Sunday/Holiday evening illumination view of Amba Vilas Palace',
      'Curated food walk: Mylari dosa, filter coffee & Guru Sweet Mart Mysore Pak',
      'Guided tour of Srirangapatna fort, Ranganathittu bird sanctuary & KSIC silk',
      '4-star heritage courtyard hotel near the palace boulevard'
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Srirangapatna, Palace Illumination & Devaraja Market',
        details:
          'Stop at Ranganathittu Bird Sanctuary for a tranquil boat cruise en route to Mysuru. Check into your heritage hotel, stroll vibrant Devaraja flower market, tour Amba Vilas Palace interiors, and witness the dazzling golden lighting at dusk.'
      },
      {
        day: 'Day 2',
        title: 'Chamundi Hill, KSIC Silk & Culinary Trail',
        details:
          'Morning blessings at Chamundeshwari Temple with panoramic views over the city, followed by Jaganmohan Art Gallery, KSIC Mysore Silk weaving showroom, St. Philomena’s Church, and an iconic Mylari dosa farewell brunch.'
      }
    ],
    inclusions: [
      '1 Night 4-star heritage boutique hotel in Mysuru',
      'Round-trip AC travel from Bengaluru',
      'Entry tickets for Palace, Jaganmohan Gallery & Boat Cruise',
      'Guided Old Mysuru food & heritage walk',
      'Daily breakfast & welcome filter coffee tasting'
    ],
    exclusions: [
      'Personal silk/sandalwood shopping',
      'Additional meals & snacks',
      'Optional Brindavan Gardens evening add-on'
    ],
    reviews: [
      {
        name: 'Priya Nair',
        city: 'Kochi',
        rating: 5,
        date: 'Dec 2026',
        comment:
          'Seeing Mysuru Palace lit up at twilight was magical. The hotel was spotless and our guide knew every hidden sweet shop.'
      }
    ]
  },
  {
    id: 'coorg-mist-retreat',
    title: 'Coorg Coffee & Mist Retreat',
    shortLabel: 'Coorg',
    location: 'Madikeri, Karnataka',
    region: 'Kodagu Highlands',
    category: 'Hill Stations',
    duration: '3 Days / 2 Nights',
    days: 3,
    price: 9299,
    originalPrice: 11800,
    rating: 4.9,
    reviewsCount: 467,
    difficulty: 'Easy',
    bestSeason: 'Sep – May',
    groupSize: 'Max 12',
    badge: 'Couples & Families',
    image: '/images/coorg-story.jpg',
    pickupCities: ['Bengaluru', 'Mysuru', 'Mangaluru'],
    nextBatches: ['2027-01-08', '2027-01-15', '2027-01-22', '2027-02-12', '2027-02-26'],
    summary:
      'Unwind inside a private 40-acre Kodava coffee estate surrounded by silver oaks, misty viewpoints, Abbey Falls, and warm bonfire nights.',
    highlights: [
      'Bean-to-cup estate walk & freshly roasted Chikmagalur-Kodagu coffee tasting',
      'Mandalpatti 4x4 sunrise jeep safari above floating clouds',
      'Traditional Kodava dinner with bamboo shoot curry & pandi/veg akki roti',
      'Visit Dubare Elephant Camp, Namdroling Golden Temple & Raja’s Seat'
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Golden Temple, Estate Check-in & Bonfire',
        details:
          'Pause at Bylakuppe’s serene Namdroling Monastery before winding into Madikeri’s emerald plantations. Check in to your wood-and-veranda estate villa, walk the spice trails, and spend the evening around a crackling bonfire.'
      },
      {
        day: 'Day 2',
        title: 'Mandalpatti 4x4 Jeep Ride, Abbey Falls & Raja’s Seat',
        details:
          'Take an exhilarating off-road jeep up to Mandalpatti peak at golden dawn. Later, visit Abbey Falls tucked inside coffee bushes, Madikeri Fort, and watch sunset paint the valleys at Raja’s Seat.'
      },
      {
        day: 'Day 3',
        title: 'Talacauvery Origin & Coffee Estate Departure',
        details:
          'Drive to the sacred origin of the Kaveri river at Talacauvery and Bhagamandala, pick up estate honey & pepper, enjoy a leisurely brunch, and cruise back home refreshed.'
      }
    ],
    inclusions: [
      '2 Nights luxury estate villa / homestay in Madikeri',
      'Daily breakfast & 2 Kodava home-style dinners',
      'Mandalpatti private 4x4 jeep ride charges',
      'Guided coffee & spice plantation tasting tour',
      'AC private tempo / SUV transfers'
    ],
    exclusions: [
      'Dubare river rafting / elephant interaction ticket',
      'Lunches en route',
      'Personal purchases (spices, wine, coffee beans)'
    ],
    reviews: [
      {
        name: 'Kavya & Nikhil',
        city: 'Mumbai',
        rating: 5,
        date: 'Nov 2026',
        comment:
          'Pure peace. Waking up to mist drifting right across our cottage balcony with fresh Kodava estate coffee was worth every rupee.'
      }
    ]
  },
  {
    id: 'jog-falls-malnad',
    title: 'Jog Falls & Malnad Cascades',
    shortLabel: 'Jog Falls',
    location: 'Sagara, Shivamogga',
    region: 'Malnad Rainforest',
    category: 'Waterfalls',
    duration: '2 Days / 1 Night',
    days: 2,
    price: 5499,
    originalPrice: 6999,
    rating: 4.7,
    reviewsCount: 289,
    difficulty: 'Easy–Moderate',
    bestSeason: 'Jul – Jan',
    groupSize: 'Max 16',
    badge: 'Seasonal Gem',
    image: '/images/jog-falls.jpg',
    pickupCities: ['Bengaluru', 'Hubballi', 'Mangaluru'],
    nextBatches: ['2027-01-16', '2027-01-30', '2027-02-13'],
    summary:
      'Chase India’s majestic plunge waterfalls across Malnad’s emerald forests, Sharavathi backwaters, Keladi heritage temples, and misty valley viewpoints.',
    highlights: [
      'Raja, Rani, Roarer & Rocket cascade viewpoints at Jog Falls',
      'Sharavathi Valley backwater ferry & Honnemaradu island sunset',
      '16th-century carved wooden architecture at Ikkeri & Keladi temples',
      'Authentic Malnad neer dosa & kadubu breakfast spread'
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Jog Falls Plunge & Honnemaradu Backwaters',
        details:
          'Arrive in Sagara for a comforting Malnad breakfast. Spend the morning marveling at Jog Falls’ four cascades from multiple viewing decks and optional gorge trail, then unwind overlooking Honnemaradu backwaters at sunset.'
      },
      {
        day: 'Day 2',
        title: 'Ikkeri Temples, Kavaledurga View & Return',
        details:
          'Explore serene stone-carved Ikkeri Aghoreshwara and Keladi temples tucked in arecanut groves, pick up famous Sagar sandalwood carvings, savor a riverside lunch, and head home.'
      }
    ],
    inclusions: [
      '1 Night nature resort nestled near Sagara',
      'AC round-trip transportation & local sightseeing',
      '2 Breakfasts & 1 Traditional Malnad dinner',
      'Waterfall entry fees & Sharavathi viewpoint permits',
      'Local Malnad storyteller & trip captain'
    ],
    exclusions: [
      'Coracle / kayaking sports fees at Honnemaradu',
      'Lunches & highway snacks',
      'Personal camera permits'
    ],
    reviews: [
      {
        name: 'Vikram Shetty',
        city: 'Mangaluru',
        rating: 5,
        date: 'Sep 2026',
        comment:
          'Jog Falls was thundering! Adding Honnemaradu sunset and Ikkeri temple made it feel like a true secret Karnataka road trip.'
      }
    ]
  },
  {
    id: 'kabini-wildlife-safari',
    title: 'Kabini Backwaters Safari',
    shortLabel: 'Kabini',
    location: 'Kabini, Nagarhole',
    region: 'Kodagu–Mysuru Border',
    category: 'Wildlife',
    duration: '2 Days / 1 Night',
    days: 2,
    price: 12999,
    originalPrice: 15999,
    rating: 4.9,
    reviewsCount: 314,
    difficulty: 'Easy',
    bestSeason: 'Nov – May',
    groupSize: 'Max 8',
    badge: 'Luxury Safari',
    image: '/images/kabini.jpg',
    pickupCities: ['Bengaluru', 'Mysuru'],
    nextBatches: ['2027-01-09', '2027-01-16', '2027-01-23', '2027-02-06', '2027-02-20'],
    summary:
      'Small-group luxury wildlife retreat along the Kabini riverbanks featuring open-jeep Nagarhole safaris, boat cruises, and renowned elephant sightings.',
    highlights: [
      '2 Curated safaris: Open-top Jungle Jeep + Kabini River Boat Safari',
      'Expert wildlife naturalist accompanying every drive',
      'All-inclusive riverside eco-lodge with infinity pool & bonfire',
      'High probability of spotting elephant herds, gaur, dhole & leopards'
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Riverside Check-in & Sunset Jeep Safari',
        details:
          'Arrive by noon at your serene teak-framed Kabini lodge for a multi-cuisine lunch. Head into Nagarhole Tiger Reserve by 3:30 PM on a guided open-jeep safari tracing elephant corridors, returning for naturalist storytelling by the river.'
      },
      {
        day: 'Day 2',
        title: 'Dawn Boat Safari & Leisurely Departure',
        details:
          'Board the misty 6:30 AM Kabini backwater boat cruise where herds gather along golden banks and ospreys dive for fish. Enjoy a hearty farm-to-table breakfast, poolside relaxation, and afternoon drive back.'
      }
    ],
    inclusions: [
      '1 Night luxury riverside eco-lodge (all meals included)',
      '1 Forest Dept. Jeep Safari + 1 Boat Safari with naturalist',
      'All reserve entry fees & safari permits',
      'AC SUV / Innova transfers from Mysuru or Bengaluru',
      'Evening high tea & wildlife documentary screening'
    ],
    exclusions: [
      'Telephoto lens camera fees inside Nagarhole reserve',
      'Alcoholic beverages & spa treatments',
      'Extra private safari drives upon request'
    ],
    reviews: [
      {
        name: 'Aarav Menon',
        city: 'Hyderabad',
        rating: 5,
        date: 'Nov 2026',
        comment:
          'We watched over 30 elephants cross the golden Kabini water right from the boat! Our naturalist’s tracking skills were remarkable.'
      }
    ]
  },
  {
    id: 'mysuru-kabini-royal-wild',
    title: 'Mysuru & Kabini Grand Circuit',
    shortLabel: 'Mysuru + Kabini',
    location: 'Mysuru & Nagarhole',
    region: 'Southern Karnataka',
    category: 'Wildlife',
    duration: '4 Days / 3 Nights',
    days: 4,
    price: 16499,
    originalPrice: 19999,
    rating: 4.9,
    reviewsCount: 198,
    difficulty: 'Easy',
    bestSeason: 'Oct – May',
    groupSize: 'Max 10',
    badge: 'Signature Combo',
    image: '/images/kabini.jpg',
    pickupCities: ['Bengaluru', 'Mysuru'],
    nextBatches: ['2027-01-14', '2027-01-28', '2027-02-11', '2027-02-25'],
    summary:
      'Pair the regal splendour of Mysuru’s illuminated palaces with two untamed days of jeep and boat safaris along Kabini’s emerald backwaters.',
    highlights: [
      '2 Nights in a riverside Kabini lodge + 1 Night Mysuru heritage hotel',
      'Evening Amba Vilas Palace illumination & curated culinary trail',
      'Both Jeep and Boat safaris inside Nagarhole Tiger Reserve',
      'Dedicated private AC SUV & driver-concierge throughout'
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Bengaluru to Mysuru Royal Heritage',
        details: 'Visit Srirangapatna en route, check in, tour Mysuru Palace & watch evening lights.'
      },
      {
        day: 'Day 2',
        title: 'Chamundi Hill & Drive to Kabini',
        details: 'Morning Chamundi blessings, scenic rural drive to Kabini, check in & sunset boat safari.'
      },
      {
        day: 'Day 3',
        title: 'Full Wildlife Immersion in Nagarhole',
        details: 'Early morning open-jeep safari, leisurely riverside lunch, optional coracle ride & dusk drive.'
      },
      {
        day: 'Day 4',
        title: 'Morning Nature Walk & Return',
        details: 'Guided birding walk around the lodge, breakfast, and comfortable return drive.'
      }
    ],
    inclusions: [
      '3 Nights handpicked heritage + eco-luxury accommodation',
      '2 Nagarhole Safaris (Jeep + Boat) with naturalist',
      'All breakfasts, Kabini all-meals & Mysuru food walk',
      'Dedicated AC transport & all monument entry fees'
    ],
    exclusions: [
      'DSLR/telephoto forest fees',
      'Personal expenses & tips'
    ],
    reviews: [
      {
        name: 'Shruti Hegde',
        city: 'Bengaluru',
        rating: 5,
        date: 'Oct 2026',
        comment:
          'Zero stress planning our parents’ anniversary trip. The jump from palace lights to peaceful Kabini river mornings felt seamless.'
      }
    ]
  },
  {
    id: 'coorg-kp-highland-trail',
    title: 'Coorg & Kumaraparvatha Trail',
    shortLabel: 'Coorg + KP',
    location: 'Kodagu & Subramanya',
    region: 'Western Ghats',
    category: 'Trekking',
    duration: '4 Days / 3 Nights',
    days: 4,
    price: 11999,
    originalPrice: 14500,
    rating: 4.8,
    reviewsCount: 164,
    difficulty: 'Moderate–Challenging',
    bestSeason: 'Oct – Feb',
    groupSize: 'Max 12',
    badge: 'Adventure Combo',
    image: '/images/kumaraparvatha.jpg',
    pickupCities: ['Bengaluru', 'Mysuru', 'Mangaluru'],
    nextBatches: ['2027-01-15', '2027-01-29', '2027-02-12'],
    summary:
      'Earn the rewarding summit of Kumaraparvatha, then recover with two tranquil days sipping estate coffee and jeep-riding through misty Coorg.',
    highlights: [
      'Complete guided Kumaraparvatha peak trek with permits',
      'Post-trek recovery at a boutique Kodagu coffee estate',
      'Mandalpatti cloud-top jeep ride & Abbey Falls excursion',
      'Bonfire celebration dinner with fellow trekkers'
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Ascent to Bhattara Mane & Forest Camp',
        details: 'Begin early from Kukke Subramanya, ascend past bamboo canopies and camp beneath clear Ghats skies.'
      },
      {
        day: 'Day 2',
        title: 'KP Summit Push & Transfer to Madikeri',
        details: 'Summit at sunrise, descend cleanly, lunch at Kukke, then scenic transfer up into Madikeri hills.'
      },
      {
        day: 'Day 3',
        title: 'Coffee Estate Walk, Abbey Falls & Sunset',
        details: 'Sleep in, tour a working coffee estate, unwind by Abbey Falls and enjoy Raja’s Seat twilight.'
      },
      {
        day: 'Day 4',
        title: 'Mandalpatti Jeep Safari & Return',
        details: 'Catch one last panoramic morning at Mandalpatti ridge before cruising comfortably home.'
      }
    ],
    inclusions: [
      '3 Nights (1 forest camp + 2 boutique estate stay)',
      'Forest trekking permits & Mandalpatti 4x4 jeep',
      'Daily breakfasts, trek meals & 2 estate dinners',
      'AC transport & certified trek captains'
    ],
    exclusions: [
      'Personal trek gear & energy snacks',
      'Lunches on Days 3 & 4'
    ],
    reviews: [
      {
        name: 'Aditya Verma',
        city: 'Delhi NCR',
        rating: 5,
        date: 'Nov 2026',
        comment:
          'Best long weekend I have taken from Bengaluru. The sore-legs recovery inside a misty Coorg homestay was pure genius.'
      }
    ]
  },
  {
    id: 'hampi-jog-northern-loop',
    title: 'Hampi & Jog Falls Explorer',
    shortLabel: 'Hampi + Jog',
    location: 'Hampi & Shivamogga',
    region: 'Heritage & Malnad',
    category: 'Heritage',
    duration: '4 Days / 3 Nights',
    days: 4,
    price: 12499,
    originalPrice: 15200,
    rating: 4.8,
    reviewsCount: 142,
    difficulty: 'Easy–Moderate',
    bestSeason: 'Aug – Feb',
    groupSize: 'Max 14',
    badge: 'Grand Loop',
    image: '/images/hampi.jpg',
    pickupCities: ['Bengaluru', 'Hubballi'],
    nextBatches: ['2027-01-21', '2027-02-04', '2027-02-18'],
    summary:
      'Contrast sun-baked Vijayanagara boulder citadels with the lush emerald roar of Jog Falls and Malnad’s serene temple towns on one unforgettable route.',
    highlights: [
      'Sunrise Vittala Stone Chariot & coracle ride in Hampi',
      'Panoramic decks at Jog Falls & Sharavathi backwaters',
      'Ancient Ikkeri & Keladi temple artistry',
      'Two completely distinct landscapes in one curated road trip'
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Hampi Royal Ruins & Hemakuta Dusk',
        details: 'Explore Virupaksha Temple, Lotus Mahal, and Elephant Stables with golden sunset views.'
      },
      {
        day: 'Day 2',
        title: 'Stone Chariot Dawn & Anjanadri Ridge',
        details: 'Sunrise at Vittala Temple, coracle crossing, Anegundi village walk & evening campfire.'
      },
      {
        day: 'Day 3',
        title: 'Scenic Drive to Malnad & Jog Falls',
        details: 'Watch terrain turn emerald as you drive into Shivamogga for Jog Falls sunset mists.'
      },
      {
        day: 'Day 4',
        title: 'Ikkeri Temples & Return Journey',
        details: 'Quiet morning exploring Keladi & Ikkeri heritage temples followed by Malnad lunch & return.'
      }
    ],
    inclusions: [
      '3 Nights boutique stays (2 Hampi + 1 Sagara)',
      'AC transport & local guided tours',
      'Daily breakfasts & 2 regional dinners',
      'Monument, coracle & waterfall entry passes'
    ],
    exclusions: [
      'Lunches & highway refreshments',
      'Optional personal gear & insurance'
    ],
    reviews: [
      {
        name: 'Deepa Joshi',
        city: 'Mumbai',
        rating: 5,
        date: 'Oct 2026',
        comment:
          'Incredible contrast — ancient golden boulders on Tuesday, roaring rainforest waterfalls by Thursday!'
      }
    ]
  }
];

export const TESTIMONIALS = [
  {
    name: 'Karthik & Sneha',
    city: 'Bengaluru',
    trip: 'Coorg Coffee & Mist Retreat',
    rating: 5,
    quote:
      'Every detail felt thoughtful — from our estate villa balcony facing drifting fog to the unhurried Mandalpatti sunrise jeep ride. Easily the finest Karnataka travel team.'
  },
  {
    name: 'Rohan Kulkarni',
    city: 'Pune',
    trip: 'Kumaraparvatha Summit Trek',
    rating: 5,
    quote:
      'The permits, trek safety, warm food at Bhattara Mane, and friendly local trek leads made a tough summit feel deeply joyful and reassuring.'
  },
  {
    name: 'Meenakshi Iyer',
    city: 'Chennai',
    trip: 'Hampi Heritage Escape',
    rating: 5,
    quote:
      'Arriving at the Stone Chariot at sunrise with a passionate historian changed how we see Indian architecture forever. Our whole family felt cared for.'
  },
  {
    name: 'Aarav Menon',
    city: 'Hyderabad',
    trip: 'Kabini Backwaters Safari',
    rating: 5,
    quote:
      'Sending an inquiry and customizing our dates made planning effortless. Watching elephants drink beside golden reflections at Kabini is a core memory now.'
  }
];

export const FAQS = [
  {
    q: 'How does tour booking and inquiry work?',
    a: 'Select your preferred Karnataka package, batch date, pickup city, and room preference, then click Send Inquiry. No upfront token is required — our Bengaluru team confirms availability and shares final next steps.'
  },
  {
    q: 'Which pickup cities do you operate from?',
    a: 'Most weekend departures include pickup points across Bengaluru (Indiranagar, Majestic, Yeshwantpur) and Mysuru. Select coastal and northern loops also offer Mangaluru and Hubballi pickups, plus a Direct Check-in option with a ₹600 discount.'
  },
  {
    q: 'Are your tours safe for solo Indian travelers and families?',
    a: 'Yes! Over 45% of our Kumaraparvatha and Hampi guests join solo, and we maintain strict female-friendly rooming, verified stays, GPS-tracked AC vehicles, and certified trek leads / historians.'
  },
  {
    q: 'Can I customize a private Karnataka tour for my family or corporate team?',
    a: 'Absolutely. Use our Contact / Custom Trip section or select Private Room inside the booking flow to design a tailor-made itinerary across Hampi, Mysuru, Coorg, Jog Falls, Kabini, and coastal Karnataka.'
  },
  {
    q: 'What is your cancellation and rescheduling policy?',
    a: 'Free date rescheduling up to 7 days before departure. Cancellations made 10+ days prior receive a 90% refund (or 100% travel credit valid for 12 months).'
  }
];

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(Math.round(amount));
}

export function formatBatchDate(isoDate) {
  const d = new Date(isoDate + 'T00:00:00');
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}
