export type PackageCircuit = "Northern Circuit" | "Southern Circuit";

export type ItineraryDay = {
  day: string;
  title: string;
  items: { label: string; text: string }[];
  accommodation?: string;
  meals?: string;
};

export type TourPackage = {
  slug: string;
  title: string;
  subtitle: string;
  circuit: PackageCircuit;
  days: number;
  nights: number;
  parks: string[];
  summary: string;
  image: string;
  gallery: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  featured?: boolean;
};

/* Shared blocks used across most itineraries */
const BASE_INCLUSIONS = [
  "Accommodation and full board meals",
  "2.5 litres of mineral water per person per day",
  "Transport and game drives in a 4WD pop-up roof Land Cruiser",
  "Services of a professional English-speaking driver-guide",
  "Park entrance fees, concession fees and government taxes",
];

const BASE_EXCLUSIONS = [
  "International and local airfare & flights",
  "All items of a personal nature",
  "Gratuities for your safari guide and camp staff",
  "Travel insurance, visa and passport fees",
  "Alcoholic and non-alcoholic drinks in lodges",
];

/* Reusable day fragments: identical wording across several itineraries */
const TARANGIRE_GAME =
  "Encounter and explore a high concentration of elephants, rich wildlife and diverse savanna landscape with massive baobab trees and impressive birdlife.";
const MANYARA_GAME =
  "Explore large elephant herds, a high concentration of baboons and diverse habitats including a soda lake and woodlands, which support a variety of wildlife. The park also boasts a remarkable number of bird species including pink flamingos, drawn by the lake's alkaline water.";
const CRATER_GAME =
  "Explore a unique deep, volcanic crater, an unflooded and unbroken caldera roughly 19 kilometres across and around 300 square kilometres in area. Approximately 30,000 animals live on the crater floor, including the Big Five.";
const CENTRAL_SERENGETI_GAME =
  "Explore the most popular region in the reserve for its abundant wildlife, large numbers of big cats and quintessential Serengeti landscapes of acacia-studded savanna. Resident wildlife makes this part of the Serengeti a fantastic year-round destination.";
const OLDUVAI =
  "A palaeoanthropological site within the Ngorongoro Conservation Area, famous for the fossil discoveries and stone tools that transformed our understanding of early human evolution.";
const MAASAI_TOUR =
  "This enriching cultural experience offers a glimpse into the traditional lifestyle of the Maasai people. You will learn about their customs, dress and social structure, and have the chance to meet community members in an authentic setting.";
const MIKUMI_GAME =
  "Explore Mikumi National Park and encounter wildlife such as buffalo, giraffe, elephant, zebra, lion, wildebeest, antelope and more.";
const NYERERE_GAME =
  "Explore Nyerere National Park and encounter wildlife such as buffalo, giraffe, elephant, zebra, lion and more.";
const RUAHA_GAME =
  "Explore Ruaha National Park and encounter wildlife such as buffalo, giraffe, herds of elephant, zebra, lion, wildebeest, antelope and more.";
const BOAT_SAFARI =
  "Explore the Rufiji River on a fascinating boat safari to encounter aquatic animals, mostly crocodile and hippo, while enjoying the rich birdlife found in the park.";
const WALKING_SAFARI =
  "Creep silently along paths swept by the feet of large animals to discover secret watering holes, and watch as families of elephant wallow and play entirely oblivious to your presence.";
const ISIMILA =
  "One of Tanzania's most fascinating archaeological treasures. Guided by an expert, explore ancient sandstone pillars and rock formations dating back hundreds of thousands of years, offering a rare glimpse into early human history.";
const SANJE =
  "Hike the beautiful forest trails of the Udzungwa Mountains to the Sanje Waterfalls. Udzungwa is critical habitat for unique primates such as the Udzungwa red colobus and Sanje crested mangabey, and the park is renowned for spectacular mountain scenery, grasslands, rock, forest and dramatic waterfalls.";
const GOMBE_TREK =
  "Guided hike to experience Jane Goodall's famous chimpanzee communities alongside other primates such as baboon and monkey.";
const KATAVI_GAME =
  "Explore raw wilderness with vast herds of buffalo and elephant, massive hippo and crocodile congregations in drying riverbeds, and diverse habitats.";

