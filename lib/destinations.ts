export type Circuit =
  | "Northern Circuit"
  | "Southern Circuit"
  | "Western Circuit"
  | "Coast & Islands";

export type Destination = {
  slug: string;
  name: string;
  circuit: Circuit;
  region: string;
  tagline: string;
  summary: string;
  image: string;
  gallery: string[];
  stats: { label: string; value: string }[];
  highlights: string[];
  bestTime: string;
  gettingThere: string;
  body: { heading: string; text: string }[];
};

export const destinations: Destination[] = [
  /* ─────────────────────────── NORTHERN CIRCUIT ─────────────────────────── */
  {
    slug: "serengeti",
    name: "Serengeti National Park",
    circuit: "Northern Circuit",
    region: "Mara, Simiyu & Arusha regions",
    tagline: "The endless plains and the Great Migration",
    summary:
      "Tanzania's flagship wilderness: 14,750 square kilometres of golden grassland walked each year by nearly two million wildebeest and zebra.",
    image: "/images/serengeti.jpg",
    gallery: [
      "/images/serengeti.jpg",
      "/images/wildlife-cheetahs-log.jpg",
      "/images/wildlife-lions-pair.jpg",
      "/images/balloon-safari.jpg",
    ],
    stats: [
      { label: "Area", value: "14,750 km²" },
      { label: "Established", value: "1951" },
      { label: "Migration herd", value: "~2 million" },
      { label: "Recommended stay", value: "3–5 nights" },
    ],
    highlights: [
      "The Great Migration river crossings on the Mara River",
      "Calving season on the Ndutu short-grass plains",
      "Big cat densities among the highest in Africa",
      "Sunrise hot-air balloon safaris over the central plains",
      "Seronera Valley year-round resident game",
    ],
    bestTime:
      "Year-round. June to October for Mara River crossings in the north; December to March for calving and predator action in the south.",
    gettingThere:
      "A 4–6 hour drive from Arusha through the Ngorongoro Conservation Area, or a short scheduled flight to Seronera, Kogatende or Ndutu airstrips.",
    body: [
      {
        heading: "The place the horizon forgot",
        text: "The Maasai called it siringet, the place where the land runs on forever, and nothing about the modern name has softened the claim. The Serengeti unrolls across almost 15,000 square kilometres of southern Kenya's continuation into northern Tanzania, an ocean of grass broken only by flat-topped acacia, granite kopjes rising like islands, and the thin dark seam of the Grumeti and Mara rivers. It was gazetted as a national park in 1951, later declared a UNESCO World Heritage Site, and remains the most complete large-mammal ecosystem left on earth. To stand in it is to understand why nearly every image the world holds of Africa was made here.",
      },
      {
        heading: "The Great Migration",
        text: "The park's defining spectacle is not a place but a movement. Roughly 1.3 million wildebeest, joined by some 250,000 zebra and several hundred thousand Thomson's gazelle, follow the rains in a clockwise circuit of about 800 kilometres each year. From December through March the herds gather on the short-grass plains of the south and Ndutu, where the volcanic soils are rich in calcium and phosphorus. Around half a million calves are born inside a three-week window in February, a survival strategy that swamps the predators with more prey than they can possibly take. By April and May the columns push west and north through the Western Corridor, crossing the crocodile-heavy Grumeti. From late June the herds mass on the banks of the Mara River in the far north, and the crossings begin: a churn of dust, water, hooves and Nile crocodile that is among the most raw and unforgettable sights in the natural world.",
      },
      {
        heading: "Predators of the Seronera",
        text: "Even when the migration is elsewhere, the Serengeti holds. The Seronera Valley in the central park is watered year-round by the Seronera River and its network of springs, which supports resident lion prides of remarkable size, some numbering more than twenty individuals. Leopard drape themselves along the sausage trees that follow the watercourses, and the open plains east towards Simba and Gol kopjes give cheetah the clean sightlines they need to hunt at speed. Spotted hyena, black-backed jackal, serval and bat-eared fox fill out the guild. The park's granite kopjes act as natural theatres: lions use them as lookouts and nurseries, hyrax and agama lizards sun on them, and the light at either end of the day makes them extraordinary to photograph.",
      },
      {
        heading: "Beyond the big cats",
        text: "Elephant have recovered strongly across the northern and western sectors. Giraffe browse the acacia woodlands in numbers, and the park holds healthy populations of eland, topi, kongoni, impala, buffalo and both black and, in a few areas, the rarely seen rhino. More than 500 bird species have been recorded: Kori bustard and secretary bird striding the plains, lilac-breasted roller on every third bush, and vultures of six species overhead. The Serengeti is also a place of deep human history: on its south-eastern edge lies Olduvai Gorge, where the Leakey family unearthed hominin fossils that reset our understanding of where our species began.",
      },
      {
        heading: "How we travel here",
        text: "We work the Serengeti in sectors rather than treating it as one destination. Depending on the month, your itinerary is built around where the herds actually are: Ndutu and the southern plains in the calving months, the central Seronera for year-round resident game, and Kogatende and the Mara River in the northern season. Nights are spent in tented camps positioned to shorten your morning drives, so you are in the field at first light rather than still travelling towards it. Balloon safaris, guided walking sections and full-day drives with a packed lunch are all available on request, and every game drive runs in a 4WD pop-up roof Land Cruiser with a professional English-speaking driver-guide.",
      },
    ],
  },

  {
    slug: "ngorongoro-crater",
    name: "Ngorongoro Crater",
    circuit: "Northern Circuit",
    region: "Ngorongoro Conservation Area, Arusha region",
    tagline: "A collapsed volcano holding a world of its own",
    summary:
      "The largest intact volcanic caldera on earth, a 260 km² natural amphitheatre where roughly 30,000 animals live within walls 600 metres high.",
    image: "/images/ngorongoro.jpg",
    gallery: [
      "/images/ngorongoro.jpg",
      "/images/wildlife-lion-portrait.jpg",
      "/images/wildlife-zebras-pair.jpg",
      "/images/wildlife-elephants-play.jpg",
    ],
    stats: [
      { label: "Crater floor", value: "260 km²" },
      { label: "Wall height", value: "~600 m" },
      { label: "Resident wildlife", value: "~30,000" },
      { label: "Recommended stay", value: "1–2 nights" },
    ],
    highlights: [
      "One of the best chances in Africa of seeing all of the Big Five in a day",
      "Critically endangered black rhino on the Lerai and Gorigor plains",
      "Big-tusked bull elephants in the Lerai fever tree forest",
      "Flamingo on the soda water of Lake Magadi",
      "Maasai communities grazing cattle inside a working conservation area",
    ],
    bestTime:
      "Year-round. June to October is dry with easy access; the green season from November to April brings dramatic skies and newborn game.",
    gettingThere:
      "About 3 hours by road from Arusha, or an hour from Karatu. Descent roads onto the crater floor open at sunrise.",
    body: [
      {
        heading: "The eighth wonder",
        text: "Two to three million years ago a volcano the size of Kilimanjaro stood here. When its magma chamber emptied, the cone fell in on itself and left behind a caldera 19 kilometres across, unflooded, unbroken, and walled by escarpments that rise some 600 metres from the floor. It is the largest intact caldera on earth, and the effect of arriving at its rim for the first time (the whole 260-square-kilometre basin laid out below you, weather moving across it in visible bands) is one of the great arrival moments in African travel. Ngorongoro sits at the heart of a wider conservation area of over 8,000 square kilometres that also contains Olduvai Gorge, the Ndutu plains and the volcanic highlands.",
      },
      {
        heading: "Thirty thousand residents",
        text: "The crater walls are not a barrier, since animals do move in and out, but the floor's permanent water and year-round grazing mean that most simply never leave. An estimated 30,000 large animals live here permanently: wildebeest and zebra in the thousands, buffalo herds, eland, Grant's and Thomson's gazelle, warthog, and one of the densest lion populations recorded anywhere. Because the game does not migrate, predators do not either, which is why a single morning on the crater floor can produce lion, elephant, buffalo, leopard and rhino. Ngorongoro is one of the few places left in Tanzania where black rhino can be reliably seen, usually as distant grey shapes on the Gorigor swamp edge or grazing the Lerai plains in the early light.",
      },
      {
        heading: "Reading the crater floor",
        text: "The floor is not uniform, and knowing its habitats is what turns a good crater day into a great one. The Lerai Forest, a stand of yellow-barked fever trees in the south, shelters elephant, often old bulls carrying the kind of ivory rarely seen elsewhere, as well as bushbuck and waterbuck. Lake Magadi, shallow and alkaline at the centre, draws lesser and greater flamingo in shifting pink bands along with pelican, avocet and stilt. The Gorigor and Mandusi swamps hold hippo pods and pull elephant and buffalo in during the dry months. The Munge stream and the open Lemala grasslands to the north-east are lion and hyena country. Serval hunt the tussock grass, and golden jackal trot the tracks with complete indifference to vehicles.",
      },
      {
        heading: "People inside the park",
        text: "What makes Ngorongoro unusual among the world's great protected areas is that people belong here. The Conservation Area is a multiple-use landscape, and Maasai pastoralists hold grazing rights across the highlands, moving cattle down onto the crater floor by day and back to the rim at night. Meeting a Maasai family, hearing how seasons and grazing rotations are decided, and seeing herders and wildlife sharing the same grass is a genuinely different way of understanding conservation: one where a landscape is defended not by emptying it of people but by keeping an old relationship intact.",
      },
      {
        heading: "How we travel here",
        text: "Access to the crater floor is by permit and is limited to a set number of hours, so timing is everything. We put you at a rim or Karatu lodge the night before and descend as the gates open, when the light is low, the predators are still active and the floor is largely empty of other vehicles. A half-day descent is the standard, combined with a rim picnic and afternoon transfer; longer stays let us add Olduvai Gorge, the Ndutu plains, Empakaai Crater or a Maasai cultural visit. Because the crater is compact and the game is concentrated, this is one of the highest-yield single days in African safari travel.",
      },
    ],
  },

  {
    slug: "tarangire",
    name: "Tarangire National Park",
    circuit: "Northern Circuit",
    region: "Manyara region",
    tagline: "Baobab country and the elephant stronghold",
    summary:
      "Ancient baobabs, a river that never fails, and dry-season elephant concentrations that rival anywhere on the continent.",
    image: "/images/tarangire.jpg",
    gallery: [
      "/images/tarangire.jpg",
      "/images/wildlife-elephant-tarangire.jpg",
      "/images/safari-4-days.jpg",
      "/images/beautiful-african-elephant.jpg",
    ],
    stats: [
      { label: "Area", value: "2,850 km²" },
      { label: "Established", value: "1970" },
      { label: "Bird species", value: "550+" },
      { label: "Recommended stay", value: "1–2 nights" },
    ],
    highlights: [
      "Elephant herds several hundred strong along the Tarangire River",
      "Baobab trees over a thousand years old",
      "Tree-climbing lions in the southern swamps",
      "One of the richest breeding bird habitats in East Africa",
      "Dry-country specials: fringe-eared oryx, gerenuk and greater kudu",
    ],
    bestTime:
      "June to October, when the river becomes the only water for miles and the game concentrates dramatically. Green season is excellent for birds.",
    gettingThere:
      "A 2–3 hour drive from Arusha on tarmac, making it the natural first or last stop on a Northern Circuit itinerary.",
    body: [
      {
        heading: "The river that decides everything",
        text: "Tarangire takes its name and its whole character from a single river. In the wet season the park is generous and green, and the game scatters across a vast dispersal area that reaches into the Maasai Steppe and beyond. But from June, as the seasonal pans dry one by one, the Tarangire River becomes the only permanent water in a landscape of some 20,000 square kilometres, and everything comes to it. What follows is one of the most concentrated dry-season wildlife gatherings in Tanzania, in a park that at 2,850 square kilometres is small enough to feel intimate and quiet enough that you can often watch it alone.",
      },
      {
        heading: "Elephants above all",
        text: "Tarangire is elephant country in a way few parks are. Dry-season herds routinely run to several hundred animals, moving down the riverbed in slow processions, digging for water in the sand with their trunks and feet, and creating drinking holes that half the park then uses. Family groups bathe and dust themselves along the banks, adolescent bulls spar in the shallows, and the sheer density means you are rarely out of sight of them. The park's elephants are also unusually relaxed around vehicles, which makes for close, calm and deeply memorable encounters.",
      },
      {
        heading: "Baobabs and the shape of the land",
        text: "The other signature of Tarangire is the baobab. These extraordinary trees (some over a thousand years old, their trunks wide enough that a vehicle can park in their shade) stand scattered across the ridges and river terraces like sculpture. They hold water in their fibrous wood, which is why elephants gouge them, and their pale bark against a storm sky is the classic Tarangire photograph. Around them the park moves through acacia woodland, open savanna, granite ridges and, in the south, the Silale and Gursi swamps: black-cotton wetlands that stay green when everything else has burned off, and that draw buffalo, elephant and predators through the driest months.",
      },
      {
        heading: "Dry-country specials and 550 birds",
        text: "Tarangire's semi-arid position means it holds species you will not readily find further north. Fringe-eared oryx, the strange long-necked gerenuk that browses standing on its hind legs, and greater and lesser kudu all occur here. Lion are common and, in the swamp areas, are known for climbing trees, a habit shared with Lake Manyara's prides. Leopard hunt the riverine woodland, cheetah work the open south, and both striped and spotted hyena are present. For birders the park is exceptional: more than 550 species have been recorded, the highest breeding count of any habitat on earth by some measures, including yellow-collared lovebird, ashy starling and northern pied babbler, all near-endemics of this corner of Tanzania.",
      },
      {
        heading: "How we travel here",
        text: "Tarangire's proximity to Arusha makes it the ideal opening act: a two-to-three-hour tarmac drive means you can be on a game drive on your first afternoon in Tanzania rather than spending the day in transit. We recommend a full day in the park rather than a passing visit, working the river circuit in the morning and pushing south towards the swamps in the afternoon, where vehicle traffic thins out and the landscape opens up. Game drives run in a 4WD pop-up roof Land Cruiser, and night stays are in lodges just outside the park boundary or in tented camps within it.",
      },
    ],
  },

  {
    slug: "lake-manyara",
    name: "Lake Manyara National Park",
    circuit: "Northern Circuit",
    region: "Manyara region",
    tagline: "Rift Valley forest, soda lake and flamingo",
    summary:
      "A narrow strip of extraordinary habitat diversity beneath the Great Rift escarpment: groundwater forest, floodplain, hot springs and an alkaline lake.",
    image: "/images/manyara.jpg",
    gallery: [
      "/images/manyara.jpg",
      "/images/wildlife-chameleon.jpg",
      "/images/wildlife-zebras-pair.jpg",
      "/images/wildlife-leopard-tree.jpg",
    ],
    stats: [
      { label: "Area", value: "648 km²" },
      { label: "Lake surface", value: "up to 230 km²" },
      { label: "Bird species", value: "400+" },
      { label: "Recommended stay", value: "Half day – 1 night" },
    ],
    highlights: [
      "Tree-climbing lions draped in acacia and sausage trees",
      "Huge baboon troops, among the largest studied anywhere",
      "Flamingo, pelican and stork on the soda lake",
      "The treetop canopy walkway through the groundwater forest",
      "Elephant herds in the fig and mahogany forest",
    ],
    bestTime:
      "July to October for game viewing and easy access; November to June for waterbirds, flamingo numbers and lush forest.",
    gettingThere:
      "Around 2 hours from Arusha and less than an hour from Karatu, sitting directly on the route to Ngorongoro and the Serengeti.",
    body: [
      {
        heading: "Everything, in a very small space",
        text: "Ernest Hemingway called it the loveliest place he had seen in Africa, and the reason is compression. Lake Manyara occupies a narrow shelf between the sheer red wall of the Great Rift Valley escarpment and the shore of a shallow alkaline lake. Within a strip rarely more than a few kilometres wide, the park runs through groundwater forest, acacia woodland, open floodplain grassland, hot springs, reedbed and the lake itself. Two-thirds of its 648 square kilometres is water when the rains have been good. The result is that you can move through four completely different worlds in a single morning drive, something almost no other park in Tanzania offers.",
      },
      {
        heading: "The groundwater forest",
        text: "You enter through the forest, and it is unlike anywhere else on the Northern Circuit. Fed not by rainfall but by springs surfacing at the base of the escarpment, it is tall, dense and green year-round: mahogany, wild fig and croton, with vines and epiphytes overhead. Blue monkey and silvery-cheeked hornbill move through the canopy. Bushbuck slip between the trunks. And this is where you meet Manyara's famous baboon troops, some of the largest ever recorded, studied here for decades. Elephant use the forest heavily, and encountering a herd among old fig trees, half-hidden and utterly silent, is a very different experience from meeting them on open plains.",
      },
      {
        heading: "Lions in the trees, birds on the water",
        text: "Beyond the forest the land opens onto floodplain, and this is where Manyara's most-discussed residents appear. The park's lions have a well-documented habit of resting in trees, stretched along the horizontal limbs of acacia and sausage trees several metres up. Theories range from escaping biting flies to catching a breeze to getting a better view of prey; whatever the reason, it makes for an unforgettable sighting. The lake edge itself is a birder's landscape: greater and lesser flamingo in shifting pink drifts, great white pelican, yellow-billed stork, African spoonbill, and, on the floodplain behind, ground hornbill and crowned crane. Over 400 species have been recorded here, and the mix of forest, wetland and woodland birds in one park is what makes it so productive.",
      },
      {
        heading: "The canopy walkway",
        text: "Manyara added something few African parks have: a treetop canopy walkway, a series of stable suspended bridges running some 370 metres through the forest at heights of up to 18 metres. It changes your relationship to the habitat entirely: you are at the level where the monkeys, hornbills, butterflies and epiphytes actually live, looking down on the forest floor rather than up at the leaves. It takes around an hour, requires no particular fitness, and is one of the few chances on the Northern Circuit to be out of the vehicle and on foot inside a park.",
      },
      {
        heading: "How we travel here",
        text: "Manyara's position, roughly two hours from Arusha and less than an hour below the Ngorongoro rim, makes it a natural component of almost every Northern Circuit itinerary, either as a full day of its own or as a rich half-day on the way up to the crater. We favour a morning in the forest and along the lakeshore when the light is best and the birds are most active, followed by the canopy walkway or the hippo pools. Because the park is small and the roads are good, a single day here delivers a great deal, and the diversity makes it a fine contrast to the open plains that follow.",
      },
    ],
  },

  {
    slug: "mount-kilimanjaro",
    name: "Mount Kilimanjaro",
    circuit: "Northern Circuit",
    region: "Kilimanjaro region",
    tagline: "The roof of Africa, and the world's tallest free-standing mountain",
    summary:
      "5,895 metres of dormant volcano rising alone from the plains. A walk from rainforest to arctic summit that needs no technical climbing.",
    image: "/images/kilimanjaro-aerial-crater.jpg",
    gallery: [
      "/images/lemosho.jpg",
      "/images/kilimanjaro-porters-sunrise.jpg",
      "/images/kilimanjaro-uhuru-peak.jpg",
      "/images/machame-hut-camps.jpg",
    ],
    stats: [
      { label: "Summit", value: "5,895 m" },
      { label: "Climatic zones", value: "5" },
      { label: "Routes we run", value: "6" },
      { label: "Typical climb", value: "5–8 days" },
    ],
    highlights: [
      "Uhuru Peak, the highest point in Africa",
      "Five climatic zones in a single ascent",
      "Sunrise over Mawenzi from the crater rim",
      "Glaciers and ice fields at the equator",
      "No technical climbing skill required",
    ],
    bestTime:
      "January to mid-March and June to October. The short rains in November and the long rains in April and May make for harder going underfoot.",
    gettingThere:
      "Kilimanjaro International Airport sits between Arusha and Moshi. Trailheads are 1–3 hours from Moshi depending on the route.",
    body: [
      {
        heading: "A mountain standing alone",
        text: "Kilimanjaro is not part of a range. It rises by itself out of the plains of northern Tanzania, a dormant stratovolcano with three cones (Kibo, Mawenzi and Shira) of which Kibo carries the summit at 5,895 metres. That isolation is the whole point: at 4,900 metres of vertical relief from base to peak, it is the tallest free-standing mountain in the world, visible on a clear morning from a hundred kilometres away and utterly disproportionate to everything around it. It is also, uniquely among the world's great summits, a mountain that ordinary people with reasonable fitness can walk to the top of. There is no rope work, no ice axe, no technical climbing on any of the standard routes.",
      },
      {
        heading: "Five worlds in five days",
        text: "What makes the ascent extraordinary is not just the altitude but the compression of ecosystems. You begin in cultivated foothills, then enter montane rainforest: dripping, mossy, full of colobus monkey and turaco. Above about 2,800 metres the forest gives way to heather and alpine moorland, where giant groundsel and lobelia grow into forms that look almost prehistoric. Higher still comes high-altitude desert: a lunar saddle of scree, dust and wind between the peaks, where almost nothing grows and the temperature swings wildly between sun and shade. Finally, above 5,000 metres, the arctic zone: ice, rock, thin air and the shrinking glaciers of the crater rim. Walking from equatorial forest to arctic ice in under a week is a genuinely rare experience.",
      },
      {
        heading: "Altitude is the real challenge",
        text: "Fitness helps, but Kilimanjaro is won or lost on acclimatisation. At the summit there is roughly half the oxygen available at sea level, and the single biggest determinant of success is how many days you take to get there. This is why we push almost every client towards the longer variants of their chosen route: a seven-day Machame or an eight-day Lemosho gives your body the extra nights it needs to adapt, and success rates climb steeply with each additional day. Our guides walk pole pole, slowly and deliberately, monitor for signs of altitude sickness daily, and every climb carries an emergency oxygen cylinder and a full safety briefing before departure.",
      },
      {
        heading: "Choosing your route",
        text: "Six established routes lead to the summit, and they differ in scenery, difficulty, traffic and accommodation. Marangu is the only hut route, moderate and popular. Machame is the busiest camping route, scenically superb and demanding. Lemosho approaches from the west across the Shira Plateau and offers the best acclimatisation profile of all. Rongai comes up the quieter northern side and is the only route where a five-day climb is permitted. Umbwe is short, steep and very demanding, for experienced trekkers only. Each is described in full on our Kilimanjaro pages, with day-by-day trekking times, altitude gains and climatic zones.",
      },
      {
        heading: "How we climb",
        text: "Every Green Mile climb includes two nights of half-board en-suite accommodation, one before and one after the mountain, all Kilimanjaro National Park bookings and permits, a full crew of guides, cooks and porters, all camping and cooking equipment including sleeping bags and mats if you need them, all meals for climbers and crew, loan of additional warm clothing and gear, a pre-climb equipment check, a full safety briefing, transport to and from the trailheads and base camp support throughout. We follow KPAP guidelines on porter welfare and will advise you on tipping practice before you set off.",
      },
    ],
  },

  /* ─────────────────────────── SOUTHERN CIRCUIT ─────────────────────────── */
  {
    slug: "nyerere-selous",
    name: "Nyerere National Park",
    circuit: "Southern Circuit",
    region: "Pwani, Lindi & Morogoro regions",
    tagline: "Africa's largest national park, on the Rufiji River",
    summary:
      "Carved from the old Selous Game Reserve: 30,893 km² of miombo, lakes and river channel where boat and walking safaris are the point.",
    image: "/images/nyerere.jpg",
    gallery: [
      "/images/nyerere.jpg",
      "/images/selous.jpg",
      "/images/wildlife-lions-resting.jpg",
      "/images/wildlife-leopard-tree.jpg",
    ],
    stats: [
      { label: "Area", value: "30,893 km²" },
      { label: "Established", value: "2019" },
      { label: "River", value: "Rufiji" },
      { label: "Recommended stay", value: "2–3 nights" },
    ],
    highlights: [
      "Boat safari on the Rufiji River among hippo and crocodile",
      "Walking safari with an armed ranger, rare in Tanzania",
      "African wild dog, one of the continent's best populations",
      "Lake Tagalala, Siwandu and the Rufiji lake system",
      "Big game with almost no other vehicles in sight",
    ],
    bestTime:
      "June to October for concentrated dry-season game and open roads. January to February is good for birding and green landscapes.",
    gettingThere:
      "A 3–4 hour drive from Dar es Salaam, or a short scheduled flight to one of the park's airstrips.",
    body: [
      {
        heading: "Scale that is hard to picture",
        text: "In 2019 the northern section of the Selous Game Reserve (a protected landscape first gazetted in 1896 and a UNESCO World Heritage Site since 1982) was upgraded to full national park status and renamed for Tanzania's founding president, Julius Nyerere. At 30,893 square kilometres it is the largest national park in Africa, bigger than Belgium, and larger than the Serengeti and Ngorongoro combined. What that scale buys you is solitude. It is entirely normal to spend a full day in Nyerere and see no other vehicle. The safari here is slower, wilder and less choreographed than the Northern Circuit, closer to what safari felt like before it became an industry.",
      },
      {
        heading: "The Rufiji and the lakes",
        text: "The park's spine is the Rufiji River, the largest river in East Africa by volume, which spreads through the northern sector into a system of lakes, sandbanks, channels and oxbows: Tagalala, Siwandu, Manze and Nzerakera. This water is why Nyerere works so well as a destination: it makes possible a boat safari, which almost no Northern Circuit park can offer. Drifting the channels at the end of the afternoon, you pass hippo pods that surface and grumble alongside, enormous Nile crocodile hauled out on the sand, and a wall of birdlife: African skimmer, fish eagle, white-fronted bee-eater colonies nesting in the banks, giant kingfisher, palm-nut vulture. The light on the water at sunset, with borassus palms silhouetted along the shore, is the image most people take home.",
      },
      {
        heading: "On foot",
        text: "The other thing Nyerere offers that most Tanzanian parks do not is the walking safari. Setting out at first light with an armed ranger and your guide, you move quietly along game paths, reading tracks and dung and broken branches, stopping at secret waterholes. The pace and the perspective are completely different: you notice the smell of the miombo, the alarm calls, the size of an elephant footprint you are standing in. Encounters happen on the animals' terms rather than the vehicle's. Watching a family of elephant wallow and play, entirely unaware you are there, is a more intimate thing than any drive can deliver.",
      },
      {
        heading: "What lives here",
        text: "The park holds very large populations of buffalo, hippo, elephant, giraffe, zebra, wildebeest, impala and greater kudu, along with the localised Nyasa wildebeest and Lichtenstein's hartebeest. Lion are common and the prides here are large. Leopard hunt the riverine thickets. Most significantly, Nyerere and the wider Selous ecosystem support one of the largest remaining populations of African wild dog on earth, a critically threatened predator that has vanished from most of its range, and which here can still be found hunting in packs of twenty or more. Sable antelope occur in the miombo woodland, and over 440 bird species have been recorded.",
      },
      {
        heading: "How we travel here",
        text: "Nyerere is best approached as a three-part experience rather than a series of game drives: a boat safari on the Rufiji, an early-morning walking safari, and full-day drives across the northern sector. Our itineraries build all three in, and combine the park with Mikumi, Udzungwa or Ruaha for a fuller Southern Circuit. The drive from Dar es Salaam is three to four hours, which makes it the most accessible true wilderness in the country. Accommodation is in tented camps close to the river or lakes, so you fall asleep to hippo.",
      },
    ],
  },

  {
    slug: "ruaha",
    name: "Ruaha National Park",
    circuit: "Southern Circuit",
    region: "Iringa region",
    tagline: "Baobab, miombo and East Africa's greatest predator numbers",
    summary:
      "A vast, dry and thrilling park where southern and eastern African species overlap, and where roughly a tenth of the world's lions live.",
    image: "/images/ruaha.jpg",
    gallery: [
      "/images/ruaha.jpg",
      "/images/ruaha-leopard.jpg",
      "/images/wildlife-lions-pair.jpg",
      "/images/wildlife-cheetah-closeup.jpg",
    ],
    stats: [
      { label: "Area", value: "~20,000 km²" },
      { label: "River", value: "Great Ruaha" },
      { label: "Bird species", value: "570+" },
      { label: "Recommended stay", value: "2–3 nights" },
    ],
    highlights: [
      "Extraordinary lion density, with prides of twenty and more",
      "Greater and lesser kudu, sable and roan antelope",
      "Enormous elephant population along the Great Ruaha River",
      "African wild dog and cheetah on the open plains",
      "A transition zone where two of Africa's faunal regions meet",
    ],
    bestTime:
      "June to October, when animals concentrate on the dwindling Great Ruaha River. The green season is spectacular for birds and scenery.",
    gettingThere:
      "A 5–6 hour drive from Mikumi via Iringa, or a scheduled flight from Dar es Salaam to Msembe airstrip.",
    body: [
      {
        heading: "Where two Africas meet",
        text: "Ruaha's significance is ecological before it is scenic. The park sits on a transition zone between the eastern African savanna and the southern African miombo belt, which means species from both regions overlap here and occur side by side in a way they do almost nowhere else. Greater kudu and lesser kudu, sable and roan antelope, Grant's gazelle and Lichtenstein's hartebeest, animals whose ranges otherwise barely touch, all appear in the same landscape. Add the largest elephant population in East Africa and an estimated ten percent of the world's remaining lions and you have a park that biologists rate as one of the most important on the continent, and that visitors consistently rate as one of the most exciting.",
      },
      {
        heading: "The Great Ruaha",
        text: "Everything organises itself around the Great Ruaha River, which cuts through the park in a wide sandy bed lined with figs, acacia and winter thorn. In the wet season it runs strongly; by September it has shrunk to a chain of pools, and those pools become the whole park's centre of gravity. Elephant dig for water in the sand. Buffalo herds several hundred strong come down in dust clouds to drink. Crocodile lie in what water remains and hippo pack into the deeper pools. And the predators, knowing exactly what the river does, wait. Watching a pride work a riverbank at dusk in Ruaha is as tense and as good as safari gets.",
      },
      {
        heading: "Predator country",
        text: "Ruaha's lion prides are famous for their size, and groups of twenty or more are regularly recorded, and they routinely take buffalo and, occasionally, giraffe. Leopard are common in the rocky kopjes and riverine thickets, and are unusually visible here. Cheetah hunt the open plains around Lunda and the Mwagusi sand river. Most importantly for conservation, Ruaha holds one of the four largest African wild dog populations left in the world; packs range enormous distances and finding them is a matter of luck and local knowledge, but the encounters are electric. Spotted hyena are everywhere, and both black-backed and side-striped jackal occur.",
      },
      {
        heading: "The look of the place",
        text: "Visually Ruaha is distinct from anywhere in the north. Ancient baobabs stand across rolling hills; the miombo woodland turns copper and red when the new leaves flush; granite kopjes break the skyline; and the sand rivers cut pale channels through it all. It feels bigger, drier and more remote than the Northern Circuit parks, and with a fraction of the visitor numbers. Birdlife is exceptional, with over 570 species recorded, including migrants from Europe, Asia, Australia and Madagascar, plus specials like the racket-tailed roller, Ruaha red-billed hornbill, Eleonora's falcon and the crested barbet.",
      },
      {
        heading: "How we travel here",
        text: "Ruaha rewards time. The distances inside the park are large and the best sightings often come from patient, full-day drives with a packed lunch, working the river and the sand tributaries. We usually reach it overland via Mikumi and Iringa, which allows a stop at the Isimila Stone Age site (a landscape of eroded sandstone pillars and Acheulean tools hundreds of thousands of years old) before continuing into the park. Two to three nights is the minimum that does it justice; longer stays let us push into the less-visited western sectors.",
      },
    ],
  },

  {
    slug: "mikumi",
    name: "Mikumi National Park",
    circuit: "Southern Circuit",
    region: "Morogoro region",
    tagline: "The Mkata floodplain: big skies, easy access",
    summary:
      "Tanzania's most accessible big-game park, with open floodplain game viewing that draws frequent comparisons to the Serengeti.",
    image: "/images/safari-3-days.jpg",
    gallery: [
      "/images/safari-3-days.jpg",
      "/images/mikumi-airstrip.jpg",
      "/images/wildlife-zebras-pair.jpg",
      "/images/beautiful-african-elephant.jpg",
    ],
    stats: [
      { label: "Area", value: "3,230 km²" },
      { label: "Established", value: "1964" },
      { label: "From Dar es Salaam", value: "~4 hours" },
      { label: "Recommended stay", value: "1–2 nights" },
    ],
    highlights: [
      "Open Mkata floodplain with long, clear sightlines",
      "Lion, elephant, buffalo, giraffe, zebra and eland in numbers",
      "Hippo pools with resident pods and abundant birdlife",
      "Reachable by SGR train and road in a single morning",
      "Rare sable and greater kudu in the miombo hills",
    ],
    bestTime:
      "Year-round. June to October is driest and best for game concentration; the green season brings dramatic skies and newborn animals.",
    gettingThere:
      "SGR train from Dar es Salaam to Morogoro, then roughly 2 hours by road, or a direct 4-hour drive.",
    body: [
      {
        heading: "The park that makes safari easy",
        text: "Mikumi's great advantage is that it is genuinely close. From Dar es Salaam you can take the early SGR train to Morogoro, be collected at the station, drive two hours and be on a game drive by lunchtime the same day. That accessibility means Mikumi does the job no other Tanzanian park can: it turns a two-day window into a real safari rather than a rushed compromise. At 3,230 square kilometres it is also large enough to be a serious wildlife destination in its own right, and it borders Nyerere National Park, so the two share an ecosystem and animals move between them.",
      },
      {
        heading: "The Mkata floodplain",
        text: "The heart of the park is the Mkata River floodplain, a broad open grassland ringed by the Uluguru and Lumango mountains. Comparisons to the Serengeti are made so often they have become a cliché, but the reason is sound: the floodplain gives you long uninterrupted sightlines across open country, with scattered borassus palms, acacia and tamarind, and mountains on the horizon in every direction. Game viewing here is easy in the best sense: you see a great deal, at distance and up close, without having to work hard for it. Large herds of buffalo, zebra, wildebeest, impala and eland move across the plain, giraffe browse the acacia line, and elephant families cross in the open.",
      },
      {
        heading: "Predators and specials",
        text: "Lion are resident and often found on the termite mounds that dot the floodplain, using them as vantage points in the classic pose. Leopard are present but shy, hunting the wooded margins. Spotted hyena are common, and both African wild dog and cheetah occur, though sightings are a matter of luck. The park's hippo pools near the northern entrance are reliably entertaining, with pods of forty or more, with terrapin, monitor lizard and a rotating cast of herons, egrets, jacana and hamerkop. In the miombo woodland on the southern and western hills you have a chance at sable antelope, greater kudu and Lichtenstein's hartebeest, all of them harder to find but worth the detour.",
      },
      {
        heading: "Birds and the green season",
        text: "More than 400 bird species have been recorded, and the mix of floodplain, woodland and permanent water makes for a productive day's birding. Lilac-breasted roller, bateleur eagle, yellow-throated longclaw, guineafowl and francolin are constant company, and European migrants arrive from November. The wet season transforms Mikumi: the floodplain greens up almost overnight, storm light makes the mountains extraordinary, and the animals are in fine condition with young at foot. Roads remain passable in most areas, which is not true of every Southern Circuit park.",
      },
      {
        heading: "How we travel here",
        text: "We run Mikumi as a two-day escape, as a three-day trip with a full day in the park and a Maasai cultural visit, and as the opening leg of longer Southern Circuit itineraries heading on to Udzungwa, Ruaha or Nyerere. Most of our Mikumi departures use the SGR train between Dar es Salaam and Morogoro. It is fast, comfortable, and turns what used to be a long road transfer into part of the experience. All game drives run in a 4WD pop-up roof Land Cruiser with a professional English-speaking driver-guide.",
      },
    ],
  },

  {
    slug: "udzungwa-mountains",
    name: "Udzungwa Mountains National Park",
    circuit: "Southern Circuit",
    region: "Morogoro & Iringa regions",
    tagline: "The African Galápagos: waterfalls, forest and endemic primates",
    summary:
      "A hiking park rather than a driving one: unbroken forest from 250 to 2,576 metres, holding species found nowhere else on earth.",
    image: "/images/udzungwa-waterfall.jpg",
    gallery: [
      "/images/udzungwa-waterfall.jpg",
      "/images/udzungwa-forest.jpg",
      "/images/wildlife-chameleon.jpg",
      "/images/kitulo.jpg",
    ],
    stats: [
      { label: "Area", value: "1,990 km²" },
      { label: "Highest point", value: "2,576 m" },
      { label: "Sanje Falls", value: "170 m" },
      { label: "Recommended stay", value: "1–2 nights" },
    ],
    highlights: [
      "The 170-metre Sanje Waterfall and its forest pools",
      "Udzungwa red colobus and Sanje crested mangabey, found only here",
      "Unbroken forest across a 2,300-metre altitude range",
      "Over 400 bird species including several Eastern Arc endemics",
      "Genuine forest trekking, on foot, with local guides",
    ],
    bestTime:
      "June to October for the driest trails and best footing. The forest is green and beautiful year-round.",
    gettingThere:
      "About 2 hours by road from Mikumi National Park, or 5–6 hours from Dar es Salaam via Morogoro.",
    body: [
      {
        heading: "A different kind of park",
        text: "Udzungwa breaks the safari template deliberately. There are no game-drive circuits here, because there are essentially no roads inside the park. You explore it on foot, on trails that climb through closed-canopy forest. It is the largest and most biologically diverse block of the Eastern Arc Mountains, a chain of ancient crystalline massifs so isolated and so old that biologists routinely compare them to the Galápagos for their rate of endemism. Unusually, Udzungwa's forest is continuous from about 250 metres above sea level to 2,576 metres at the summit, an unbroken altitudinal gradient found almost nowhere else in Africa, and the reason its species list is so extraordinary.",
      },
      {
        heading: "Sanje Waterfall",
        text: "The classic day here is the hike to Sanje Falls. The trail climbs steadily through forest (buttressed trunks, hanging vines, the constant noise of insects and birds) with viewpoints opening out over the Kilombero Valley below. The falls drop 170 metres in three stages, and you can reach the base of the lower tier, where the plunge pool is cold, clear and swimmable, and the spray keeps the air noticeably cooler than the forest around it. It is a genuine hike of roughly four to five hours round trip with real ascent, and it is worth every step. Shorter walks to the Prince Bernhard Falls and longer multi-day treks to Mwanihana Peak are also possible.",
      },
      {
        heading: "Primates found nowhere else",
        text: "Udzungwa is a primate park above all. It holds thirteen recorded species, including two that occur nowhere else on earth: the Udzungwa red colobus, with its rust-coloured mantle, and the Sanje crested mangabey, which was unknown to science until 1979 and is still one of Africa's rarest monkeys. Angola black-and-white colobus, blue monkey, yellow baboon and greater galago are also present, and the forest floor holds the Sanje and Udzungwa elephant shrews and the Udzungwa forest partridge, a bird so unusual that when it was described in 1991 its closest relatives turned out to live in Asia. Elephant, buffalo, leopard and African hunting dog occur in the lower forests but are rarely seen.",
      },
      {
        heading: "Birds, amphibians and the Eastern Arc",
        text: "Over 400 bird species have been recorded, with a strong showing of Eastern Arc endemics and near-endemics: Iringa akalat, rufous-winged sunbird, dappled mountain robin, white-chested alethe. Reptile and amphibian diversity is equally rich, with new species still being described from these forests; chameleons in particular are a highlight, and a good local guide will find several on a single evening walk. The Eastern Arc range as a whole is recognised as one of the world's most important biodiversity hotspots, and Udzungwa is its crown jewel.",
      },
      {
        heading: "How we travel here",
        text: "We pair Udzungwa with Mikumi. The two are about two hours apart, and combining a floodplain game park with a mountain forest gives you two genuinely different experiences in one short trip. Trails are walked with a park guide and are graded, so we can match the day's route to your fitness. Bring proper footwear with grip, a light rain layer and swimming things for the falls. On our longer Southern Circuit itineraries Udzungwa slots naturally between Ruaha and Nyerere, breaking up the driving with a day on your own feet.",
      },
    ],
  },

  {
    slug: "saadani",
    name: "Saadani National Park",
    circuit: "Southern Circuit",
    region: "Pwani & Tanga regions",
    tagline: "Where the safari meets the Indian Ocean",
    summary:
      "The only Tanzanian park with an ocean frontage: elephant on the beach, green turtles nesting, and a river safari through mangroves.",
    image: "/images/saadani.jpg",
    gallery: [
      "/images/saadani.jpg",
      "/images/zanzibar-3.jpg",
      "/images/wildlife-elephant-tarangire.jpg",
      "/images/beautiful-african-elephant.jpg",
    ],
    stats: [
      { label: "Area", value: "1,062 km²" },
      { label: "Coastline", value: "~20 km" },
      { label: "River", value: "Wami" },
      { label: "Recommended stay", value: "1–2 nights" },
    ],
    highlights: [
      "The only park in Tanzania where wildlife and the Indian Ocean meet",
      "Boat safari on the Wami River through mangrove forest",
      "Green turtles nesting on the beach between June and September",
      "Protected mangrove ecosystem, the only one inside a Tanzanian park",
      "Unspoiled beach with no development in sight",
    ],
    bestTime:
      "June to February. March to May sees heavy rain and some roads become difficult.",
    gettingThere:
      "A 3–4 hour drive north from Dar es Salaam, or roughly 4 hours south from Tanga.",
    body: [
      {
        heading: "Two ecosystems, one park",
        text: "Saadani is the only national park in Tanzania that fronts the Indian Ocean, and that single fact defines it. Along twenty kilometres of coast, savanna runs directly down to white sand, which means the park protects both terrestrial and marine habitats in one boundary, the only Tanzanian park to do so, and the only one to protect mangrove forest. The result is a set of images you get nowhere else: elephant tracks crossing a beach, waterbuck grazing within sight of surf, fish eagles hunting over saltwater. Gazetted as a full national park in 2005 from an older game reserve, it remains quiet and lightly visited, and its 1,062 square kilometres feel much bigger than they read.",
      },
      {
        heading: "The Wami River",
        text: "The park's second great asset is the Wami, which meets the sea at the southern boundary and offers one of the best boat safaris in the country. Motoring slowly upstream you pass through dense mangrove (five species grow here, their tangled prop roots forming a nursery for fish and crustaceans) into open river where hippo pods surface and enormous crocodile lie on the banks. The birdlife along the river is superb: mangrove kingfisher, malachite and giant kingfisher, goliath heron, African fish eagle, palm-nut vulture, and, in season, migrant waders on the sandbanks. Near the river mouth it is possible to see both hippo and, occasionally, dolphins in the same morning.",
      },
      {
        heading: "What lives on land",
        text: "The savanna and coastal thicket support elephant, buffalo, giraffe, common waterbuck, hartebeest, reedbuck, bohor reedbuck, warthog, yellow baboon and both blue and vervet monkeys. Saadani is also one of the few places to look for the rare and localised Roosevelt's sable antelope. Lion and leopard are present but genuinely scarce and shy; this is not a park you visit for guaranteed big-cat sightings. Wildlife densities are lower than Mikumi or Nyerere, and the pleasure of Saadani lies in the setting, the quiet and the combination of habitats rather than in ticking off the Big Five.",
      },
      {
        heading: "Turtles and the beach",
        text: "Between roughly June and September green turtles come ashore on Saadani's beaches to nest, and a park-supported conservation programme monitors and protects the nests. Watching a female haul out at night, or a clutch of hatchlings make their run for the water, is a memorable and carefully managed experience. The rest of the year the beach is simply an extraordinary place to end a game drive: kilometres of undeveloped sand, dhows on the horizon, and the old Saadani village nearby, which was a significant port during the nineteenth-century caravan trade and still carries visible traces of that history.",
      },
      {
        heading: "How we travel here",
        text: "Saadani works beautifully as a short escape from Dar es Salaam or as the coastal component of a longer Southern Circuit trip, most often paired with Mikumi. A typical stay includes a morning game drive, an afternoon or evening boat safari on the Wami, and time on the beach; we then continue inland via Morogoro. Because the park is small and roads are limited, two nights is usually enough. Accommodation is in TANAPA cottages inside the park or in beach lodges nearby.",
      },
    ],
  },

  /* ─────────────────────────── WESTERN CIRCUIT ──────────────────────────── */
  {
    slug: "katavi",
    name: "Katavi National Park",
    circuit: "Western Circuit",
    region: "Katavi region",
    tagline: "Tanzania's last true wilderness",
    summary:
      "Remote, raw and almost unvisited. Floodplains that hold buffalo herds a thousand strong and hippo pods packed shoulder to shoulder.",
    image: "/images/katavi.jpg",
    gallery: [
      "/images/katavi.jpg",
      "/images/wildlife-lions-resting.jpg",
      "/images/wildlife-elephants-play.jpg",
      "/images/wildlife-lion-portrait.jpg",
    ],
    stats: [
      { label: "Area", value: "4,471 km²" },
      { label: "Established", value: "1974" },
      { label: "Annual visitors", value: "under 1,500" },
      { label: "Recommended stay", value: "2–3 nights" },
    ],
    highlights: [
      "Buffalo herds of a thousand and more on the Katisunga floodplain",
      "Extraordinary dry-season hippo congregations in shrinking pools",
      "Almost no other visitors, genuine solitude",
      "Big lion prides that hunt buffalo",
      "Miombo specials: sable, roan and Lichtenstein's hartebeest",
    ],
    bestTime:
      "Late June to October. This is a dry-season park and the spectacle depends on the water drying back.",
    gettingThere:
      "A 6–7 hour drive from Kigoma, or a scheduled charter flight from Arusha or Dar es Salaam.",
    body: [
      {
        heading: "The park almost nobody reaches",
        text: "Katavi is Tanzania's third-largest national park and by some margin its least visited. Fewer than 1,500 people a year make it here, compared with hundreds of thousands to the Serengeti, and that ratio is the entire point. There are no queues at sightings, no convoys, no radio chatter directing traffic to a leopard. What you get instead is a park of 4,471 square kilometres operating exactly as it did before tourism existed, in the remote west of the country between Lake Tanganyika and Lake Rukwa. Getting here takes effort. That effort is what preserves it.",
      },
      {
        heading: "The floodplains in the dry season",
        text: "Katavi's drama is seasonal and it is severe. In the rains, the Katuma River floods and the Katisunga, Chada and Kapapa plains become shallow lakes. Then the water begins to withdraw, and by September the Katuma has shrunk to a series of muddy pools, and everything in the park is competing for them. Hippo, which need water to survive the day, pack into what is left in densities that are genuinely hard to believe: hundreds of animals crammed into pools barely large enough to hold them, bulls fighting constantly for space, the noise and smell overwhelming. Crocodile aestivate in caves dug into the riverbanks. It is not a gentle spectacle, but it is one of the most extraordinary wildlife events in Africa.",
      },
      {
        heading: "Buffalo, lion and elephant",
        text: "The floodplains support buffalo herds that regularly exceed a thousand animals, moving as a single dark mass across the grass, the classic Katavi image. Where there are buffalo in those numbers there are lions to match, and Katavi's prides are large and confident, specialising in buffalo hunting in a way that produces genuinely dramatic encounters. Elephant are numerous and, in the miombo, less habituated than in the northern parks. Leopard and spotted hyena are common. The woodland holds sable and roan antelope, Lichtenstein's hartebeest, eland, topi and defassa waterbuck, a strong miombo assemblage that is hard to see elsewhere.",
      },
      {
        heading: "The feel of the place",
        text: "Katavi's landscape moves between vast open floodplain, dense miombo woodland, seasonal lakes fringed with borassus palms, and belts of acacia along the watercourses. Because so few vehicles use the tracks, the game is genuinely wild, and animals react to a vehicle as they would to any large unfamiliar object, which changes the character of every sighting. Birdlife is excellent, with over 400 species including saddle-billed stork, open-billed stork, African fish eagle, bee-eater colonies and, on the drying pans, spectacular numbers of waders and storks feeding on stranded fish.",
      },
      {
        heading: "How we travel here",
        text: "Katavi is best combined with Gombe, since both sit in Tanzania's far west and share the road and boat network out of Kigoma. Our Western Circuit itineraries fly you to Kigoma, take you by boat to Gombe for chimpanzee trekking, then overland to Katavi for several days of game drives, often finishing with time on the shore of Lake Tanganyika. Game drives in Katavi run in modified 4WD open safari vehicles, which suits the terrain and the light. Two to three nights is the minimum; the journey in is long enough that a short stay is not worth it.",
      },
    ],
  },

  {
    slug: "gombe",
    name: "Gombe National Park",
    circuit: "Western Circuit",
    region: "Kigoma region",
    tagline: "Jane Goodall's forest above Lake Tanganyika",
    summary:
      "Tanzania's smallest national park and one of its most significant: steep forested valleys holding the world's best-studied chimpanzees.",
    image: "/images/kitulo.jpg",
    gallery: [
      "/images/kitulo.jpg",
      "/images/udzungwa-forest.jpg",
      "/images/wildlife-chameleon.jpg",
      "/images/udzungwa-waterfall.jpg",
    ],
    stats: [
      { label: "Area", value: "56 km²" },
      { label: "Research since", value: "1960" },
      { label: "Primate species", value: "8" },
      { label: "Recommended stay", value: "2–3 nights" },
    ],
    highlights: [
      "Chimpanzee trekking with the Kasekela community",
      "The site of Jane Goodall's landmark 60-year research project",
      "Olive baboon, red colobus, red-tailed and blue monkey",
      "Swimming in Lake Tanganyika, the world's second-deepest lake",
      "Steep forest trails, waterfalls and the Kakombe valley",
    ],
    bestTime:
      "May to October is driest and the trails are easier. February to June often brings the best chimp viewing as the forest fruits.",
    gettingThere:
      "Fly to Kigoma, transfer by road to Kibirizi village, then 1–2 hours north by boat along the lakeshore.",
    body: [
      {
        heading: "Where our understanding of chimpanzees began",
        text: "In July 1960 a 26-year-old with no formal scientific training set up a tent on the shore of Lake Tanganyika and began watching chimpanzees. Within months Jane Goodall had observed a chimpanzee stripping a twig to fish termites from a mound (tool-making, until then assumed to be uniquely human) and Louis Leakey famously responded that we must now redefine tool, redefine man, or accept chimpanzees as human. The research she started has run continuously ever since, making Gombe's chimpanzees the longest-studied wild primate population in the world. Visiting is not just a wildlife experience; it is standing in the place where our idea of what separates us from other animals had to be rewritten.",
      },
      {
        heading: "The park itself",
        text: "Gombe is tiny: just 56 square kilometres, Tanzania's smallest national park, a narrow strip of steep, forested valleys running up from the eastern shore of Lake Tanganyika to the rift escarpment above. Thirteen streams cut down through it, and the habitat shifts as you climb from lakeshore woodland through gallery forest in the valley bottoms to open miombo and grassland on the ridges. There are no roads. Everything is done on foot, and the terrain is steep, and a chimp trek can involve serious uphill work on rough trails, sometimes for several hours, because you go where the chimpanzees have gone.",
      },
      {
        heading: "Trekking the Kasekela community",
        text: "The habituated Kasekela community is the group visitors track. You set out early with a park guide who knows the previous day's movements, listening for pant-hoots and the drumming of hands on buttress roots. When you find them, the hour you are permitted with them is remarkable: infants wrestling, adults grooming in long companionable sessions, mothers carrying young on their backs, adolescents testing the hierarchy. Because these animals have been observed for six decades, individuals are known by name across generations, and your guide can tell you exactly who you are looking at and how they are related. Sightings are not guaranteed, since these are wild animals in dense forest, but success rates are high.",
      },
      {
        heading: "The rest of the forest",
        text: "Gombe holds eight primate species in total. Beachcombing olive baboons, also the subject of long-term study, are almost always around the lakeshore. Red colobus, the chimpanzees' main prey, move in noisy groups through the canopy, along with red-tailed monkey, blue monkey and vervet. Bushbuck and bushpig use the valley floors. Over 200 bird species have been recorded, including the Peters's twinspot, palm-nut vulture, trumpeter hornbill and, along the shore, fish eagle. And then there is Lake Tanganyika itself: the second-deepest and second-oldest lake on earth, extraordinarily clear, holding hundreds of endemic cichlid species, and warm enough to swim in at the end of a hot day's trekking.",
      },
      {
        heading: "How we travel here",
        text: "Gombe is reached only by water. We fly you to Kigoma, transfer by road to Kibirizi village and then take a private boat one to two hours north along the shore to the park. Accommodation is at Kasekela, inside the park. Most visitors combine Gombe with Katavi to make the long journey west worthwhile, and our fourteen-day Western Circuit itinerary links both with time on the lakeshore at Kipili. Bring good walking shoes with grip, long trousers for the undergrowth, and be prepared for humidity and steep ground.",
      },
    ],
  },

  /* ─────────────────────────── COAST & ISLANDS ──────────────────────────── */
  {
    slug: "zanzibar",
    name: "Zanzibar",
    circuit: "Coast & Islands",
    region: "Zanzibar Archipelago, Indian Ocean",
    tagline: "Spice islands, Stone Town and white sand",
    summary:
      "The classic finish to a Tanzanian safari: coral-sand beaches, a UNESCO World Heritage old town, and a thousand years of trading history.",
    image: "/images/zanzibar-1.webp",
    gallery: [
      "/images/zanzibar-1.webp",
      "/images/zanzibar-2.jpg",
      "/images/zanzibar-4.webp",
      "/images/zanzibar-5.webp",
    ],
    stats: [
      { label: "Main island", value: "Unguja" },
      { label: "Flight from Dar", value: "~20 min" },
      { label: "Stone Town", value: "UNESCO listed" },
      { label: "Recommended stay", value: "3–5 nights" },
    ],
    highlights: [
      "Stone Town's carved doors, alleyways and Forodhani night market",
      "Nungwi, Kendwa, Paje and Matemwe beaches",
      "Spice farm tours through clove, nutmeg and cinnamon plantations",
      "Snorkelling and diving at Mnemba Atoll",
      "Jozani Forest and the endemic Zanzibar red colobus",
    ],
    bestTime:
      "June to October and December to February. The long rains fall in April and May.",
    gettingThere:
      "A 20-minute flight or 2-hour ferry from Dar es Salaam; direct flights also connect from Arusha and the Serengeti.",
    body: [
      {
        heading: "A different Tanzania",
        text: "Thirty-five kilometres off the mainland, Zanzibar operates on its own rhythm. The archipelago (Unguja, Pemba and dozens of smaller islands) has been a hub of Indian Ocean trade for more than a thousand years, and the layers show: Swahili, Persian, Omani, Indian, Portuguese and British influences are all visible in the architecture, the language, the food and the faces. After a week of early starts and long drives on safari, arriving here is a deliberate change of gear. Most of our clients finish their Tanzania trip on the islands, and almost all of them say afterwards that the contrast is what made the holiday.",
      },
      {
        heading: "Stone Town",
        text: "The old quarter of Zanzibar City is a UNESCO World Heritage Site and one of the great living historic towns of the Indian Ocean. Its alleyways are too narrow for cars, its coral-rag buildings lean over the streets, and its famous carved wooden doors, brass-studded in the Indian style or geometrically carved in the Omani, front houses built by nineteenth-century merchants. You can visit the old dispensary, the House of Wonders, the Anglican cathedral built on the site of the former slave market, and the Darajani market. At sunset the Forodhani Gardens fill with food stalls grilling seafood, and the whole town comes down to the seafront. A guided walk with someone who knows the history turns it from a pretty maze into a genuinely moving place.",
      },
      {
        heading: "The beaches",
        text: "Zanzibar's coast varies more than people expect. The north around Nungwi and Kendwa has the least tidal variation, so you can swim at any hour, and the sunsets face west over the water. The east coast (Paje, Jambiani, Bwejuu) has huge tides that expose vast sandflats twice a day, and it is the kitesurfing centre of the island. Matemwe and the north-east look out towards Mnemba Atoll, the best snorkelling and diving in the archipelago, with reef fish, turtles and, in season, dolphins. The south around Kizimkazi is quieter and known for dolphin trips. We will match the coast to what you actually want from the days.",
      },
      {
        heading: "Spices, forest and water",
        text: "The island earned the name Spice Island honestly. A spice farm tour takes you through plantations of clove, nutmeg, cinnamon, cardamom, vanilla, black pepper and lemongrass, with a guide who has you crush leaves and taste bark as you go, and it is far more engaging than it sounds. Jozani Chwaka Bay National Park protects the last significant stand of indigenous forest and the endemic Zanzibar red colobus, which is found nowhere else on earth and is easy to see at close range. Other options include a dhow cruise at sunset, a trip to Prison Island for its giant Aldabra tortoises, deep-sea fishing, or a day at Mnemba on the water.",
      },
      {
        heading: "How we travel here",
        text: "We build Zanzibar as an extension to any safari or Kilimanjaro itinerary. Flights from Arusha, the Serengeti and Dar es Salaam are short and frequent, so the transition from bush to beach can happen in a single morning. Three nights is the minimum that feels worthwhile; five gives you time for Stone Town, a spice tour, a day on the water and genuine rest. Tell us whether you want lively or secluded, diving or lying still, and we will place you accordingly.",
      },
    ],
  },
];

export const getDestination = (slug: string) =>
  destinations.find((d) => d.slug === slug);

export const destinationsByCircuit = (circuit: Circuit) =>
  destinations.filter((d) => d.circuit === circuit);
