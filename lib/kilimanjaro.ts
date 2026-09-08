export type RouteStage = {
  day: string;
  title: string;
  trekkingTime?: string;
  zone?: string;
  altitudeGained?: string;
  text: string;
  optional?: boolean;
  note?: string;
};

export type KilimanjaroRoute = {
  slug: string;
  name: string;
  nickname: string;
  length: string;
  minDays: number;
  type: "Camping" | "Huts";
  difficulty: string;
  successProfile: string;
  summary: string;
  image: string;
  gallery: string[];
  bestFor: string[];
  highlights: string[];
  stages: RouteStage[];
  featured?: boolean;
};

/* Shared across every climb: identical in all route documents */
export const climbInclusions = [
  "Two nights half-board accommodation in en-suite rooms, one before and one after the climb",
  "Liaising and making all necessary bookings with Kilimanjaro National Park",
  "Hiring, paying and provisioning of all guides and porters",
  "All meals for climbers and crew",
  "All cooking and camping equipment, including sleeping bags and mats if needed",
  "Loan of additional warm clothing and gear such as water bottles",
  "An emergency oxygen cylinder on every climb",
  "A pre-climb gear check",
  "A full safety briefing and orientation",
  "Transport for climbers and crew to and from the trailheads",
  "Base camp support throughout",
];

export const climbNotes = [
  "Five-day camping climbs are permitted only on the Rongai route. Shorter climbs on other camping routes still attract the minimum six-day park fee.",
  "On the Umbwe, Lemosho (Shira) and Rongai routes the forest authorities levy an additional per-climber charge on top of the regular park fees.",
  "Private toilet tents are available on request.",
  "Minors aged 10–15, residents of Tanzania and citizens of the East African Community (Tanzania, Kenya, Uganda, Rwanda, Burundi and South Sudan) are eligible for reduced park fees. Details on request.",
  "Tipping guides and porters is customary and entirely at your discretion. We follow KPAP tipping guidelines for porters and are happy to advise and assist you with the process.",
];

export const packingEssentials = [
  "Broken-in waterproof hiking boots and thick socks",
  "Insulated down jacket and waterproof shell",
  "Thermal base layers, fleece mid-layers and trekking trousers",
  "Warm hat, sun hat, glove liners and insulated gloves",
  "Headtorch with spare batteries, sunglasses and high-factor sunscreen",
  "Daypack, two-litre water capacity and trekking poles",
];