export const packages: TourPackage[] = [
  /* ══════════════════════════ NORTHERN CIRCUIT ══════════════════════════ */
  {
    slug: "2-days-lake-manyara-ngorongoro",
    title: "Lake Manyara & Ngorongoro Crater",
    subtitle: "2 Days / 1 Night",
    circuit: "Northern Circuit",
    days: 2,
    nights: 1,
    parks: ["Lake Manyara", "Ngorongoro Crater"],
    summary:
      "The shortest way to see two of Tanzania's great parks: Rift Valley forest and flamingo one day, the crater floor the next.",
    image: "/images/manyara.jpg",
    gallery: ["/images/manyara.jpg", "/images/ngorongoro.jpg", "/images/wildlife-zebras-pair.jpg"],
    highlights: [
      "Full day game drive in Lake Manyara National Park",
      "Descent onto the Ngorongoro Crater floor",
      "Big Five potential in a single morning",
      "Ideal short escape from Arusha",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Depart to Lake Manyara National Park for a game drive",
        items: [
          { label: "Depart to Lake Manyara", text: "Depart to Lake Manyara National Park (approx. 2 hours' drive)." },
          { label: "Full day game drive", text: MANYARA_GAME },
        ],
        accommodation: "Octagon Lodge",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Ngorongoro Crater game drive and return to Arusha",
        items: [
          { label: "Depart to Ngorongoro Crater", text: "Depart to Ngorongoro Crater (about an hour's drive)." },
          { label: "Half day game drive", text: CRATER_GAME },
          { label: "Depart to Arusha", text: "Later in the afternoon, depart back to Arusha (approx. 3–4 hours' drive), arriving in the early evening." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: BASE_INCLUSIONS,
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "3-days-tarangire-manyara-ngorongoro",
    title: "Tarangire, Lake Manyara & Ngorongoro Crater",
    subtitle: "3 Days / 2 Nights",
    circuit: "Northern Circuit",
    days: 3,
    nights: 2,
    parks: ["Tarangire", "Lake Manyara", "Ngorongoro Crater"],
    summary:
      "The classic short Northern Circuit: baobabs and elephant herds, Rift Valley forest, and the crater floor to finish.",
    image: "/images/tarangire.jpg",
    gallery: ["/images/tarangire.jpg", "/images/manyara.jpg", "/images/ngorongoro.jpg", "/images/wildlife-elephant-tarangire.jpg"],
    highlights: [
      "Full day among Tarangire's elephant herds and baobabs",
      "Lake Manyara's groundwater forest and flamingo",
      "Ngorongoro Crater descent",
      "Three parks, three completely different landscapes",
    ],
    featured: true,
    itinerary: [
      {
        day: "Day 1",
        title: "Depart to Tarangire National Park for a game drive",
        items: [
          { label: "Depart to Tarangire", text: "Depart to Tarangire National Park (approx. 2–3 hours' drive)." },
          { label: "Full day game drive", text: TARANGIRE_GAME },
        ],
        accommodation: "Octagon Lodge",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Depart to Lake Manyara National Park for a game drive",
        items: [
          { label: "Depart to Lake Manyara", text: "Depart to Lake Manyara National Park (approx. 2 hours' drive)." },
          { label: "Full day game drive", text: MANYARA_GAME },
        ],
        accommodation: "Octagon Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Ngorongoro Crater game drive and return to Arusha",
        items: [
          { label: "Depart to Ngorongoro Crater", text: "Depart to Ngorongoro Crater (about an hour's drive)." },
          { label: "Half day game drive", text: CRATER_GAME },
          { label: "Depart to Arusha", text: "Later in the afternoon, depart back to Arusha (approx. 3–4 hours' drive), arriving in the early evening." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: BASE_INCLUSIONS,
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "4-days-manyara-serengeti-ngorongoro",
    title: "Lake Manyara, Central Serengeti & Ngorongoro Crater",
    subtitle: "4 Days / 3 Nights",
    circuit: "Northern Circuit",
    days: 4,
    nights: 3,
    parks: ["Lake Manyara", "Central Serengeti", "Ngorongoro Crater"],
    summary:
      "The shortest itinerary that reaches the Serengeti, with two nights under canvas in the central park, bookended by Manyara and the crater.",
    image: "/images/serengeti.jpg",
    gallery: ["/images/serengeti.jpg", "/images/manyara.jpg", "/images/wildlife-lions-pair.jpg", "/images/ngorongoro.jpg"],
    highlights: [
      "Two nights in Central Serengeti tented camp",
      "Full day game drive on the Seronera plains",
      "Lake Manyara forest and lakeshore",
      "Ngorongoro Crater floor to finish",
    ],
    featured: true,
    itinerary: [
      {
        day: "Day 1",
        title: "Depart to Lake Manyara National Park for a game drive",
        items: [
          { label: "Depart to Lake Manyara", text: "Depart to Lake Manyara National Park (approx. 2 hours' drive)." },
          { label: "Full day game drive", text: MANYARA_GAME },
        ],
        accommodation: "Octagon Lodge",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Depart to Central Serengeti for an afternoon game drive",
        items: [
          { label: "Depart to Central Serengeti", text: "Depart to Serengeti National Park (approx. 4–5 hours' drive)." },
          { label: "Afternoon game drive", text: CENTRAL_SERENGETI_GAME },
        ],
        accommodation: "Serengeti KatiKati Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Full day game drive in Serengeti National Park",
        items: [
          { label: "Full day game drive", text: "Depart for a full day game drive through this enormous, beautiful park and explore its abundant wildlife." },
        ],
        accommodation: "Serengeti KatiKati Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 4",
        title: "Ngorongoro Crater game drive and return to Arusha",
        items: [
          { label: "Depart to Ngorongoro Crater", text: "Depart to Ngorongoro Crater (about an hour's drive)." },
          { label: "Half day game drive", text: CRATER_GAME },
          { label: "Depart to Arusha", text: "Later in the afternoon, depart back to Arusha (approx. 3–4 hours' drive), arriving in the early evening." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: BASE_INCLUSIONS,
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "5-days-tarangire-serengeti-ngorongoro",
    title: "Tarangire, Southern & Central Serengeti and Ngorongoro Crater",
    subtitle: "5 Days / 4 Nights",
    circuit: "Northern Circuit",
    days: 5,
    nights: 4,
    parks: ["Tarangire", "Southern Serengeti (Ndutu)", "Central Serengeti", "Ngorongoro Crater"],
    summary:
      "Built around the calving season: the Ndutu plains from December to March, when half a million wildebeest are born in a three-week window.",
    image: "/images/safari-4-days.jpg",
    gallery: ["/images/safari-4-days.jpg", "/images/serengeti.jpg", "/images/wildlife-cheetahs-log.jpg", "/images/ngorongoro.jpg"],
    highlights: [
      "Southern Serengeti (Ndutu) during the calving season",
      "Two nights in Central Serengeti",
      "Tarangire's dry-season elephant concentrations",
      "Ngorongoro Crater descent",
    ],
    featured: true,
    itinerary: [
      {
        day: "Day 1",
        title: "Depart to Tarangire National Park for a game drive",
        items: [
          { label: "Depart to Tarangire", text: "Depart to Tarangire National Park (approx. 2–3 hours' drive)." },
          { label: "Full day game drive", text: TARANGIRE_GAME },
        ],
        accommodation: "Octagon Lodge",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Depart to Southern Serengeti for an afternoon game drive",
        items: [
          { label: "Depart to Southern Serengeti", text: "Depart to Southern Serengeti (approx. 4–5 hours' drive)." },
          { label: "Afternoon game drive", text: "From December to March the Great Migration moves into this southern area of the Serengeti (Ndutu), coinciding with the wildebeest calving season. It offers a unique game viewing experience with abundant wildlife including wildebeest, zebra and other herbivores, as well as resident predators such as lion and cheetah." },
        ],
        accommodation: "Ndutu Migration Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Full day in Southern Serengeti, then transfer to Central Serengeti",
        items: [
          { label: "Full day game drive", text: "Depart for a full day game drive in this crucial part of the Serengeti, until sunset." },
          { label: "Depart to Central Serengeti", text: "Later, depart to Central Serengeti (approx. 2 hours' drive)." },
        ],
        accommodation: "Serengeti KatiKati Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 4",
        title: "Full day game drive in Central Serengeti",
        items: [{ label: "Full day game drive", text: CENTRAL_SERENGETI_GAME }],
        accommodation: "Serengeti KatiKati Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 5",
        title: "Ngorongoro Crater game drive and return to Arusha",
        items: [
          { label: "Depart to Ngorongoro Crater", text: "Depart to Ngorongoro Crater (about an hour's drive)." },
          { label: "Half day game drive", text: CRATER_GAME },
          { label: "Depart to Arusha", text: "Later in the afternoon, depart back to Arusha (approx. 3–4 hours' drive), arriving in the early evening." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: BASE_INCLUSIONS,
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "8-days-manyara-serengeti-migration-ngorongoro",
    title: "Lake Manyara, Central & Northern Serengeti, Olduvai and Ngorongoro",
    subtitle: "8 Days / 7 Nights",
    circuit: "Northern Circuit",
    days: 8,
    nights: 7,
    parks: ["Lake Manyara", "Central Serengeti", "Northern Serengeti", "Olduvai Gorge", "Ngorongoro Crater"],
    summary:
      "Follows the migration north to the Mara River, with the treetop canopy walkway, Olduvai Gorge and the crater built in.",
    image: "/images/wildlife-lions-resting.jpg",
    gallery: ["/images/serengeti.jpg", "/images/wildlife-cheetahs-log.jpg", "/images/manyara.jpg", "/images/ngorongoro.jpg"],
    highlights: [
      "Three nights following the migration in Northern Serengeti",
      "Mara River crossings in season",
      "Lake Manyara treetop canopy walkway",
      "Olduvai Gorge and the Ngorongoro Crater",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Lake Manyara game drive and canopy walkway",
        items: [
          { label: "Depart to Lake Manyara", text: "Depart to Lake Manyara National Park (approx. 2 hours' drive)." },
          { label: "Full day game drive", text: MANYARA_GAME },
          { label: "Treetop canopy walkway", text: "The canopy walkway leads you over stable, narrow bridges along the treetops through the beautiful untouched nature of the national park, filled with monkeys, butterflies and various exotic birds." },
        ],
        accommodation: "Octagon Lodge",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Depart to Central Serengeti for an afternoon game drive",
        items: [
          { label: "Depart to Central Serengeti", text: "Depart to Serengeti National Park (approx. 4–5 hours' drive)." },
          { label: "Afternoon game drive", text: CENTRAL_SERENGETI_GAME },
        ],
        accommodation: "Serengeti KatiKati Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Full day game drive in Central Serengeti",
        items: [{ label: "Full day game drive", text: "Depart for a full day game drive through this enormous, beautiful park and explore its abundant wildlife." }],
        accommodation: "Serengeti KatiKati Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 4",
        title: "Depart to Northern Serengeti for the migration experience",
        items: [
          { label: "Depart to Northern Serengeti", text: "Depart to Northern Serengeti (approx. 3–4 hours) with an en-route game drive." },
          { label: "Game drive", text: "Follow the spectacular migration of wildebeest and zebra crossing the Mara River towards the Maasai Mara." },
        ],
        accommodation: "Mara KatiKati Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 5",
        title: "Follow the migration in Northern Serengeti",
        items: [{ label: "Full day game drive", text: "Explore the Northern Serengeti while experiencing this remarkable migration event until sunset." }],
        accommodation: "Mara KatiKati Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 6",
        title: "Northern Serengeti game drive and return to Central Serengeti",
        items: [
          { label: "Half day game drive", text: "A final experience of the migration in Northern Serengeti until noon." },
          { label: "Depart to Central Serengeti", text: "Later, an en-route game drive while departing to Central Serengeti, arriving in the early evening." },
        ],
        accommodation: "Serengeti KatiKati Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 7",
        title: "Olduvai Gorge and transfer to the Ngorongoro crater rim",
        items: [
          { label: "Depart to Olduvai Gorge", text: "Depart to the Olduvai Gorge historical site (approx. 3–4 hours' drive)." },
          { label: "Olduvai Gorge", text: OLDUVAI },
        ],
        accommodation: "Ngorongoro Kuhama Camp, on the crater rim",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 8",
        title: "Descend into the crater, then return to Arusha",
        items: [
          { label: "Game drive at the crater", text: CRATER_GAME },
          { label: "Depart to Arusha", text: "Later in the afternoon, depart back to Arusha (approx. 3–4 hours' drive), arriving in the early evening." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: BASE_INCLUSIONS,
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "10-days-best-of-northern-circuit",
    title: "Best of Tanzania: Northern Circuit",
    subtitle: "10 Days / 9 Nights",
    circuit: "Northern Circuit",
    days: 10,
    nights: 9,
    parks: ["Tarangire", "Central Serengeti", "Northern Serengeti", "Olduvai Gorge", "Ngorongoro Crater", "Lake Manyara"],
    summary:
      "The complete Northern Circuit: Tarangire, four days following the migration through the Serengeti, Olduvai, the crater and Lake Manyara.",
    image: "/images/balloon-safari.jpg",
    gallery: ["/images/serengeti.jpg", "/images/tarangire.jpg", "/images/ngorongoro.jpg", "/images/wildlife-lions-pair.jpg"],
    highlights: [
      "Four days following the Great Migration in the Serengeti",
      "Mara River crossings in the northern season",
      "Olduvai Gorge, birthplace of human palaeoanthropology",
      "Maasai cultural visit at Lake Manyara",
    ],
    featured: true,
    itinerary: [
      {
        day: "Day 1",
        title: "Depart to Tarangire National Park for a game drive",
        items: [
          { label: "Depart to Tarangire", text: "Depart to Tarangire National Park (approx. 2–3 hours' drive)." },
          { label: "Game drive", text: TARANGIRE_GAME },
        ],
        accommodation: "Octagon Lodge",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Depart to Central Serengeti for an afternoon game drive",
        items: [
          { label: "Depart to Central Serengeti", text: "Depart to Serengeti National Park (approx. 4–5 hours' drive)." },
          { label: "Afternoon game drive", text: CENTRAL_SERENGETI_GAME },
        ],
        accommodation: "Serengeti KatiKati Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Full day game drive in Central Serengeti",
        items: [{ label: "Full day game drive", text: "Depart for a full day game drive through this enormous, beautiful park and explore its abundant wildlife." }],
        accommodation: "Serengeti KatiKati Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 4",
        title: "Depart to Northern Serengeti for the migration experience",
        items: [
          { label: "Depart to Northern Serengeti", text: "Depart to Northern Serengeti (approx. 3–4 hours) with an en-route game drive." },
          { label: "Game drive", text: "Follow the spectacular migration of wildebeest and zebra crossing the Mara River towards the Maasai Mara." },
        ],
        accommodation: "Mara KatiKati Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 5",
        title: "Follow the migration in Northern Serengeti",
        items: [{ label: "Full day game drive", text: "Explore the Northern Serengeti while experiencing this remarkable migration event until sunset." }],
        accommodation: "Mara KatiKati Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 6",
        title: "Another full day following the migration",
        items: [{ label: "Full day game drive", text: "Depart for another full day game drive exploring the Northern Serengeti while experiencing this remarkable migration event until sunset." }],
        accommodation: "Mara KatiKati Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 7",
        title: "Morning in the north, then back to Central Serengeti",
        items: [
          { label: "Morning game drive", text: "Depart for a final experience of the migration in Northern Serengeti until noon." },
          { label: "Depart to Central Serengeti", text: "Later, an en-route game drive while departing to Central Serengeti, arriving in the early evening." },
        ],
        accommodation: "Serengeti KatiKati Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 8",
        title: "Olduvai Gorge and transfer to the Ngorongoro crater rim",
        items: [
          { label: "Depart to Olduvai Gorge", text: "Depart to the Olduvai Gorge historical site (approx. 3–4 hours' drive)." },
          { label: "Olduvai Gorge", text: OLDUVAI },
        ],
        accommodation: "Ngorongoro Kuhama Camp, on the crater rim",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 9",
        title: "Descend into the crater, then transfer to Karatu",
        items: [
          { label: "Game drive at the crater", text: CRATER_GAME },
          { label: "Depart to Karatu", text: "Later in the afternoon, depart to the town of Karatu (about an hour's drive)." },
        ],
        accommodation: "Octagon Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 10",
        title: "Lake Manyara game drive, Maasai cultural tour and return to Arusha",
        items: [
          { label: "Depart to Lake Manyara", text: "Depart to Lake Manyara National Park (approx. 2 hours' drive)." },
          { label: "Game drive", text: MANYARA_GAME },
          { label: "Maasai cultural tour", text: MAASAI_TOUR },
          { label: "Depart to Arusha", text: "Later in the afternoon, depart back to Arusha (approx. 3–4 hours' drive), arriving in the early evening." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: BASE_INCLUSIONS,
    exclusions: BASE_EXCLUSIONS,
  },

  /* ══════════════════════════ SOUTHERN CIRCUIT ══════════════════════════ */
  {
    slug: "2-days-escape-to-mikumi",
    title: "Escape to Mikumi National Park",
    subtitle: "2 Days / 1 Night",
    circuit: "Southern Circuit",
    days: 2,
    nights: 1,
    parks: ["Mikumi"],
    summary:
      "The quickest real safari from Dar es Salaam. Morning train to Morogoro, two hours by road, and you are on the Mkata floodplain by lunchtime.",
    image: "/images/safari-3-days.jpg",
    gallery: ["/images/safari-3-days.jpg", "/images/beautiful-african-elephant.jpg", "/images/wildlife-zebras-pair.jpg"],
    highlights: [
      "SGR train from Dar es Salaam, fast and comfortable",
      "Afternoon and morning game drives on the Mkata floodplain",
      "Lion, elephant, buffalo, giraffe and zebra",
      "A genuine safari inside a single weekend",
    ],
    featured: true,
    itinerary: [
      {
        day: "Day 1",
        title: "SGR train, transfer to Mikumi and a game drive",
        items: [
          { label: "Depart to Morogoro", text: "Catch the earliest SGR train at 6:00 am and depart to the town of Morogoro, arriving at 07:40 am." },
          { label: "Departure to Mikumi", text: "On arrival you are met by your driver-guide and depart to Mikumi National Park (approx. 2 hours' drive)." },
          { label: "Game drive", text: MIKUMI_GAME },
        ],
        accommodation: "Camp Bastian",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Morning game drive, then SGR train to Dar es Salaam",
        items: [
          { label: "Morning game drive", text: "After breakfast, depart for a morning game drive in Mikumi National Park until noon." },
          { label: "Transfer to the SGR station", text: "Later, transfer to the SGR train station (approx. 2 hours' drive) to catch your train at 16:25 and depart to Dar es Salaam, arriving at 18:10." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: [...BASE_INCLUSIONS, "Return SGR train tickets (Dar es Salaam – Morogoro)"],
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "3-days-mikumi",
    title: "Mikumi National Park",
    subtitle: "3 Days / 2 Nights",
    circuit: "Southern Circuit",
    days: 3,
    nights: 2,
    parks: ["Mikumi"],
    summary:
      "A full day on the Mkata floodplain plus a Maasai cultural visit, the most complete short introduction to the Southern Circuit.",
    image: "/images/mikumi-airstrip.jpg",
    gallery: ["/images/safari-3-days.jpg", "/images/wildlife-lion-portrait.jpg", "/images/beautiful-african-elephant.jpg"],
    highlights: [
      "A full day game drive across the Mkata floodplain",
      "Maasai cultural tour",
      "SGR train transfers both ways",
      "Two nights at Camp Bastian",
    ],
    featured: true,
    itinerary: [
      {
        day: "Day 1",
        title: "SGR train, transfer to Mikumi and an afternoon game drive",
        items: [
          { label: "SGR train to Morogoro", text: "Catch the earliest SGR train at 8:00 am and depart to the town of Morogoro, arriving at 9:30 am." },
          { label: "Departure to Mikumi", text: "On arrival you are met by your driver-guide and depart to Mikumi National Park (approx. 2 hours' drive), arriving for lunch." },
          { label: "Afternoon game drive", text: MIKUMI_GAME },
        ],
        accommodation: "Camp Bastian",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Full day game drive at Mikumi National Park",
        items: [
          { label: "Full day game drive", text: "Embark on a full day game drive through Mikumi National Park. The park's expansive Mkata floodplain is renowned for its abundant wildlife and open vistas, making it ideal for game viewing and photography." },
        ],
        accommodation: "Camp Bastian",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Maasai cultural tour, then SGR train to Dar es Salaam",
        items: [
          { label: "Maasai cultural tour", text: MAASAI_TOUR },
          { label: "Transfer to the SGR station", text: "Later, transfer to the SGR train station (approx. 2 hours' drive) to catch your train at 16:25 and depart to Dar es Salaam, arriving at 18:10." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: [...BASE_INCLUSIONS, "Return SGR train tickets (Dar es Salaam – Morogoro)"],
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "3-days-nyerere",
    title: "Explore Nyerere National Park",
    subtitle: "3 Days / 2 Nights",
    circuit: "Southern Circuit",
    days: 3,
    nights: 2,
    parks: ["Nyerere (Selous)"],
    summary:
      "Boat safari on the Rufiji, a full day of game drives, and a morning on foot in Africa's largest national park.",
    image: "/images/nyerere.jpg",
    gallery: ["/images/nyerere.jpg", "/images/selous.jpg", "/images/wildlife-leopard-tree.jpg"],
    highlights: [
      "Evening boat safari on the Rufiji River",
      "Full day game drive in Africa's largest national park",
      "Choice of walking safari or Maasai cultural tour",
      "Only 3–4 hours from Dar es Salaam",
    ],
    featured: true,
    itinerary: [
      {
        day: "Day 1",
        title: "Depart to Nyerere National Park and an evening boat safari",
        items: [
          { label: "Departure", text: "Depart from Dar es Salaam and drive to Nyerere National Park (approx. 3–4 hours' drive)." },
          { label: "Evening boat safari", text: BOAT_SAFARI },
        ],
        accommodation: "Nyerere Tented Camp",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Full day game drive at Nyerere National Park",
        items: [{ label: "Full day game drive", text: NYERERE_GAME }],
        accommodation: "Nyerere Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Walking safari or cultural tour, then return to Dar es Salaam",
        items: [
          { label: "Walking safari", text: `An early morning walking safari. ${WALKING_SAFARI}` },
          { label: "Or: Maasai cultural tour", text: MAASAI_TOUR },
          { label: "Departure to Dar es Salaam", text: "After the walking safari or cultural tour, depart back to Dar es Salaam (approx. 3–4 hours' drive), arriving in the late afternoon." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: [...BASE_INCLUSIONS, "Boat safari and walking safari or cultural tour"],
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "3-days-gombe-chimp-trekking",
    title: "Chimp Trekking at Gombe National Park",
    subtitle: "3 Days / 2 Nights",
    circuit: "Southern Circuit",
    days: 3,
    nights: 2,
    parks: ["Gombe"],
    summary:
      "Two days tracking Jane Goodall's chimpanzee communities on foot, in the forest above Lake Tanganyika.",
    image: "/images/kitulo.jpg",
    gallery: ["/images/kitulo.jpg", "/images/udzungwa-forest.jpg", "/images/wildlife-chameleon.jpg"],
    highlights: [
      "Chimpanzee trekking in the world's longest-studied wild primate population",
      "Private boat transfers along the Lake Tanganyika shore",
      "Swim in the world's second-deepest lake",
      "Rainforest, birdlife and eight primate species",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Transfer to Gombe National Park for chimpanzee trekking",
        items: [
          { label: "Car transfer to Kibirizi village", text: "You are collected in Kigoma town by your driver and transferred to Kibirizi village (approx. 30–40 minutes' drive)." },
          { label: "Boat transfer to Gombe", text: "Catch a private boat at 8:00 am and transfer to Gombe National Park (approx. 1–2 hours)." },
          { label: "Chimp trekking", text: GOMBE_TREK },
        ],
        accommodation: "Kasekela Tented Camp",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Full day chimp trekking at Gombe National Park",
        items: [
          { label: "Full day chimp trekking", text: "Explore Gombe National Park on foot and experience its nature while trekking its chimpanzees, birdlife and rainforest, and swim in the world's second-deepest lake, Lake Tanganyika." },
        ],
        accommodation: "Kasekela Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Transfer back to Kigoma",
        items: [
          { label: "Transfer to Kigoma", text: "Catch a private boat at 8:00 am and transfer to Kibirizi village (approx. 1–2 hours), then travel by road back to Kigoma town." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: [
      "Accommodation and full board meals",
      "2.5 litres of mineral water per person per day",
      "Services of a professional English-speaking guide",
      "Park entrance fees and government taxes",
      "Return boat transfer (Kigoma – Gombe National Park)",
    ],
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "4-days-mikumi-nyerere",
    title: "Mikumi National Park & Nyerere National Park",
    subtitle: "4 Days / 3 Nights",
    circuit: "Southern Circuit",
    days: 4,
    nights: 3,
    parks: ["Mikumi", "Nyerere (Selous)"],
    summary:
      "Floodplain game viewing at Mikumi, then the Rufiji River: boat safari, full day drive and a morning walking safari.",
    image: "/images/selous.jpg",
    gallery: ["/images/safari-3-days.jpg", "/images/nyerere.jpg", "/images/wildlife-lions-resting.jpg"],
    highlights: [
      "Two of the Southern Circuit's best parks in one trip",
      "Evening boat safari on the Rufiji",
      "Early morning walking safari with an armed ranger",
      "SGR train transfer from Dar es Salaam",
    ],
    featured: true,
    itinerary: [
      {
        day: "Day 1",
        title: "SGR train, transfer to Mikumi and a game drive",
        items: [
          { label: "SGR train to Morogoro", text: "Catch the earliest SGR train at 6:00 am and depart to the town of Morogoro, arriving at 7:40 am." },
          { label: "Departure to Mikumi", text: "On arrival you are met by your driver-guide and depart to Mikumi National Park (approx. 2 hours' drive)." },
          { label: "Game drive", text: MIKUMI_GAME },
        ],
        accommodation: "Camp Bastian",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Depart to Nyerere National Park and an evening boat safari",
        items: [
          { label: "Departure to Nyerere", text: "Depart to Nyerere National Park (approx. 4–5 hours' drive), arriving in the afternoon." },
          { label: "Evening boat safari", text: BOAT_SAFARI },
        ],
        accommodation: "Nyerere Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Full day game drive at Nyerere National Park",
        items: [{ label: "Full day game drive", text: NYERERE_GAME }],
        accommodation: "Nyerere Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 4",
        title: "Early morning walking safari and return to Dar es Salaam",
        items: [
          { label: "Morning walking safari", text: WALKING_SAFARI },
          { label: "Departure to Dar es Salaam", text: "Depart back to Dar es Salaam (approx. 3–4 hours' drive), arriving in the early afternoon." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: [
      ...BASE_INCLUSIONS,
      "Evening boat safari and morning walking safari at Nyerere National Park",
      "SGR train tickets (Dar es Salaam – Morogoro)",
    ],
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "4-days-mikumi-udzungwa",
    title: "Mikumi National Park & Udzungwa Mountains",
    subtitle: "4 Days / 3 Nights",
    circuit: "Southern Circuit",
    days: 4,
    nights: 3,
    parks: ["Mikumi", "Udzungwa Mountains"],
    summary:
      "Two days of game drives on the floodplain, then a forest hike to the 170-metre Sanje Waterfall.",
    image: "/images/udzungwa-waterfall.jpg",
    gallery: ["/images/udzungwa-waterfall.jpg", "/images/safari-3-days.jpg", "/images/udzungwa-forest.jpg"],
    highlights: [
      "Full day game drive across the Mkata floodplain",
      "Hike to Sanje Waterfall in the Udzungwa Mountains",
      "Endemic primates: Udzungwa red colobus and Sanje crested mangabey",
      "Maasai cultural tour before departure",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "SGR train, transfer to Mikumi and an afternoon game drive",
        items: [
          { label: "SGR train to Morogoro", text: "Catch the earliest SGR train at 8:00 am and depart to the town of Morogoro, arriving at 09:25 am." },
          { label: "Departure to Mikumi", text: "On arrival you are met by your driver-guide and depart to Mikumi National Park (approx. 2 hours' drive)." },
          { label: "Afternoon game drive", text: MIKUMI_GAME },
        ],
        accommodation: "Camp Bastian",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Full day game drive at Mikumi National Park",
        items: [
          { label: "Full day game drive", text: "Embark on a full day game drive through Mikumi National Park. The park's expansive Mkata floodplain is renowned for its abundant wildlife and open vistas, making it ideal for game viewing and photography." },
        ],
        accommodation: "Camp Bastian",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Udzungwa Mountains and the hike to Sanje Waterfall",
        items: [
          { label: "Depart to Udzungwa Mountains", text: "Drive to the Udzungwa Mountains (approx. 2 hours' drive)." },
          { label: "Hike to Sanje Waterfall", text: SANJE },
        ],
        accommodation: "Camp Bastian",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 4",
        title: "Maasai cultural tour, then SGR train to Dar es Salaam",
        items: [
          { label: "Maasai cultural tour", text: MAASAI_TOUR },
          { label: "Transfer to the SGR station", text: "Later, transfer to the SGR train station (approx. 2 hours' drive) to catch your train at 16:25 and depart to Dar es Salaam, arriving at 18:10." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: [...BASE_INCLUSIONS, "Return SGR train tickets (Dar es Salaam – Morogoro)"],
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "5-days-nyerere-mikumi",
    title: "Nyerere National Park & Mikumi National Park",
    subtitle: "5 Days / 4 Nights",
    circuit: "Southern Circuit",
    days: 5,
    nights: 4,
    parks: ["Nyerere (Selous)", "Mikumi"],
    summary:
      "Two nights on the Rufiji with boat and walking safaris, then two nights on the Mkata floodplain.",
    image: "/images/wildlife-leopard-tree.jpg",
    gallery: ["/images/nyerere.jpg", "/images/safari-3-days.jpg", "/images/wildlife-lions-pair.jpg"],
    highlights: [
      "Evening boat safari on the Rufiji River",
      "Early morning walking safari",
      "Full day game drives in both parks",
      "SGR train return to Dar es Salaam",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Depart to Nyerere National Park and an evening boat safari",
        items: [
          { label: "Departure", text: "Depart from Dar es Salaam and drive to Nyerere National Park (approx. 3–4 hours' drive)." },
          { label: "Evening boat safari", text: BOAT_SAFARI },
        ],
        accommodation: "Nyerere Tented Camp",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Full day game drive at Nyerere National Park",
        items: [{ label: "Full day game drive", text: NYERERE_GAME }],
        accommodation: "Nyerere Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Morning walking safari, then transfer to Mikumi",
        items: [
          { label: "Walking safari", text: `An early morning walking safari. ${WALKING_SAFARI}` },
          { label: "Departure to Mikumi", text: "Depart to Mikumi National Park via the town of Morogoro, arriving in Mikumi in the early evening (approx. 5–6 hours' drive)." },
        ],
        accommodation: "Camp Bastian",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 4",
        title: "Full day game drive in Mikumi National Park",
        items: [{ label: "Full day game drive", text: MIKUMI_GAME }],
        accommodation: "Camp Bastian",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 5",
        title: "Morning game drive, then SGR train to Dar es Salaam",
        items: [
          { label: "Morning game drive", text: "After breakfast, depart for a morning game drive in Mikumi National Park until noon." },
          { label: "Transfer to the SGR station", text: "Later, transfer to the SGR train station (approx. 2 hours' drive) to catch your train at 16:25 and depart to Dar es Salaam, arriving at 18:10." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: [
      ...BASE_INCLUSIONS,
      "Boat safari and walking safari at Nyerere National Park",
      "SGR train tickets (Morogoro – Dar es Salaam)",
    ],
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "5-days-saadani-mikumi",
    title: "Saadani National Park & Mikumi National Park",
    subtitle: "5 Days / 4 Nights",
    circuit: "Southern Circuit",
    days: 5,
    nights: 4,
    parks: ["Saadani", "Mikumi"],
    summary:
      "Where the safari meets the Indian Ocean: beach, mangrove boat safari and game drives, then inland to the Mkata floodplain.",
    image: "/images/saadani.jpg",
    gallery: ["/images/saadani.jpg", "/images/zanzibar-3.jpg", "/images/safari-3-days.jpg"],
    highlights: [
      "The only Tanzanian park where wildlife meets the ocean",
      "Boat safari on the Wami River through mangrove forest",
      "Unspoiled beach inside a national park",
      "Two days of floodplain game viewing at Mikumi",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Depart to Saadani National Park and a game drive",
        items: [
          { label: "Departure to Saadani", text: "Depart from Dar es Salaam at 7:00 am and drive to Saadani National Park (approx. 3–4 hours' drive)." },
          { label: "Game drive", text: "As the only national park that harbours both marine and terrestrial habitats, Saadani has plenty of marine life and wild animals. It is the only Tanzanian park to protect mangrove forest, with a beautiful unspoiled beach lying within the park." },
        ],
        accommodation: "Saadani TANAPA Cottages",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Morning game drive and evening boat safari at Saadani",
        items: [
          { label: "Morning game drive", text: "Depart for a morning game drive through this unique destination on the Indian Ocean to enjoy and experience its wildlife until the afternoon." },
          { label: "Evening boat safari", text: "Explore the Wami River on a fascinating boat safari to encounter aquatic animals, mostly crocodile and hippo, while enjoying the rich birdlife along the beautiful mangrove forest of the Indian Ocean coast." },
        ],
        accommodation: "Saadani TANAPA Cottages",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "En-route game drive while departing to Mikumi",
        items: [
          { label: "En-route game drive and transfer", text: "Enjoy an en-route game drive while exiting Saadani, then a scenic drive to Mikumi via the town of Morogoro (approx. 6–7 hours' drive), arriving in the early evening." },
        ],
        accommodation: "Camp Bastian",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 4",
        title: "Full day game drive in Mikumi National Park",
        items: [{ label: "Full day game drive", text: MIKUMI_GAME }],
        accommodation: "Camp Bastian",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 5",
        title: "Morning game drive, then SGR train to Dar es Salaam",
        items: [
          { label: "Morning game drive", text: "After breakfast, depart for a morning game drive in Mikumi National Park until noon." },
          { label: "Transfer to the SGR station", text: "Later, transfer to the SGR train station (approx. 2 hours' drive) to catch your train at 16:25 and depart to Dar es Salaam, arriving at 18:10." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: [
      ...BASE_INCLUSIONS,
      "Boat safari at Saadani National Park",
      "SGR train tickets (Morogoro – Dar es Salaam)",
    ],
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "5-days-mikumi-ruaha-iringa",
    title: "Mikumi National Park, Ruaha National Park & Iringa",
    subtitle: "5 Days / 4 Nights",
    circuit: "Southern Circuit",
    days: 5,
    nights: 4,
    parks: ["Mikumi", "Ruaha", "Iringa"],
    summary:
      "Two full days in Ruaha, home to East Africa's largest elephant population and roughly a tenth of the world's lions.",
    image: "/images/ruaha.jpg",
    gallery: ["/images/ruaha.jpg", "/images/ruaha-leopard.jpg", "/images/safari-3-days.jpg"],
    highlights: [
      "Two full days of game drives in Ruaha National Park",
      "Extraordinary lion prides and huge elephant herds",
      "Greater and lesser kudu, sable and roan antelope",
      "Overnight in the highland town of Iringa",
    ],
    featured: true,
    itinerary: [
      {
        day: "Day 1",
        title: "SGR train, transfer to Mikumi and an afternoon game drive",
        items: [
          { label: "Depart to Morogoro", text: "Catch the SGR train at 8:00 am and depart to the town of Morogoro, arriving at 09:30 am." },
          { label: "Departure to Mikumi", text: "On arrival at Morogoro station you are met by your driver-guide and depart to Mikumi National Park (approx. 2 hours' drive)." },
          { label: "Afternoon game drive", text: MIKUMI_GAME },
        ],
        accommodation: "Camp Bastian",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Morning game drive at Mikumi, then transfer to Ruaha",
        items: [
          { label: "Morning game drive", text: "Depart for a morning game drive at Mikumi National Park until early noon." },
          { label: "Departure to Ruaha", text: "Later, depart to Ruaha National Park (approx. 6 hours' drive), arriving in the late evening." },
        ],
        accommodation: "Ruaha Hill Top Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Full day game drive at Ruaha National Park",
        items: [{ label: "Full day game drive", text: RUAHA_GAME }],
        accommodation: "Ruaha Hill Top Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 4",
        title: "Full day game drive at Ruaha, then transfer to Iringa",
        items: [
          { label: "Full day game drive", text: "Experience and enjoy another full day game drive in the enormous Ruaha National Park until early evening." },
          { label: "Departure to Iringa", text: "Depart to the town of Iringa (approx. 2–3 hours' drive), arriving in the late evening." },
        ],
        accommodation: "Iringa Sunset Hotel",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 5",
        title: "Transfer to Morogoro, then SGR train to Dar es Salaam",
        items: [
          { label: "Depart to Morogoro", text: "Depart to the town of Morogoro (approx. 5–6 hours' drive)." },
          { label: "SGR train to Dar es Salaam", text: "On arrival at Morogoro, catch your train at 16:25 and depart to Dar es Salaam, arriving at 18:10, then transfer to your hotel." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: [...BASE_INCLUSIONS, "Return SGR train tickets (Dar es Salaam – Morogoro)"],
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "6-days-nyerere-mikumi",
    title: "Nyerere National Park & Mikumi National Park",
    subtitle: "6 Days / 5 Nights",
    circuit: "Southern Circuit",
    days: 6,
    nights: 5,
    parks: ["Nyerere (Selous)", "Mikumi"],
    summary:
      "Three nights on the Rufiji with boat and walking safaris, a Maasai cultural visit, and two days on the Mkata floodplain.",
    image: "/images/wildlife-lions-pair.jpg",
    gallery: ["/images/nyerere.jpg", "/images/selous.jpg", "/images/safari-3-days.jpg"],
    highlights: [
      "Boat safari, walking safari and full day drives at Nyerere",
      "Maasai cultural tour at Mikumi",
      "Two lodges: Nyerere Tented Camp and Sable Mountain Lodge",
      "Unhurried pace across two very different parks",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Depart to Nyerere National Park and an evening boat safari",
        items: [
          { label: "Departure", text: "Depart from Dar es Salaam to Nyerere National Park (approx. 3–4 hours' drive)." },
          { label: "Evening boat safari", text: BOAT_SAFARI },
        ],
        accommodation: "Nyerere Tented Camp",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Full day game drive at Nyerere National Park",
        items: [{ label: "Full day game drive", text: NYERERE_GAME }],
        accommodation: "Nyerere Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Morning walking safari and a full day game drive",
        items: [
          { label: "Walking safari", text: `An early morning walking safari. ${WALKING_SAFARI}` },
          { label: "Full day game drive", text: "Enjoy another full day game drive across the enormous Nyerere National Park until sunset." },
        ],
        accommodation: "Sable Mountain Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 4",
        title: "Transfer to Mikumi and a Maasai cultural tour",
        items: [
          { label: "Departure to Mikumi", text: "Depart to Mikumi National Park via the town of Morogoro, arriving in Mikumi in the early evening (approx. 5–6 hours' drive)." },
          { label: "Maasai cultural tour", text: MAASAI_TOUR },
        ],
        accommodation: "Camp Bastian",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 5",
        title: "Full day game drive in Mikumi National Park",
        items: [{ label: "Full day game drive", text: MIKUMI_GAME }],
        accommodation: "Camp Bastian",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 6",
        title: "Morning game drive, then SGR train to Dar es Salaam",
        items: [
          { label: "Morning game drive", text: "After breakfast, depart for a morning game drive in Mikumi National Park until noon." },
          { label: "Transfer to the SGR station", text: "Later, transfer to the SGR train station (approx. 2 hours' drive) to catch your train at 16:25 and depart to Dar es Salaam, arriving at 18:10." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: [
      ...BASE_INCLUSIONS,
      "Boat safari and walking safari or cultural tour at Nyerere National Park",
      "SGR train tickets (Morogoro – Dar es Salaam)",
    ],
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "6-days-gombe-katavi",
    title: "Gombe National Park & Katavi National Park",
    subtitle: "6 Days / 5 Nights",
    circuit: "Southern Circuit",
    days: 6,
    nights: 5,
    parks: ["Gombe", "Katavi"],
    summary:
      "Chimpanzee trekking above Lake Tanganyika, then three days in Tanzania's least-visited great wilderness.",
    image: "/images/katavi.jpg",
    gallery: ["/images/katavi.jpg", "/images/kitulo.jpg", "/images/wildlife-lions-resting.jpg"],
    highlights: [
      "Two days of chimp trekking at Gombe",
      "Two full days of game drives in Katavi",
      "Open 4WD safari vehicles in Katavi",
      "Genuine remote wilderness, fewer than 1,500 visitors a year",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Transfer to Gombe National Park for chimpanzee trekking",
        items: [
          { label: "Car transfer to Kibirizi village", text: "You are collected in Kigoma town by your driver and transferred to Kibirizi village (approx. 30–40 minutes' drive)." },
          { label: "Boat transfer to Gombe", text: "Catch a private boat at 8:00 am and transfer to Gombe National Park (approx. 1–2 hours)." },
          { label: "Chimp trekking", text: GOMBE_TREK },
        ],
        accommodation: "Kasekela Tented Camp",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Full day chimp trekking at Gombe National Park",
        items: [
          { label: "Full day chimp trekking", text: "Explore Gombe National Park on foot and experience its nature while trekking its chimpanzees, birdlife and rainforest, and swim in the world's second-deepest lake, Lake Tanganyika." },
        ],
        accommodation: "Kasekela Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Boat to Kigoma, then overland to Katavi National Park",
        items: [
          { label: "Boat transfer to Kigoma", text: "Catch the earliest private boat at 8:00 am and depart to Kigoma town (approx. 1–2 hours)." },
          { label: "Depart to Katavi", text: "Depart to Katavi National Park, passing through beautiful scenery, towns and villages on the way (approx. 6–7 hours' drive), arriving in the evening." },
        ],
        accommodation: "Katavi TANAPA Cottages",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 4",
        title: "Full day game drive at Katavi National Park",
        items: [{ label: "Full day game drive", text: KATAVI_GAME }],
        accommodation: "Katavi TANAPA Cottages",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 5",
        title: "Another full day game drive at Katavi",
        items: [{ label: "Full day game drive", text: "Enjoy another full day game drive through the enormous and wildlife-rich Katavi National Park, through to its stunning sunset." }],
        accommodation: "Katavi TANAPA Cottages",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 6",
        title: "Return to Kigoma",
        items: [{ label: "Departure to Kigoma", text: "Depart back to the town of Kigoma (approx. 6–7 hours' drive), arriving in the evening." }],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: [
      "Accommodation and full board meals",
      "2.5 litres of mineral water per person per day",
      "Game drives in a modified 4WD open safari vehicle in Katavi National Park",
      "Services of a professional English-speaking driver-guide",
      "Return road transfer from Kigoma to Katavi National Park",
      "Park entrance fees and government taxes",
      "Return boat transfer (Kigoma – Gombe National Park)",
    ],
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "8-days-mikumi-ruaha-isimila-nyerere",
    title: "Mikumi, Ruaha, Isimila, Morogoro & Nyerere",
    subtitle: "8 Days / 7 Nights",
    circuit: "Southern Circuit",
    days: 8,
    nights: 7,
    parks: ["Mikumi", "Ruaha", "Isimila Stone Age Site", "Morogoro", "Nyerere (Selous)"],
    summary:
      "The Southern Circuit in depth: two full days in Ruaha, the Isimila Stone Age site, and the Rufiji River by boat and on foot.",
    image: "/images/ruaha-leopard.jpg",
    gallery: ["/images/ruaha.jpg", "/images/nyerere.jpg", "/images/safari-3-days.jpg", "/images/wildlife-lion-portrait.jpg"],
    highlights: [
      "Two full days of game drives in Ruaha National Park",
      "Isimila Stone Age archaeological site",
      "Boat safari and walking safari at Nyerere",
      "Five distinct landscapes in one itinerary",
    ],
    featured: true,
    itinerary: [
      {
        day: "Day 1",
        title: "SGR train, transfer to Mikumi and an afternoon game drive",
        items: [
          { label: "SGR train to Morogoro", text: "Catch the earliest SGR train at 8:00 am and depart to the town of Morogoro, arriving at 09:25 am." },
          { label: "Departure to Mikumi", text: "On arrival you are met by your driver-guide and depart to Mikumi National Park (approx. 2 hours' drive), arriving for lunch." },
          { label: "Afternoon game drive", text: MIKUMI_GAME },
        ],
        accommodation: "Camp Bastian",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Morning game drive at Mikumi, then transfer to Ruaha",
        items: [
          { label: "Morning game drive", text: "Depart for a morning game drive at Mikumi National Park until early noon." },
          { label: "Departure to Ruaha", text: "Later, depart to Ruaha National Park (approx. 5–6 hours' drive), arriving in the late evening." },
        ],
        accommodation: "Ruaha Hill Top Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Full day game drive at Ruaha National Park",
        items: [{ label: "Full day game drive", text: RUAHA_GAME }],
        accommodation: "Ruaha Hill Top Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 4",
        title: "Another full day game drive at Ruaha",
        items: [{ label: "Full day game drive", text: "Enjoy another full day game drive in the enormous Ruaha National Park until sunset." }],
        accommodation: "Ruaha Hill Top Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 5",
        title: "Isimila Stone Age site, then transfer to Morogoro",
        items: [
          { label: "Depart to Isimila", text: "Drive for about 2 hours to the Isimila historical site." },
          { label: "Isimila Stone Age site", text: ISIMILA },
          { label: "Departure to Morogoro", text: "Later, depart to the town of Morogoro (approx. 5–6 hours' drive)." },
        ],
        accommodation: "Forest Sunset Hotel",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 6",
        title: "Transfer to Nyerere National Park and an evening boat safari",
        items: [
          { label: "Departure to Nyerere", text: "Depart to Nyerere National Park (approx. 4–5 hours' drive), arriving in the afternoon." },
          { label: "Evening boat safari", text: BOAT_SAFARI },
        ],
        accommodation: "Nyerere Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 7",
        title: "Full day game drive at Nyerere National Park",
        items: [{ label: "Full day game drive", text: NYERERE_GAME }],
        accommodation: "Nyerere Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 8",
        title: "Early morning walking safari and return to Dar es Salaam",
        items: [
          { label: "Morning walking safari", text: WALKING_SAFARI },
          { label: "Departure to Dar es Salaam", text: "Depart back to Dar es Salaam (approx. 3–4 hours' drive), arriving in the early afternoon." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: [
      ...BASE_INCLUSIONS,
      "Boat safari and walking safari or cultural tour at Nyerere National Park",
      "SGR train tickets (Dar es Salaam – Morogoro)",
    ],
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "10-days-best-of-southern-circuit",
    title: "Best of Tanzania: Southern Circuit",
    subtitle: "10 Days / 9 Nights",
    circuit: "Southern Circuit",
    days: 10,
    nights: 9,
    parks: ["Mikumi", "Ruaha", "Isimila Stone Age Site", "Udzungwa Mountains", "Nyerere (Selous)"],
    summary:
      "The full Southern Circuit: floodplain, miombo, Stone Age history, mountain forest and the Rufiji River.",
    image: "/images/udzungwa-forest.jpg",
    gallery: ["/images/ruaha.jpg", "/images/udzungwa-waterfall.jpg", "/images/nyerere.jpg", "/images/wildlife-leopard-tree.jpg"],
    highlights: [
      "Two full days of game drives in Ruaha",
      "Hike to Sanje Waterfall in the Udzungwa Mountains",
      "Boat safari, walking safari and two full days at Nyerere",
      "Isimila Stone Age site and a Maasai cultural tour",
    ],
    featured: true,
    itinerary: [
      {
        day: "Day 1",
        title: "SGR train, transfer to Mikumi and an afternoon game drive",
        items: [
          { label: "SGR train to Morogoro", text: "Catch the earliest SGR train at 8:00 am and depart to the town of Morogoro, arriving at 09:25 am." },
          { label: "Departure to Mikumi", text: "On arrival at Morogoro station you are met by your driver-guide and depart to Mikumi National Park (approx. 2 hours' drive), arriving for lunch." },
          { label: "Afternoon game drive", text: MIKUMI_GAME },
        ],
        accommodation: "Camp Bastian",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Morning game drive at Mikumi, then transfer to Ruaha",
        items: [
          { label: "Morning game drive", text: "Depart for a morning game drive at Mikumi National Park until noon." },
          { label: "Departure to Ruaha", text: "Later, depart to Ruaha National Park (approx. 5–6 hours' drive), arriving in the late evening." },
        ],
        accommodation: "Ruaha Hill Top Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Full day game drive at Ruaha National Park",
        items: [{ label: "Full day game drive", text: RUAHA_GAME }],
        accommodation: "Ruaha Hill Top Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 4",
        title: "Another full day game drive at Ruaha",
        items: [{ label: "Full day game drive", text: "Enjoy another full day game drive in the enormous Ruaha National Park until sunset." }],
        accommodation: "Ruaha Hill Top Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 5",
        title: "Isimila Stone Age site, then transfer to Udzungwa",
        items: [
          { label: "Depart to Isimila", text: "Drive for about 2 hours to the Isimila historical site." },
          { label: "Isimila Stone Age site", text: ISIMILA },
          { label: "Depart to Udzungwa Mountains", text: "Later, depart to the Udzungwa Mountains (approx. 5 hours' drive)." },
        ],
        accommodation: "Udzungwa Falls Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 6",
        title: "Trek to Sanje Waterfall, then transfer to Morogoro",
        items: [
          { label: "Hike to Sanje Waterfall", text: SANJE },
          { label: "Departure to Morogoro", text: "In the late afternoon, depart to the town of Morogoro (approx. 2–3 hours' drive), arriving in the early evening." },
        ],
        accommodation: "Forest Sunset Hotel",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 7",
        title: "Transfer to Nyerere National Park and an evening boat safari",
        items: [
          { label: "Departure to Nyerere", text: "Depart to Nyerere National Park (approx. 4–5 hours' drive), arriving in the afternoon." },
          { label: "Evening boat safari", text: BOAT_SAFARI },
        ],
        accommodation: "Nyerere Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 8",
        title: "Full day game drive at Nyerere National Park",
        items: [{ label: "Full day game drive", text: NYERERE_GAME }],
        accommodation: "Nyerere Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 9",
        title: "Morning walking safari and a full day game drive",
        items: [
          { label: "Morning walking safari", text: WALKING_SAFARI },
          { label: "Full day game drive", text: "After breakfast at camp, depart for another full day game drive across the enormous Nyerere National Park to once again experience its rich wildlife until sunset." },
        ],
        accommodation: "Nyerere Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 10",
        title: "Maasai cultural tour and return to Dar es Salaam",
        items: [
          { label: "Maasai cultural tour", text: MAASAI_TOUR },
          { label: "Departure to Dar es Salaam", text: "Depart back to Dar es Salaam (approx. 3–4 hours' drive), arriving in the early afternoon." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: [
      ...BASE_INCLUSIONS,
      "Boat safari, walking safari and cultural tour at Nyerere National Park",
      "SGR train tickets (Dar es Salaam – Morogoro)",
    ],
    exclusions: BASE_EXCLUSIONS,
  },

  {
    slug: "14-days-western-circuit-ruaha",
    title: "Best of Tanzania: Western Circuit & Ruaha",
    subtitle: "14 Days / 13 Nights",
    circuit: "Southern Circuit",
    days: 14,
    nights: 13,
    parks: ["Kigoma", "Gombe", "Katavi", "Lake Tanganyika", "Mbeya", "Isimila", "Ruaha", "Iringa"],
    summary:
      "Our most ambitious journey: chimpanzees at Gombe, the wilderness of Katavi, three days on Lake Tanganyika, and Ruaha to finish.",
    image: "/images/wildlife-cheetahs-log.jpg",
    gallery: ["/images/katavi.jpg", "/images/kitulo.jpg", "/images/ruaha.jpg", "/images/zanzibar-5.webp"],
    highlights: [
      "Chimpanzee trekking at Gombe National Park",
      "Three days of game drives in remote Katavi",
      "Three nights on the shore of Lake Tanganyika",
      "Isimila Stone Age site and two full days in Ruaha",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Fly to Kigoma and transfer to your hotel",
        items: [
          { label: "Flight to Kigoma", text: "Transfer to the airport to catch your flight at 14:30 and fly to the town of Kigoma, arriving at 17:00. On arrival you are met by your driver-guide and transferred to your hotel." },
        ],
        accommodation: "Lake Tanganyika Hotel",
        meals: "Lunch and dinner",
      },
      {
        day: "Day 2",
        title: "Boat transfer to Gombe National Park for chimpanzee trekking",
        items: [
          { label: "Car transfer to Kibirizi village", text: "You are collected by your driver-guide and transferred to Kibirizi village (approx. 30–40 minutes' drive)." },
          { label: "Boat transfer to Gombe", text: "Catch a private boat at 8:00 am and transfer to Gombe National Park (approx. 1–2 hours)." },
          { label: "Chimp trekking", text: GOMBE_TREK },
        ],
        accommodation: "Kasekela Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 3",
        title: "Full day chimp trekking at Gombe National Park",
        items: [
          { label: "Full day chimp trekking", text: "Explore Gombe National Park on foot and experience its nature while trekking its chimpanzees, birdlife and rainforest, and swim in the world's second-deepest lake, Lake Tanganyika." },
        ],
        accommodation: "Kasekela Tented Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 4",
        title: "Boat to Kigoma, then overland to Katavi National Park",
        items: [
          { label: "Boat transfer to Kigoma", text: "Catch the earliest private boat at 8:00 am and depart to Kigoma town (approx. 1–2 hours)." },
          { label: "Depart to Katavi", text: "Depart to Katavi National Park, passing through beautiful scenery, towns and villages on the way (approx. 7 hours' drive), arriving in the evening." },
        ],
        accommodation: "Katavi Wildlife Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 5",
        title: "Full day game drive at Katavi National Park",
        items: [{ label: "Full day game drive", text: KATAVI_GAME }],
        accommodation: "Katavi Wildlife Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 6",
        title: "Another full day game drive at Katavi",
        items: [{ label: "Full day game drive", text: "Enjoy another full day game drive through the enormous and wildlife-rich Katavi National Park, through to its stunning sunset." }],
        accommodation: "Katavi Wildlife Camp",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 7",
        title: "Transfer to Lake Shore and relax on Lake Tanganyika",
        items: [
          { label: "Depart to Lake Shore", text: "Depart to Lake Shore (approx. 2–3 hours' drive). Check in at the lodge on arrival while a hot lunch is served, then relax and unwind on the beautiful beaches of the world's second-deepest lake, with a great view of the sunset in the evening." },
        ],
        accommodation: "Lake Shore Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 8",
        title: "Activities on Lake Tanganyika",
        items: [
          { label: "Activities and unwinding", text: "At your own pace, enjoy various activities on Lake Tanganyika including kayaking, diving, snorkelling, mountain biking, waterskiing and a sunset cruise." },
        ],
        accommodation: "Lake Shore Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 9",
        title: "A full day of relaxation on the lake",
        items: [
          { label: "Relax and unwind", text: "Relax, unwind and swim in the lake while enjoying the lodge's services at your leisure: spa and massage, yoga and meditation, or a visit to the historical Old Kipili Church." },
        ],
        accommodation: "Lake Shore Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 10",
        title: "Transfer to the town of Mbeya",
        items: [
          { label: "Depart to Mbeya", text: "Depart to the town of Mbeya, exploring beautiful villages, towns, communities and cultures along the way (approx. 7–8 hours' drive), arriving in the evening." },
        ],
        accommodation: "Desderia Hotel",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 11",
        title: "Isimila Stone Age site, then transfer to Ruaha",
        items: [
          { label: "Visit Isimila", text: "Depart to the Isimila Stone Age site (approx. 3 hours' drive)." },
          { label: "Isimila Stone Age site", text: ISIMILA },
          { label: "Departure to Ruaha", text: "Later, depart to Ruaha National Park (approx. 2–3 hours' drive), arriving in the early evening." },
        ],
        accommodation: "Ruaha Hill Top Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 12",
        title: "Full day game drive at Ruaha National Park",
        items: [{ label: "Full day game drive", text: RUAHA_GAME }],
        accommodation: "Ruaha Hill Top Lodge",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 13",
        title: "Full day game drive at Ruaha, then transfer to Iringa",
        items: [
          { label: "Full day game drive", text: "Experience and enjoy another full day game drive in the enormous Ruaha National Park until early evening." },
          { label: "Departure to Iringa", text: "Later, depart to the town of Iringa (approx. 2–3 hours' drive)." },
        ],
        accommodation: "Iringa Sunset Hotel",
        meals: "Breakfast, lunch and dinner",
      },
      {
        day: "Day 14",
        title: "Transfer to Morogoro, then SGR train to Dar es Salaam",
        items: [
          { label: "Depart to Morogoro", text: "Depart to the town of Morogoro (approx. 5–6 hours' drive)." },
          { label: "SGR train to Dar es Salaam", text: "On arrival at Morogoro, catch your train at 16:25 and depart to Dar es Salaam, arriving at 18:10, then transfer to your hotel." },
        ],
        meals: "Breakfast and lunch",
      },
    ],
    inclusions: [
      ...BASE_INCLUSIONS,
      "Flight ticket (Dar es Salaam – Kigoma)",
      "Return boat transfers (Kigoma – Gombe National Park)",
      "SGR train tickets (Morogoro – Dar es Salaam)",
    ],
    exclusions: BASE_EXCLUSIONS,
  },
];

export const getPackage = (slug: string) => packages.find((p) => p.slug === slug);

export const packagesByCircuit = (circuit: PackageCircuit) =>
  packages.filter((p) => p.circuit === circuit);

export const featuredPackages = (circuit: PackageCircuit, limit = 3) =>
  packages.filter((p) => p.circuit === circuit && p.featured).slice(0, limit);