export const routes: KilimanjaroRoute[] = [
  {
    slug: "lemosho",
    name: "Lemosho Route",
    nickname: "The Shira approach, best acclimatisation of all",
    length: "7 or 8 days",
    minDays: 7,
    type: "Camping",
    difficulty: "Demanding",
    successProfile: "Highest summit success rate of any route",
    summary:
      "Approaches Kilimanjaro from the remote west across the Shira Plateau. The longest walk-in gives you the best acclimatisation profile on the mountain, and the first two days are among the most beautiful anywhere on Kilimanjaro.",
    image: "/images/lemosho.jpg",
    gallery: [
      "/images/lemosho.jpg",
      "/images/shira-1-camp.jpg",
      "/images/shira-camp.jpg",
      "/images/kilimanjaro-uhuru-peak.jpg",
    ],
    bestFor: [
      "First-time climbers who want the strongest chance of summiting",
      "Trekkers who value scenery and quiet over speed",
      "Anyone with eight days to spare",
    ],
    highlights: [
      "Crosses the Shira Plateau, the caldera of an extinct third volcano",
      "Optional detours to Shira Cathedral, Shira Needle and Cone Place",
      "Very quiet first two days before joining the Machame trail",
      "The best acclimatisation profile of any Kilimanjaro route",
    ],
    featured: true,
    stages: [
      {
        day: "Day 1",
        title: "Londorossi Gate to Mti Mkubwa",
        trekkingTime: "4 hours",
        zone: "Rainforest",
        altitudeGained: "600 m / 1,970 ft",
        text: "Climbers are taken to the gate at 2,000 metres at the entrance to the forest for entrance formalities, and then on to the trailhead at Lemosho Glades at 2,200 metres. This is a long drive from Marangu, and including the stop for gate formalities it often takes around five hours. The forest track to Lemosho Glades is also in poor condition, and vehicles often have to stop short of the trailhead, particularly in wet weather. From the trailhead there is a three to four hour walk, ascending quite steeply through the forest, until camp is made in a forest clearing dominated by a large tree. This is Mti Mkubwa camp at 2,800 metres.",
      },
      {
        day: "Day 2",
        title: "Mti Mkubwa to Shira One Camp",
        trekkingTime: "6 hours",
        zone: "Alpine moorland",
        altitudeGained: "700 m / 2,300 ft",
        text: "Climbers emerge onto the moorland above the forest after about an hour, then detour northwards around the Shira ridge through beautiful and rugged moorland with views northwards and westwards to the plains below the mountain. At the northern edge of the Shira ridge the path turns eastwards and drops down onto the Shira plateau. Camp is made by a stream at Shira One campsite at 3,500 metres. Total time is about six to seven hours.",
      },
      {
        day: "Day 3",
        title: "Shira One Camp to Shira Two Camp",
        trekkingTime: "5 hours via Cone Place",
        zone: "Alpine moorland",
        altitudeGained: "300 m / 985 ft",
        text: "The trail continues across the plateau towards Kibo. After about two hours the edge of the plateau is reached, and the path climbs for about 40 minutes to Shira hut at 3,800 metres, so the direct route takes only about three hours. This day therefore affords the opportunity to branch off and climb Shira Cathedral and Shira Needle, the imposing hills on the southern side of the plateau, and to look down the Machame ridge from their tops. It is also possible to visit Cone Place, the centre of the extinct Shira volcano, and to look from there at the highest parts of the Shira plateau: Johnsell Point and Klute Peak on the western Shira ridge.",
      },
      {
        day: "Day 4",
        title: "Shira Two to Barranco Camp",
        trekkingTime: "7 hours",
        zone: "Alpine moorland",
        altitudeGained: "200 m / 660 ft",
        text: "The path continues through high altitude desert directly up the ridge towards Kibo. After about four hours Lava Tower is reached at 4,500 metres. Climbers are now directly at the foot of the Great Western Breach of Kibo, the scene of a massive avalanche in pre-historic days which formed the Umbwe Valley. The path now forks to the right and descends into the Umbwe Valley, also called the Barranco Valley, and the night is spent at Barranco camp on the valley floor at 3,985 metres. This is an interesting day, since climbers ascend to 4,500 metres at lunchtime but then descend to a camp only slightly higher than where they were in the morning.",
      },
      {
        day: "Day 5",
        title: "Barranco Camp to Barafu Camp",
        trekkingTime: "8 hours",
        zone: "High altitude desert",
        altitudeGained: "700 m / 2,300 ft",
        text: "The path climbs out of the Barranco Valley via the Barranco Wall. This is a steep one to two hour climb, ascending about 300 metres. The path then follows the gently undulating Kibo South Circuit, with wonderful views of Kibo's southern glaciers if the weather is clear. After about three hours the Karanga valley is reached. There is a short but steep descent into the valley, which has a small stream running through it, and then a short climb up the eastern valley wall. At the top of the wall, at 4,000 metres, is the Karanga Valley camp. Lunch is usually taken here, and then the path climbs for about three hours to Barafu camp at 4,600 metres.",
        note: "The optional 8-day climb is achieved by splitting this day into two. See below.",
      },
      {
        day: "Day 5 (8-day option)",
        title: "Barranco Camp to Karanga Valley",
        trekkingTime: "4 hours",
        zone: "High altitude desert",
        altitudeGained: "100 m / 330 ft",
        optional: true,
        text: "The first half of the day described above: out of the Barranco Valley via the Barranco Wall, along the Kibo South Circuit and down into the Karanga valley, camping at 4,000 metres. Splitting the day here gives you an extra night of acclimatisation before the summit push.",
      },
      {
        day: "Day 6 (8-day option)",
        title: "Karanga Valley to Barafu Camp",
        trekkingTime: "3 hours",
        zone: "High altitude desert",
        altitudeGained: "600 m / 1,970 ft",
        optional: true,
        text: "Although Barafu camp is visible from early on in the trek, as one nears the ridge upon which it is located it disappears from view. You are walking at high altitude over slate-type scree with interesting views of the final ascent route, and as one nears Barafu camp on the opposite side of the valley there are terrific views of the ridge known as The Red Wall.",
      },
      {
        day: "Day 6/7",
        title: "Barafu Camp to the summit, then down to Millennium or Mweka Camp",
        trekkingTime: "16 hours",
        zone: "Arctic zone",
        altitudeGained: "1,300 m / 4,265 ft",
        text: "Climbers are woken at about 11pm. After dressing in all their warm clothing they have a hot drink and set off at midnight. The first part of the ascent is on a rocky ridge, which then turns into scree; the surface is loose and can be hard going, and on its steepest sections the path zig-zags. It takes an average of seven hours to reach Stella Point on the crater rim at 5,750 metres. On a fine morning the views of the sun rising from behind Mawenzi are spectacular. From Stella Point the path goes around the crater rim for a further hour to the summit at Uhuru Peak, 5,895 metres. The descent back to Barafu Camp can take a further three or four hours. After a rest and a meal the descent continues to Mweka Camp at 3,100 metres, a further trek of around four hours. If climbers are very tired, or if it is late, camp can be made at Millennium Camp at 3,800 metres. This simply increases the length of the following walking day by around an hour.",
      },
      {
        day: "Day 7/8",
        title: "Mweka Camp to Mweka Gate",
        trekkingTime: "4 hours",
        zone: "Rainforest",
        text: "The path descends for around three hours through the forest to Mweka Gate. Vehicles will be waiting to transport climbers and crew back to the hotel.",
      },
    ],
  },

  {
    slug: "machame",
    name: "Machame Route",
    nickname: "The Whiskey Route, scenic and demanding",
    length: "6 or 7 days",
    minDays: 6,
    type: "Camping",
    difficulty: "Demanding",
    successProfile: "Very high on the 7-day variant",
    summary:
      "The most popular camping route on Kilimanjaro, and with good reason: it is the most scenically varied of all the trails, with a strong walk-high sleep-low profile. Steeper and harder than Marangu, which is where the Whiskey nickname comes from.",
    image: "/images/machame-hut-camps.jpg",
    gallery: [
      "/images/machame-hut-camps.jpg",
      "/images/shira-camp.jpg",
      "/images/kilimanjaro-porters-sunrise.jpg",
      "/images/uhuru-peak-sign.jpg",
    ],
    bestFor: [
      "Fit trekkers who want the best scenery on the mountain",
      "Climbers happy to camp rather than use huts",
      "Anyone who can commit to the seven-day variant",
    ],
    highlights: [
      "The most varied scenery of any Kilimanjaro route",
      "Barranco Wall, the mountain's most memorable scramble",
      "Excellent walk-high, sleep-low acclimatisation via Lava Tower",
      "Views of Kibo's southern glaciers along the South Circuit",
    ],
    featured: true,
    stages: [
      {
        day: "Day 1",
        title: "Machame Gate to Machame Camp",
        trekkingTime: "6 hours",
        zone: "Rainforest",
        altitudeGained: "1,200 m / 3,940 ft",
        text: "Vehicles take climbers from Marangu to Machame Gate, a drive of around two to three hours. The gate is at 1,800 metres at the entrance to the forest. From here a five to six hour walk gradually ascends through lush forest to a ridge between two streams, and then onwards to the camp which is just clear of the forest at 3,000 metres.",
      },
      {
        day: "Day 2",
        title: "Machame Camp to Shira Camp",
        trekkingTime: "5 hours",
        zone: "Alpine moorland",
        altitudeGained: "800 m / 2,625 ft",
        text: "The trail ascends a steep ridge from Machame camp through moorland to about 3,600 metres, heading straight towards the peak. Then, after about four hours, the path turns left, crosses a number of streams and ascends more gradually to Shira camp at 3,840 metres on the Shira plateau to the west of Kibo. Total time is about five to six hours.",
      },
      {
        day: "Day 3",
        title: "Shira Camp to Barranco Camp",
        trekkingTime: "7 hours",
        zone: "High altitude desert",
        altitudeGained: "100 m / 330 ft",
        text: "The path continues through high altitude desert directly up the ridge towards Kibo. After about four hours Lava Tower is reached at 4,500 metres. Climbers are now directly at the foot of the Great Western Breach of Kibo, the scene of a massive avalanche in pre-historic days which formed the Umbwe Valley. The path now forks to the right and descends into the Umbwe Valley, also called the Barranco Valley, and the night is spent at Barranco camp on the valley floor at 3,985 metres. This is an interesting day, since climbers ascend to 4,500 metres at lunchtime but then descend to a camp only slightly higher than where they were in the morning.",
      },
      {
        day: "Day 4",
        title: "Barranco Camp to Barafu Camp",
        trekkingTime: "8 hours",
        zone: "High altitude desert",
        altitudeGained: "700 m / 2,300 ft",
        text: "The path climbs out of the Barranco Valley via the Barranco Wall, a steep one to two hour climb ascending about 300 metres. The path then follows the gently undulating Kibo South Circuit, with wonderful views of Kibo's southern glaciers if the weather is clear. After about three hours the Karanga valley is reached. There is a short but steep descent into the valley, which has a small stream running through it, then a short climb up the eastern valley wall. At the top of the wall, at 4,000 metres, is the Karanga Valley camp. Lunch is usually taken here, and then the path climbs for about three hours to Barafu camp at 4,600 metres.",
        note: "The optional 7-day climb is achieved by splitting this day into two. See below.",
      },
      {
        day: "Day 4 (7-day option)",
        title: "Barranco Camp to Karanga Valley",
        trekkingTime: "4 hours",
        zone: "High altitude desert",
        altitudeGained: "100 m / 330 ft",
        optional: true,
        text: "The first half of the day described above, finishing at the Karanga Valley camp at 4,000 metres. The extra night here materially improves acclimatisation before the summit attempt.",
      },
      {
        day: "Day 5 (7-day option)",
        title: "Karanga Valley to Barafu Camp",
        trekkingTime: "3 hours",
        zone: "High altitude desert",
        altitudeGained: "600 m / 1,970 ft",
        optional: true,
        text: "Although Barafu camp is visible from early on in the trek, as one nears the ridge upon which it is located it disappears from view. You are walking at high altitude over slate-type scree with interesting views of the final ascent route, and as one nears Barafu camp on the opposite side of the valley there are terrific views of the ridge known as The Red Wall.",
      },
      {
        day: "Day 5/6",
        title: "Barafu Camp to the summit, then down to Millennium or Mweka Camp",
        trekkingTime: "16 hours",
        zone: "Arctic zone",
        altitudeGained: "1,300 m / 4,265 ft",
        text: "Climbers are woken at about 11pm. After dressing in all their warm clothing they have a hot drink and set off at midnight. The first part of the ascent is on a rocky ridge, which then turns into scree; the surface is loose and can be hard going, and on its steepest sections the path zig-zags. It takes an average of seven hours to reach Stella Point on the crater rim at 5,750 metres. On a fine morning the views of the sun rising from behind Mawenzi are spectacular. From Stella Point the path goes around the crater rim for a further hour to the summit at Uhuru Peak, 5,895 metres. The descent back to Barafu Camp can take a further three or four hours. After a rest and a meal the descent continues to Mweka Camp at 3,100 metres, a further trek of around four hours. If climbers are very tired, or if it is late, camp can be made at Millennium Camp at 3,800 metres. This simply increases the length of the following walking day by around an hour.",
      },
      {
        day: "Day 6/7",
        title: "Mweka Camp to Mweka Gate",
        trekkingTime: "4 hours",
        zone: "Rainforest",
        text: "The path descends for around three hours through the forest to Mweka Gate. Vehicles will be waiting to transport climbers and crew back to the hotel.",
      },
    ],
  },

  {
    slug: "marangu",
    name: "Marangu Route",
    nickname: "The Coca-Cola Route, the only hut route",
    length: "5 or 6 days",
    minDays: 5,
    type: "Huts",
    difficulty: "Moderate",
    successProfile: "Good on the 6-day variant, lower on 5 days",
    summary:
      "The oldest and best-established route, and the only one where you sleep in huts rather than tents. Gentler gradients throughout, and the same path is used for ascent and descent.",
    image: "/images/marangu-gate.jpg",
    gallery: [
      "/images/marangu-gate.jpg",
      "/images/horombo-huts.jpg",
      "/images/marangu-route-signboard.jpg",
      "/images/marangu.jpg",
    ],
    bestFor: [
      "Climbers who prefer a bed and a dining hall to a tent",
      "Trekkers on a shorter schedule",
      "Anyone climbing in the wetter months",
    ],
    highlights: [
      "Dormitory huts with beds, mattresses and communal dining",
      "The gentlest gradients on the mountain",
      "Maundi Crater and superb views of Mawenzi",
      "Optional acclimatisation day at Horombo Hut",
    ],
    featured: true,
    stages: [
      {
        day: "Day 1",
        title: "Marangu Gate to Mandara Hut",
        trekkingTime: "4 hours",
        zone: "Rainforest",
        altitudeGained: "1,000 m / 3,280 ft",
        text: "Climbers are taken to Marangu Gate, six kilometres from the hotel. The gate is at an altitude of about 1,600 metres at the entrance to the rainforest. The trail climbs through lush forest to Mandara Hut at 2,700 metres, around four hours at a gentle pace. Mandara Hut is close to the edge of the forest and within a short walk of Maundi Crater, a small parasitic volcanic cone just above the forest. Climbers often visit Maundi in the afternoon after arriving. In clear weather the views of Mawenzi, the lower of Kilimanjaro's two main peaks, are breathtaking.",
      },
      {
        day: "Day 2",
        title: "Mandara Hut to Horombo Hut",
        trekkingTime: "7 hours",
        zone: "Alpine moorland",
        altitudeGained: "1,000 m / 3,280 ft",
        text: "The first half hour or so continues through the rainforest, after which the trail emerges into alpine moorland for the roughly seven hour walk to Horombo at 3,700 metres. On a clear day there are splendid views of both Kibo and Mawenzi and of the plains stretching away below the mountain. The vegetation is spectacular, with different types of heather, everlasting flowers, red-hot pokers, protea, lobelia and giant groundsel.",
        note: "The optional 6-day climb is achieved by spending an extra day at Horombo Hut.",
      },
      {
        day: "Day 3 (6-day option)",
        title: "Horombo Hut to the saddle and back",
        trekkingTime: "5 hours",
        zone: "High altitude desert",
        optional: true,
        text: "Some climbers choose to spend an extra day at Horombo hut on the ascent. The morning is usually spent walking up the upper route towards the saddle between the peaks of Kibo and Mawenzi; in the afternoon climbers relax around the hut. This day can be helpful both for people finding the walk physically challenging and for those who want time to take in their surroundings without the pressure of moving on.",
      },
      {
        day: "Day 3/4",
        title: "Horombo Hut to Kibo Hut",
        trekkingTime: "7 hours",
        zone: "High altitude desert",
        altitudeGained: "1,000 m / 3,280 ft",
        text: "There are two paths from Horombo Hut to Kibo Hut. The upper route is the older path, heading quite steeply uphill from Horombo to the foot of Mawenzi, a climb of about three hours involving 600 metres of altitude gain. This path then descends to the saddle, the high altitude desert between Kibo and Mawenzi, and crosses it to Kibo Hut. The saddle slopes gently uphill until about an hour before Kibo Hut, where it starts to climb quite steeply to the hut at around 4,700 metres. The lower route heads more directly towards Kibo Hut from Horombo; it is a little shorter but not as physically attractive. Climbers often choose the upper route for the ascent and the lower route for the descent. This day's trek can take from six to eight hours.",
      },
      {
        day: "Day 4/5",
        title: "Kibo Hut to the summit, then down to Horombo Hut",
        trekkingTime: "15 hours",
        zone: "Arctic zone",
        altitudeGained: "1,200 m / 3,940 ft",
        text: "Climbers are woken at about 11pm. After dressing in all their warm clothing they have a hot drink and set off at midnight. The first part of the ascent to the Hans Meyer cave is quite indirect, going around large rock outcrops, and is not as steep as the latter part; the surface is loose and can be hard going. After the cave the scree slope becomes extremely steep and you climb in a zig-zag fashion. It takes an average of six hours to reach Gillman's Point on the crater rim at 5,700 metres. On a fine morning the views of the sun rising from behind Mawenzi are spectacular. From Gillman's Point the path goes around the crater rim for a further one and a half to two hours to the summit at Uhuru Peak, 5,895 metres. The descent back to Kibo Hut can take a further three or four hours. After a rest and a meal the descent continues to Horombo Hut via the lower route, a further trek of around three hours.",
      },
      {
        day: "Day 5/6",
        title: "Horombo Hut to Marangu Gate",
        trekkingTime: "6 hours",
        zone: "Rainforest",
        text: "The descent from Horombo to Mandara Hut takes around three hours, and the final part of the descent through the forest to Marangu Gate takes another two. At the gate vehicles will be waiting to take you and your crew back to the hotel.",
      },
    ],
  },

  {
    slug: "rongai-6-7-day",
    name: "Rongai Route",
    nickname: "The northern approach: quiet, dry and gradual",
    length: "6 or 7 days",
    minDays: 6,
    type: "Camping",
    difficulty: "Moderate to demanding",
    successProfile: "Strong, especially on the 7-day variant",
    summary:
      "The only route that approaches Kilimanjaro from the north, close to the Kenyan border. Drier than the southern trails, far quieter, and with a gentle gradual profile, plus a night at Mawenzi Tarn, one of the finest campsites on the mountain.",
    image: "/images/uhuru-peak-rongai.jpg",
    gallery: [
      "/images/uhuru-peak-rongai.jpg",
      "/images/shira-1-camp.jpg",
      "/images/kilimanjaro-sunset-hiker.jpg",
      "/images/horombo-huts.jpg",
    ],
    bestFor: [
      "Climbing in the wetter months, since the north side is drier",
      "Trekkers who want solitude on the ascent",
      "Anyone who prefers a gradual, steady gradient",
    ],
    highlights: [
      "The quietest ascent route on Kilimanjaro",
      "Camp at Mawenzi Tarn beneath Mawenzi's jagged spires",
      "Views east down the Small Barranco and west across the Saddle",
      "Descends by the Marangu route, so you see two sides of the mountain",
    ],
    featured: true,
    stages: [
      {
        day: "Day 1",
        title: "Nalemuru Gate to Simba Camp",
        trekkingTime: "4 hours",
        zone: "Rainforest",
        altitudeGained: "600 m / 1,970 ft",
        text: "Vehicles take climbers to the gate at 2,000 metres at the entrance to the forest on the north-eastern side of the mountain, a journey of a little over an hour from Marangu. From here it is a three to four hour walk, gradually ascending through the forest, to the camp which is just clear of the forest at 2,600 metres.",
      },
      {
        day: "Day 2",
        title: "Simba Camp to Kikelewa Camp",
        trekkingTime: "8 hours",
        zone: "Alpine moorland",
        altitudeGained: "1,100 m / 3,600 ft",
        text: "The path ascends on a good trail through alpine moorland, similar to that found on the Marangu route, to Second Cave at 3,500 metres. After a lunch stop the path forks left towards Mawenzi. After another three hours on a rocky path, Kikelewa Cave is reached at 3,690 metres. Total time is about six to seven hours. This is quite a long day, although most of the altitude gain is achieved in the first half.",
      },
      {
        day: "Day 3",
        title: "Kikelewa Camp to Mawenzi Tarn",
        trekkingTime: "4 hours",
        zone: "High altitude desert",
        altitudeGained: "700 m / 2,300 ft",
        text: "The path climbs up a steep ridge directly towards Mawenzi. At the top of the ridge the path turns left and traverses across rocky landscape, then descends into the Tarn Valley where camp is made at 4,320 metres. The distance covered is only about five kilometres but this usually takes three to four hours because of the steepness and altitude. After lunch at Mawenzi Tarn, climbers can trek up into the north corrie of Mawenzi to admire the mountain and get views eastwards down the Small Barranco (the second largest valley on Kilimanjaro) or westwards across the Saddle towards Kibo.",
        note: "The optional 7-day climb is achieved by spending a rest day at Mawenzi Tarn camp.",
      },
      {
        day: "Day 4/5",
        title: "Mawenzi Tarn to Kibo Hut",
        trekkingTime: "5 hours",
        zone: "High altitude desert",
        altitudeGained: "400 m / 1,315 ft",
        text: "Climbers retrace their path of the previous day for a short distance, then descend to the Saddle between Mawenzi and Kibo. There follows a six kilometre walk across the gradually ascending high altitude desert to Kibo Hut. Camp is made close to the hut at 4,700 metres. Total time is about five to six hours.",
      },
      {
        day: "Day 5/6",
        title: "Kibo Hut to the summit, then down to Horombo Hut",
        trekkingTime: "15 hours",
        zone: "Arctic zone",
        altitudeGained: "1,000 m / 3,280 ft",
        text: "Climbers are woken at about 11pm. After dressing in all their warm clothing they have a hot drink and set off at midnight. The first part of the ascent to the Hans Meyer cave is quite indirect, going around large rock outcrops, and is not as steep as the latter part; the surface is loose and can be hard going. After the cave the scree slope becomes extremely steep and you climb in a zig-zag fashion. It takes an average of six hours to reach Gillman's Point on the crater rim at 5,700 metres. On a fine morning the views of the sun rising from behind Mawenzi are spectacular. From Gillman's Point the path goes around the crater rim for a further one and a half to two hours to the summit at Uhuru Peak, 5,895 metres. The descent back to Kibo Hut can take a further three or four hours. After a rest and a meal the descent continues to Horombo Hut via the lower route, a further trek of around three hours.",
      },
      {
        day: "Day 6/7",
        title: "Horombo Hut to Marangu Gate",
        trekkingTime: "6 hours",
        zone: "Rainforest",
        text: "The descent from Horombo to Mandara Hut takes around three hours, and the final part of the descent through the forest to Marangu Gate takes another two. At the gate vehicles will be waiting to take you and your crew back to the hotel.",
      },
    ],
  },

  {
    slug: "rongai-5-day",
    name: "Rongai Route (5 Day)",
    nickname: "The only five-day camping climb permitted",
    length: "5 days",
    minDays: 5,
    type: "Camping",
    difficulty: "Demanding",
    successProfile: "Lower, as the short schedule leaves little acclimatisation margin",
    summary:
      "The shortest camping ascent on Kilimanjaro, and the only one the park authorities permit. It goes directly via Third Cave rather than detouring to Mawenzi Tarn. Demanding, because there is very little time to acclimatise.",
    image: "/images/kilimanjaro-day-hike.jpg",
    gallery: [
      "/images/kilimanjaro-day-hike.jpg",
      "/images/uhuru-peak-rongai.jpg",
      "/images/kilimanjaro-porters-sunrise.jpg",
      "/images/uhuru-peak.webp",
    ],
    bestFor: [
      "Experienced trekkers with proven high-altitude tolerance",
      "Climbers on a tight schedule who understand the trade-off",
    ],
    highlights: [
      "The only five-day camping climb permitted on Kilimanjaro",
      "Quiet northern approach through Simba Camp and Third Cave",
      "Direct line across the Saddle to Kibo Hut",
      "Descends by the Marangu route",
    ],
    stages: [
      {
        day: "Day 1",
        title: "Nalemuru Gate to Simba Camp",
        trekkingTime: "4 hours",
        zone: "Rainforest",
        altitudeGained: "600 m / 1,970 ft",
        text: "Vehicles take climbers to the gate at 2,000 metres at the entrance to the forest on the north-eastern side of the mountain, a journey of a little over an hour from Marangu. From here it is a three to four hour walk, gradually ascending through the forest, to the camp which is just clear of the forest at 2,600 metres.",
      },
      {
        day: "Day 2",
        title: "Simba Camp to Third Cave",
        trekkingTime: "8 hours",
        zone: "Alpine moorland",
        altitudeGained: "1,100 m / 3,610 ft",
        text: "The path ascends on a good trail through alpine moorland, similar to that found on the Marangu route, to Second Cave at 3,500 metres where lunch is taken. The path then continues directly towards the peak of Kibo for a further two hours, and camp is made at Third Cave, 3,700 metres.",
      },
      {
        day: "Day 3",
        title: "Third Cave to Kibo Hut",
        trekkingTime: "5 hours",
        zone: "High altitude desert",
        altitudeGained: "1,000 m / 3,280 ft",
        text: "After breakfast, climbers ascend to the moonscape of the Saddle, the high altitude desert lying between the peaks of Kibo and Mawenzi. They then trek across the Saddle to Kibo, ascending the foothills of Kibo to make camp close to Kibo Hut at 4,700 metres. The trekking day is around five to six hours long.",
      },
      {
        day: "Day 4/5",
        title: "Kibo Hut to the summit, then down to Horombo Hut",
        trekkingTime: "15 hours",
        zone: "Arctic zone",
        altitudeGained: "1,000 m / 3,280 ft",
        text: "Climbers are woken at about 11pm. After dressing in all their warm clothing they have a hot drink and set off at midnight. The first part of the ascent to the Hans Meyer cave is quite indirect, going around large rock outcrops, and is not as steep as the latter part; the surface is loose and can be hard going. After the cave the scree slope becomes extremely steep and you climb in a zig-zag fashion. It takes an average of six hours to reach Gillman's Point on the crater rim at 5,700 metres. On a fine morning the views of the sun rising from behind Mawenzi are spectacular. From Gillman's Point the path goes around the crater rim for a further one and a half to two hours to the summit at Uhuru Peak, 5,895 metres. The descent back to Kibo Hut can take a further three or four hours. After a rest and a meal the descent continues to Horombo Hut via the lower route, a further trek of around three hours.",
      },
      {
        day: "Day 5/6",
        title: "Horombo Hut to Marangu Gate",
        trekkingTime: "6 hours",
        zone: "Rainforest",
        text: "The descent from Horombo to Mandara Hut takes around three hours, and the final part of the descent through the forest to Marangu Gate takes another two. At the gate vehicles will be waiting to take you and your crew back to the hotel.",
      },
    ],
  },

  {
    slug: "umbwe",
    name: "Umbwe Route",
    nickname: "The steepest, hardest and least travelled",
    length: "6 days",
    minDays: 6,
    type: "Camping",
    difficulty: "Very demanding",
    successProfile: "For experienced, well-acclimatised trekkers only",
    summary:
      "The shortest and steepest way up Kilimanjaro. Spectacular, direct and very hard, a relentless ascent up a forested ridge into the Umbwe Valley. We recommend it only to strong, experienced mountain walkers.",
    image: "/images/umbwe-route.jpg",
    gallery: [
      "/images/umbwe-route.jpg",
      "/images/kilimanjaro-aerial-crater.jpg",
      "/images/kilimanjaro-sunset-hiker.jpg",
      "/images/uhuru-peak-sign.jpg",
    ],
    bestFor: [
      "Experienced, confident mountain trekkers",
      "Climbers who have already been to high altitude",
      "Anyone wanting near-total solitude on the ascent",
    ],
    highlights: [
      "The steepest and most direct ascent on the mountain",
      "Stunning views down the Umbwe Valley, the largest on Kibo's flanks",
      "Almost no other trekkers on the first two days",
      "Joins the South Circuit for the summit push",
    ],
    stages: [
      {
        day: "Day 1",
        title: "Umbwe Gate to Forest Camp",
        trekkingTime: "6 hours",
        zone: "Rainforest",
        altitudeGained: "600 m / 1,970 ft",
        text: "Vehicles take climbers from Marangu to Umbwe Gate, a drive of around two to three hours. The gate is at 1,800 metres at the entrance to the forest. From here it is a five to six hour walk, ascending steeply through the lush forest to a clearing where camp is made. Although water is sometimes found at this camp it is frequently not of good quality, so water is carried up from the entrance gate. Forest camp is at 2,400 metres.",
      },
      {
        day: "Day 2",
        title: "Forest Camp to Barranco Camp",
        trekkingTime: "7 hours",
        zone: "Alpine moorland",
        altitudeGained: "1,300 m / 4,265 ft",
        text: "The trail ascends steeply up the side of the Umbwe Valley. When it emerges from the forest there are stunning views both of the peak of Kibo and down into the depths of the Umbwe Valley, the largest valley on the slopes of Kibo. The path continues up the western flank of the valley to Barranco Camp at 3,950 metres. This is a steep and tiring day, and can take six to seven hours.",
      },
      {
        day: "Day 3",
        title: "Barranco Camp to Karanga Valley",
        trekkingTime: "4 hours",
        zone: "Alpine moorland",
        altitudeGained: "100 m / 330 ft",
        text: "The path climbs out of the Barranco Valley via the Barranco Wall, a steep one to two hour climb ascending about 300 metres. The path then follows the gently undulating Kibo South Circuit, with wonderful views of Kibo's southern glaciers if the weather is clear. After about three hours the Karanga valley is reached. There is a short but steep descent into the valley, which has a small stream running through it, then a short climb up the eastern valley wall. At the top of the wall, at 4,000 metres, is the Karanga Valley camp.",
      },
      {
        day: "Day 4",
        title: "Karanga Valley to Barafu Camp",
        trekkingTime: "3 hours",
        zone: "High altitude desert",
        altitudeGained: "600 m / 1,970 ft",
        text: "As this is a short day, climbers often do not set off until mid-morning. The path climbs for about three hours to Barafu camp at 4,600 metres. Although Barafu camp is visible from early on in the trek, as one nears the ridge upon which it is located it disappears from view. You are walking at high altitude over slate-type scree with interesting views of the final ascent route, and as one nears Barafu camp on the opposite side of the valley there are terrific views of the ridge known as The Red Wall.",
      },
      {
        day: "Day 5",
        title: "Barafu Camp to the summit, then down to Millennium or Mweka Camp",
        trekkingTime: "16 hours",
        zone: "Arctic zone",
        altitudeGained: "1,300 m / 4,265 ft",
        text: "Climbers are woken at about 11pm. After dressing in all their warm clothing they have a hot drink and set off at midnight. The first part of the ascent is on a rocky ridge, which then turns into scree; the surface is loose and can be hard going, and on its steepest sections the path zig-zags. It takes an average of seven hours to reach Stella Point on the crater rim at 5,750 metres. On a fine morning the views of the sun rising from behind Mawenzi are spectacular. From Stella Point the path goes around the crater rim for a further hour to the summit at Uhuru Peak, 5,895 metres. The descent back to Barafu Camp can take a further three or four hours. After a rest and a meal the descent continues to Mweka Camp at 3,100 metres, a further trek of around four hours. If climbers are very tired, or if it is late, camp can be made at Millennium Camp at 3,800 metres. This simply increases the length of the following walking day by around an hour.",
      },
      {
        day: "Day 6",
        title: "Mweka Camp to Mweka Gate",
        trekkingTime: "4 hours",
        zone: "Rainforest",
        text: "The path descends for around three hours through the forest to Mweka Gate. Vehicles will be waiting to transport climbers and crew back to the hotel.",
      },
    ],
  },
];

export const getRoute = (slug: string) => routes.find((r) => r.slug === slug);
