/* ═══════════════════════════════════════════════════════════════════
   VisorUp — site.js
   SPA Router & Page Renderer
   Motorcycle Adventures Across Britain
   ═══════════════════════════════════════════════════════════════════ */

// ── Embedded Data ────────────────────────────────────────────────

const DESTINATIONS = [
  {
    slug: "isle-of-skye",
    name: "Isle of Skye",
    center: [57.35, -6.30],
    waypoints: [[57.28,-5.74],[57.24,-5.92],[57.15,-5.92],[57.29,-6.17],[57.41,-6.20],[57.51,-6.18],[57.64,-6.26],[57.59,-6.21],[57.58,-6.37],[57.45,-6.59],[57.30,-6.36],[57.29,-6.17]],
    tagline: "Otherworldly landscapes and Britain's most dramatic roads",
    region: "Scotland",
    image: "public/images/destinations/isle-of-skye.jpg",
    bestTime: "May to September",
    overview: "Skye is the crown jewel of Scottish motorcycling. The Trotternish Peninsula alone offers more jaw-dropping riding than most countries — from the alien pinnacles of the Quiraing to the towering Old Man of Storr, every corner reveals something extraordinary. The roads are narrow, winding, and utterly addictive. Single-track sections with passing places demand patience and respect, but the reward is some of the most dramatic scenery you'll ever ride through. Portree, the island's colourful capital, makes a good base with fuel, food, and accommodation. The Cuillin mountain range dominates the south of the island and provides a constantly changing backdrop that shifts from menacing to magical depending on the light.",
    topRoads: ["Quiraing Road (5-star)", "Trotternish Loop", "Elgol Road", "A87 Skye Bridge approach"],
    highlights: ["Old Man of Storr", "Fairy Pools", "Talisker Distillery", "Neist Point Lighthouse", "Dunvegan Castle", "Kilt Rock & Mealt Falls"],
    tips: "Fuel up in Portree — it's the only reliable fuel on the island. Single-track roads are everywhere; use passing places properly. Midges are brutal June–September, bring Smidge repellent and a head net. Book CalMac ferries early in summer — bike spaces fill fast."
  },
  {
    slug: "glencoe",
    name: "Glencoe",
    center: [56.68, -5.10],
    waypoints: [[56.43,-4.71],[56.52,-4.75],[56.58,-4.87],[56.65,-4.97],[56.67,-5.03],[56.68,-5.10],[56.63,-5.05],[56.68,-5.19],[56.69,-5.06],[56.68,-5.10]],
    tagline: "Scotland's most dramatic valley and the gateway to the Highlands",
    region: "Scotland",
    image: "public/images/destinations/glencoe.jpg",
    bestTime: "April to October",
    overview: "Glencoe is where Scotland gets properly wild. The A82 sweeps across the desolate emptiness of Rannoch Moor before plunging into the valley between the towering Three Sisters and the knife-edge ridge of Aonach Eagach. The descent into the glen is one of motorcycling's great moments — the sheer scale of the mountains on either side makes you feel wonderfully insignificant. Glen Etive, the single-track road made famous by the Skyfall film, branches off into 12 miles of remote Highland perfection. Red deer graze beside the road, golden eagles soar overhead, and the history of the 1692 massacre adds a haunting weight to the landscape.",
    topRoads: ["A82 Rannoch Moor to Glencoe (5-star)", "Glen Etive single-track", "A82 through the glen"],
    highlights: ["Three Sisters viewpoint", "Glencoe Village & Folk Museum", "Glen Etive (Skyfall road)", "Rannoch Moor", "Ballachulish Bridge"],
    tips: "The A82 carries heavy tourist traffic in summer, including slow campervans. Be patient with overtaking — blind crests are frequent. Fill up at Tyndrum, the last fuel before Glencoe. Midges at camp are ferocious in summer — repellent is not optional."
  },
  {
    slug: "nc500",
    name: "North Coast 500",
    center: [57.80, -4.80],
    waypoints: [[57.48,-4.22],[57.60,-4.43],[57.54,-5.51],[57.43,-5.81],[57.51,-5.65],[57.73,-5.69],[57.90,-5.16],[58.15,-5.25],[58.25,-5.02],[58.40,-4.75],[58.48,-4.42],[58.59,-3.53],[58.64,-3.07],[58.12,-3.65],[57.88,-4.03],[57.48,-4.22]],
    tagline: "Scotland's answer to Route 66 — 516 miles of wild Highland coastline",
    region: "Scotland",
    image: "public/images/destinations/nc500.jpg",
    bestTime: "May to September",
    overview: "The NC500 is a 516-mile loop starting and ending in Inverness that takes in the most spectacular coastline in Britain. From the towering mountains of Torridon to the white-sand beaches of the north coast, from the Bealach na Ba — Britain's highest road pass — to the eerie ruins of Ardvreck Castle on Loch Assynt, every day delivers something unforgettable. The west coast is wild, rugged, and deeply remote, while the east coast offers fairy-tale castles and dolphin-watching. Many riders consider this the greatest motorcycle route in Europe, and it's hard to argue. Allow at least five days to do it justice.",
    topRoads: ["Bealach na Ba (5-star)", "A896 Torridon coast road", "A838 north coast", "A894 Kylesku road"],
    highlights: ["Bealach na Ba pass", "Applecross Bay", "Smoo Cave", "Dunnet Head (true most northerly point)", "Dunrobin Castle", "Torridon mountains"],
    tips: "Fuel is scarce on the west coast — fill up at every opportunity. The route is very popular in summer; campervans can slow progress. Clockwise or anti-clockwise is debated, but anti-clockwise keeps you on the sea side. Wind and rain can appear from nowhere. The Bealach na Ba has a warning sign for good reason."
  },
  {
    slug: "lake-district",
    name: "Lake District",
    center: [54.45, -3.05],
    waypoints: [[54.60,-3.14],[54.51,-3.20],[54.54,-3.28],[54.57,-3.32],[54.66,-3.36],[54.67,-3.22],[54.60,-3.14],[54.43,-2.96],[54.45,-2.92],[54.38,-2.91],[54.37,-3.07],[54.42,-3.11],[54.40,-3.20],[54.38,-3.25],[54.45,-3.28],[54.60,-3.14]],
    tagline: "England's steepest passes and most beautiful lakes in one compact package",
    region: "England",
    image: "public/images/destinations/lake-district.jpg",
    bestTime: "April to October",
    overview: "The Lake District packs an extraordinary amount of dramatic riding into a compact area. Hardknott Pass — at 33% gradient with hairpin bends — is the steepest paved road in England and a genuine challenge on a loaded sportbike. Combined with its sister pass Wrynose, it makes for one of the most intense short rides in Britain. Kirkstone Pass offers a more flowing experience with the famous Struggle climb from Ambleside, while the road along Ullswater to Aira Force waterfall is simply beautiful. The lakes themselves provide a constantly changing backdrop of reflections, and the ancient fell peaks create a landscape that inspired Wordsworth, Beatrix Potter, and countless bikers.",
    topRoads: ["Hardknott Pass (5-star)", "Wrynose Pass", "Kirkstone Pass (The Struggle)", "A592 along Ullswater"],
    highlights: ["Hardknott Pass", "Aira Force waterfall", "Kirkstone Pass Inn", "Great Langdale valley", "Stock Ghyll Force", "Windermere"],
    tips: "Hardknott is no joke on a sportbike — first gear, careful clutch control. Tourist traffic can block the hairpins in summer; go early. There's a section of M6 motorway to reach the Lakes that's unavoidable. Herdwick sheep own the roads and will not move for anyone."
  },
  {
    slug: "yorkshire-dales",
    name: "Yorkshire Dales",
    center: [54.20, -2.15],
    waypoints: [[53.96,-2.02],[54.07,-1.99],[54.17,-2.01],[54.36,-2.18],[54.31,-2.20],[54.21,-2.37],[54.15,-2.46],[54.07,-2.28],[54.10,-2.15],[53.96,-2.02]],
    tagline: "Rolling green valleys, stone walls, and the magnificent Ribblehead Viaduct",
    region: "England",
    image: "public/images/destinations/yorkshire-dales.jpg",
    bestTime: "April to October",
    overview: "The Yorkshire Dales are quintessentially English — dry stone walls running across rolling green fells, ancient market towns, and some surprisingly good biking roads. The Buttertubs Pass between Hawes and Thwaite is a classic motorcycle route with fast flowing bends across open moorland, while the road from Ribblehead over to Ingleton offers spectacular views of the famous 24-arch Victorian viaduct. Fleet Moss is one of England's highest and steepest roads. The Dales make an excellent long weekend trip or a worthy stop en route to the Lakes or Scotland.",
    topRoads: ["Buttertubs Pass", "Fleet Moss", "B6255 past Ribblehead Viaduct", "A684 Hawes to Sedbergh"],
    highlights: ["Ribblehead Viaduct", "Malham Cove", "Aysgarth Falls", "Buttertubs Pass", "Hawes Wensleydale Creamery"],
    tips: "Sheep are a constant hazard — they have right of way and zero road sense. Fuel up in market towns like Hawes, Leyburn, or Settle. The Buttertubs can be damp and exposed. Farm traffic and tractors are common on narrow lanes. Yorkshire tea stops are excellent."
  },
  {
    slug: "snowdonia",
    name: "Snowdonia",
    center: [53.05, -3.95],
    waypoints: [[53.09,-3.80],[53.10,-3.93],[53.07,-4.02],[53.12,-4.13],[53.14,-4.28],[53.01,-4.10],[52.91,-4.07],[52.86,-4.11],[52.74,-3.89],[52.91,-3.60],[53.09,-3.80]],
    tagline: "Wales' highest peaks and most thrilling mountain passes",
    region: "Wales",
    image: "public/images/destinations/snowdonia.jpg",
    bestTime: "May to September",
    overview: "Snowdonia National Park contains some of the finest motorcycling roads in Wales. The Llanberis Pass (A4086) cuts through a dramatic mountain corridor beneath the flanks of Snowdon, while the road over Pen-y-Pass connects to the Ogwen Valley with its waterfalls and towering cliffs. The A5 through the park is a flowing A-road with sweeping bends and mountain views, and quieter B-roads lead to hidden valleys and remote lakes. The Horseshoe Pass near Llangollen and the roads around Bala Lake add variety. Combined with the Brecon Beacons to the south, Wales offers a complete motorcycle touring experience.",
    topRoads: ["Llanberis Pass (A4086)", "A5 through Ogwen Valley", "A498 Beddgelert", "Horseshoe Pass"],
    highlights: ["Snowdon summit views", "Llanberis Pass", "Swallow Falls", "Beddgelert village", "Portmeirion", "Harlech Castle"],
    tips: "Snowdon area gets very busy on sunny weekends — car parks fill early. The Llanberis Pass can be slow behind tourist traffic. Fuel up in Betws-y-Coed or Caernarfon. Rain is frequent — waterproofs are essential. Watch for cyclists on mountain passes."
  },
  {
    slug: "brecon-beacons",
    name: "Brecon Beacons",
    center: [51.88, -3.45],
    waypoints: [[51.95,-3.40],[51.89,-3.47],[51.88,-3.44],[51.75,-3.38],[51.77,-3.57],[51.80,-3.80],[51.86,-3.73],[51.99,-3.80],[51.89,-3.72],[51.95,-3.40]],
    tagline: "Home of the legendary Black Mountain Pass and Wales' waterfall country",
    region: "Wales",
    image: "public/images/destinations/brecon-beacons.jpg",
    bestTime: "April to October",
    overview: "The Brecon Beacons (now Bannau Brycheiniog) are home to one of the UK's all-time great motorcycle roads: the A4069 Black Mountain Pass. This sweeping ribbon of tarmac climbs over the Black Mountain with long, flowing bends and panoramic views that have graced countless bike magazine covers. Below the mountains, Waterfall Country hides a string of spectacular falls including Sgwd yr Eira — a waterfall you can walk behind. The market town of Brecon makes an excellent base with good pubs, independent shops, and the canal for evening walks. The surrounding B-roads through the valleys are empty and addictive.",
    topRoads: ["A4069 Black Mountain Pass (5-star)", "A470 Storey Arms", "B4560 Gospel Pass", "A4059 through the valleys"],
    highlights: ["Black Mountain Pass", "Sgwd yr Eira waterfall", "Llyn y Fan Fach", "Brecon town", "Pen y Fan summit views"],
    tips: "The A4069 can be closed in winter or severe weather. Sheep on the road are a constant hazard in Wales. Fuel stations are sparse past Merthyr Tydfil — fill up before entering the valleys. The waterfall walks require waterproof boots."
  },
  {
    slug: "outer-hebrides",
    name: "Outer Hebrides",
    center: [57.80, -6.90],
    waypoints: [[57.90,-6.80],[57.88,-6.92],[57.82,-7.02],[57.77,-7.02],[57.73,-7.05],[57.60,-7.16],[57.45,-7.33],[57.25,-7.35],[57.07,-7.30],[57.90,-6.80]],
    tagline: "The edge of the world — remote islands of white sand and Atlantic wildness",
    region: "Islands",
    image: "public/images/destinations/outer-hebrides.jpg",
    bestTime: "May to August",
    overview: "The Outer Hebrides are as remote as British motorcycling gets. A chain of islands stretching 130 miles from Lewis in the north to Barra in the south, connected by causeways and short ferry hops. The riding is exposed and windswept, with single-track roads running through landscapes of extraordinary beauty — white shell-sand beaches, ancient standing stones, and vast empty moorland. Harris has some of the most stunning beaches in Europe, while Lewis holds the mysterious Callanish Standing Stones and the blackhouse villages of Arnol. The sense of isolation and remoteness is intoxicating.",
    topRoads: ["Golden Road (east Harris)", "A859 along Harris beaches", "West coast Lewis", "Sound of Harris causeway"],
    highlights: ["Callanish Standing Stones", "Luskentyre Beach", "Scarista Beach", "Arnol Blackhouse", "St Kilda views", "Barra airport beach runway"],
    tips: "Ferry from Uig (Skye) to Tarbert or Lochmaddy — book well ahead for bikes. Wind is constant and often severe. Fuel stations are scarce — fill up at every opportunity. Sunday closures are still observed on some islands. Midges can be apocalyptic in still weather."
  },
  {
    slug: "isle-of-man",
    name: "Isle of Man",
    center: [54.23, -4.55],
    waypoints: [[54.15,-4.48],[54.17,-4.47],[54.16,-4.48],[54.32,-4.38],[54.28,-4.44],[54.27,-4.46],[54.20,-4.42],[54.22,-4.69],[54.09,-4.77],[54.07,-4.65],[54.15,-4.48]],
    tagline: "The legendary TT course and no national speed limit on open roads",
    region: "Islands",
    image: "public/images/destinations/isle-of-man.jpg",
    bestTime: "May to September (TT fortnight late May/early June)",
    overview: "The Isle of Man is hallowed ground for motorcyclists. The 37.73-mile Mountain Course — used for the TT races since 1907 — is one of the most famous road circuits in the world, and you can ride every inch of it on public roads. The island has no national speed limit on many open roads (derestricted means exactly that), though this requires mature judgment. Beyond the TT course, the island offers beautiful coastal roads, the dramatic Snaefell Mountain Railway road, quiet glens, and medieval castles. During TT fortnight, the island becomes the motorcycle capital of the world.",
    topRoads: ["TT Mountain Course", "Marine Drive", "A18 coast road", "Snaefell Mountain Road"],
    highlights: ["TT Mountain Course", "Snaefell summit", "Peel Castle", "Calf of Man", "Laxey Wheel", "Port Erin Bay"],
    tips: "Derestricted roads do not mean unlimited skill. Ride within your limits — the TT course is demanding with blind crests and stone walls. Ferry from Heysham or Liverpool via Isle of Man Steam Packet — book bike spaces early for TT. The Mountain Road closes in bad weather."
  },
  {
    slug: "scottish-borders",
    name: "Scottish Borders",
    center: [55.55, -2.75],
    waypoints: [[55.95,-3.19],[55.38,-2.42],[55.48,-2.55],[55.60,-2.43],[55.60,-2.73],[55.58,-2.65],[55.65,-3.19],[55.95,-3.19]],
    tagline: "Rolling hills, ruined abbeys, and empty roads through Walter Scott country",
    region: "Scotland",
    image: "public/images/destinations/scottish-borders.jpg",
    bestTime: "April to October",
    overview: "The Scottish Borders are criminally underrated for motorcycling. The A68 from Carter Bar to Edinburgh is a fast, flowing road with long straights and sweeping bends through rolling hills. The smaller B-roads through the Tweed Valley are even better — empty, well-surfaced, and winding through beautiful countryside dotted with ruined abbeys and fortified tower houses. Scott's View, overlooking the Eildon Hills and the Tweed, is one of the finest viewpoints in Scotland. The region's four great abbeys — Melrose, Jedburgh, Dryburgh, and Kelso — are all worth a stop. Fewer tourists than the Highlands means more road to yourself.",
    topRoads: ["A68 Carter Bar to Edinburgh", "A7 through Hawick", "B6357 Langholm", "B6399 over Craik"],
    highlights: ["Scott's View", "Melrose Abbey", "Jedburgh Abbey", "Floors Castle", "Smailholm Tower", "Tweed Valley"],
    tips: "The A68 has occasional speed cameras — watch for them. Farm traffic and tractors are common on B-roads. Fuel up in the market towns. The Borders are excellent in autumn colours. The region is much quieter than the Highlands but equally beautiful."
  },
  {
    slug: "northumberland",
    name: "Northumberland",
    center: [55.20, -2.10],
    waypoints: [[54.97,-2.10],[55.01,-2.37],[54.97,-2.46],[54.76,-2.46],[54.81,-2.44],[54.97,-2.10],[55.41,-1.71],[55.61,-1.71],[55.67,-1.80],[54.97,-2.10]],
    tagline: "Hadrian's Wall, empty moorland roads, and England's dark sky country",
    region: "England",
    image: "public/images/destinations/northumberland.jpg",
    bestTime: "April to October",
    overview: "Northumberland is England's most sparsely populated county, and that translates directly into empty roads and spectacular riding. The A686 Hartside Pass is a 12-mile sweeping climb over the North Pennines to 1,904 feet — one of England's finest motorcycle roads. Hadrian's Wall runs through the county, and the military road (B6318) that follows it offers flowing bends with views across the wall and the crags. Kielder Forest is a designated Dark Sky Park, and the coast has dramatic castles at Bamburgh, Dunstanburgh, and Holy Island. The entire region has a wonderful sense of space and emptiness.",
    topRoads: ["A686 Hartside Pass (5-star)", "B6318 Military Road (Hadrian's Wall)", "A68 through Redesdale", "Coast road to Bamburgh"],
    highlights: ["Hadrian's Wall at Steel Rigg", "Bamburgh Castle", "Kielder Water & Forest", "Holy Island (Lindisfarne)", "Alnwick Castle", "Dunstanburgh Castle"],
    tips: "The A686 Hartside is stunning — save energy for it. Fuel up at Penrith or Hexham before heading into the hills. Holy Island is only accessible at low tide via a causeway — check tide times. Kielder is genuinely remote with no phone signal."
  },
  {
    slug: "jersey",
    name: "Jersey",
    center: [49.21, -2.13],
    waypoints: [[49.19,-2.11],[49.20,-2.01],[49.23,-2.02],[49.25,-2.13],[49.24,-2.20],[49.22,-2.25],[49.18,-2.25],[49.18,-2.19],[49.19,-2.11]],
    tagline: "Compact Channel Island with dramatic cliffs, hidden bays, and WWII history",
    region: "Islands",
    image: "public/images/destinations/jersey.jpg",
    bestTime: "May to September",
    overview: "Jersey is the largest Channel Island and packs a surprising amount of riding variety into its 45 square miles. The north coast road hugs dramatic granite cliffs with views across to France, while the south coast has sheltered sandy bays and the imposing Elizabeth Castle. The island's Green Lanes — a network of quiet rural roads with a 15mph speed limit — are perfect for gentle exploration through lush countryside. WWII bunkers and fortifications are scattered across the island, reminders of the German occupation. St Helier is a lively town with excellent seafood restaurants. The pace of life here is wonderfully relaxed.",
    topRoads: ["North coast cliff road", "Five Mile Road", "La Route du Nord", "West coast loop"],
    highlights: ["St Brelade's Bay", "La Corbière lighthouse", "Jersey War Tunnels", "Mont Orgueil Castle", "Elizabeth Castle", "Devil's Hole"],
    tips: "Speed limits are strictly enforced — 40mph maximum on main roads, 15mph in Green Lanes. Condor Ferries from Poole or Portsmouth, or Manche Iles Express from Guernsey. Fuel is cheaper than the UK. The island is small enough to ride every road in a day. French influence means excellent food."
  },
  {
    slug: "guernsey",
    name: "Guernsey",
    center: [49.46, -2.58],
    waypoints: [[49.46,-2.54],[49.48,-2.53],[49.49,-2.55],[49.48,-2.60],[49.47,-2.62],[49.43,-2.66],[49.44,-2.59],[49.45,-2.55],[49.46,-2.54]],
    tagline: "The starting line — cliff-top lanes, harbour charm, and a slower pace of island life",
    region: "Islands",
    image: "public/images/destinations/guernsey.jpg",
    bestTime: "May to September",
    overview: "Guernsey is where the VisorUp flagship route begins — and it's a destination worth exploring in its own right. The island's south coast cliffs are dramatic and rugged, with narrow lanes winding between granite farmhouses and hidden bays. St Peter Port, the capital, is one of the most attractive harbour towns in the British Isles, with a castle guarding the entrance and excellent waterfront restaurants. The Ruettes Tranquilles (quiet lanes) network encourages slow exploration, and the island's compact size means you can ride every road in a leisurely day. Victor Hugo lived here in exile and wrote Les Misérables — the views clearly inspired him.",
    topRoads: ["South coast cliff road", "Ruettes Tranquilles network", "West coast loop via Vazon Bay", "Pleinmont headland"],
    highlights: ["St Peter Port harbour", "Castle Cornet", "Little Chapel", "German Occupation Museum", "Sausmarez Manor", "Fermain Bay"],
    tips: "Maximum speed limit is 35mph, and most roads are much slower. Condor Ferries to Poole (~3hrs fast ferry) or Portsmouth (~7hrs). The island is only 10 miles by 5 miles — every road can be ridden in half a day. Excellent seafood at the harbour."
  }
];

const FERRIES = [
  {
    slug: "guernsey-to-uk",
    name: "Guernsey to UK Mainland",
    operator: "Condor Ferries",
    routes: ["St Peter Port → Poole (~3hrs high-speed)", "St Peter Port → Portsmouth (~7hrs conventional)"],
    frequency: "Daily in summer, reduced winter schedule",
    bikeCost: "From £80 return (bike + rider)",
    tips: "Book bike spaces early — limited slots, especially in peak season. Arrive 90 minutes before departure. Tie-down straps are provided but bring your own if you prefer. The high-speed ferry to Poole is the faster option but can be rough in bad weather. Check-in is at the White Rock terminal. Leave panniers on but remove loose items.",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
    url: "https://www.condorferries.co.uk"
  },
  {
    slug: "jersey-to-uk",
    name: "Jersey to UK Mainland",
    operator: "Condor Ferries",
    routes: ["St Helier → Poole (~4.5hrs high-speed)", "St Helier → Portsmouth (~10hrs overnight)"],
    frequency: "Daily in summer, reduced winter",
    bikeCost: "From £85 return (bike + rider)",
    tips: "Similar setup to Guernsey. Bike spaces are limited and fill quickly in summer. The overnight sailing to Portsmouth is comfortable with cabin options. Jersey to Guernsey inter-island sailings are also available via Condor or Manche Iles Express. Arrive at Elizabeth Terminal 90 minutes before departure.",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
    url: "https://www.condorferries.co.uk"
  },
  {
    slug: "isle-of-man",
    name: "Isle of Man Ferries",
    operator: "Isle of Man Steam Packet",
    routes: ["Heysham → Douglas (~3.5hrs)", "Liverpool → Douglas (~2.75hrs fast craft)", "Dublin → Douglas (seasonal)"],
    frequency: "Multiple daily sailings, increased during TT",
    bikeCost: "From £60 return (bike + rider)",
    tips: "Book months ahead for TT fortnight — spaces sell out fast. The fast craft from Liverpool is quickest but doesn't run in rough weather. Heysham is the more reliable year-round option. Bikes are loaded first and unloaded last. Bring tie-downs if you want peace of mind. The crossing can be rough in the Irish Sea.",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=800&q=80",
    url: "https://www.steam-packet.com"
  },
  {
    slug: "skye-ferry",
    name: "Mallaig to Skye Ferry",
    operator: "CalMac Ferries",
    routes: ["Mallaig → Armadale, Skye (~30 mins)"],
    frequency: "Multiple daily sailings (summer), reduced winter",
    bikeCost: "From £25 return (bike + rider)",
    tips: "Book online in advance during summer — walk-up spaces for bikes can be unavailable by mid-morning. The crossing is short and scenic. You can also reach Skye via the toll-free Skye Bridge from Kyle of Lochalsh (no ferry needed). The Mallaig ferry is worth taking for the experience and to explore Skye's quieter Sleat peninsula. Grab fish and chips at Mallaig harbour while you wait.",
    image: "https://images.unsplash.com/photo-1500930287596-c1ecaa210c52?auto=format&fit=crop&w=800&q=80",
    url: "https://www.calmac.co.uk/mallaig-armadale-skye-ferry-timetable"
  },
  {
    slug: "outer-hebrides",
    name: "Outer Hebrides Ferries",
    operator: "CalMac Ferries",
    routes: ["Uig (Skye) → Tarbert, Harris (~1hr 40min)", "Uig → Lochmaddy, North Uist (~1hr 50min)", "Ullapool → Stornoway, Lewis (~2hrs 45min)", "Oban → Castlebay, Barra (~5hrs)"],
    frequency: "1–3 daily sailings depending on route and season",
    bikeCost: "From £30 return (bike + rider, varies by route)",
    tips: "Book well in advance — summer sailings fill up fast, especially for bikes. CalMac operates a 'flexible fares' system — cheaper if booked early. The Uig-Tarbert crossing is the most popular for riders coming from Skye. Rough crossings are common — the Minch can be wild. Check Sunday sailing schedules as some routes don't operate.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
    url: "https://www.calmac.co.uk"
  },
  {
    slug: "orkney",
    name: "Orkney Ferries",
    operator: "NorthLink Ferries / Pentland Ferries / John O'Groats Ferries",
    routes: ["Scrabster → Stromness (~1hr 30min, NorthLink)", "Gills Bay → St Margaret's Hope (~1hr, Pentland)", "Aberdeen → Kirkwall (~6hrs overnight, NorthLink)"],
    frequency: "Multiple daily on short crossings; daily overnight from Aberdeen",
    bikeCost: "From £40 return (Pentland, bike + rider)",
    tips: "Pentland Ferries from Gills Bay is the shortest and cheapest crossing. NorthLink from Scrabster is larger and more comfortable but pricier. The overnight ferry from Aberdeen includes cabin accommodation and is a good option from further south. Orkney itself is flat but fascinating — Skara Brae, the Ring of Brodgar, and Italian Chapel are must-sees. Wind is constant and fierce.",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=800&q=80",
    url: "https://www.northlinkferries.co.uk"
  }
];

const ROUTES = [
  {
    slug: "island-to-highlands",
    name: "Island To Highlands",
    tagline: "The signature VisorUp route — Guernsey to Scotland via the best of Britain",
    days: 14,
    miles: 1880,
    difficulty: "Intermediate",
    region: "UK-Wide",
    image: "public/images/routes/island-to-highlands.jpg",
    highlights: ["NC500", "Isle of Skye", "Bealach na Ba", "Cat and Fiddle", "Hardknott Pass"],
    description: "Our flagship route from Guernsey to the Scottish Highlands, taking in the best motorcycle roads in Britain. 14 days of waterfalls, mountain passes, coastal roads, and wild camping across England, Wales, and Scotland.",
    isLive: true,
    hasPlanner: true
  },
  {
    slug: "scottish-highlands-loop",
    name: "Scottish Highlands Loop",
    tagline: "A 7-day circular tour through Scotland's wildest and most dramatic landscapes",
    days: 7,
    miles: 650,
    difficulty: "Moderate",
    region: "Scotland",
    image: "public/images/routes/scottish-highlands-loop.jpg",
    highlights: ["Bealach na Ba", "Torridon", "Ullapool", "Kylesku Bridge", "Glen Affric"],
    description: "Starting and ending in Inverness, this 7-day loop takes in the finest Highland scenery. From the jaw-dropping Bealach na Ba to the remote beauty of Wester Ross, the wild north coast past Durness, and the tranquil Glen Affric on the return — this is Scotland at its most magnificent.",
    isLive: true,
    hasPlanner: false
  },
  {
    slug: "nc500-complete",
    name: "NC500 Complete",
    tagline: "Scotland's answer to Route 66 — the full 516-mile Highland circuit",
    days: 6,
    miles: 516,
    difficulty: "Moderate",
    region: "Scotland",
    image: "public/images/routes/nc500-complete.jpg",
    highlights: ["Bealach na Ba", "Applecross", "Smoo Cave", "Dunnet Head", "Duncansby Stacks"],
    description: "The North Coast 500 is one of the world's great coastal road trips. This 6-day itinerary covers every mile of the circuit from Inverness, taking in Applecross, the wild north coast, John O'Groats, and the scenic east coast return. Single-track roads, empty beaches, and endless horizons.",
    isLive: true,
    hasPlanner: false
  },
  {
    slug: "welsh-mountain-passes",
    name: "Welsh Mountain Passes",
    tagline: "5 days through Wales' finest mountain passes and waterfall country",
    days: 5,
    miles: 480,
    difficulty: "Moderate-Challenging",
    region: "Wales",
    image: "public/images/routes/welsh-mountain-passes.jpg",
    highlights: ["Llanberis Pass", "Gospel Pass", "Elan Valley", "Devil's Bridge", "Black Mountain"],
    description: "From the slate valleys of Snowdonia to the rolling Brecon Beacons, this 5-day route links Wales' greatest mountain passes with hidden reservoirs, historic bridges, and some of the most rewarding motorcycle roads in Britain.",
    isLive: true,
    hasPlanner: false
  },
  {
    slug: "lake-district-ultimate",
    name: "Lake District Ultimate",
    tagline: "England's steepest passes and most stunning lakes in 4 unforgettable days",
    days: 4,
    miles: 280,
    difficulty: "Challenging",
    region: "England",
    image: "public/images/routes/lake-district-ultimate.jpg",
    highlights: ["Hardknott Pass", "Wrynose Pass", "Kirkstone Pass", "Honister Pass", "Wastwater"],
    description: "Four days in England's most dramatic national park. Tackle Britain's steepest road over Hardknott Pass, cruise alongside deep glacial lakes, and wind through passes that'll have you grinning inside your helmet. Compact but intense — every mile counts.",
    isLive: true,
    hasPlanner: false
  },
  {
    slug: "channel-islands-explorer",
    name: "Channel Islands Explorer",
    tagline: "Jersey and Guernsey by motorcycle — island life at its finest",
    days: 5,
    miles: 120,
    difficulty: "Easy",
    region: "Channel Islands",
    image: "public/images/routes/channel-islands-explorer.jpg",
    highlights: ["Castle Cornet", "La Corbière", "Bouley Bay", "Little Chapel", "Mont Orgueil"],
    description: "A relaxed 5-day island-hopping adventure across Guernsey and Jersey. Tiny lanes, stunning coastal fortifications, WWII history, and some of the best seafood in the British Isles. The perfect warm-up tour or a standalone escape from the mainland.",
    isLive: true,
    hasPlanner: false
  },
  {
    slug: "coastal-cornwall",
    name: "Coastal Cornwall",
    tagline: "Atlantic Highway to Land's End and back along England's rugged south-west",
    days: 4,
    miles: 350,
    difficulty: "Easy",
    region: "England",
    image: "public/images/routes/coastal-cornwall.jpg",
    highlights: ["Atlantic Highway", "Land's End", "St Ives", "Tintagel Castle", "Lizard Point", "Minack Theatre"],
    description: "The Atlantic Highway sweeps along Cornwall's dramatic north coast before turning south to Land's End and around the Lizard Peninsula. Pasties, surf beaches, ancient castles, cliff-edge roads, and hidden fishing villages — this is England's sun-soaked south-west at its finest.",
    isLive: true,
    hasPlanner: false
  }
];


// ── Route Trip Data Lookup ────────────────────────────────────────
const ROUTE_TRIPS = {};
if (typeof SCOTTISH_HIGHLANDS_LOOP !== 'undefined') ROUTE_TRIPS['scottish-highlands-loop'] = SCOTTISH_HIGHLANDS_LOOP;
if (typeof NC500_COMPLETE !== 'undefined') ROUTE_TRIPS['nc500-complete'] = NC500_COMPLETE;
if (typeof WELSH_MOUNTAIN_PASSES !== 'undefined') ROUTE_TRIPS['welsh-mountain-passes'] = WELSH_MOUNTAIN_PASSES;
if (typeof LAKE_DISTRICT_ULTIMATE !== 'undefined') ROUTE_TRIPS['lake-district-ultimate'] = LAKE_DISTRICT_ULTIMATE;
if (typeof CHANNEL_ISLANDS_EXPLORER !== 'undefined') ROUTE_TRIPS['channel-islands-explorer'] = CHANNEL_ISLANDS_EXPLORER;
if (typeof COASTAL_CORNWALL !== 'undefined') ROUTE_TRIPS['coastal-cornwall'] = COASTAL_CORNWALL;

// ── VisorUpSite Class ────────────────────────────────────────────

class VisorUpSite {
  constructor() {
    this.siteView = null;
    this.plannerView = null;
    this.pageContent = null;
    this.currentPath = '';
  }

  init() {
    // Remove consolidated duplicate guides from listings/search/related — they
    // 301 (edge) and client-redirect to their canonical page.
    if (typeof ARTICLES !== 'undefined' && typeof GUIDE_REDIRECTS !== 'undefined') {
      for (var gi = ARTICLES.length - 1; gi >= 0; gi--) {
        if (GUIDE_REDIRECTS[ARTICLES[gi].slug]) ARTICLES.splice(gi, 1);
      }
    }

    this.siteView = document.getElementById('siteView');
    this.plannerView = document.getElementById('plannerView');
    this.pageContent = document.getElementById('pageContent');

    // Ensure site view is scrollable
    if (this.siteView) {
      this.siteView.style.overflowY = 'auto';
    }

    // Bind events
    this.bindThemeToggle();
    this.bindMobileNav();
    this.bindPlannerBack();
    this.bindNavLinks();
    this.bindAuth();
    this.bindNotifications();

    // History API routing
    window.addEventListener('popstate', () => this.route(location.pathname));

    // Intercept internal link clicks for SPA navigation
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || link.target === '_blank') return;
      if (href.startsWith('/')) {
        e.preventDefault();
        if (href !== location.pathname) {
          history.pushState(null, '', href);
        }
        this.route(href);
      }
    });

    // Initial route
    this.route(location.pathname);
  }

  // ── Routing ──────────────────────────────────────────────────

  route(pathname) {
    // SPA page view tracking — single event per route change
    VisorUpAnalytics.trackPageView(pathname || '/');

    // Close mobile menu and mega panels on navigation
    var mobileMenu = document.getElementById('navMobileMenu');
    if (mobileMenu) mobileMenu.classList.remove('open');
    var menuIcon = document.querySelector('#navMenuBtn i');
    if (menuIcon) menuIcon.className = 'fas fa-bars';
    document.querySelectorAll('.mob-sub, .mob-heading').forEach(function(el) { el.classList.remove('open'); });

    if (!pathname || pathname === '/') {
      this.showSiteView();
      this.pageContent.innerHTML = this.renderHome() + this.renderFooter();
      this.setActiveNav('home');
      this.setTitle('Motorcycle Adventures Across Britain');
      this._setMeta({ description: 'Plan epic motorcycle tours across Britain and the Channel Islands. Scenic roads, stunning viewpoints, GPX downloads, ferry guides.', image: 'public/images/heroes/homepage.jpg' });
      this.scrollToTop();
      return;
    }

    const path = pathname.replace(/^\//, '').replace(/\/$/, '');
    const parts = path.split('/');
    this.currentPath = path;

    switch (parts[0]) {
      case 'routes':
        if (parts[1] === 'island-to-highlands') {
          this.showPlannerView();
          this.setActiveNav('routes');
          this.setTitle('Island To Highlands — Route Planner');
        } else if (parts[1]) {
          var route = ROUTES.find(function(r) { return r.slug === parts[1] && r.isLive; });
          if (route) {
            this.showSiteView();
            this.pageContent.innerHTML = this.renderRouteDetail(route) + this.renderFooter();
            this.setActiveNav('routes');
            this.setTitle(route.name + ' — Motorcycle Route');
            this._setMeta({ description: route.tagline + ' — ' + route.days + ' days, ' + route.miles + ' miles.', image: route.image, type: 'article' });
            this.scrollToTop();
            var self = this;
            setTimeout(function() { self.initRouteGuideMap(route.slug); }, 100);
          } else {
            this.showSiteView();
            this.pageContent.innerHTML = this.render404();
            this.setTitle('Page Not Found');
            this.scrollToTop();
          }
        } else {
          this.showSiteView();
          this.pageContent.innerHTML = this.renderRoutes() + this.renderFooter();
          this.setActiveNav('routes');
          this.setTitle('Motorcycle Touring Routes');
          this._setMeta({ description: 'Curated motorcycle touring routes across Britain with interactive planners, GPX downloads, and day-by-day guides.', image: 'public/images/heroes/routes.jpg' });
          this.scrollToTop();
        }
        break;

      case 'destinations':
        if (parts[1]) {
          this.showSiteView();
          const dest = DESTINATIONS.find(function(d) { return d.slug === parts[1]; });
          if (dest) {
            this.pageContent.innerHTML = this.renderDestination(parts[1]) + this.renderFooter();
            this.setTitle(dest.name + ' — Motorcycle Destination Guide');
            this._setMeta({ description: dest.tagline, image: dest.image, type: 'article' });
            var self2 = this;
            setTimeout(function() { self2.initDestinationMap(dest); }, 100);
          } else {
            this.pageContent.innerHTML = this.render404();
            this.setTitle('Page Not Found');
          }
          this.setActiveNav('destinations');
          this.scrollToTop();
        } else {
          this.showSiteView();
          this.pageContent.innerHTML = this.renderDestinations() + this.renderFooter();
          this.setActiveNav('destinations');
          this.setTitle('Motorcycle Destinations — UK & Islands');
          this._setMeta({ description: 'Explore Britain by bike — detailed destination guides from the Highlands to the coast, with riding tips, POIs, and route suggestions.' });
          this.scrollToTop();
        }
        break;

      case 'ferries':
        if (parts[1]) {
          this.showSiteView();
          var ferry = FERRIES.find(function(f) { return f.slug === parts[1]; });
          if (ferry) {
            this.pageContent.innerHTML = this.renderFerryGuide(parts[1]) + this.renderFooter();
            this.setTitle(ferry.name + ' — Motorcycle Ferry Guide');
            this._setMeta({ description: ferry.name + ' — ' + ferry.operator + '. Motorcycle ferry guide with costs, booking tips, and what to expect. ' + ferry.bikeCost + '.', type: 'article' });
          } else {
            this.pageContent.innerHTML = this.render404();
            this.setTitle('Page Not Found');
          }
          this.setActiveNav('ferries');
          this.scrollToTop();
        } else {
          this.showSiteView();
          this.pageContent.innerHTML = this.renderFerries() + this.renderFooter();
          this.setActiveNav('ferries');
          this.setTitle('Motorcycle Ferry Guides');
          this._setMeta({ description: 'Everything you need to know about getting your motorcycle on a ferry in the UK — routes, costs, booking tips, and what to expect.' });
          this.scrollToTop();
        }
        break;

      case 'museums':
        this.showSiteView();
        if (parts[1]) {
          var museum = (typeof MOTORCYCLE_MUSEUMS !== 'undefined') && MOTORCYCLE_MUSEUMS.find(function(m) { return m.slug === parts[1]; });
          if (museum) {
            this.pageContent.innerHTML = this.renderMuseumDetail(parts[1]) + this.renderFooter();
            this.setTitle(museum.name + ' — Visitor Guide for Riders');
            this._setMeta({ description: museum.name + ', ' + museum.region + ', ' + museum.country + '. ' + museum.summary, type: 'article' });
          } else {
            this.pageContent.innerHTML = this.render404();
            this.setTitle('Page Not Found');
          }
        } else {
          this.pageContent.innerHTML = this.renderMuseumsHub() + this.renderFooter();
          this.setTitle('Motorcycle Museums — UK, Isle of Man & Ireland');
          this._setMeta({ description: 'Visitor guide to motorcycle and motor museums across the UK, Isle of Man and Ireland — collections, admission, opening hours and what each offers, plus an interactive map.' });
        }
        this.setActiveNav('museums');
        this.scrollToTop();
        break;

      case 'planning':
        this.showSiteView();
        this.pageContent.innerHTML = this.renderPlanning() + this.renderFooter();
        this.setActiveNav('planning');
        this.setTitle('Trip Planning Tools');
        this._setMeta({ description: 'Free motorcycle trip planning tools — packing lists, fuel strategy, weather guidance, and route planning for UK touring.' });
        this.scrollToTop();
        break;

      case 'bikes':
        if (parts[1]) {
          var bike = BIKES.find(function(b) { return b.slug === parts[1]; });
          if (bike) {
            this.showSiteView();
            this.pageContent.innerHTML = this.renderBikeDetail(bike) + this.renderFooter();
            this.setActiveNav('bikes');
            this.setTitle(bike.name + ' — Touring Setup Guide');
            this._setMeta({ description: bike.name + ' touring setup guide — specs, luggage options, and rider verdict for UK motorcycle touring.', image: bike.image, type: 'article' });
            this.scrollToTop();
          } else {
            this.showSiteView();
            this.pageContent.innerHTML = this.render404();
            this.setTitle('Page Not Found');
            this.scrollToTop();
          }
        } else {
          this.showSiteView();
          this.pageContent.innerHTML = this.renderBikes() + this.renderFooter();
          this.setActiveNav('bikes');
          this.setTitle('Motorcycle Touring Setup — Bike Guides');
          this._setMeta({ description: 'Touring bike guides with specs, luggage options, and rider verdicts — find the right motorcycle for your UK adventure.' });
          this.scrollToTop();
        }
        break;

      case 'shop':
        this.showSiteView();
        this.setActiveNav('shop');
        if (parts[1] === 'search') {
          this.pageContent.innerHTML = renderShopSearch() + this.renderFooter();
          this.setTitle('Search Motorcycle Gear — VisorUp Shop');
          this._setMeta({ description: 'Search 16,000+ motorcycle products — helmets, jackets, gloves, boots, luggage and parts from SportsBikeShop.' });
          var sq = new URLSearchParams(window.location.search).get('q') || '';
          setTimeout(function() { Shop.initSearch(sq); }, 100);
        } else if (parts[1]) {
          this.pageContent.innerHTML = renderShopCategory() + this.renderFooter();
          this.setTitle('Shop Motorcycle Gear — VisorUp');
          this._setMeta({ description: 'Browse motorcycle gear by category with brand and price filters. Free UK delivery and 365-day returns via SportsBikeShop.' });
          var catSlug = parts[1];
          setTimeout(function() { Shop.initCategory(catSlug); }, 100);
        } else {
          this.pageContent.innerHTML = renderShopHub() + this.renderFooter();
          this.setTitle('Shop Motorcycle Gear, Helmets & Parts — VisorUp');
          this._setMeta({ description: 'Shop 16,000+ motorcycle products — helmets, clothing, luggage, parts and accessories. Free UK delivery and 365-day returns via SportsBikeShop.' });
          setTimeout(function() { Shop.initHub(); }, 100);
        }
        if (typeof VisorUpAnalytics !== 'undefined') VisorUpAnalytics.trackToolUsage('shop');
        this.scrollToTop();
        break;

      case 'gear':
        this.showSiteView();
        if (parts[1] === 'finder') {
          this.pageContent.innerHTML = renderGearFinder() + this.renderFooter();
          this.setTitle('Find Your Perfect Motorcycle Gear');
          this._setMeta({ description: 'Interactive gear finder — get personalised motorcycle gear recommendations based on your riding style, experience, weather conditions, and budget.' });
        } else {
          this.pageContent.innerHTML = renderGearFinder() + this.renderFooter();
          this.setTitle('Find Your Perfect Motorcycle Gear');
          this._setMeta({ description: 'Interactive gear finder — get personalised motorcycle gear recommendations based on your riding style, experience, weather conditions, and budget.' });
        }
        this.setActiveNav('gear');
        setTimeout(function() { if (typeof gearFinder !== 'undefined') gearFinder.loadPicks(); }, 100);
        this.scrollToTop();
        break;

      case 'insurance':
        this.showSiteView();
        this.setActiveNav('insurance');
        this.pageContent.innerHTML = renderInsuranceHub() + this.renderFooter();
        this.setTitle('Motorbike Insurance Comparison for Tourers — VisorUp');
        this._setMeta({ description: 'Compare specialist UK motorcycle insurance — multi-bike, ride-any-bike, classic and touring cover from FCA-authorised brokers. Find the right policy for how you ride.' });
        if (typeof VisorUpAnalytics !== 'undefined') VisorUpAnalytics.trackToolUsage('insurance');
        setTimeout(function() { if (typeof Insurance !== 'undefined') Insurance.calc(); }, 60);
        this.scrollToTop();
        break;

      case 'breakdown-cover':
      case 'travel-insurance':
      case 'bike-security':
      case 'tyres':
        this.showSiteView();
        this.setActiveNav(parts[0]);
        if (typeof PARTNER_HUBS !== 'undefined' && PARTNER_HUBS[parts[0]]) {
          var hubCfg = PARTNER_HUBS[parts[0]];
          this.pageContent.innerHTML = renderPartnerHub(parts[0]) + this.renderFooter();
          this.setTitle(hubCfg.title);
          this._setMeta({ description: hubCfg.metaDesc });
          if (typeof VisorUpAnalytics !== 'undefined') VisorUpAnalytics.trackToolUsage(parts[0]);
        } else {
          this.pageContent.innerHTML = this.render404() + this.renderFooter();
          this.setTitle('Page Not Found');
        }
        this.scrollToTop();
        break;

      case 'reports':
        this.showSiteView();
        this.pageContent.innerHTML = this.renderComingSoon('Ride Reports', 'Real trip reports from riders who\'ve completed our routes — photos, tips, and stories from the road.', 'fa-pen-fancy') + this.renderFooter();
        this.setActiveNav('reports');
        this.setTitle('Ride Reports — Coming Soon');
        this.scrollToTop();
        break;

      case 'community':
        this.showSiteView();
        this.setActiveNav('community');
        this.setTitle('Community');
        this._setMeta({ description: 'VisorUp rider community — ride reports, activity feed, and shared adventures from motorcyclists across Britain.' });
        this.renderCommunity();
        this.scrollToTop();
        break;

      case 'packing-checklist':
        this.showSiteView();
        this.setActiveNav('tools');
        this.setTitle('Motorcycle Packing Checklist — What to Pack for a Bike Trip');
        this._setMeta({ description: 'Interactive motorcycle packing checklist for UK touring. Customised lists for day rides, weekend tours, camping trips, and European adventures. Never forget essential gear again.' });
        this.renderPackingChecklist();
        VisorUpAnalytics.trackToolUsage('packing-checklist');
        this.scrollToTop();
        break;

      case 'cost-calculator':
        this.showSiteView();
        this.setActiveNav('tools');
        this.setTitle('Motorcycle Ride Cost Calculator — Trip Budget Planner');
        this._setMeta({ description: 'Calculate the cost of your next motorcycle trip. Fuel, accommodation, food, ferries — get a full breakdown and budget for UK touring.' });
        this.renderCostCalculator();
        VisorUpAnalytics.trackToolUsage('cost-calculator');
        this.scrollToTop();
        break;

      case 'weather':
        this.showSiteView();
        this.setActiveNav('tools');
        this.setTitle('Motorcycle Riding Weather — 7-Day UK Forecast');
        this._setMeta({ description: 'Check riding weather for any UK location. 7-day forecast with riding verdicts, wind speeds, and rainfall — plan your ride around the best days.' });
        this.renderWeatherDashboard();
        VisorUpAnalytics.trackToolUsage('weather');
        this.scrollToTop();
        break;

      case 'sunrise-sunset':
        this.showSiteView();
        this.setActiveNav('tools');
        this.setTitle('Sunrise & Sunset Times — Plan Your Riding Hours');
        this._setMeta({ description: 'Check sunrise, sunset, and golden hour times for any UK location. Maximise daylight riding hours and plan scenic photography stops.' });
        this.renderSunriseSunset();
        VisorUpAnalytics.trackToolUsage('sunrise-sunset');
        this.scrollToTop();
        break;

      case 'service-tracker':
        this.showSiteView();
        this.setActiveNav('tools');
        this.setTitle('Motorcycle Service Tracker — Tyres, Chain, Oil & Servicing');
        this._setMeta({ description: 'Track tyre wear, chain maintenance, oil changes, and service intervals for every bike in your garage. Never miss a service before a big trip.' });
        this.renderServiceTracker();
        VisorUpAnalytics.trackToolUsage('service-tracker');
        this.scrollToTop();
        break;

      case 'mot-tax':
        this.showSiteView();
        this.setActiveNav('tools');
        this.setTitle('MOT & Tax Tracker — Motorcycle Expiry Reminders');
        this._setMeta({ description: 'Track MOT, tax, and insurance expiry dates for all your bikes. Clear dashboard with countdown warnings so you never ride with expired documents.' });
        this.renderMOTChecker();
        VisorUpAnalytics.trackToolUsage('mot-tax');
        this.scrollToTop();
        break;

      case 'emergency-card':
        this.showSiteView();
        this.setActiveNav('tools');
        this.setTitle('Emergency Info Card — ICE Details for Motorcyclists');
        this._setMeta({ description: 'Create a printable emergency card with your ICE contacts, medical info, bike details, and breakdown cover. Carry it in your jacket — it could save your life.' });
        this.renderEmergencyCard();
        VisorUpAnalytics.trackToolUsage('emergency-card');
        this.scrollToTop();
        break;

      case 'garage-finder':
      case 'garages':
        this.showSiteView();
        this.pageContent.innerHTML = renderGarageFinder() + this.renderFooter();
        this.setActiveNav('breakdown');
        this.setTitle('Breakdown — Find a Motorcycle Garage Near You');
        this._setMeta({ description: 'Broken down? Find the nearest motorcycle garage, dealer, or repair shop. ' + UK_MOTORCYCLE_GARAGES.length + ' locations across the UK with phone numbers, websites, and directions.' });
        VisorUpAnalytics.trackToolUsage('garage-finder');
        this.scrollToTop();
        setTimeout(function() { garageFinder.init(); }, 100);
        break;

      case 'fuel-range':
        this.showSiteView();
        this.pageContent.innerHTML = renderFuelRange() + this.renderFooter();
        this.setActiveNav('tools');
        this.setTitle('Fuel Range Planner — How Far Can You Ride?');
        this._setMeta({ description: 'Calculate your motorcycle fuel range based on tank size, MPG, and riding style. Find fuel stations along UK touring routes.' });
        VisorUpAnalytics.trackToolUsage('fuel-range');
        this.scrollToTop();
        break;

      case 'weather-window':
        this.showSiteView();
        this.pageContent.innerHTML = renderWeatherWindow() + this.renderFooter();
        this.setActiveNav('tools');
        this.setTitle('Ride Weather Window Finder');
        this._setMeta({ description: 'Find the best dry riding days for any UK region. 14-day motorcycle weather forecast with riding condition scores.' });
        VisorUpAnalytics.trackToolUsage('weather-window');
        this.scrollToTop();
        break;

      case 'motorcycle-law':
        this.showSiteView();
        this.pageContent.innerHTML = renderMotorcycleLaw() + this.renderFooter();
        this.setActiveNav('planning');
        this.setTitle('UK Motorcycle Law — Quick Reference Guide');
        this._setMeta({ description: 'Complete UK motorcycle law reference — speed limits, filtering, bus lanes, helmet rules, licence categories, penalty points. Everything riders need to know.' });
        this.scrollToTop();
        break;

      case 'tyre-chain-guide':
        this.showSiteView();
        this.pageContent.innerHTML = renderTyreChainGuide() + this.renderFooter();
        this.setActiveNav('planning');
        this.setTitle('Tyre Pressure & Chain Maintenance Guide');
        this._setMeta({ description: 'Interactive motorcycle tyre pressure calculator and chain maintenance guide. Get recommended pressures for your bike type and riding conditions.' });
        VisorUpAnalytics.trackToolUsage('tyre-chain-guide');
        this.scrollToTop();
        break;

      case 'road-ratings':
        this.showSiteView();
        this.pageContent.innerHTML = renderRoadRatings() + this.renderFooter();
        this.setActiveNav('routes');
        this.setTitle('UK Biker Road Ratings — Best Motorcycle Roads');
        this._setMeta({ description: 'Rated and reviewed: the 48 best motorcycle roads in the UK. Filter by region, difficulty, and scenery. From Cat & Fiddle to Bealach na Ba.' });
        this.scrollToTop();
        if (typeof roadRatings !== 'undefined') setTimeout(function() { roadRatings.renderCards(); }, 100);
        break;

      case 'regional-rides':
      case 'rides-near-me':
        this.showSiteView();
        this.pageContent.innerHTML = renderRegionalRides() + this.renderFooter();
        this.setActiveNav('routes');
        this.setTitle('Best Motorcycle Rides Near You — By City');
        this._setMeta({ description: 'Find the best motorcycle rides within 2 hours of London, Manchester, Edinburgh, Bristol, Leeds, and more. 64 curated routes across 10 UK cities.' });
        this.scrollToTop();
        if (typeof regionalRides !== 'undefined') setTimeout(function() { regionalRides.selectCity('london'); }, 100);
        break;

      case 'build-route':
        this.showSiteView();
        this.pageContent.innerHTML = '<div id="routeBuilderContainer" style="height:calc(100vh - 60px);width:100%;"></div>';
        this.setActiveNav('planning');
        this.setTitle('Build Your Own Route');
        VisorUpAnalytics.trackToolUsage('build-route');
        this._setMeta({ description: 'Free interactive motorcycle route builder — drag-and-drop waypoints, road-accurate routing, elevation profiles, fuel stations, and GPX export.' });
        if (typeof RouteBuilder !== 'undefined') {
          setTimeout(async function() {
            var rb = new RouteBuilder('routeBuilderContainer');

            // Load cloud trip if requested from profile
            var cloudTripId = sessionStorage.getItem('vu_load_trip');
            if (cloudTripId && typeof VisorUpTrips !== 'undefined') {
              sessionStorage.removeItem('vu_load_trip');
              try {
                var trip = await VisorUpTrips.get(cloudTripId);
                if (trip && trip.waypoints && trip.waypoints.length >= 2) {
                  rb._cloudTripId = trip.id;
                  var nameInput = rb.container.querySelector('#rb-routeName');
                  if (nameInput) nameInput.value = trip.name;
                  trip.waypoints.forEach(function(wp) { rb._addWaypoint(wp.lat, wp.lng); });
                  rb._buildRoute();
                  return;
                }
              } catch (e) { console.error('Failed to load cloud trip:', e); }
            }

            // Load shared trip waypoints
            var sharedWps = sessionStorage.getItem('vu_shared_waypoints');
            if (sharedWps) {
              sessionStorage.removeItem('vu_shared_waypoints');
              try {
                var wps = JSON.parse(sharedWps);
                if (Array.isArray(wps) && wps.length >= 2) {
                  wps.forEach(function(wp) { rb._addWaypoint(wp.lat, wp.lng); });
                  rb._buildRoute();
                  return;
                }
              } catch (e) { /* ignore */ }
            }

            // Load from trip planner
            var stored = sessionStorage.getItem('tp_waypoints');
            if (stored) {
              sessionStorage.removeItem('tp_waypoints');
              try {
                var wps2 = JSON.parse(stored);
                if (Array.isArray(wps2) && wps2.length >= 2 && rb._addWaypoint) {
                  for (var wi = 0; wi < wps2.length; wi++) {
                    rb._addWaypoint(wps2[wi].lat, wps2[wi].lng);
                  }
                  rb._buildRoute();
                  return;
                }
              } catch (e) { /* ignore */ }
            }

            // Load destination waypoints from ?dest= parameter
            var destParam = new URLSearchParams(window.location.search).get('dest');
            if (destParam && typeof DESTINATIONS !== 'undefined') {
              var dest = DESTINATIONS.find(function(d) { return d.slug === destParam; });
              if (dest && dest.waypoints && dest.waypoints.length >= 2) {
                var nameInput = rb.container.querySelector('#rb-routeName');
                if (nameInput) nameInput.value = 'Route to ' + dest.name;
                for (var di = 0; di < dest.waypoints.length; di++) {
                  var wp = dest.waypoints[di];
                  rb._addWaypoint(wp[0], wp[1], di === 0 ? dest.name + ' (start)' : null);
                }
                rb.map.setView(dest.center, 9);
              }
            }
          }, 50);
        }
        break;

      case 'infographics':
        this.showSiteView();
        if (parts[1]) {
          var infographic = typeof ARTICLES !== 'undefined' && ARTICLES.find(function(a) { return a.slug === parts[1] && a.tags && a.tags.indexOf('infographic') >= 0; });
          if (infographic) {
            var selfIg = this;
            this.setActiveNav('explore');
            this.setTitle(infographic.title);
            this._setMeta({ description: infographic.metaDescription, image: infographic.heroImage, type: 'article' });
            this.pageContent.innerHTML = this._articleLoading();
            this._loadArticleBody(infographic).then(function(full) {
              selfIg.pageContent.innerHTML = selfIg.renderInfographic(full) + selfIg.renderFooter();
              selfIg._injectJsonLd(full);
              selfIg._bindShareCopyBtns();
              VisorUpAnalytics.trackGuideView(full.slug, 'infographic');
              selfIg.scrollToTop();
            });
          } else {
            this.pageContent.innerHTML = this.render404();
            this.setTitle('Page Not Found');
            this.scrollToTop();
          }
        } else {
          var infographics = typeof ARTICLES !== 'undefined' ? ARTICLES.filter(function(a) { return a.tags && a.tags.indexOf('infographic') >= 0; }) : [];
          this.pageContent.innerHTML = this.renderInfographicsListing(infographics) + this.renderFooter();
          this.setActiveNav('explore');
          this.setTitle('Motorcycle Touring Infographics — Free to Share');
          this._setMeta({ description: 'Free motorcycle touring infographics — UK road rankings, packing lists, bike guides, and more. Download and embed on your site with a link back to VisorUp.' });
          this.scrollToTop();
        }
        break;

      case 'guides':
        this.showSiteView();
        if (parts[1] && parts[2]) {
          // Consolidated duplicate → redirect to canonical URL
          if (typeof GUIDE_REDIRECTS !== 'undefined' && GUIDE_REDIRECTS[parts[2]]) {
            history.replaceState(null, '', GUIDE_REDIRECTS[parts[2]]);
            this.route(GUIDE_REDIRECTS[parts[2]]);
            return;
          }
          var article = typeof ARTICLES !== 'undefined' && ARTICLES.find(function(a) { return a.category === parts[1] && a.slug === parts[2]; });
          if (article) {
            var self = this;
            this.setActiveNav('guides');
            this.setTitle(article.title);
            this._setMeta({ description: article.metaDescription, image: article.heroImage, type: 'article' });
            this.pageContent.innerHTML = this._articleLoading();
            this._loadArticleBody(article).then(function(full) {
              self.pageContent.innerHTML = self.renderArticle(full) + self.renderFooter();
              self._injectJsonLd(full);
              self._bindShareCopyBtns();
              VisorUpAnalytics.trackGuideView(full.slug, full.category);
              self.scrollToTop();
            });
          } else {
            this.pageContent.innerHTML = this.render404();
            this.setTitle('Page Not Found');
            this.scrollToTop();
          }
        } else if (parts[1]) {
          this.showSiteView();
          this.pageContent.innerHTML = this.renderGuideCategory(parts[1]) + this.renderFooter();
          this.setActiveNav('guides');
          var catName = parts[1] === 'buying-guides' ? 'Buying' : parts[1].charAt(0).toUpperCase() + parts[1].slice(1);
          this.setTitle(catName + ' Guides — Motorcycle Touring');
          this._setMeta({ description: catName + ' guides for UK motorcycle touring — expert tips, reviews, and advice.' });
          this.scrollToTop();
        } else {
          this.showSiteView();
          this.pageContent.innerHTML = this.renderGuides() + this.renderFooter();
          this.setActiveNav('guides');
          this.setTitle('Motorcycle Touring Guides — Tips, Gear, Routes & More');
          this._setMeta('In-depth motorcycle touring guides: gear reviews, route planning, scenic stops, bike setup, and seasonal riding tips for UK riders.');
          this.scrollToTop();
        }
        break;

      case 'plan-trip':
        this.showSiteView();
        this.pageContent.innerHTML = '<div id="tripPlannerContainer" style="height:calc(100vh - 60px);width:100%;"></div>';
        this.setActiveNav('planning');
        this.setTitle('AI Trip Planner');
        this._setMeta({ description: 'Plan your motorcycle trip with our AI-powered trip planner — personalised itineraries, accommodation, and POI suggestions.' });
        if (typeof AITripPlanner !== 'undefined') {
          setTimeout(function() { new AITripPlanner('tripPlannerContainer'); }, 50);
        }
        break;

      case 'login':
        this.showAuthModal('login');
        break;

      case 'signup':
        this.showAuthModal('signup');
        break;

      case 'profile':
        this.showSiteView();
        this.renderProfile();
        this.scrollToTop();
        break;

      case 'shared':
        if (parts[1]) {
          this.showSiteView();
          this.renderSharedTrip(parts[1]);
          this.scrollToTop();
        }
        break;

      case 'iron-horse-hq':
        this.showSiteView();
        this.renderAdminDashboard();
        this.setTitle('HQ Dashboard');
        this.scrollToTop();
        break;

      case 'about':
        this.showSiteView();
        this.pageContent.innerHTML = this.renderAbout() + this.renderFooter();
        this.setTitle('About VisorUp');
        this._setMeta({ description: 'VisorUp is the definitive motorcycle touring resource for Britain — built by riders, for riders.' });
        this.scrollToTop();
        break;

      case 'contact':
        this.showSiteView();
        this.pageContent.innerHTML = this.renderContact() + this.renderFooter();
        this.setTitle('Contact Us');
        this._setMeta({ description: 'Get in touch with the VisorUp team — feedback, route suggestions, partnership enquiries.' });
        this._bindSecureForm('contactForm', 'Contact');
        this.scrollToTop();
        break;

      case 'feature-requests':
        this.showSiteView();
        this.pageContent.innerHTML = this.renderFeatureRequest() + this.renderFooter();
        this.setTitle('Feature Requests');
        this._setMeta({ description: 'Suggest features for VisorUp — help us build the motorcycle touring tools riders actually need.' });
        this._bindSecureForm('featureForm', 'Feature Request');
        this.scrollToTop();
        break;

      case 'bug-report':
        this.showSiteView();
        this.pageContent.innerHTML = this.renderBugReport() + this.renderFooter();
        this.setTitle('Report a Bug');
        this._setMeta({ description: 'Found something broken on VisorUp? Report a bug and we\'ll fix it.' });
        this._bindSecureForm('bugForm', 'Bug Report');
        this.scrollToTop();
        break;

      case 'privacy':
        this.showSiteView();
        this.pageContent.innerHTML = this.renderPrivacy() + this.renderFooter();
        this.setTitle('Privacy Policy');
        this._setMeta({ description: 'VisorUp privacy policy — how we handle your data, cookies, and account information.' });
        this.scrollToTop();
        break;

      case 'terms':
        this.showSiteView();
        this.pageContent.innerHTML = this.renderTerms() + this.renderFooter();
        this.setTitle('Terms of Service');
        this._setMeta({ description: 'VisorUp terms of service — usage terms for our motorcycle touring tools and content.' });
        this.scrollToTop();
        break;

      default:
        this.showSiteView();
        this.pageContent.innerHTML = this.render404();
        this.setTitle('Page Not Found');
        this.scrollToTop();
        break;
    }
  }

  navigate(path) {
    var cleanPath = '/' + path.replace(/^\//, '');
    history.pushState(null, '', cleanPath);
    this.route(cleanPath);
  }

  // ── View Switching ────────────────────────────────────────────

  showSiteView() {
    document.body.classList.remove('planner-active');
    if (this.siteView) this.siteView.style.display = '';
    if (this.plannerView) this.plannerView.style.display = 'none';

    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  }

  showPlannerView() {
    document.body.classList.add('planner-active');
    if (this.siteView) this.siteView.style.display = 'none';
    if (this.plannerView) this.plannerView.style.display = '';

    // Lock scroll for planner
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    // Init planner
    if (typeof initPlanner === 'function') {
      initPlanner();
    } else if (typeof planner !== 'undefined' && planner) {
      if (!planner.map) {
        planner.init();
      } else {
        planner.map.invalidateSize();
      }
    }
  }

  // ── Page Renderers ────────────────────────────────────────────

  renderHome() {
    var guideCards = '';
    if (typeof ARTICLES !== 'undefined' && ARTICLES.length) {
      var cats = ['gear','bikes','routes','destinations','planning','scenic','seasonal'];
      var picked = [];
      cats.forEach(function(c) { var a = ARTICLES.find(function(x) { return x.category === c && picked.indexOf(x.slug) === -1; }); if (a) picked.push(a.slug); });
      var featured = picked.map(function(s) { return ARTICLES.find(function(x) { return x.slug === s; }); }).filter(Boolean).slice(0, 6);
      guideCards = '<div class="home-guides-grid">' + featured.map(function(a) {
        return '<a href="/guides/' + a.category + '/' + a.slug + '" class="home-guide-card">' +
          '<div class="home-guide-card-img" style="background-image:url(' + a.heroImage + ')"></div>' +
          '<div class="home-guide-card-body">' +
            '<span class="home-guide-card-cat">' + a.category + '</span>' +
            '<h4>' + a.title + '</h4>' +
            '<span class="home-guide-card-meta">' + a.readTime + '</span>' +
          '</div>' +
        '</a>';
      }).join('') + '</div>';
    }

    var buyingGuideCards = '';
    if (typeof ARTICLES !== 'undefined' && ARTICLES.length) {
      var bgWant = ['best-motorcycle-helmets-uk-2026', 'best-motorcycle-jackets-uk-2026', 'best-motorcycle-boots-uk-2026'];
      var bgFeatured = bgWant.map(function(s) { return ARTICLES.find(function(x) { return x.slug === s; }); }).filter(Boolean);
      if (bgFeatured.length) {
        buyingGuideCards = '<div class="home-guides-grid" style="margin-top:28px">' + bgFeatured.map(function(a) {
          return '<a href="/guides/' + a.category + '/' + a.slug + '" class="home-guide-card">' +
            '<div class="home-guide-card-img" style="background-image:url(' + a.heroImage + ')"></div>' +
            '<div class="home-guide-card-body">' +
              '<span class="home-guide-card-cat">Buying Guide</span>' +
              '<h4>' + a.title + '</h4>' +
              '<span class="home-guide-card-meta">' + a.readTime + '</span>' +
            '</div>' +
          '</a>';
        }).join('') + '</div>';
      }
    }

    var destCards = DESTINATIONS.slice(0, 6).map(function(d) {
      return '<div class="dest-card-wrapper">' +
        '<a href="/destinations/' + d.slug + '" class="dest-card">' +
          '<div class="dest-card-img" style="background-image:url(' + d.image + ')"></div>' +
          '<div class="dest-card-body">' +
            '<span class="dest-card-region">' + d.region + '</span>' +
            '<h3 class="dest-card-title">' + d.name + '</h3>' +
            '<p class="dest-card-tagline">' + d.tagline + '</p>' +
          '</div>' +
        '</a>' +
        '<button class="fav-btn card-fav-btn" data-fav-type="destination" data-fav-slug="' + d.slug + '" title="Favourite"><i class="fas fa-heart"></i></button>' +
      '</div>';
    }).join('');

    var ferryCards = FERRIES.slice(0, 4).map(function(f) {
      return '<a href="/ferries/' + f.slug + '" class="ferry-guide-card">' +
        '<div class="ferry-guide-card-icon"><i class="fas fa-ship"></i></div>' +
        '<div class="ferry-guide-card-body">' +
          '<h3>' + f.name + '</h3>' +
          '<p class="ferry-guide-operator">' + f.operator + '</p>' +
          '<p class="ferry-guide-cost">' + f.bikeCost + '</p>' +
        '</div>' +
        '<i class="fas fa-chevron-right ferry-guide-card-arrow"></i>' +
      '</a>';
    }).join('');

    return '' +
    '<!-- HERO -->' +
    '<section class="hero" style="background-image:url(public/images/heroes/homepage.jpg">' +
      '<div class="hero-overlay"></div>' +
      '<div class="hero-content">' +
        '<h1 class="hero-title">Motorcycle Adventures<br>Across Britain</h1>' +
        '<p class="hero-sub">From Island Roads To Highland Horizons</p>' +
        '<div class="hero-cta-group">' +
          '<a href="/routes/island-to-highlands" class="hero-cta">Explore Our Flagship Route <i class="fas fa-arrow-right"></i></a>' +
          '<a href="/build-route" class="hero-cta hero-cta-secondary">Build Your Own Route <i class="fas fa-pencil-ruler"></i></a>' +
        '</div>' +
        '<div class="hero-app-cta">' +
          '<span class="hero-app-cta-label"><i class="fas fa-circle-check"></i> Free iPhone app — now live</span>' +
          '<a href="https://apps.apple.com/app/id6778106869" target="_blank" rel="noopener" class="appstore-badge" aria-label="Download VisorUp on the App Store"><i class="fab fa-apple"></i><span class="appstore-badge-text"><small>Download on the</small><strong>App Store</strong></span></a>' +
        '</div>' +
        '<div class="hero-stats">' +
          '<div class="hero-stat"><span class="hero-stat-value">7</span><span class="hero-stat-label">Curated Routes</span></div>' +
          '<div class="hero-stat"><span class="hero-stat-value">9,900+</span><span class="hero-stat-label">Fuel Stations</span></div>' +
          '<div class="hero-stat"><span class="hero-stat-value">500+</span><span class="hero-stat-label">Points of Interest</span></div>' +
          '<div class="hero-stat"><span class="hero-stat-value">274</span><span class="hero-stat-label">Riding Guides</span></div>' +
          '<div class="hero-stat"><span class="hero-stat-value">16,000+</span><span class="hero-stat-label">Products</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="hero-scroll"><i class="fas fa-chevron-down"></i></div>' +
    '</section>' +

    '<!-- WORKS WITH -->' +
    '<section class="works-with-bar">' +
      '<div class="container">' +
        '<div class="works-with-inner">' +
          '<span class="works-with-label">Export routes to</span>' +
          '<div class="works-with-logos">' +
            '<div class="works-with-logo" title="Google Maps"><i class="fas fa-map-location-dot" style="color:#4285F4;font-size:20px"></i><span>Google Maps</span></div>' +
            '<div class="works-with-logo" title="Apple Maps"><i class="fab fa-apple" style="font-size:20px"></i><span>Apple Maps</span></div>' +
            '<div class="works-with-logo" title="Waze"><i class="fas fa-location-arrow" style="color:#33ccff;font-size:20px"></i><span>Waze</span></div>' +
            '<div class="works-with-logo" title="Garmin"><i class="fas fa-satellite-dish" style="color:#007cc3;font-size:20px"></i><span>Garmin</span></div>' +
            '<div class="works-with-logo" title="Kurviger"><i class="fas fa-route" style="color:#ff6600;font-size:20px"></i><span>Kurviger</span></div>' +
            '<div class="works-with-logo" title="Calimoto"><i class="fas fa-motorcycle" style="color:#1db954;font-size:20px"></i><span>Calimoto</span></div>' +
            '<div class="works-with-logo" title="GPX Compatible"><i class="fas fa-file-export" style="color:var(--accent);font-size:20px"></i><span>GPX Export</span></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<!-- FEATURED ROUTE -->' +
    '<section class="home-section">' +
      '<div class="container">' +
        '<span class="section-eyebrow"><i class="fas fa-route"></i> Featured Route</span>' +
        '<h2 class="section-heading">Island To Highlands</h2>' +
        '<p class="section-desc">Our signature 14-day route from Guernsey to the Scottish Highlands — 1,880 miles of Britain\'s best motorcycle roads, with GPX downloads, curated stops, and ferry guides.</p>' +
        '<div class="featured-route-card" style="background-image:url(public/images/heroes/homepage.jpg">' +
          '<div class="featured-route-overlay"></div>' +
          '<div class="featured-route-content">' +
            '<div class="featured-route-stats">' +
              '<div class="featured-route-stat"><i class="fas fa-calendar"></i> 14 Days</div>' +
              '<div class="featured-route-stat"><i class="fas fa-road"></i> 1,880 Miles</div>' +
              '<div class="featured-route-stat"><i class="fas fa-map-pin"></i> 150+ Stops</div>' +
              '<div class="featured-route-stat"><i class="fas fa-star"></i> 7 Five-Star Roads</div>' +
            '</div>' +
            '<div class="featured-route-highlights">' +
              '<span>NC500</span><span>Isle of Skye</span><span>Bealach na Ba</span><span>Hardknott Pass</span><span>Cat and Fiddle</span>' +
            '</div>' +
            '<a href="/routes/island-to-highlands" class="hero-cta" style="margin-top:20px">Plan This Route <i class="fas fa-arrow-right"></i></a>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<!-- DESTINATIONS -->' +
    '<section class="home-section home-section-alt">' +
      '<div class="container">' +
        '<span class="section-eyebrow"><i class="fas fa-map-marked-alt"></i> Destinations</span>' +
        '<h2 class="section-heading">Explore Britain by Bike</h2>' +
        '<p class="section-desc">From the otherworldly landscapes of Skye to the steep passes of the Lake District — detailed guides for every rider.</p>' +
        '<div class="dest-grid">' + destCards + '</div>' +
        '<div style="text-align:center;margin-top:32px">' +
          '<a href="/destinations" class="btn-outline">View All Destinations <i class="fas fa-arrow-right"></i></a>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<!-- FERRY GUIDES -->' +
    '<section class="home-section">' +
      '<div class="container">' +
        '<span class="section-eyebrow"><i class="fas fa-ship"></i> Ferry Guides</span>' +
        '<h2 class="section-heading">Motorcycle Ferry Travel</h2>' +
        '<p class="section-desc">Everything you need to know about getting your bike on a ferry — routes, costs, booking tips, and what to expect.</p>' +
        '<div class="ferry-guides-grid">' + ferryCards + '</div>' +
        '<div style="text-align:center;margin-top:32px">' +
          '<a href="/ferries" class="btn-outline">All Ferry Guides <i class="fas fa-arrow-right"></i></a>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<!-- ROUTE BUILDER -->' +
    '<section class="home-section home-section-alt">' +
      '<div class="container">' +
        '<div class="home-split">' +
          '<div class="home-split-text">' +
            '<span class="section-eyebrow"><i class="fas fa-pencil-ruler"></i> Route Builder</span>' +
            '<h2 class="section-heading">Build Your Perfect Ride</h2>' +
            '<p class="section-desc" style="text-align:left">Drop waypoints on an interactive map, get road-accurate routing, elevation profiles, fuel range warnings, and export GPX files — all free. Start from a destination or build from scratch.</p>' +
            '<ul class="home-feature-list">' +
              '<li><i class="fas fa-check"></i> Road-accurate routing via OSRM</li>' +
              '<li><i class="fas fa-check"></i> 9,900+ real UK fuel stations mapped</li>' +
              '<li><i class="fas fa-check"></i> Elevation profiles and ride time estimates</li>' +
              '<li><i class="fas fa-check"></i> One-click GPX export for your sat nav</li>' +
              '<li><i class="fas fa-check"></i> Save routes to your profile</li>' +
            '</ul>' +
            '<a href="/build-route" class="hero-cta" style="margin-top:20px;font-size:14px;">Open Route Builder <i class="fas fa-arrow-right"></i></a>' +
          '</div>' +
          '<div class="home-split-visual">' +
            '<div class="home-builder-preview">' +
              '<div class="builder-preview-bar"><span class="builder-dot"></span><span class="builder-dot"></span><span class="builder-dot"></span></div>' +
              '<div class="builder-preview-body">' +
                '<div class="builder-preview-map"><i class="fas fa-map-marked-alt"></i></div>' +
                '<div class="builder-preview-sidebar">' +
                  '<div class="builder-preview-wp"><span class="wp-dot wp-dot-start"></span> Start Point</div>' +
                  '<div class="builder-preview-wp"><span class="wp-dot wp-dot-mid"></span> Waypoint 1</div>' +
                  '<div class="builder-preview-wp"><span class="wp-dot wp-dot-mid"></span> Waypoint 2</div>' +
                  '<div class="builder-preview-wp"><span class="wp-dot wp-dot-end"></span> End Point</div>' +
                  '<div class="builder-preview-stats"><i class="fas fa-road"></i> 142 mi &nbsp; <i class="fas fa-clock"></i> 3h 20m</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<!-- GUIDES -->' +
    '<section class="home-section">' +
      '<div class="container">' +
        '<span class="section-eyebrow"><i class="fas fa-book-open"></i> Riding Guides</span>' +
        '<h2 class="section-heading">274 Guides for Every Rider</h2>' +
        '<p class="section-desc">Gear reviews, bike comparisons, route breakdowns, and seasonal tips — written by riders, for riders.</p>' +
        '<div class="home-guides-cats">' +
          '<a href="/guides/gear" class="home-guide-cat"><i class="fas fa-hard-hat"></i><span>Gear</span></a>' +
          '<a href="/guides/bikes" class="home-guide-cat"><i class="fas fa-motorcycle"></i><span>Bikes</span></a>' +
          '<a href="/guides/routes" class="home-guide-cat"><i class="fas fa-route"></i><span>Routes</span></a>' +
          '<a href="/guides/destinations" class="home-guide-cat"><i class="fas fa-map-pin"></i><span>Destinations</span></a>' +
          '<a href="/guides/planning" class="home-guide-cat"><i class="fas fa-clipboard-list"></i><span>Planning</span></a>' +
          '<a href="/guides/scenic" class="home-guide-cat"><i class="fas fa-mountain"></i><span>Scenic</span></a>' +
          '<a href="/guides/seasonal" class="home-guide-cat"><i class="fas fa-snowflake"></i><span>Seasonal</span></a>' +
        '</div>' +
        guideCards +
        '<div style="text-align:center;margin-top:32px">' +
          '<a href="/guides" class="btn-outline">Browse All Guides <i class="fas fa-arrow-right"></i></a>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<!-- GEAR SHOP -->' +
    '<section class="home-section home-section-alt">' +
      '<div class="container">' +
        '<span class="section-eyebrow"><i class="fas fa-tags"></i> Gear Shop</span>' +
        '<h2 class="section-heading">Shop 16,000+ Motorcycle Products</h2>' +
        '<p class="section-desc">Helmets, clothing, luggage, parts and more from SportsBikeShop — plus our pick of the best gear at every budget. Free UK delivery and 365-day returns.</p>' +
        '<div class="home-guides-cats">' +
          '<a href="/shop/helmets" class="home-guide-cat"><i class="fas fa-helmet-safety"></i><span>Helmets</span></a>' +
          '<a href="/shop/jackets" class="home-guide-cat"><i class="fas fa-vest"></i><span>Jackets</span></a>' +
          '<a href="/shop/gloves" class="home-guide-cat"><i class="fas fa-mitten"></i><span>Gloves</span></a>' +
          '<a href="/shop/boots" class="home-guide-cat"><i class="fas fa-shoe-prints"></i><span>Boots</span></a>' +
          '<a href="/shop/luggage" class="home-guide-cat"><i class="fas fa-suitcase-rolling"></i><span>Luggage</span></a>' +
          '<a href="/shop/electronics" class="home-guide-cat"><i class="fas fa-headset"></i><span>Electronics</span></a>' +
          '<a href="/shop" class="home-guide-cat"><i class="fas fa-store"></i><span>All Gear</span></a>' +
        '</div>' +
        buyingGuideCards +
        '<div style="text-align:center;margin-top:32px">' +
          '<a href="/shop" class="hero-cta" style="font-size:14px">Browse the Shop <i class="fas fa-arrow-right"></i></a>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<!-- FREE TOOLS -->' +
    '<section class="home-section">' +
      '<div class="container">' +
        '<span class="section-eyebrow"><i class="fas fa-tools"></i> Free Tools</span>' +
        '<h2 class="section-heading">Everything You Need to Plan a Tour</h2>' +
        '<p class="section-desc">Professional planning tools — completely free. Sign up to save your routes, trips, and favourites.</p>' +
        '<div class="tools-grid tools-grid-6">' +
          '<a href="/build-route" class="tool-card">' +
            '<div class="tool-card-icon"><i class="fas fa-pencil-ruler"></i></div>' +
            '<h3>Route Builder</h3>' +
            '<p>Interactive drag-and-drop route planner with road-accurate mapping</p>' +
          '</a>' +
          '<a href="/plan-trip" class="tool-card">' +
            '<div class="tool-card-icon"><i class="fas fa-calendar-alt"></i></div>' +
            '<h3>Trip Planner</h3>' +
            '<p>Multi-day itinerary builder with accommodation and POI suggestions</p>' +
          '</a>' +
          '<a href="/planning" class="tool-card">' +
            '<div class="tool-card-icon"><i class="fas fa-gas-pump"></i></div>' +
            '<h3>Fuel Finder</h3>' +
            '<p>9,900+ verified UK fuel stations with fuel range calculations</p>' +
          '</a>' +
          '<a href="/planning" class="tool-card">' +
            '<div class="tool-card-icon"><i class="fas fa-cloud-sun"></i></div>' +
            '<h3>Weather Guide</h3>' +
            '<p>Regional forecasts and best riding windows for every season</p>' +
          '</a>' +
          '<a href="/planning" class="tool-card">' +
            '<div class="tool-card-icon"><i class="fas fa-suitcase"></i></div>' +
            '<h3>Packing Lists</h3>' +
            '<p>Customisable checklists for weekends, week-long, and camping tours</p>' +
          '</a>' +
          '<a href="/bikes" class="tool-card">' +
            '<div class="tool-card-icon"><i class="fas fa-motorcycle"></i></div>' +
            '<h3>Bike Guide</h3>' +
            '<p>' + (typeof BIKES !== 'undefined' ? BIKES.length : 20) + ' touring bikes reviewed with spec comparisons and rider verdicts</p>' +
          '</a>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<!-- COMMUNITY -->' +
    '<section class="home-section home-section-alt">' +
      '<div class="container">' +
        '<div class="home-split home-split-reverse">' +
          '<div class="home-split-text">' +
            '<span class="section-eyebrow"><i class="fas fa-users"></i> Community</span>' +
            '<h2 class="section-heading">Your Garage. Your Profile. Your Rides.</h2>' +
            '<p class="section-desc" style="text-align:left">Create a free account to unlock the full VisorUp experience. Save routes, build your motorcycle garage, share trips with the community, and get personalised recommendations.</p>' +
            '<ul class="home-feature-list">' +
              '<li><i class="fas fa-check"></i> Build your motorcycle garage with photos</li>' +
              '<li><i class="fas fa-check"></i> Save unlimited routes and trips</li>' +
              '<li><i class="fas fa-check"></i> Share routes with a public link</li>' +
              '<li><i class="fas fa-check"></i> Favourite destinations and routes</li>' +
              '<li><i class="fas fa-check"></i> Connect with riders near you <span class="coming-soon-tag">Coming Soon</span></li>' +
            '</ul>' +
            '<a href="/signup" class="hero-cta" style="margin-top:20px;font-size:14px;">Create Free Account <i class="fas fa-user-plus"></i></a>' +
          '</div>' +
          '<div class="home-split-visual">' +
            '<div class="home-garage-preview">' +
              '<div class="garage-preview-header"><i class="fas fa-warehouse"></i> My Garage</div>' +
              '<div class="garage-preview-bikes">' +
                '<div class="garage-preview-bike"><div class="garage-preview-img"><i class="fas fa-motorcycle"></i></div><div class="garage-preview-name">BMW R 1250 GS<br><small>The Beast</small></div></div>' +
                '<div class="garage-preview-bike"><div class="garage-preview-img"><i class="fas fa-motorcycle"></i></div><div class="garage-preview-name">Triumph Tiger 900<br><small>Rally Pro</small></div></div>' +
              '</div>' +
              '<div class="garage-preview-stats"><span><i class="fas fa-route"></i> 12 routes</span><span><i class="fas fa-heart"></i> 8 favs</span><span><i class="fas fa-share-alt"></i> 3 shared</span></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<!-- MOBILE APP -->' +
    '<section class="home-section app-promo-section">' +
      '<div class="container">' +
        '<div class="home-split">' +
          '<div class="home-split-text">' +
            '<span class="section-eyebrow"><i class="fab fa-apple"></i> Free iOS App</span>' +
            '<h2 class="section-heading">Take VisorUp On The Road</h2>' +
            '<p class="section-desc" style="text-align:left">Everything you plan on the web, in your pocket. Turn-by-turn ride mode, offline routes, live hazard alerts and your whole garage — all free on iPhone.</p>' +
            '<ul class="home-feature-list">' +
              '<li><i class="fas fa-check"></i> GPS ride mode with voice navigation</li>' +
              '<li><i class="fas fa-check"></i> Round-trip generator and GPX import</li>' +
              '<li><i class="fas fa-check"></i> Speed-camera and sharp-bend warnings</li>' +
              '<li><i class="fas fa-check"></i> Group ride live location sharing</li>' +
              '<li><i class="fas fa-check"></i> Offline routes and full ride history</li>' +
            '</ul>' +
            '<div class="app-promo-badges">' +
              '<a href="https://apps.apple.com/app/id6778106869" target="_blank" rel="noopener" class="appstore-badge" aria-label="Download VisorUp on the App Store"><i class="fab fa-apple"></i><span class="appstore-badge-text"><small>Download on the</small><strong>App Store</strong></span></a>' +
            '</div>' +
          '</div>' +
          '<div class="home-split-visual">' +
            '<div class="app-phone">' +
              '<div class="app-phone-notch"></div>' +
              '<div class="app-phone-screen">' +
                '<i class="fas fa-motorcycle app-phone-logo"></i>' +
                '<span class="app-phone-name">VISOR<strong>UP</strong></span>' +
                '<span class="app-phone-tag">Plan. Ride. Explore.</span>' +
                '<div class="app-phone-pills"><span><i class="fas fa-route"></i> Ride</span><span><i class="fas fa-users"></i> Group</span><span><i class="fas fa-gas-pump"></i> Fuel</span></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<!-- NEWSLETTER -->' +
    '<section class="home-section newsletter-section">' +
      '<div class="container">' +
        '<div class="newsletter-inner">' +
          '<i class="fas fa-motorcycle newsletter-icon"></i>' +
          '<h2 class="section-heading">Join the Ride</h2>' +
          '<p class="section-desc">Get new routes, destination guides, and riding tips delivered to your inbox. No spam, just good roads.</p>' +
          '<form class="newsletter-form" onsubmit="event.preventDefault();this.querySelector(\'.newsletter-btn\').textContent=\'Subscribed!\'">' +
            '<input type="email" class="newsletter-input" placeholder="your@email.com" required>' +
            '<button type="submit" class="newsletter-btn">Subscribe</button>' +
          '</form>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  renderRoutes() {
    var cards = ROUTES.map(function(r) {
      var liveClass = r.isLive ? 'route-card-live' : 'route-card-soon';
      var href = r.isLive ? '/routes/' + r.slug : '/routes';
      var badge = r.hasPlanner
        ? '<span class="route-badge route-badge-planner"><i class="fas fa-play-circle"></i> Interactive Planner</span>'
        : r.isLive
          ? '<span class="route-badge route-badge-guide"><i class="fas fa-map-marked-alt"></i> Route Guide</span>'
          : '<span class="route-badge route-badge-soon"><i class="fas fa-clock"></i> Coming Soon</span>';

      return '<div class="route-card-wrapper">' +
        '<a href="' + href + '" class="route-card ' + liveClass + '">' +
          '<div class="route-card-bg" style="background-image:url(' + r.image + ')"></div>' +
          '<div class="route-card-overlay"></div>' +
          '<div class="route-card-content">' +
            badge +
            '<h3 class="route-card-title">' + r.name + '</h3>' +
            '<p class="route-card-tagline">' + r.tagline + '</p>' +
            '<div class="route-card-stats">' +
              '<span><i class="fas fa-calendar-day"></i> ' + r.days + ' days</span>' +
              '<span><i class="fas fa-road"></i> ' + r.miles + ' mi</span>' +
              '<span><i class="fas fa-signal"></i> ' + r.difficulty + '</span>' +
            '</div>' +
          '</div>' +
        '</a>' +
        '<button class="fav-btn card-fav-btn" data-fav-type="route" data-fav-slug="' + r.slug + '" title="Favourite"><i class="fas fa-heart"></i></button>' +
      '</div>';
    }).join('');

    return '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/routes.jpg">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Routes</h1>' +
        '<p class="page-hero-sub">Curated motorcycle touring routes across Britain — with interactive planners, GPX downloads, and day-by-day guides.</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<div class="routes-grid">' + cards + '</div>' +
      '</div>' +
    '</section>';
  }

  renderRouteDetail(r) {
    var highlightTags = r.highlights.map(function(h) {
      return '<li><i class="fas fa-star"></i> ' + h + '</li>';
    }).join('');

    return '' +
    '<section class="page-hero" style="background-image:url(' + r.image + ')">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">' + r.name + '</h1>' +
        '<p class="page-hero-sub">' + r.tagline + '</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<nav class="breadcrumb">' +
          '<a href="/">Home</a> <i class="fas fa-chevron-right"></i> ' +
          '<a href="/routes">Routes</a> <i class="fas fa-chevron-right"></i> ' +
          '<span>' + r.name + '</span>' +
        '</nav>' +
        '<div class="detail-grid">' +
          '<div class="detail-main">' +
            '<h2 class="detail-heading">About This Route</h2>' +
            '<p class="detail-text">' + r.description + '</p>' +
            '<div class="tips-callout">' +
              '<div class="tips-callout-icon"><i class="fas fa-route"></i></div>' +
              '<div class="tips-callout-body">' +
                '<h4>Route Highlights</h4>' +
                '<ul class="info-list">' + highlightTags + '</ul>' +
              '</div>' +
            '</div>' +
            (ROUTE_TRIPS[r.slug] ? '<div id="routeGuideMap" style="width:100%;height:500px;border-radius:12px;margin-top:32px;border:1px solid var(--border);"></div>' +
              '<div class="route-map-legend" style="display:flex;gap:16px;flex-wrap:wrap;margin-top:12px;font-size:12px;color:var(--text-muted);">' +
                '<span><i class="fas fa-info-circle" style="color:var(--accent)"></i> Day-coloured route with POI markers. Click markers for details.</span>' +
              '</div>' : '') +
            '<div class="detail-cta" style="margin-top:32px;">' +
              (r.hasPlanner
                ? '<a href="/routes/' + r.slug + '" class="btn-primary"><i class="fas fa-map-marked-alt"></i> Open Interactive Planner</a>'
                : '<a href="/build-route" class="btn-primary" style="margin-right:12px;"><i class="fas fa-pencil-ruler"></i> Build Your Own Route</a>' +
                  '<a href="/routes" class="btn-outline"><i class="fas fa-arrow-left"></i> Back to All Routes</a>') +
            '</div>' +
          '</div>' +
          '<div class="detail-sidebar">' +
            '<div class="info-card"><h4><i class="fas fa-calendar"></i> Duration</h4><p>' + r.days + ' days</p></div>' +
            '<div class="info-card"><h4><i class="fas fa-road"></i> Distance</h4><p>~' + r.miles + ' miles</p></div>' +
            '<div class="info-card"><h4><i class="fas fa-signal"></i> Difficulty</h4><p>' + r.difficulty + '</p></div>' +
            '<div class="info-card"><h4><i class="fas fa-map-pin"></i> Region</h4><p>' + (r.region || 'UK') + '</p></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  initRouteGuideMap(slug) {
    var trip = ROUTE_TRIPS[slug];
    if (!trip || !trip.days || !document.getElementById('routeGuideMap')) return;

    var map = L.map('routeGuideMap', { scrollWheelZoom: false });
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OSM &copy; CARTO',
      maxZoom: 19
    }).addTo(map);

    var dayColors = ['#FF6B6B','#FFA502','#FFD93D','#6BCB77','#4D96FF',
                     '#9B59B6','#FF6348','#00B894','#E17055','#0984E3',
                     '#FDCB6E','#A29BFE','#55EFC4','#D63031'];
    var markerColors = {
      ferry:'#3498db', landmark:'#9b59b6', viewpoint:'#e8713a', waterfall:'#00cec9',
      road:'#e74c3c', camp:'#27ae60', camping:'#27ae60', wildlife:'#f39c12', fuel:'#fdcb6e',
      beach:'#e17055', castle:'#6c5ce7', distillery:'#d35400', pub:'#c0392b',
      bridge:'#2d98da', fossil:'#cd853f', lighthouse:'#e8713a', museum:'#9b59b6',
      harbour:'#3498db', church:'#9b59b6', fort:'#6c5ce7', historical:'#9b59b6',
      cave:'#cd853f', 'road':'#e74c3c',
      ev_charging:'#27ae60', motorcycle_parking:'#2d98da', repair_shops:'#e74c3c',
      hotels:'#9b59b6', mountain_passes:'#e74c3c'
    };
    var markerFA = {
      ferry:'fa-ship', landmark:'fa-monument', viewpoint:'fa-binoculars', waterfall:'fa-water',
      road:'fa-road', camp:'fa-campground', camping:'fa-campground', wildlife:'fa-paw', fuel:'fa-gas-pump',
      beach:'fa-umbrella-beach', castle:'fa-chess-rook', distillery:'fa-flask', pub:'fa-beer-mug-empty',
      bridge:'fa-bridge', fossil:'fa-bone', lighthouse:'fa-tower-observation', museum:'fa-landmark',
      harbour:'fa-anchor', church:'fa-church', fort:'fa-chess-rook', historical:'fa-scroll',
      cave:'fa-mountain',
      ev_charging:'fa-bolt', motorcycle_parking:'fa-parking', repair_shops:'fa-wrench',
      hotels:'fa-bed', mountain_passes:'fa-mountain'
    };
    var markerSizes = {
      ferry:32, landmark:28, viewpoint:28, waterfall:28, road:28, camp:30, camping:30,
      wildlife:26, fuel:24, beach:28, castle:28, distillery:26, pub:26, bridge:30,
      fossil:28, lighthouse:28, museum:28, harbour:28, church:26, fort:28, historical:26, cave:26,
      ev_charging:24, motorcycle_parking:24, repair_shops:24, hotels:26, mountain_passes:28
    };
    var allBounds = [];

    function makeIcon(type) {
      var color = markerColors[type] || '#e8713a';
      var fa = markerFA[type] || 'fa-map-pin';
      var sz = markerSizes[type] || 28;
      return L.divIcon({
        className: '',
        html: '<div class="custom-marker" style="width:' + sz + 'px;height:' + sz + 'px;background:' + color + '"><i class="fas ' + fa + '" style="font-size:' + Math.round(sz * 0.4) + 'px"></i></div>',
        iconSize: [sz, sz],
        iconAnchor: [sz / 2, sz / 2],
        popupAnchor: [0, -(sz / 2) - 4]
      });
    }

    // OSRM road routing per day (async)
    var osrmQueue = [];
    trip.days.forEach(function(day, i) {
      var color = dayColors[i % dayColors.length];
      var points = day.route || day.waypoints;
      if (points && points.length > 1) {
        osrmQueue.push({ points: points, color: color, dayIndex: i, title: day.title || day.name || '' });
        points.forEach(function(p) { allBounds.push([p[0], p[1]]); });
      }

      // Render stop markers immediately (no waiting for OSRM)
      if (day.stops) {
        day.stops.forEach(function(stop) {
          var stars = '';
          if (stop.rating) { for (var s = 0; s < stop.rating; s++) stars += '★'; }
          var m = L.marker([stop.lat, stop.lng], { icon: makeIcon(stop.type) }).addTo(map);
          m.bindPopup(
            '<div style="font-size:13px;max-width:220px;">' +
              '<b>' + stop.name + '</b>' +
              (stars ? '<br><span style="color:#f39c12">' + stars + '</span>' : '') +
              '<div style="color:' + (markerColors[stop.type] || '#e8713a') + ';font-size:11px;font-weight:600;margin:2px 0;">' + (stop.type || '') + ' · Day ' + (i + 1) + '</div>' +
              (stop.description ? '<span style="color:#aaa;font-size:11px;">' + stop.description.substring(0, 140) + '</span>' : '') +
            '</div>'
          );
          allBounds.push([stop.lat, stop.lng]);
        });
      }
    });

    // Fit bounds to all data immediately (straight-line extent)
    if (allBounds.length > 0) {
      map.fitBounds(allBounds, { padding: [30, 30] });
    }

    // Fetch OSRM routes one by one with delay to avoid rate limiting
    var self = this;
    (function processQueue(idx) {
      if (idx >= osrmQueue.length) return;
      var item = osrmQueue[idx];
      var pts = item.points;
      // OSRM limit: max ~100 coords per request — sample if needed
      var sampled = pts;
      if (pts.length > 80) {
        sampled = [];
        var step = Math.ceil(pts.length / 70);
        for (var k = 0; k < pts.length; k += step) sampled.push(pts[k]);
        if (sampled[sampled.length - 1] !== pts[pts.length - 1]) sampled.push(pts[pts.length - 1]);
      }
      var coords = sampled.map(function(p) { return p[1].toFixed(6) + ',' + p[0].toFixed(6); }).join(';');
      fetch('https://router.project-osrm.org/route/v1/driving/' + coords + '?overview=full&geometries=geojson')
        .then(function(r) { return r.json(); })
        .then(function(data) {
          if (data.code === 'Ok' && data.routes && data.routes[0]) {
            var geom = data.routes[0].geometry.coordinates.map(function(c) { return [c[1], c[0]]; });
            L.polyline(geom, { color: item.color, weight: 4, opacity: 0.85 }).addTo(map)
              .bindPopup('<b>Day ' + (item.dayIndex + 1) + '</b><br>' + item.title);
          } else {
            // Fallback: straight lines
            var ll = pts.map(function(p) { return [p[0], p[1]]; });
            L.polyline(ll, { color: item.color, weight: 3, opacity: 0.6, dashArray: '6,4' }).addTo(map)
              .bindPopup('<b>Day ' + (item.dayIndex + 1) + '</b><br>' + item.title);
          }
        })
        .catch(function() {
          var ll = pts.map(function(p) { return [p[0], p[1]]; });
          L.polyline(ll, { color: item.color, weight: 3, opacity: 0.6, dashArray: '6,4' }).addTo(map);
        })
        .finally(function() {
          setTimeout(function() { processQueue(idx + 1); }, 600);
        });
    })(0);
  }

  initDestinationMap(dest) {
    var mapEl = document.getElementById('destMap');
    if (!mapEl || !dest.waypoints || dest.waypoints.length < 2) return;

    var map = L.map('destMap', { scrollWheelZoom: false });
    map.createPane('editorPickPane');
    map.getPane('editorPickPane').style.zIndex = 650;
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OSM &copy; CARTO', maxZoom: 19
    }).addTo(map);

    var wps = dest.waypoints;
    var bounds = L.latLngBounds(wps.map(function(w) { return [w[0], w[1]]; }));
    map.fitBounds(bounds, { padding: [40, 40] });

    // Add numbered waypoint markers
    for (var i = 0; i < wps.length; i++) {
      var isStart = (i === 0);
      var isEnd = (i === wps.length - 1 && wps[0][0] === wps[wps.length - 1][0] && wps[0][1] === wps[wps.length - 1][1]);
      if (isEnd && wps.length > 2) continue;
      var color = isStart ? '#27ae60' : '#D68A2D';
      var label = isStart ? 'S' : String(i);
      var icon = L.divIcon({
        className: '',
        html: '<div class="custom-marker" style="width:26px;height:26px;background:' + color + ';font-size:11px;font-weight:700;color:#fff;">' + label + '</div>',
        iconSize: [26, 26], iconAnchor: [13, 13], popupAnchor: [0, -17]
      });
      L.marker([wps[i][0], wps[i][1]], { icon: icon }).addTo(map)
        .bindPopup('<b>' + (isStart ? 'Start / Finish' : 'Waypoint ' + i) + '</b>');
    }

    // Also show relevant POIs from external data near this destination
    var poiSources = [];
    if (typeof POI_SCOTLAND !== 'undefined') poiSources.push(POI_SCOTLAND);
    if (typeof POI_ENGLAND !== 'undefined') poiSources.push(POI_ENGLAND);
    if (typeof POI_WALES_ISLANDS !== 'undefined') poiSources.push(POI_WALES_ISLANDS);

    var markerColors = {
      campsites:'#27ae60', bridges:'#2d98da', wildlife:'#f39c12', roads:'#e74c3c',
      fuel:'#fdcb6e', viewpoints:'#e8713a', pubs:'#c0392b', castles:'#6c5ce7',
      waterfalls:'#00cec9', beaches:'#e17055', distilleries:'#d35400',
      landmarks:'#9b59b6', fossils:'#cd853f', ferries:'#3498db',
      ev_charging:'#27ae60', motorcycle_parking:'#2d98da', repair_shops:'#e74c3c',
      hotels:'#9b59b6', mountain_passes:'#e74c3c'
    };
    var markerFA = {
      campsites:'fa-campground', bridges:'fa-bridge', wildlife:'fa-paw', roads:'fa-road',
      fuel:'fa-gas-pump', viewpoints:'fa-binoculars', pubs:'fa-beer-mug-empty',
      castles:'fa-chess-rook', waterfalls:'fa-water', beaches:'fa-umbrella-beach',
      distilleries:'fa-flask', landmarks:'fa-monument', fossils:'fa-bone', ferries:'fa-ship',
      ev_charging:'fa-bolt', motorcycle_parking:'fa-parking', repair_shops:'fa-wrench',
      hotels:'fa-bed', mountain_passes:'fa-mountain'
    };

    var poiRange = 0.5;
    var latMin = dest.center[0] - poiRange, latMax = dest.center[0] + poiRange;
    var lngMin = dest.center[1] - poiRange, lngMax = dest.center[1] + poiRange;
    var allPoiMarkers = [];
    var minRating = 4;

    function starHtml(n) { var s = ''; for (var i = 0; i < 5; i++) s += '<span style="color:' + (i < n ? '#D68A2D' : '#444') + ';font-size:10px;">&#9733;</span>'; return s; }

    for (var s = 0; s < poiSources.length; s++) {
      var src = poiSources[s];
      for (var cat in src) {
        if (!Array.isArray(src[cat])) continue;
        var color2 = markerColors[cat] || '#e8713a';
        var fa = markerFA[cat] || 'fa-map-pin';
        for (var p = 0; p < src[cat].length; p++) {
          var poi = src[cat][p];
          if (poi.lat >= latMin && poi.lat <= latMax && poi.lng >= lngMin && poi.lng <= lngMax) {
            var r = poi.rating || 1;
            var isTop = poi.top === true;
            var markerHtml, iconSz, anchorOff, popupOff, pane;

            if (isTop) {
              iconSz = 34;
              anchorOff = 17;
              popupOff = -22;
              var escapedName = (poi.name || '').replace(/</g, '&lt;').replace(/"/g, '&quot;');
              markerHtml =
                '<div class="editor-pick-wrap">' +
                  '<div class="editor-pick-badge"><i class="fas fa-star"></i></div>' +
                  '<div class="custom-marker" style="width:' + iconSz + 'px;height:' + iconSz + 'px;background:' + color2 + '">' +
                    '<i class="fas ' + fa + '" style="font-size:' + Math.round(iconSz * 0.4) + 'px"></i>' +
                  '</div>' +
                  '<div class="editor-pick-ribbon">Editor\'s Pick</div>' +
                  '<div class="editor-pick-name">' + escapedName + '</div>' +
                '</div>';
              pane = 'editorPickPane';
            } else {
              iconSz = r >= 4 ? 24 : 20;
              anchorOff = iconSz / 2;
              popupOff = -(iconSz / 2) - 4;
              markerHtml = '<div class="custom-marker" style="width:' + iconSz + 'px;height:' + iconSz + 'px;background:' + color2 + ';opacity:' + (r >= 4 ? '1' : r >= 3 ? '0.85' : '0.65') + '"><i class="fas ' + fa + '" style="font-size:' + Math.round(iconSz * 0.4) + 'px"></i></div>';
              pane = 'markerPane';
            }

            var pIcon = L.divIcon({ className: '', html: markerHtml, iconSize: [iconSz, iconSz], iconAnchor: [anchorOff, anchorOff], popupAnchor: [0, popupOff] });
            var epLabel = isTop ? '<span style="color:#D68A2D;font-size:10px;font-weight:700;"> &#9733; Editor\'s Pick</span>' : '';
            var m = L.marker([poi.lat, poi.lng], { icon: pIcon, pane: pane });
            m._poiRating = r;
            m._isEditorPick = isTop;
            m.bindPopup('<div style="font-size:12px;"><b>' + poi.name + '</b>' + epLabel + '<br>' + starHtml(r) + ' <span style="color:' + color2 + ';font-size:11px;font-weight:600;">' + cat.replace(/_/g, ' ') + '</span>' +
              (poi.desc ? '<br><span style="color:#aaa;font-size:11px;">' + poi.desc.substring(0, 140) + '</span>' : '') + '</div>');
            allPoiMarkers.push(m);
          }
        }
      }
    }

    // Apply rating filter
    function applyFilter(min) {
      minRating = min;
      for (var i = 0; i < allPoiMarkers.length; i++) {
        var mk = allPoiMarkers[i];
        if (mk._isEditorPick || mk._poiRating >= min) {
          if (!map.hasLayer(mk)) mk.addTo(map);
        } else {
          if (map.hasLayer(mk)) map.removeLayer(mk);
        }
      }
      var label = document.getElementById('ratingLabel');
      if (label) label.textContent = min === 1 ? 'All POIs' : min + '★+';
    }

    // Zoom-based progressive reveal
    function ratingForZoom(z) { if (z >= 13) return 1; if (z >= 11) return 2; if (z >= 10) return 3; return 4; }
    var userOverride = false;

    map.on('zoomend', function() {
      if (userOverride) return;
      var autoMin = ratingForZoom(map.getZoom());
      applyFilter(autoMin);
      var slider = document.getElementById('ratingSlider');
      if (slider) slider.value = autoMin;
    });

    // Initial render at default zoom
    applyFilter(ratingForZoom(map.getZoom()));

    // Slider control
    window._onRatingSlider = function(val) { userOverride = true; applyFilter(parseInt(val)); };
    window._resetAutoZoom = function() { userOverride = false; applyFilter(ratingForZoom(map.getZoom())); var slider = document.getElementById('ratingSlider'); if (slider) slider.value = ratingForZoom(map.getZoom()); };

    // One-time onboarding callout
    if (!localStorage.getItem('visorup-ep-seen')) {
      var callout = document.createElement('div');
      callout.className = 'ep-callout';
      callout.innerHTML =
        '<div class="ep-callout-icon"><i class="fas fa-star"></i></div>' +
        '<div class="ep-callout-body">' +
          'POIs are rated 1-5 stars. <strong>Editor\'s Picks</strong> (gold glow) are our top recommendations. ' +
          'Zoom in to reveal more POIs, or use the <strong>rating slider</strong> below the map to filter manually.' +
        '</div>' +
        '<button class="ep-callout-close" title="Dismiss">&times;</button>';
      mapEl.style.position = 'relative';
      mapEl.appendChild(callout);
      callout.querySelector('.ep-callout-close').addEventListener('click', function() { callout.remove(); localStorage.setItem('visorup-ep-seen', '1'); });
      setTimeout(function() { if (callout.parentNode) { callout.remove(); localStorage.setItem('visorup-ep-seen', '1'); } }, 12000);
    }

    // OSRM route through waypoints
    var coords = wps.map(function(w) { return w[1].toFixed(6) + ',' + w[0].toFixed(6); }).join(';');
    fetch('https://router.project-osrm.org/route/v1/driving/' + coords + '?overview=full&geometries=geojson')
      .then(function(r) { return r.json(); })
      .then(function(data) {
        if (data.code === 'Ok' && data.routes && data.routes[0]) {
          var geom = data.routes[0].geometry.coordinates.map(function(c) { return [c[1], c[0]]; });
          L.polyline(geom, { color: '#D68A2D', weight: 4, opacity: 0.85 }).addTo(map);
          var distMiles = Math.round(data.routes[0].distance / 1609.34);
          var durHrs = Math.round(data.routes[0].duration / 3600 * 10) / 10;
          var statsEl = document.querySelector('#destMap + div');
          if (statsEl) {
            statsEl.innerHTML = '<span><i class="fas fa-route" style="color:var(--accent)"></i> ~' + distMiles + ' miles · ~' + durHrs + 'h ride time</span>' +
              '<span><i class="fas fa-map-pin" style="color:var(--accent)"></i> Click markers for details</span>';
          }
        } else {
          L.polyline(wps.map(function(w) { return [w[0], w[1]]; }), { color: '#D68A2D', weight: 3, opacity: 0.6, dashArray: '6,4' }).addTo(map);
        }
      })
      .catch(function() {
        L.polyline(wps.map(function(w) { return [w[0], w[1]]; }), { color: '#D68A2D', weight: 3, opacity: 0.6, dashArray: '6,4' }).addTo(map);
      });
  }

  renderDestinations() {
    var regions = ['All', 'Scotland', 'England', 'Wales', 'Islands'];
    var pills = regions.map(function(r) {
      var active = r === 'All' ? 'filter-pill-active' : '';
      return '<button class="filter-pill ' + active + '" data-filter="' + r + '">' + r + '</button>';
    }).join('');

    var cards = DESTINATIONS.map(function(d) {
      return '<div class="dest-card-wrapper">' +
        '<a href="/destinations/' + d.slug + '" class="dest-card" data-region="' + d.region + '">' +
          '<div class="dest-card-img" style="background-image:url(' + d.image + ')"></div>' +
          '<div class="dest-card-body">' +
            '<span class="dest-card-region">' + d.region + '</span>' +
            '<h3 class="dest-card-title">' + d.name + '</h3>' +
            '<p class="dest-card-tagline">' + d.tagline + '</p>' +
          '</div>' +
        '</a>' +
        '<button class="fav-btn card-fav-btn" data-fav-type="destination" data-fav-slug="' + d.slug + '" title="Favourite"><i class="fas fa-heart"></i></button>' +
      '</div>';
    }).join('');

    return '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/destinations.jpg">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Destinations</h1>' +
        '<p class="page-hero-sub">In-depth guides to Britain\'s greatest motorcycle destinations — real roads, real places, real advice from riders.</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<div class="filter-pills">' + pills + '</div>' +
        '<div class="dest-grid" id="destGrid">' + cards + '</div>' +
      '</div>' +
    '</section>';
  }

  renderDestination(slug) {
    var d = DESTINATIONS.find(function(dest) { return dest.slug === slug; });
    if (!d) return this.render404();

    var roads = d.topRoads.map(function(r) { return '<li><i class="fas fa-road"></i> ' + r + '</li>'; }).join('');
    var highlights = d.highlights.map(function(h) { return '<li><i class="fas fa-map-pin"></i> ' + h + '</li>'; }).join('');

    return '' +
    '<section class="page-hero" style="background-image:url(' + d.image + ')">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">' + d.name + '</h1>' +
        '<p class="page-hero-sub">' + d.tagline + '</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<nav class="breadcrumb"><a href="/">Home</a> <i class="fas fa-chevron-right"></i> <a href="/destinations">Destinations</a> <i class="fas fa-chevron-right"></i> <span>' + d.name + '</span></nav>' +

        '<div class="detail-grid">' +
          '<div class="detail-main">' +
            '<h2 class="detail-heading">Overview</h2>' +
            '<p class="detail-text">' + d.overview + '</p>' +
            (d.waypoints && d.waypoints.length > 1 ?
              '<h3 class="detail-heading" style="margin-top:32px;"><i class="fas fa-map-marked-alt" style="color:var(--accent);margin-right:6px;"></i>Destination Route Map</h3>' +
              '<div id="destMap" style="width:100%;height:450px;border-radius:12px;margin-top:12px;border:1px solid var(--border);"></div>' +
              '<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:10px;font-size:12px;color:var(--text-muted);align-items:center;">' +
                '<span><i class="fas fa-route" style="color:var(--accent)"></i> ' + d.waypoints.length + ' waypoints</span>' +
                '<span style="display:flex;align-items:center;gap:6px;margin-left:auto;">' +
                  '<span style="font-weight:700;color:var(--accent);font-size:10px;">MIN RATING</span>' +
                  '<input id="ratingSlider" type="range" min="1" max="5" value="4" step="1" oninput="window._onRatingSlider(this.value)" style="width:90px;accent-color:#D68A2D;cursor:pointer;">' +
                  '<span id="ratingLabel" style="font-weight:700;min-width:38px;text-align:center;">4★+</span>' +
                  '<button onclick="window._resetAutoZoom()" style="padding:3px 10px;background:var(--accent-glow);border:1px solid rgba(214,138,45,0.2);border-radius:12px;color:var(--accent);font-size:10px;font-weight:700;cursor:pointer;" title="Reset to auto-zoom filtering">Auto</button>' +
                '</span>' +
              '</div>'
            : '') +
          '</div>' +
          '<div class="detail-sidebar">' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-calendar-alt"></i> Best Time to Visit</h4>' +
              '<p>' + d.bestTime + '</p>' +
            '</div>' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-road"></i> Top Roads</h4>' +
              '<ul class="info-list">' + roads + '</ul>' +
            '</div>' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-star"></i> Key Highlights</h4>' +
              '<ul class="info-list">' + highlights + '</ul>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="tips-callout">' +
          '<div class="tips-callout-icon"><i class="fas fa-lightbulb"></i></div>' +
          '<div class="tips-callout-body">' +
            '<h4>Rider\'s Tips</h4>' +
            '<p>' + d.tips + '</p>' +
          '</div>' +
        '</div>' +

        '<div class="detail-cta" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;">' +
          '<a href="/build-route?dest=' + d.slug + '" class="hero-cta"><i class="fas fa-pencil-ruler"></i> Plan a Route to ' + d.name + ' <i class="fas fa-arrow-right"></i></a>' +
          '<button class="fav-btn" data-fav-type="destination" data-fav-slug="' + d.slug + '" title="Favourite"><i class="fas fa-heart"></i></button>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  renderFerries() {
    var cards = FERRIES.map(function(f) {
      var routesList = f.routes.map(function(r) { return '<li><i class="fas fa-anchor"></i> ' + r + '</li>'; }).join('');

      return '<a href="/ferries/' + f.slug + '" class="ferry-full-card">' +
        '<div class="ferry-full-card-header">' +
          '<div class="ferry-full-card-icon"><i class="fas fa-ship"></i></div>' +
          '<div>' +
            '<h3>' + f.name + '</h3>' +
            '<span class="ferry-operator">' + f.operator + '</span>' +
          '</div>' +
        '</div>' +
        '<ul class="ferry-routes-list">' + routesList + '</ul>' +
        '<div class="ferry-full-card-meta">' +
          '<span><i class="fas fa-motorcycle"></i> ' + f.bikeCost + '</span>' +
          '<span><i class="fas fa-calendar"></i> ' + f.frequency + '</span>' +
        '</div>' +
      '</a>';
    }).join('');

    return '' +
    '<section class="page-hero" style="background-image:url(https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1920&q=80)">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Motorcycle Ferry Guides</h1>' +
        '<p class="page-hero-sub">Everything riders need to know about getting your bike on a ferry — routes, costs, tips, and booking advice.</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<div class="ferry-intro">' +
          '<p>Ferry travel opens up Britain\'s most spectacular riding destinations — from the Channel Islands to the Isle of Skye, the Outer Hebrides to Orkney. Booking bike spaces early is essential, especially in summer, as motorcycle slots are limited on most services. Here are the key ferry routes for British motorcycle touring.</p>' +
        '</div>' +
        '<div style="background:linear-gradient(135deg, rgba(255,107,53,0.10), var(--bg-card));border:1px solid var(--accent);border-radius:16px;padding:26px;margin-bottom:30px;display:flex;flex-wrap:wrap;align-items:center;gap:20px;justify-content:space-between">' +
          '<div style="flex:1;min-width:260px">' +
            '<div style="font-size:12px;font-weight:700;color:var(--accent);text-transform:uppercase;letter-spacing:.5px;margin-bottom:6px">Touring to Europe?</div>' +
            '<h2 style="margin:0 0 8px 0;font-size:24px;color:var(--text)">Book your Channel crossing</h2>' +
            '<p style="margin:0;font-size:15px;color:var(--text-muted);line-height:1.5">Compare every operator (DFDS, P&O, Brittany Ferries, Stena) in one place, or take the bike on Le Shuttle through the tunnel. Book bike spaces early — they sell out fast in summer.</p>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:10px">' +
            '<a href="https://www.directferries.co.uk/" target="_blank" rel="sponsored noopener nofollow" onclick="if(typeof VisorUpAnalytics!==\'undefined\')VisorUpAnalytics.trackToolUsage(\'ferries-compare-direct-ferries\')" style="display:inline-block;background:var(--accent);color:#fff;font-weight:700;padding:13px 26px;border-radius:12px;text-decoration:none;white-space:nowrap;text-align:center">Compare ferries <i class="fas fa-arrow-right" style="font-size:12px"></i></a>' +
            '<a href="https://www.eurotunnel.com/uk/" target="_blank" rel="sponsored noopener nofollow" onclick="if(typeof VisorUpAnalytics!==\'undefined\')VisorUpAnalytics.trackToolUsage(\'ferries-eurotunnel\')" style="display:inline-block;border:1px solid var(--accent);color:var(--accent);font-weight:700;padding:13px 26px;border-radius:12px;text-decoration:none;white-space:nowrap;text-align:center">Le Shuttle (tunnel) <i class="fas fa-arrow-right" style="font-size:12px"></i></a>' +
          '</div>' +
        '</div>' +
        '<p style="font-size:12px;color:var(--text-muted);text-align:center;margin:0 0 26px 0"><i class="fas fa-circle-info"></i> Some booking links are affiliate links — we may earn a commission at no extra cost to you.</p>' +
        '<div class="ferry-grid">' + cards + '</div>' +
      '</div>' +
    '</section>';
  }

  renderFerryGuide(slug) {
    var f = FERRIES.find(function(ferry) { return ferry.slug === slug; });
    if (!f) return this.render404();

    var routesList = f.routes.map(function(r) {
      return '<div class="ferry-route-item"><i class="fas fa-anchor"></i> ' + r + '</div>';
    }).join('');

    return '' +
    '<section class="page-hero" style="background-image:url(' + f.image + ')">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">' + f.name + '</h1>' +
        '<p class="page-hero-sub">' + f.operator + '</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<nav class="breadcrumb"><a href="/">Home</a> <i class="fas fa-chevron-right"></i> <a href="/ferries">Ferries</a> <i class="fas fa-chevron-right"></i> <span>' + f.name + '</span></nav>' +

        '<div class="detail-grid">' +
          '<div class="detail-main">' +
            '<h2 class="detail-heading">Routes</h2>' +
            '<div class="ferry-routes-detail">' + routesList + '</div>' +

            '<h2 class="detail-heading" style="margin-top:32px">Tips for Motorcycle Ferry Travel</h2>' +
            '<p class="detail-text">' + f.tips + '</p>' +
          '</div>' +
          '<div class="detail-sidebar">' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-building"></i> Operator</h4>' +
              '<p>' + f.operator + '</p>' +
            '</div>' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-motorcycle"></i> Bike Cost</h4>' +
              '<p>' + f.bikeCost + '</p>' +
            '</div>' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-calendar"></i> Frequency</h4>' +
              '<p>' + f.frequency + '</p>' +
            '</div>' +
            '<div class="info-card">' +
              '<a href="' + f.url + '" target="_blank" rel="sponsored noopener nofollow" onclick="if(typeof VisorUpAnalytics!==\'undefined\')VisorUpAnalytics.trackToolUsage(\'ferries-book-' + f.slug + '\')" class="ferry-book-btn"><i class="fas fa-external-link-alt"></i> Book on ' + f.operator + '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="tips-callout">' +
          '<div class="tips-callout-icon"><i class="fas fa-lightbulb"></i></div>' +
          '<div class="tips-callout-body">' +
            '<h4>General Ferry Tips for Bikers</h4>' +
            '<p>Always arrive at least 90 minutes before departure. Tie-down straps are usually provided but bring your own for peace of mind. Remove loose items from the bike. Leave panniers on but take valuables with you. Check weather conditions — rough crossings are common, especially in the Irish Sea and Minch. Book bike spaces as early as possible.</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  renderMuseumsHub() {
    var list = (typeof MOTORCYCLE_MUSEUMS !== 'undefined') ? MOTORCYCLE_MUSEUMS : [];
    var order = ['England', 'Scotland', 'Wales', 'Isle of Man', 'Ireland', 'Northern Ireland'];
    var byCountry = {};
    list.forEach(function(m) { (byCountry[m.country] = byCountry[m.country] || []).push(m); });

    var sections = order.filter(function(c) { return byCountry[c]; }).map(function(c) {
      var cards = byCountry[c].map(function(m) {
        var chips = m.offers.slice(0, 3).map(function(o) { return '<span class="museum-chip">' + o + '</span>'; }).join('');
        var price = m.admission.indexOf('Free') === 0 ? 'Free entry' : m.admission.split(',')[0].split('(')[0].trim();
        return '<a href="/museums/' + m.slug + '" class="museum-card">' +
          '<div class="museum-card-body">' +
            '<span class="museum-card-region"><i class="fas fa-location-dot"></i> ' + m.region + ', ' + m.country + '</span>' +
            '<h3>' + m.name + '</h3>' +
            '<p>' + m.summary + '</p>' +
            '<div class="museum-chips">' + chips + '</div>' +
          '</div>' +
          '<div class="museum-card-foot">' +
            '<span><i class="fas fa-ticket"></i> ' + price + '</span>' +
            '<span class="museum-card-link">View guide <i class="fas fa-arrow-right"></i></span>' +
          '</div>' +
        '</a>';
      }).join('');
      return '<h2 class="museum-country-heading">' + c + ' <span>(' + byCountry[c].length + ')</span></h2>' +
             '<div class="museum-grid">' + cards + '</div>';
    }).join('');

    return '' +
    '<section class="page-hero museum-hero">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Motorcycle Museums</h1>' +
        '<p class="page-hero-sub">' + list.length + ' museums across the UK, Isle of Man &amp; Ireland — collections, admission, opening times and what to expect.</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<div class="ferry-intro">' +
          '<p>From the world\'s largest British bike collection to TT shrines on the Isle of Man, these museums make brilliant ride-out destinations. Each guide covers what\'s on display, admission, opening hours and how to plan a visit — and every museum is pinned on the <a href="/build-route">interactive Route Builder map</a> (switch on the <strong>Museums</strong> layer).</p>' +
        '</div>' +
        sections +
        '<div class="tips-callout" style="margin-top:32px">' +
          '<div class="tips-callout-icon"><i class="fas fa-map-location-dot"></i></div>' +
          '<div class="tips-callout-body">' +
            '<h4>Plan a museum ride-out</h4>' +
            '<p>Open the <a href="/build-route">Route Builder</a>, switch on the Museums layer, and build a scenic route that drops you right at the door. Admission and opening hours can change — always confirm on the museum\'s own website before setting off.</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  renderMuseumDetail(slug) {
    var m = (typeof MOTORCYCLE_MUSEUMS !== 'undefined') && MOTORCYCLE_MUSEUMS.find(function(x) { return x.slug === slug; });
    if (!m) return this.render404();

    var offers = m.offers.map(function(o) { return '<li><i class="fas fa-check-circle"></i> ' + o + '</li>'; }).join('');
    var highlights = m.highlights.map(function(h) { return '<li><i class="fas fa-star"></i> ' + h + '</li>'; }).join('');

    var d = 0.06;
    var bbox = (m.lng - d) + ',' + (m.lat - 0.035) + ',' + (m.lng + d) + ',' + (m.lat + 0.035);
    var mapSrc = 'https://www.openstreetmap.org/export/embed.html?bbox=' + bbox + '&layer=mapnik&marker=' + m.lat + ',' + m.lng;
    var osmLink = 'https://www.openstreetmap.org/?mlat=' + m.lat + '&mlon=' + m.lng + '#map=14/' + m.lat + '/' + m.lng;

    var jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Museum',
      name: m.name,
      description: m.summary,
      url: 'https://visorup.co.uk/museums/' + m.slug,
      address: { '@type': 'PostalAddress', streetAddress: m.address, addressCountry: m.country },
      geo: { '@type': 'GeoCoordinates', latitude: m.lat, longitude: m.lng },
      sameAs: m.website
    };
    if (m.phone) jsonLd.telephone = m.phone;

    return '' +
    '<section class="page-hero museum-hero">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<span class="museum-hero-badge"><i class="fas fa-landmark"></i> ' + m.region + ', ' + m.country + '</span>' +
        '<h1 class="page-hero-title">' + m.name + '</h1>' +
        '<p class="page-hero-sub">' + m.summary + '</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<nav class="breadcrumb"><a href="/">Home</a> <i class="fas fa-chevron-right"></i> <a href="/museums">Museums</a> <i class="fas fa-chevron-right"></i> <span>' + m.name + '</span></nav>' +
        '<div class="detail-grid">' +
          '<div class="detail-main">' +
            '<h2 class="detail-heading">What you\'ll find</h2>' +
            '<ul class="museum-list">' + offers + '</ul>' +
            '<h2 class="detail-heading" style="margin-top:28px">Highlights</h2>' +
            '<ul class="museum-list">' + highlights + '</ul>' +
            '<h2 class="detail-heading" style="margin-top:28px">Location</h2>' +
            '<iframe class="museum-map" title="Map of ' + m.name + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="' + mapSrc + '"></iframe>' +
            '<p class="detail-text" style="margin-top:10px"><a href="' + osmLink + '" target="_blank" rel="noopener">Open in OpenStreetMap</a> &middot; <a href="/build-route">Plan a route on the interactive map</a></p>' +
          '</div>' +
          '<div class="detail-sidebar">' +
            '<div class="info-card"><h4><i class="fas fa-ticket"></i> Admission</h4><p>' + m.admission + '</p></div>' +
            '<div class="info-card"><h4><i class="fas fa-clock"></i> Opening</h4><p>' + m.opening + '</p></div>' +
            '<div class="info-card"><h4><i class="fas fa-hourglass-half"></i> Typical visit</h4><p>' + m.duration + '</p></div>' +
            '<div class="info-card"><h4><i class="fas fa-location-dot"></i> Address</h4><p>' + m.address + '</p></div>' +
            (m.phone ? '<div class="info-card"><h4><i class="fas fa-phone"></i> Phone</h4><p>' + m.phone + '</p></div>' : '') +
            '<div class="info-card"><a href="' + m.website + '" target="_blank" rel="noopener" class="ferry-book-btn"><i class="fas fa-external-link-alt"></i> Official website</a></div>' +
          '</div>' +
        '</div>' +
        '<div class="tips-callout">' +
          '<div class="tips-callout-icon"><i class="fas fa-circle-info"></i></div>' +
          '<div class="tips-callout-body">' +
            '<h4>Before you ride out</h4>' +
            '<p>' + (m.notes ? m.notes + ' ' : '') + 'Admission prices and opening hours change seasonally — always confirm on the <a href="' + m.website + '" target="_blank" rel="noopener">official website</a> before travelling.</p>' +
          '</div>' +
        '</div>' +
        '<script type="application/ld+json">' + JSON.stringify(jsonLd) + '</script>' +
      '</div>' +
    '</section>';
  }

  renderPlanning() {
    var packingItems = [
      'Waterproofs — jacket, trousers, overboots (it\'s the UK, expect rain any day)',
      'Tank bag or tail pack with dry bags / roll-top bags',
      'Chain lube + basic toolkit (spanners, Allen keys, pliers)',
      'Tyre repair kit + mini 12V compressor',
      'Phone mount + USB charger / powerbank',
      'Offline OS Maps downloaded (no signal in Highlands/rural Wales)',
      'First aid kit (compact motorcycle-specific)',
      'Cable lock for helmets at stops',
      'Bungee cords / ROK straps for securing gear',
      'Earplugs (long motorway stretches and wind noise)',
      'Visor cleaner + microfibre cloth',
      'Spare key in a separate bag',
      'Camping: tent, sleeping bag, mat, compact stove, pot, lighter',
      'Midge head net + Smidge repellent (essential June–September in Scotland)',
      'Disc lock with reminder cable',
      'High-vis vest (for breakdowns and ferries)'
    ];

    var packingList = packingItems.map(function(item) {
      return '<li><i class="fas fa-check-circle"></i> ' + item + '</li>';
    }).join('');

    return '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/homepage.jpg">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Trip Planning Tools</h1>' +
        '<p class="page-hero-sub">Everything you need to prepare for a multi-day motorcycle tour across Britain.</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +

        '<div class="tips-callout" style="margin-bottom:40px;border-left:4px solid var(--accent);cursor:pointer;" onclick="history.pushState(null,\'\',\'/plan-trip\');site.route(\'/plan-trip\')">' +
          '<div class="tips-callout-icon" style="font-size:28px;"><i class="fas fa-wand-magic-sparkles"></i></div>' +
          '<div class="tips-callout-body">' +
            '<h4 style="font-size:18px;margin-bottom:4px;">AI Trip Planner</h4>' +
            '<p>Tell us where you\'re starting, how many days you\'ve got, and what you want to see — we\'ll build the perfect route for you. Includes overnight stops, OSRM routing, and GPX export.</p>' +
            '<span style="color:var(--accent);font-weight:600;font-size:13px;margin-top:8px;display:inline-block;">Plan My Trip <i class="fas fa-arrow-right"></i></span>' +
          '</div>' +
        '</div>' +

        '<div class="tools-grid" style="margin-bottom:48px">' +
          '<a href="/plan-trip" class="tool-card" style="text-decoration:none;color:inherit;">' +
            '<div class="tool-card-icon" style="color:var(--accent)"><i class="fas fa-wand-magic-sparkles"></i></div>' +
            '<h3>Trip Planner</h3>' +
            '<p>Tell us your start, duration and interests — we build the route for you</p>' +
          '</a>' +
          '<a href="/build-route" class="tool-card" style="text-decoration:none;color:inherit;">' +
            '<div class="tool-card-icon"><i class="fas fa-pencil-ruler"></i></div>' +
            '<h3>Route Builder</h3>' +
            '<p>Full custom route planner with elevation, weather, fuel and cost tools</p>' +
          '</a>' +
          '<div class="tool-card">' +
            '<div class="tool-card-icon"><i class="fas fa-cloud-sun"></i></div>' +
            '<h3>Weather Guide</h3>' +
            '<p>Best months for each region and how to ride safely in the rain</p>' +
          '</div>' +
          '<div class="tool-card">' +
            '<div class="tool-card-icon"><i class="fas fa-gas-pump"></i></div>' +
            '<h3>Fuel Strategy</h3>' +
            '<p>Know where to fill up in remote areas — never run dry in the Highlands</p>' +
          '</div>' +
        '</div>' +

        '<h2 class="section-heading">Motorcycle Touring Packing List</h2>' +
        '<p class="section-desc" style="margin-bottom:24px">A comprehensive packing list for multi-day British motorcycle tours. Adjust based on whether you\'re camping or using accommodation.</p>' +
        '<div class="packing-checklist">' +
          '<ul class="packing-list-site">' + packingList + '</ul>' +
        '</div>' +

        '<h2 class="section-heading" style="margin-top:48px">Fuel Strategy</h2>' +
        '<p class="section-desc" style="margin-bottom:24px">Rural Britain has sparse fuel stations. Here\'s how to avoid running dry.</p>' +
        '<div class="planning-tips-grid">' +
          '<div class="planning-tip-card">' +
            '<h4><i class="fas fa-gas-pump"></i> The Golden Rule</h4>' +
            '<p>Fill up every 100 miles. In the Scottish Highlands and rural Wales, never pass a fuel station below half tank. Plan your fills around the towns — Ullapool, Durness, Tongue, and Portree are key stops on the NC500.</p>' +
          '</div>' +
          '<div class="planning-tip-card">' +
            '<h4><i class="fas fa-exclamation-triangle"></i> Known Fuel Gaps</h4>' +
            '<p>Tyndrum to Fort William (30 miles — fine). Ullapool to Durness (60 miles — watch it). Applecross has NO fuel. Skye only has reliable fuel in Portree. Mid-Wales between Rhayader and the coast is sparse.</p>' +
          '</div>' +
          '<div class="planning-tip-card">' +
            '<h4><i class="fas fa-motorcycle"></i> Tank Ranges</h4>' +
            '<p>Know your bike\'s real touring range — it\'s less than you think with luggage and headwinds. A GSX-R1000 with a 17L tank gets around 150 miles touring. A Ninja 650 with 15L gets around 220 miles. Always carry a reserve margin.</p>' +
          '</div>' +
          '<div class="planning-tip-card">' +
            '<h4><i class="fas fa-map-marked-alt"></i> Opening Hours</h4>' +
            '<p>Rural petrol stations often close at 6pm or earlier. Some don\'t open Sundays, especially on Scottish islands. Pay-at-pump stations are your friend for late arrivals. Download the Waze or Google Maps offline fuel station layer.</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  async renderCommunity() {
    if (typeof VisorUpCommunity === 'undefined') {
      this.pageContent.innerHTML = this.renderComingSoon('Community', 'Coming soon.', 'fa-users') + this.renderFooter();
      return;
    }

    var activeTab = this._communityTab || 'new';
    var isLoggedIn = false;
    var checkLoginEl = document.getElementById('navProfileBtn');
    if (checkLoginEl && checkLoginEl.style.display !== 'none') isLoggedIn = true;

    // Bike selector from garage
    var garageBikes = [];
    try { var gr = localStorage.getItem('vu_garage_local'); if (gr) garageBikes = JSON.parse(gr); } catch(e) {}
    if (!Array.isArray(garageBikes)) garageBikes = [];
    var bikeOptionsHTML = '<option value="">Select bike</option>';
    garageBikes.forEach(function(b) {
      var label = (b.nickname ? b.nickname + ' — ' : '') + (b.make || '') + ' ' + (b.model || '');
      var val = (b.make || '') + ' ' + (b.model || '');
      bikeOptionsHTML += '<option value="' + val.trim() + '">' + label.trim() + '</option>';
    });
    bikeOptionsHTML += '<option value="__custom">Other bike...</option>';

    // Preset tags
    var presetTags = ['nc500','highlands','scotland','wales','lake-district','peak-district','camping','rain','weekend','solo','group','cafe-stop','scenic','night-ride','first-tour','sportsbike','adventure','touring','commute'];

    // Trending tags
    var trending = await VisorUpCommunity.getTrendingTags(8);
    var trendingHTML = '';
    if (trending.length > 0) {
      trendingHTML = trending.map(function(t) {
        return '<span class="feed-trending-tag" data-tag="' + t.tag + '">#' + t.tag + ' <em>' + t.count + '</em></span>';
      }).join('');
    } else {
      trendingHTML = '<p style="font-size:12px;color:var(--text-muted)">Post with tags to see trends here.</p>';
    }

    // Post counts for tabs
    var allPosts = await VisorUpCommunity.getFeed('new');
    var topPosts = await VisorUpCommunity.getFeed('top');
    var followPosts = await VisorUpCommunity.getFeed('following');
    var newCount = allPosts.length;
    var followCount = followPosts.length;

    this.pageContent.innerHTML = '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/homepage.jpg)">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Community</h1>' +
        '<p class="page-hero-sub">Ride reports, shared adventures, and activity from riders across Britain.</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<div class="feed-layout' + (!isLoggedIn ? ' feed-gated' : '') + '">' +
          '<div class="feed-main">' +
            '<div class="feed-compose">' +
              '<div class="feed-compose-header"><i class="fas fa-pen"></i> What\'s your latest ride?</div>' +
              '<textarea id="feedPostBody" class="feed-compose-body" placeholder="Tell us about your ride — the roads, the weather, the highlights..." rows="2"></textarea>' +
              '<div class="feed-compose-expand" id="feedComposeExpand" style="display:none">' +
                '<input type="text" id="feedPostTitle" class="feed-compose-title" placeholder="Give your ride a title...">' +
                '<div class="feed-compose-meta">' +
                  '<input type="number" id="feedPostMiles" placeholder="Miles" style="width:80px">' +
                  (garageBikes.length > 0
                    ? '<select id="feedPostBike" class="garage-select" style="min-width:140px">' + bikeOptionsHTML + '</select><input type="text" id="feedPostBikeCustom" class="feed-compose-title" placeholder="Enter bike..." style="display:none;flex:1">'
                    : '<input type="text" id="feedPostBike" placeholder="Bike">') +
                  '<select id="feedPostRating" class="garage-select" style="width:100px"><option value="">Rating</option><option value="5">\u2605\u2605\u2605\u2605\u2605</option><option value="4">\u2605\u2605\u2605\u2605</option><option value="3">\u2605\u2605\u2605</option><option value="2">\u2605\u2605</option><option value="1">\u2605</option></select>' +
                '</div>' +
                '<div class="feed-tag-picker" id="feedTagPicker">' +
                  '<label style="font-size:11px;font-weight:600;color:var(--text-muted);display:block;margin-bottom:6px;">Tags</label>' +
                  '<div class="feed-tag-options">' +
                    presetTags.map(function(t) { return '<span class="feed-tag-option" data-tag="' + t + '">#' + t + '</span>'; }).join('') +
                  '</div>' +
                  '<input type="text" id="feedPostCustomTag" class="feed-compose-title" placeholder="+ Add custom tag" style="margin-top:6px;font-size:12px;padding:6px 10px">' +
                '</div>' +
                '<div class="feed-compose-photos">' +
                  '<div class="photo-upload-area" id="photoUploadArea">' +
                    '<i class="fas fa-camera"></i>' +
                    '<span>Add photos (max 4)</span>' +
                    '<input type="file" id="feedPostPhotos" multiple accept="image/jpeg,image/png,image/webp" style="display:none">' +
                  '</div>' +
                  '<div class="photo-preview-grid" id="photoPreviewGrid"></div>' +
                '</div>' +
              '</div>' +
              '<div class="feed-compose-actions">' +
                '<button class="btn-primary" id="feedPostSubmit" style="font-size:13px;padding:10px 20px;"><i class="fas fa-paper-plane"></i> Post</button>' +
              '</div>' +
            '</div>' +
            '<div class="feed-search">' +
              '<i class="fas fa-search feed-search-icon"></i>' +
              '<input type="text" id="feedSearchInput" class="feed-search-input" placeholder="Search posts, tags, riders...">' +
            '</div>' +
            '<div class="feed-tabs">' +
              '<button class="feed-tab' + (activeTab === 'new' ? ' feed-tab-active' : '') + '" data-feed-tab="new"><i class="fas fa-clock"></i> New' + (newCount ? ' <em class="feed-tab-count">' + newCount + '</em>' : '') + '</button>' +
              '<button class="feed-tab' + (activeTab === 'top' ? ' feed-tab-active' : '') + '" data-feed-tab="top"><i class="fas fa-fire"></i> Top</button>' +
              '<button class="feed-tab' + (activeTab === 'following' ? ' feed-tab-active' : '') + '" data-feed-tab="following"><i class="fas fa-user-friends"></i> Following' + (followCount ? ' <em class="feed-tab-count">' + followCount + '</em>' : '') + '</button>' +
            '</div>' +
            '<div id="feedList"></div>' +
          '</div>' +
          '<div class="feed-sidebar">' +
            '<div class="feed-sidebar-card">' +
              '<h4><i class="fas fa-hashtag"></i> Trending</h4>' +
              '<div class="feed-trending">' + trendingHTML + '</div>' +
            '</div>' +
            (typeof VisorUpGamification !== 'undefined' ? '' +
              '<div class="feed-sidebar-card">' +
                '<h4><i class="fas fa-chart-line"></i> Your Stats</h4>' +
                VisorUpGamification.renderLevelBadge() +
              '</div>' : '') +
            '<div class="feed-sidebar-card">' +
              '<h4><i class="fas fa-fire"></i> Quick Actions</h4>' +
              '<a href="/build-route" class="feed-quick-link"><i class="fas fa-pencil-ruler"></i> Build a Route</a>' +
              '<a href="/guides" class="feed-quick-link"><i class="fas fa-book-open"></i> Browse Guides</a>' +
              '<a href="/destinations" class="feed-quick-link"><i class="fas fa-map-pin"></i> Explore Destinations</a>' +
              '<a href="/profile" class="feed-quick-link"><i class="fas fa-user"></i> My Profile</a>' +
            '</div>' +
            '<div class="feed-sidebar-card">' +
              '<h4><i class="fas fa-medal"></i> Recent Badges</h4>' +
              (typeof VisorUpGamification !== 'undefined' ? (function() {
                var badges = VisorUpGamification.getEarnedBadges().slice(-5).reverse();
                if (badges.length === 0) return '<p style="font-size:12px;color:var(--text-muted)">No badges yet. Start riding!</p>';
                return badges.map(function(b) {
                  var badge = BADGES.find(function(bd) { return bd.id === b.id; });
                  if (!badge) return '';
                  return '<div class="feed-badge-mini"><i class="fas ' + badge.icon + '"></i> ' + badge.name + '</div>';
                }).join('');
              })() : '') +
            '</div>' +
          '</div>' +
        '</div>' +
        (!isLoggedIn ? '<div class="feed-gate-overlay" id="feedGateOverlay">' +
          '<div class="feed-gate-box">' +
            '<i class="fas fa-users" style="font-size:36px;color:var(--accent);margin-bottom:12px;display:block"></i>' +
            '<h2 style="margin:0 0 8px;font-size:22px;color:var(--text)">Join the Community</h2>' +
            '<p style="color:var(--text-secondary);font-size:14px;margin:0 0 20px;line-height:1.5">Sign up to post ride reports, follow other riders, and join the conversation.</p>' +
            '<a href="/signup" class="btn-primary" style="font-size:14px;padding:12px 32px;text-decoration:none;display:inline-block"><i class="fas fa-user-plus"></i> Sign Up Free</a>' +
            '<a href="/login" style="display:block;margin-top:12px;font-size:13px;color:var(--accent);text-decoration:none">Already have an account? Log in</a>' +
          '</div>' +
        '</div>' : '') +
      '</div>' +
    '</section>' + this.renderFooter();

    var self = this;

    this._renderFeedTab(activeTab);

    // Expand compose form on focus
    var bodyInput = document.getElementById('feedPostBody');
    var expandSection = document.getElementById('feedComposeExpand');
    if (bodyInput && expandSection) {
      bodyInput.addEventListener('focus', function() { expandSection.style.display = ''; });
    }

    // Bike selector: handle "Other bike..." option
    var bikeSelect = document.getElementById('feedPostBike');
    var bikeCustom = document.getElementById('feedPostBikeCustom');
    if (bikeSelect && bikeSelect.tagName === 'SELECT' && bikeCustom) {
      bikeSelect.addEventListener('change', function() {
        if (bikeSelect.value === '__custom') {
          bikeSelect.style.display = 'none';
          bikeCustom.style.display = '';
          bikeCustom.focus();
        }
      });
    }

    // Tag picker
    var selectedTags = [];
    document.querySelectorAll('.feed-tag-option').forEach(function(el) {
      el.addEventListener('click', function() {
        var tag = el.dataset.tag;
        var idx = selectedTags.indexOf(tag);
        if (idx !== -1) { selectedTags.splice(idx, 1); el.classList.remove('feed-tag-selected'); }
        else { selectedTags.push(tag); el.classList.add('feed-tag-selected'); }
      });
    });
    var customTagInput = document.getElementById('feedPostCustomTag');
    if (customTagInput) {
      customTagInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          var tag = customTagInput.value.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
          if (tag && selectedTags.indexOf(tag) === -1) {
            selectedTags.push(tag);
            var span = document.createElement('span');
            span.className = 'feed-tag-option feed-tag-selected';
            span.dataset.tag = tag;
            span.textContent = '#' + tag;
            span.addEventListener('click', function() {
              var i = selectedTags.indexOf(tag);
              if (i !== -1) { selectedTags.splice(i, 1); span.remove(); }
            });
            document.querySelector('.feed-tag-options').appendChild(span);
          }
          customTagInput.value = '';
        }
      });
    }

    // Photo upload
    var pendingPhotos = [];
    var uploadArea = document.getElementById('photoUploadArea');
    var photoInput = document.getElementById('feedPostPhotos');
    var previewGrid = document.getElementById('photoPreviewGrid');

    function updatePhotoPreview() {
      previewGrid.innerHTML = '';
      pendingPhotos.forEach(function(file, idx) {
        var thumb = document.createElement('div');
        thumb.className = 'photo-preview-thumb';
        var img = document.createElement('img');
        img.src = URL.createObjectURL(file);
        var removeBtn = document.createElement('button');
        removeBtn.className = 'photo-preview-remove';
        removeBtn.innerHTML = '<i class="fas fa-times"></i>';
        removeBtn.addEventListener('click', function() {
          pendingPhotos.splice(idx, 1);
          updatePhotoPreview();
        });
        thumb.appendChild(img);
        thumb.appendChild(removeBtn);
        previewGrid.appendChild(thumb);
      });
      if (pendingPhotos.length >= 4) uploadArea.style.display = 'none';
      else uploadArea.style.display = '';
    }

    function addPhotoFiles(files) {
      var validTypes = ['image/jpeg', 'image/png', 'image/webp'];
      var maxSize = 5 * 1024 * 1024;
      for (var i = 0; i < files.length && pendingPhotos.length < 4; i++) {
        if (validTypes.indexOf(files[i].type) === -1) continue;
        if (files[i].size > maxSize) continue;
        pendingPhotos.push(files[i]);
      }
      updatePhotoPreview();
    }

    if (uploadArea && photoInput) {
      uploadArea.addEventListener('click', function(e) {
        if (e.target.closest('.photo-preview-remove')) return;
        photoInput.click();
      });
      photoInput.addEventListener('change', function() {
        if (this.files.length > 0) addPhotoFiles(this.files);
        this.value = '';
      });
      uploadArea.addEventListener('dragover', function(e) { e.preventDefault(); uploadArea.classList.add('photo-drag-over'); });
      uploadArea.addEventListener('dragleave', function() { uploadArea.classList.remove('photo-drag-over'); });
      uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadArea.classList.remove('photo-drag-over');
        if (e.dataTransfer.files.length > 0) addPhotoFiles(e.dataTransfer.files);
      });
    }

    // Post submission
    document.getElementById('feedPostSubmit').addEventListener('click', async function() {
      var body = document.getElementById('feedPostBody').value.trim();
      var titleEl = document.getElementById('feedPostTitle');
      var title = titleEl ? titleEl.value.trim() : '';
      if (!title && !body) { alert('Write something to share!'); return; }
      var submitBtn = document.getElementById('feedPostSubmit');
      var photos = [];
      if (pendingPhotos.length > 0) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Uploading...';
        photos = await VisorUpCommunity.uploadPostPhotos(pendingPhotos);
      }
      // Get bike value
      var bikeVal = '';
      var bikeSel = document.getElementById('feedPostBike');
      var bikeCust = document.getElementById('feedPostBikeCustom');
      if (bikeSel && bikeSel.tagName === 'SELECT') {
        bikeVal = (bikeSel.value === '__custom' && bikeCust) ? bikeCust.value.trim() : bikeSel.value;
      } else if (bikeSel) {
        bikeVal = bikeSel.value.trim();
      }
      await VisorUpCommunity.createPost({
        type: 'ride-report',
        title: title,
        body: body,
        photos: photos,
        miles: parseInt((document.getElementById('feedPostMiles') || {}).value) || 0,
        bike: bikeVal,
        rating: parseInt((document.getElementById('feedPostRating') || {}).value) || 0,
        tags: selectedTags.slice()
      });
      self._communityTab = 'new';
      self.renderCommunity();
    });

    // Tab switching
    document.querySelectorAll('.feed-tab').forEach(function(btn) {
      btn.addEventListener('click', function() {
        document.querySelectorAll('.feed-tab').forEach(function(b) { b.classList.remove('feed-tab-active'); });
        btn.classList.add('feed-tab-active');
        var tab = btn.dataset.feedTab;
        self._communityTab = tab;
        self._communitySearch = '';
        var searchInput = document.getElementById('feedSearchInput');
        if (searchInput) searchInput.value = '';
        self._renderFeedTab(tab);
      });
    });

    // Search
    var searchInput = document.getElementById('feedSearchInput');
    var searchTimer = null;
    if (searchInput) {
      searchInput.addEventListener('input', function() {
        clearTimeout(searchTimer);
        var q = searchInput.value.trim();
        searchTimer = setTimeout(function() {
          self._communitySearch = q;
          self._renderFeedTab(self._communityTab || 'new');
        }, 250);
      });
    }

    // Trending tag clicks (sidebar)
    document.querySelectorAll('.feed-trending-tag').forEach(function(el) {
      el.addEventListener('click', function() {
        var tag = el.dataset.tag;
        if (searchInput) searchInput.value = '#' + tag;
        self._communitySearch = '#' + tag;
        self._renderFeedTab(self._communityTab || 'new');
      });
    });

    this._initLazyImages();
  }

  async _renderFeedTab(tab) {
    var self = this;
    var feedList = document.getElementById('feedList');
    if (!feedList) return;

    // Guard against race conditions from rapid tab switches
    var renderToken = (this._feedRenderToken = (this._feedRenderToken || 0) + 1);

    var searchQuery = self._communitySearch || '';
    var posts;

    if (searchQuery) {
      if (searchQuery.charAt(0) === '#') {
        posts = await VisorUpCommunity.getPostsByTag(searchQuery.substring(1));
      } else {
        posts = await VisorUpCommunity.searchPosts(searchQuery);
      }
      if (tab === 'top') {
        posts.sort(function(a, b) {
          var sa = (a.likeCount || 0) + (a.commentCount || 0);
          var sb = (b.likeCount || 0) + (b.commentCount || 0);
          return sb - sa;
        });
      }
    } else {
      posts = await VisorUpCommunity.getFeed(tab);
    }

    // Batch-fetch liked status for all posts
    var postIds = posts.filter(function(p) { return p.type !== 'activity'; }).map(function(p) { return p.id; });
    var likedMap = await VisorUpCommunity.getLikedMap(postIds);

    // Discard stale renders from overtaken tab switches
    if (renderToken !== this._feedRenderToken) return;

    var feedHTML = '';

    if (searchQuery && posts.length === 0) {
      feedHTML = '<div class="feed-empty"><i class="fas fa-search"></i><p>No posts found for "' + searchQuery + '"</p></div>';
    } else if (posts.length === 0) {
      var emptyMsg = tab === 'following'
        ? 'You\'re not following anyone yet. Follow riders to see their posts here.'
        : tab === 'top'
        ? 'No posts yet. Be the first to share a ride report!'
        : 'No posts yet. Share your latest ride to get things started!';
      feedHTML = '<div class="feed-empty"><i class="fas fa-motorcycle"></i><p>' + emptyMsg + '</p></div>';
    } else {
      feedHTML = posts.map(function(post) { return VisorUpCommunity.renderPostCard(post, likedMap); }).join('');
    }

    feedList.innerHTML = feedHTML;

    // Bind likes
    feedList.querySelectorAll('.feed-like-btn').forEach(function(btn) {
      btn.addEventListener('click', async function() {
        var postId = btn.dataset.postId;
        var count = parseInt(btn.textContent.trim().split(' ').pop()) || 0;
        var nowLiked = await VisorUpCommunity.toggleLike(postId);
        btn.classList.toggle('feed-liked', nowLiked);
        btn.innerHTML = '<i class="fas fa-heart"></i> ' + (nowLiked ? count + 1 : Math.max(0, count - 1));
      });
    });

    // Bind comment toggles
    feedList.querySelectorAll('.feed-comment-toggle').forEach(function(btn) {
      btn.addEventListener('click', async function() {
        var postId = btn.dataset.postId;
        var section = document.getElementById('comments-' + postId);
        if (!section) return;
        var isOpen = section.style.display !== 'none';
        section.style.display = isOpen ? 'none' : '';
        if (!isOpen) {
          var comments = await VisorUpCommunity.getComments(postId);
          section.innerHTML = self._renderCommentsHTML(comments, postId);
          self._bindCommentForm(section, postId);
        }
      });
    });

    // Bind follow buttons
    feedList.querySelectorAll('.feed-follow-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var userId = btn.dataset.followUser;
        if (!userId) return;
        var isFollowing = btn.classList.contains('feed-following');
        if (isFollowing) {
          VisorUpCommunity.unfollowUser(userId);
        } else {
          VisorUpCommunity.followUser(userId);
        }
        feedList.querySelectorAll('.feed-follow-btn[data-follow-user="' + userId + '"]').forEach(function(b) {
          if (isFollowing) {
            b.classList.remove('feed-following');
            b.textContent = 'Follow';
          } else {
            b.classList.add('feed-following');
            b.textContent = 'Following';
          }
        });
      });
    });

    // Bind share buttons
    feedList.querySelectorAll('.feed-share-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var title = btn.dataset.postTitle || 'Check out this ride on VisorUp';
        var url = window.location.origin + '/community';
        if (navigator.share) {
          navigator.share({ title: title, url: url }).catch(function() {});
        } else {
          navigator.clipboard.writeText(title + ' — ' + url).then(function() {
            btn.innerHTML = '<i class="fas fa-check"></i>';
            setTimeout(function() { btn.innerHTML = '<i class="fas fa-share-nodes"></i>'; }, 1500);
          });
        }
      });
    });

    // Bind delete buttons
    feedList.querySelectorAll('.feed-delete-btn').forEach(function(btn) {
      btn.addEventListener('click', async function() {
        if (!confirm('Delete this post?')) return;
        var postId = btn.dataset.postId;
        await VisorUpCommunity.deletePost(postId);
        var postEl = btn.closest('.feed-post');
        if (postEl) postEl.remove();
      });
    });

    // Bind clickable tags on posts — filter feed by tag
    feedList.querySelectorAll('.feed-tag[data-tag]').forEach(function(el) {
      el.addEventListener('click', function() {
        var tag = el.dataset.tag;
        var searchInput = document.getElementById('feedSearchInput');
        if (searchInput) searchInput.value = '#' + tag;
        self._communitySearch = '#' + tag;
        self._renderFeedTab(self._communityTab || 'new');
      });
    });

    // Lazy load images in feed
    feedList.querySelectorAll('[data-bg]').forEach(function(el) {
      el.style.backgroundImage = 'url(' + el.dataset.bg + ')';
    });
  }

  _renderCommentsHTML(comments, postId) {
    var html = '';
    if (comments.length > 0) {
      html += comments.map(function(c) {
        var avatar = c.userAvatar
          ? '<img src="' + c.userAvatar + '" class="feed-comment-avatar" alt="">'
          : '<div class="feed-comment-avatar-ph">' + (c.userName || 'A').charAt(0).toUpperCase() + '</div>';
        return '<div class="feed-comment">' +
          avatar +
          '<div class="feed-comment-body">' +
            '<span class="feed-comment-author">' + (c.userName || 'Rider') + '</span> ' +
            '<span class="feed-comment-text">' + c.text + '</span>' +
            '<div class="feed-comment-time">' + VisorUpCommunity._timeAgo(c.createdAt) + '</div>' +
          '</div>' +
        '</div>';
      }).join('');
    }
    html += '<div class="feed-comment-form">' +
      '<input type="text" class="feed-comment-input" data-post-id="' + postId + '" placeholder="Write a comment...">' +
      '<button class="feed-comment-send" data-post-id="' + postId + '"><i class="fas fa-paper-plane"></i></button>' +
    '</div>';
    return html;
  }

  _bindCommentForm(section, postId) {
    var self = this;
    var input = section.querySelector('.feed-comment-input');
    var sendBtn = section.querySelector('.feed-comment-send');
    if (!input || !sendBtn) return;

    async function submitComment() {
      var text = input.value.trim();
      if (!text) return;
      await VisorUpCommunity.addComment(postId, text);
      var comments = await VisorUpCommunity.getComments(postId);
      section.innerHTML = self._renderCommentsHTML(comments, postId);
      self._bindCommentForm(section, postId);
      var btn = document.querySelector('.feed-comment-toggle[data-post-id="' + postId + '"]');
      if (btn) btn.innerHTML = '<i class="fas fa-comment"></i> ' + comments.length;
    }

    sendBtn.addEventListener('click', submitComment);
    input.addEventListener('keydown', function(e) { if (e.key === 'Enter') submitComment(); });
  }

  renderPackingChecklist() {
    var self = this;
    var tripTypes = [
      { id: 'day', label: 'Day Ride' },
      { id: 'weekend', label: 'Weekend Tour' },
      { id: 'week', label: 'Week Tour' },
      { id: 'camping', label: 'Camping Tour' },
      { id: 'european', label: 'European Tour' }
    ];

    var categories = [
      {
        id: 'riding-gear',
        name: 'Riding Gear',
        icon: 'fa-helmet-safety',
        items: ['Helmet', 'Jacket', 'Trousers', 'Boots', 'Gloves', 'Base layer', 'Waterproof oversuit', 'Neck tube', 'Ear plugs'],
        showFor: ['day', 'weekend', 'week', 'camping', 'european']
      },
      {
        id: 'bike-essentials',
        name: 'Bike Essentials',
        icon: 'fa-motorcycle',
        items: ['Disc lock', 'Chain lock', 'Cover', 'Toolkit', 'Tyre repair kit', 'USB charger', 'Phone mount', 'Tank bag', 'Panniers/top box'],
        showFor: ['day', 'weekend', 'week', 'camping', 'european']
      },
      {
        id: 'navigation-tech',
        name: 'Navigation & Tech',
        icon: 'fa-location-dot',
        items: ['Phone', 'Charger cable', 'Powerbank', 'Paper map (backup)', 'GoPro/camera'],
        showFor: ['day', 'weekend', 'week', 'camping', 'european']
      },
      {
        id: 'weather-safety',
        name: 'Weather & Safety',
        icon: 'fa-cloud-sun-rain',
        items: ['Hi-vis vest', 'Visor cleaner', 'Sunglasses', 'Rain gloves', 'Heated grips liner', 'First aid kit'],
        showFor: ['day', 'weekend', 'week', 'camping', 'european']
      },
      {
        id: 'camping',
        name: 'Camping',
        icon: 'fa-campground',
        items: ['Tent', 'Sleeping bag', 'Mat', 'Stove', 'Gas', 'Mug/cutlery', 'Head torch'],
        showFor: ['camping']
      },
      {
        id: 'documents',
        name: 'Documents',
        icon: 'fa-id-card',
        items: ['Driving licence', 'Insurance', 'MOT cert', 'Breakdown cover card'],
        showFor: ['day', 'weekend', 'week', 'camping', 'european']
      },
      {
        id: 'personal',
        name: 'Personal',
        icon: 'fa-suitcase',
        items: ['Cash', 'Bank card', 'Toothbrush', 'Medications', 'Spare keys', 'Plastic bags (for wet gear)'],
        showFor: ['day', 'weekend', 'week', 'camping', 'european']
      }
    ];

    var defaultTrip = 'weekend';

    function getStorageKey(tripType) {
      return 'vu_packing_' + tripType;
    }

    function loadChecked(tripType) {
      try {
        var raw = localStorage.getItem(getStorageKey(tripType));
        return raw ? JSON.parse(raw) : {};
      } catch (e) {
        return {};
      }
    }

    function saveChecked(tripType, checkedMap) {
      try {
        localStorage.setItem(getStorageKey(tripType), JSON.stringify(checkedMap));
      } catch (e) { /* storage full or unavailable */ }
    }

    function loadCustomItems(tripType) {
      try {
        var raw = localStorage.getItem(getStorageKey(tripType) + '_custom');
        return raw ? JSON.parse(raw) : {};
      } catch (e) {
        return {};
      }
    }

    function saveCustomItems(tripType, customMap) {
      try {
        localStorage.setItem(getStorageKey(tripType) + '_custom', JSON.stringify(customMap));
      } catch (e) { /* storage full or unavailable */ }
    }

    function getVisibleCategories(tripType) {
      return categories.filter(function(cat) {
        if (cat.id === 'camping' && tripType !== 'camping') return false;
        return cat.showFor.indexOf(tripType) !== -1;
      });
    }

    function getDocumentItems(tripType) {
      var base = ['Driving licence', 'Insurance', 'MOT cert', 'Breakdown cover card'];
      if (tripType === 'european') base.push('EU green card');
      return base;
    }

    function buildChecklistHTML(tripType) {
      var checkedMap = loadChecked(tripType);
      var customMap = loadCustomItems(tripType);
      var visibleCats = getVisibleCategories(tripType);
      var totalItems = 0;
      var checkedCount = 0;
      var catHTML = '';

      visibleCats.forEach(function(cat) {
        var items = cat.id === 'documents' ? getDocumentItems(tripType) : cat.items.slice();
        var customs = customMap[cat.id] || [];
        var allItems = items.concat(customs);
        var itemsHTML = '';
        allItems.forEach(function(item) {
          var itemKey = cat.id + ':' + item;
          var isChecked = !!checkedMap[itemKey];
          totalItems++;
          if (isChecked) checkedCount++;
          itemsHTML +=
            '<label class="packing-item' + (isChecked ? ' packing-item-checked' : '') + '">' +
              '<input type="checkbox" class="packing-cb" data-cat="' + cat.id + '" data-item="' + item.replace(/"/g, '&quot;') + '"' + (isChecked ? ' checked' : '') + '>' +
              '<span class="packing-item-label">' + item + '</span>' +
            '</label>';
        });
        catHTML +=
          '<div class="packing-category" data-cat-id="' + cat.id + '">' +
            '<div class="packing-category-header">' +
              '<i class="fas ' + cat.icon + '"></i>' +
              '<h3>' + cat.name + '</h3>' +
            '</div>' +
            '<div class="packing-category-items">' + itemsHTML + '</div>' +
            '<div class="packing-add-custom">' +
              '<input type="text" class="packing-custom-input" data-cat="' + cat.id + '" placeholder="Add custom item..." maxlength="60">' +
              '<button class="packing-add-btn" data-cat="' + cat.id + '"><i class="fas fa-plus"></i></button>' +
            '</div>' +
          '</div>';
      });

      var pct = totalItems > 0 ? Math.round((checkedCount / totalItems) * 100) : 0;
      var progressHTML =
        '<div class="packing-progress">' +
          '<div class="packing-progress-text"><strong>' + checkedCount + '</strong> of <strong>' + totalItems + '</strong> items packed</div>' +
          '<div class="packing-progress-bar"><div class="packing-progress-fill" style="width:' + pct + '%"></div></div>' +
        '</div>';

      return progressHTML + '<div class="packing-categories">' + catHTML + '</div>';
    }

    var tripSelectorHTML = '<div class="packing-trip-selector">';
    tripTypes.forEach(function(t) {
      tripSelectorHTML += '<button class="packing-trip-btn' + (t.id === defaultTrip ? ' packing-trip-active' : '') + '" data-trip="' + t.id + '">' + t.label + '</button>';
    });
    tripSelectorHTML += '</div>';

    this.pageContent.innerHTML = '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/homepage.jpg)">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Packing Checklist</h1>' +
        '<p class="page-hero-sub">Be prepared for every ride — never forget a thing.</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<p class="section-desc" style="max-width:720px;margin:0 auto 28px;text-align:center;line-height:1.7">' +
          'A comprehensive, interactive packing checklist for UK motorcycle touring. Select your trip type to see the right gear list — from a quick day ride through the Cotswolds to a week-long Highland adventure or a cross-Channel European tour. ' +
          'Tick off items as you pack, add your own custom gear, and your progress is saved automatically so you can come back any time.' +
        '</p>' +
        tripSelectorHTML +
        '<div id="packingChecklistBody">' + buildChecklistHTML(defaultTrip) + '</div>' +
        '<div class="packing-shop-cta">' +
          '<i class="fas fa-shopping-bag"></i>' +
          '<div class="packing-shop-cta-body">' +
            '<p><strong>Missing something?</strong> Our partner SportsBikeShop stocks everything on this list \u2014 helmets, jackets, luggage, tools, and camping gear for UK motorcycle touring.</p>' +
            '<a href="https://www.sportsbikeshop.co.uk#/28914,3714,0" target="_blank" rel="noopener sponsored">Shop at SportsBikeShop <i class="fas fa-external-link-alt" style="font-size:10px"></i></a>' +
          '</div>' +
        '</div>' +
        '<div class="packing-actions">' +
          '<button class="btn-outline packing-reset-btn" id="packingResetBtn"><i class="fas fa-rotate-left"></i> Reset All</button>' +
        '</div>' +
      '</div>' +
    '</section>' + this.renderFooter();

    // --- Wire up events ---
    var currentTrip = defaultTrip;
    var checklistBody = document.getElementById('packingChecklistBody');

    function refreshChecklist() {
      checklistBody.innerHTML = buildChecklistHTML(currentTrip);
    }

    // Trip type selector
    document.querySelectorAll('.packing-trip-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        document.querySelectorAll('.packing-trip-btn').forEach(function(b) { b.classList.remove('packing-trip-active'); });
        btn.classList.add('packing-trip-active');
        currentTrip = btn.dataset.trip;
        refreshChecklist();
      });
    });

    // Checkbox changes (delegated)
    checklistBody.addEventListener('change', function(e) {
      if (!e.target.classList.contains('packing-cb')) return;
      var catId = e.target.dataset.cat;
      var itemName = e.target.dataset.item;
      var checkedMap = loadChecked(currentTrip);
      var key = catId + ':' + itemName;
      if (e.target.checked) {
        checkedMap[key] = true;
      } else {
        delete checkedMap[key];
      }
      saveChecked(currentTrip, checkedMap);
      refreshChecklist();
    });

    // Add custom item (delegated)
    checklistBody.addEventListener('click', function(e) {
      var addBtn = e.target.closest('.packing-add-btn');
      if (!addBtn) return;
      var catId = addBtn.dataset.cat;
      var input = checklistBody.querySelector('.packing-custom-input[data-cat="' + catId + '"]');
      if (!input) return;
      var val = input.value.trim();
      if (!val) return;
      var customMap = loadCustomItems(currentTrip);
      if (!customMap[catId]) customMap[catId] = [];
      if (customMap[catId].indexOf(val) !== -1) return;
      customMap[catId].push(val);
      saveCustomItems(currentTrip, customMap);
      refreshChecklist();
    });

    checklistBody.addEventListener('keydown', function(e) {
      if (e.key !== 'Enter') return;
      var input = e.target.closest('.packing-custom-input');
      if (!input) return;
      var catId = input.dataset.cat;
      var btn = checklistBody.querySelector('.packing-add-btn[data-cat="' + catId + '"]');
      if (btn) btn.click();
    });

    // Reset all
    document.getElementById('packingResetBtn').addEventListener('click', function() {
      var checkedMap = {};
      saveChecked(currentTrip, checkedMap);
      var customMap = loadCustomItems(currentTrip);
      Object.keys(customMap).forEach(function(k) { customMap[k] = []; });
      saveCustomItems(currentTrip, customMap);
      refreshChecklist();
    });
  }

  // ── Service Tracker ──────────────────────────────────────────

  renderServiceTracker() {
    var self = this;
    var garageRaw = localStorage.getItem('vu_garage_local');
    var garageBikes = [];
    try { garageBikes = garageRaw ? JSON.parse(garageRaw) : []; } catch (e) { garageBikes = []; }
    if (!Array.isArray(garageBikes)) garageBikes = [];

    var html = '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/homepage.jpg)">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Service Tracker</h1>' +
        '<p class="page-hero-sub">Keep your bike in top shape for the road</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<p class="section-desc" style="margin-bottom:32px">Track tyre wear, chain maintenance, and service intervals for every bike in your garage. Never miss a service before a big trip.</p>';

    if (garageBikes.length === 0) {
      html += '' +
        '<div class="tips-callout" style="margin-bottom:24px">' +
          '<div class="tips-callout-icon"><i class="fas fa-motorcycle"></i></div>' +
          '<div class="tips-callout-body">' +
            '<h4>No Bikes in Your Garage</h4>' +
            '<p>Add a bike to your garage first to start tracking services, or use the tracker without a garage account.</p>' +
            '<a href="/profile" class="hero-cta" style="display:inline-flex;margin-top:12px;font-size:13px;"><i class="fas fa-plus"></i> Add a Bike</a>' +
          '</div>' +
        '</div>' +
        '<div style="margin-bottom:32px">' +
          '<p style="color:var(--text-muted);font-size:14px;margin-bottom:12px"><strong>Or use without garage:</strong></p>' +
          '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
            '<input type="text" id="stQuickBikeName" placeholder="e.g. My Honda CB500" style="padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;flex:1;min-width:200px">' +
            '<button id="stQuickBikeAdd" class="btn-primary" style="white-space:nowrap"><i class="fas fa-plus"></i> Start Tracking</button>' +
          '</div>' +
        '</div>';
      html += '</div></section>';
      this.pageContent.innerHTML = html + this.renderFooter();

      var addBtn = document.getElementById('stQuickBikeAdd');
      if (addBtn) {
        addBtn.addEventListener('click', function() {
          var nameInput = document.getElementById('stQuickBikeName');
          var name = nameInput ? nameInput.value.trim() : '';
          if (!name) { nameInput.focus(); return; }
          var quickBike = { id: 'quick_' + Date.now(), make: name, model: '', nickname: name };
          localStorage.setItem('vu_garage_local', JSON.stringify([quickBike]));
          self.renderServiceTracker();
        });
      }
      return;
    }

    // Bike selector
    var bikeOptions = garageBikes.map(function(b) {
      var label = (b.nickname || ((b.make || '') + ' ' + (b.model || '')).trim()) || 'Bike ' + b.id;
      return '<option value="' + b.id + '">' + label + '</option>';
    }).join('');

    html += '' +
      '<div style="margin-bottom:24px">' +
        '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px;">Select Bike</label>' +
        '<select id="stBikeSelector" style="width:100%;max-width:400px;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;">' +
          bikeOptions +
        '</select>' +
      '</div>' +
      '<div id="stDashboard"></div>' +
    '</div></section>';

    this.pageContent.innerHTML = html + this.renderFooter();

    var selector = document.getElementById('stBikeSelector');
    var dashboard = document.getElementById('stDashboard');

    function getStatusColour(pct) {
      if (pct < 50) return '#22c55e';
      if (pct <= 80) return '#f59e0b';
      return '#ef4444';
    }

    function getStatusLabel(pct) {
      if (pct < 50) return 'Good';
      if (pct <= 80) return 'Due Soon';
      return 'Overdue';
    }

    function loadData(bikeId) {
      var raw = localStorage.getItem('vu_service_' + bikeId);
      var defaults = {
        tyreFrontBrand: '', tyreFrontDate: '', tyreFrontMiles: 0, tyreFrontLife: 8000,
        tyreRearBrand: '', tyreRearDate: '', tyreRearMiles: 0, tyreRearLife: 8000,
        chainDate: '', chainMiles: 0, chainInterval: 500,
        oilDate: '', oilMiles: 0, oilInterval: 6000,
        serviceDate: '', serviceMiles: 0, serviceInterval: 6000
      };
      if (!raw) return defaults;
      try { var parsed = JSON.parse(raw); return Object.assign({}, defaults, parsed); } catch (e) { return defaults; }
    }

    function saveData(bikeId, data) {
      localStorage.setItem('vu_service_' + bikeId, JSON.stringify(data));
    }

    function progressBar(miles, interval) {
      var pct = interval > 0 ? Math.min(Math.round((miles / interval) * 100), 100) : 0;
      var colour = getStatusColour(pct);
      return '<div style="display:flex;align-items:center;gap:12px;margin-top:8px">' +
        '<div style="flex:1;height:10px;border-radius:5px;background:var(--border);overflow:hidden">' +
          '<div style="width:' + pct + '%;height:100%;background:' + colour + ';border-radius:5px;transition:width 0.3s"></div>' +
        '</div>' +
        '<span style="font-size:13px;font-weight:600;color:' + colour + ';min-width:80px;text-align:right">' + pct + '% — ' + getStatusLabel(pct) + '</span>' +
      '</div>';
    }

    function renderServiceCard(icon, title, fields, data, bikeId) {
      var rows = fields.map(function(f) {
        var val = data[f.key] !== undefined ? data[f.key] : '';
        var inputType = f.type || 'text';
        return '<div style="margin-bottom:12px">' +
          '<label style="display:block;font-size:12px;font-weight:600;color:var(--text-muted);margin-bottom:4px">' + f.label + '</label>' +
          '<input type="' + inputType + '" data-key="' + f.key + '" value="' + val + '" ' +
            'style="width:100%;padding:8px 12px;border-radius:6px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:13px" ' +
            (f.placeholder ? 'placeholder="' + f.placeholder + '"' : '') + '>' +
        '</div>';
      }).join('');

      var bar = '';
      if (typeof fields[fields.length - 1] !== 'undefined') {
        var milesField = fields.find(function(f) { return f.key.indexOf('Miles') > -1; });
        var intervalField = fields.find(function(f) { return f.key.indexOf('Interval') > -1 || f.key.indexOf('Life') > -1; });
        if (milesField && intervalField) {
          bar = progressBar(parseInt(data[milesField.key]) || 0, parseInt(data[intervalField.key]) || 1);
        }
      }

      return '<div class="info-card" style="margin-bottom:20px">' +
        '<h4 style="margin-bottom:12px"><i class="fas ' + icon + '"></i> ' + title + '</h4>' +
        rows +
        bar +
        '<button class="btn-primary st-log-btn" data-section="' + title + '" data-bike="' + bikeId + '" style="margin-top:12px;font-size:13px;padding:8px 16px"><i class="fas fa-check"></i> Log Service</button>' +
      '</div>';
    }

    function renderDashboard(bikeId) {
      var data = loadData(bikeId);

      var content = '' +
        '<div class="detail-grid">' +
          '<div class="detail-main">' +
            renderServiceCard('fa-circle', 'Front Tyre', [
              { key: 'tyreFrontBrand', label: 'Brand / Model', placeholder: 'e.g. Michelin Road 6' },
              { key: 'tyreFrontDate', label: 'Date Fitted', type: 'date' },
              { key: 'tyreFrontMiles', label: 'Miles Since Fitted', type: 'number', placeholder: '0' },
              { key: 'tyreFrontLife', label: 'Expected Life (miles)', type: 'number', placeholder: '8000' }
            ], data, bikeId) +
            renderServiceCard('fa-circle', 'Rear Tyre', [
              { key: 'tyreRearBrand', label: 'Brand / Model', placeholder: 'e.g. Michelin Road 6' },
              { key: 'tyreRearDate', label: 'Date Fitted', type: 'date' },
              { key: 'tyreRearMiles', label: 'Miles Since Fitted', type: 'number', placeholder: '0' },
              { key: 'tyreRearLife', label: 'Expected Life (miles)', type: 'number', placeholder: '8000' }
            ], data, bikeId) +
            renderServiceCard('fa-link', 'Chain', [
              { key: 'chainDate', label: 'Last Cleaned / Lubed', type: 'date' },
              { key: 'chainMiles', label: 'Miles Since Service', type: 'number', placeholder: '0' },
              { key: 'chainInterval', label: 'Service Interval (miles)', type: 'number', placeholder: '500' }
            ], data, bikeId) +
          '</div>' +
          '<div class="detail-sidebar">' +
            renderServiceCard('fa-oil-can', 'Oil', [
              { key: 'oilDate', label: 'Last Changed', type: 'date' },
              { key: 'oilMiles', label: 'Miles Since Change', type: 'number', placeholder: '0' },
              { key: 'oilInterval', label: 'Change Interval (miles)', type: 'number', placeholder: '6000' }
            ], data, bikeId) +
            renderServiceCard('fa-wrench', 'General Service', [
              { key: 'serviceDate', label: 'Last Service Date', type: 'date' },
              { key: 'serviceMiles', label: 'Miles Since Service', type: 'number', placeholder: '0' },
              { key: 'serviceInterval', label: 'Service Interval (miles)', type: 'number', placeholder: '6000' }
            ], data, bikeId) +
            '<div class="tips-callout" style="margin-top:8px">' +
              '<div class="tips-callout-icon"><i class="fas fa-lightbulb"></i></div>' +
              '<div class="tips-callout-body">' +
                '<h4>Pre-Trip Check</h4>' +
                '<p>Before any big ride, check tyre pressures, chain tension and oil level. A few minutes in the garage can save a breakdown on the A87.</p>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      dashboard.innerHTML = content;

      // Save on input change
      dashboard.addEventListener('input', function(e) {
        if (e.target.dataset.key) {
          var current = loadData(bikeId);
          var key = e.target.dataset.key;
          current[key] = e.target.type === 'number' ? (parseInt(e.target.value) || 0) : e.target.value;
          saveData(bikeId, current);
          // Re-render progress bars
          var card = e.target.closest('.info-card');
          if (card) {
            var milesInput = card.querySelector('input[data-key*="Miles"]');
            var intervalInput = card.querySelector('input[data-key*="Life"]') || card.querySelector('input[data-key*="Interval"]');
            if (milesInput && intervalInput) {
              var barContainer = card.querySelector('div[style*="display:flex"][style*="align-items:center"]');
              if (barContainer) {
                var temp = document.createElement('div');
                temp.innerHTML = progressBar(parseInt(milesInput.value) || 0, parseInt(intervalInput.value) || 1);
                barContainer.parentNode.replaceChild(temp.firstChild, barContainer);
              }
            }
          }
        }
      });

      // Log service buttons — reset miles to 0 and date to today
      dashboard.addEventListener('click', function(e) {
        var btn = e.target.closest('.st-log-btn');
        if (!btn) return;
        var current = loadData(bikeId);
        var today = new Date().toISOString().split('T')[0];
        var section = btn.dataset.section;
        if (section === 'Front Tyre') { current.tyreFrontMiles = 0; current.tyreFrontDate = today; }
        else if (section === 'Rear Tyre') { current.tyreRearMiles = 0; current.tyreRearDate = today; }
        else if (section === 'Chain') { current.chainMiles = 0; current.chainDate = today; }
        else if (section === 'Oil') { current.oilMiles = 0; current.oilDate = today; }
        else if (section === 'General Service') { current.serviceMiles = 0; current.serviceDate = today; }
        saveData(bikeId, current);
        renderDashboard(bikeId);
      });
    }

    if (selector) {
      renderDashboard(selector.value);
      selector.addEventListener('change', function() {
        renderDashboard(selector.value);
      });
    }
  }

  // ── MOT & Tax Tracker ────────────────────────────────────────

  renderMOTChecker() {
    var self = this;
    var storageKey = 'vu_mot_reminders';

    function loadVehicles() {
      var raw = localStorage.getItem(storageKey);
      try { return raw ? JSON.parse(raw) : []; } catch (e) { return []; }
    }

    function saveVehicles(vehicles) {
      localStorage.setItem(storageKey, JSON.stringify(vehicles));
    }

    function daysUntil(dateStr) {
      if (!dateStr) return null;
      var expiry = new Date(dateStr);
      var today = new Date();
      today.setHours(0, 0, 0, 0);
      expiry.setHours(0, 0, 0, 0);
      return Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
    }

    function statusBadge(days) {
      if (days === null) return '<span style="color:var(--text-muted);font-size:13px">Not set</span>';
      if (days < 0) return '<span style="display:inline-block;padding:3px 10px;border-radius:6px;background:#ef4444;color:#fff;font-size:12px;font-weight:700">Expired ' + Math.abs(days) + ' days ago!</span>';
      if (days === 0) return '<span style="display:inline-block;padding:3px 10px;border-radius:6px;background:#ef4444;color:#fff;font-size:12px;font-weight:700">Expires today!</span>';
      if (days <= 30) return '<span style="display:inline-block;padding:3px 10px;border-radius:6px;background:#ef4444;color:#fff;font-size:12px;font-weight:700">' + days + ' days</span>';
      if (days <= 60) return '<span style="display:inline-block;padding:3px 10px;border-radius:6px;background:#f59e0b;color:#000;font-size:12px;font-weight:700">' + days + ' days</span>';
      return '<span style="display:inline-block;padding:3px 10px;border-radius:6px;background:#22c55e;color:#fff;font-size:12px;font-weight:700">' + days + ' days</span>';
    }

    function renderVehicleCard(v, idx) {
      var motDays = daysUntil(v.motExpiry);
      var taxDays = daysUntil(v.taxExpiry);
      var insDays = daysUntil(v.insuranceExpiry);

      return '<div class="info-card" style="margin-bottom:16px">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px">' +
          '<h4 style="margin:0"><i class="fas fa-motorcycle"></i> ' + (v.registration || 'Unknown').toUpperCase() + '</h4>' +
          '<button class="mot-delete-btn" data-idx="' + idx + '" title="Remove vehicle" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:16px;padding:4px 8px"><i class="fas fa-trash"></i></button>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:16px;margin-top:16px">' +
          '<div>' +
            '<div style="font-size:12px;font-weight:600;color:var(--text-muted);margin-bottom:4px">MOT Expiry</div>' +
            '<div style="font-size:14px;margin-bottom:6px">' + (v.motExpiry || '—') + '</div>' +
            statusBadge(motDays) +
          '</div>' +
          '<div>' +
            '<div style="font-size:12px;font-weight:600;color:var(--text-muted);margin-bottom:4px">Tax Expiry</div>' +
            '<div style="font-size:14px;margin-bottom:6px">' + (v.taxExpiry || '—') + '</div>' +
            statusBadge(taxDays) +
          '</div>' +
          '<div>' +
            '<div style="font-size:12px;font-weight:600;color:var(--text-muted);margin-bottom:4px">Insurance Expiry</div>' +
            '<div style="font-size:14px;margin-bottom:6px">' + (v.insuranceExpiry || '—') + '</div>' +
            statusBadge(insDays) +
          '</div>' +
        '</div>' +
      '</div>';
    }

    function render() {
      var vehicles = loadVehicles();
      var vehicleCards = '';
      if (vehicles.length === 0) {
        vehicleCards = '<div class="tips-callout" style="margin-bottom:24px">' +
          '<div class="tips-callout-icon"><i class="fas fa-clipboard-list"></i></div>' +
          '<div class="tips-callout-body">' +
            '<h4>No Vehicles Added</h4>' +
            '<p>Add your first vehicle below to start tracking MOT, tax, and insurance dates.</p>' +
          '</div>' +
        '</div>';
      } else {
        vehicleCards = vehicles.map(function(v, i) { return renderVehicleCard(v, i); }).join('');
      }

      var dashHTML = '' +
        '<div id="motVehicleList">' + vehicleCards + '</div>' +
        '<div class="tips-callout" style="margin-top:24px;border-left:4px solid var(--accent)">' +
          '<div class="tips-callout-icon"><i class="fas fa-exclamation-triangle"></i></div>' +
          '<div class="tips-callout-body">' +
            '<h4>Pre-Trip Check</h4>' +
            '<p>Make sure MOT, tax and insurance are all valid before you ride. Riding without any of these is an offence and could invalidate your cover entirely.</p>' +
          '</div>' +
        '</div>' +
        '<div class="info-card" style="margin-top:32px">' +
          '<h4 style="margin-bottom:16px"><i class="fas fa-plus-circle"></i> Add Vehicle</h4>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px">' +
            '<div>' +
              '<label style="display:block;font-size:12px;font-weight:600;color:var(--text-muted);margin-bottom:4px">Registration</label>' +
              '<input type="text" id="motRegInput" placeholder="e.g. AB12 CDE" style="width:100%;padding:8px 12px;border-radius:6px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;text-transform:uppercase">' +
            '</div>' +
            '<div>' +
              '<label style="display:block;font-size:12px;font-weight:600;color:var(--text-muted);margin-bottom:4px">MOT Expiry</label>' +
              '<input type="date" id="motExpiryInput" style="width:100%;padding:8px 12px;border-radius:6px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px">' +
            '</div>' +
            '<div>' +
              '<label style="display:block;font-size:12px;font-weight:600;color:var(--text-muted);margin-bottom:4px">Tax Expiry</label>' +
              '<input type="date" id="motTaxInput" style="width:100%;padding:8px 12px;border-radius:6px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px">' +
            '</div>' +
            '<div>' +
              '<label style="display:block;font-size:12px;font-weight:600;color:var(--text-muted);margin-bottom:4px">Insurance Expiry</label>' +
              '<input type="date" id="motInsuranceInput" style="width:100%;padding:8px 12px;border-radius:6px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px">' +
            '</div>' +
          '</div>' +
          '<button id="motAddBtn" class="btn-primary" style="margin-top:16px;font-size:13px;padding:8px 20px"><i class="fas fa-plus"></i> Add Vehicle</button>' +
        '</div>';

      var container = document.getElementById('motDashboard');
      if (container) container.innerHTML = dashHTML;

      // Delete handler
      var deleteButtons = container ? container.querySelectorAll('.mot-delete-btn') : [];
      deleteButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
          var idx = parseInt(btn.dataset.idx);
          var list = loadVehicles();
          list.splice(idx, 1);
          saveVehicles(list);
          render();
        });
      });

      // Add handler
      var addBtn = document.getElementById('motAddBtn');
      if (addBtn) {
        addBtn.addEventListener('click', function() {
          var reg = document.getElementById('motRegInput');
          var mot = document.getElementById('motExpiryInput');
          var tax = document.getElementById('motTaxInput');
          var ins = document.getElementById('motInsuranceInput');
          var regVal = reg ? reg.value.trim() : '';
          if (!regVal) { if (reg) reg.focus(); return; }
          var vehicle = {
            registration: regVal.toUpperCase(),
            motExpiry: mot ? mot.value : '',
            taxExpiry: tax ? tax.value : '',
            insuranceExpiry: ins ? ins.value : ''
          };
          var list = loadVehicles();
          list.push(vehicle);
          saveVehicles(list);
          render();
        });
      }
    }

    var pageHTML = '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/homepage.jpg)">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">MOT & Tax Tracker</h1>' +
        '<p class="page-hero-sub">Never ride with an expired MOT</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<p class="section-desc" style="margin-bottom:32px">Keep track of MOT, tax, and insurance expiry dates for all your bikes. Get a clear dashboard showing what needs renewing and when.</p>' +
        '<div id="motDashboard"></div>' +
      '</div>' +
    '</section>';

    this.pageContent.innerHTML = pageHTML + this.renderFooter();
    render();
  }

  renderCostCalculator() {
    var inputStyle = 'width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:8px;font-size:15px;background:var(--card-bg);color:var(--text);';
    var labelStyle = 'display:block;font-weight:600;margin-bottom:6px;font-size:14px;';
    var presetStyle = 'padding:4px 10px;border:1px solid var(--border);border-radius:16px;background:var(--card-bg);color:var(--text);cursor:pointer;font-size:12px;transition:all 0.2s;';

    this.pageContent.innerHTML = '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/homepage.jpg)">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Ride Cost Calculator</h1>' +
        '<p class="page-hero-sub">Work out what your next motorcycle trip will cost. Enter your route details and we\'ll break down fuel, accommodation, food, and extras.</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;margin-bottom:32px;">' +

          '<div>' +
            '<label style="' + labelStyle + '">Trip Distance (miles)</label>' +
            '<input type="number" id="ccDistance" value="0" min="0" style="' + inputStyle + '" />' +
            '<small style="color:var(--muted);display:block;margin-top:4px;">Use our <a href="/build-route">Route Builder</a> to calculate exact distance</small>' +
          '</div>' +

          '<div>' +
            '<label style="' + labelStyle + '">Number of Days</label>' +
            '<input type="number" id="ccDays" value="1" min="1" style="' + inputStyle + '" />' +
          '</div>' +

          '<div>' +
            '<label style="' + labelStyle + '">Bike\'s MPG</label>' +
            '<input type="number" id="ccMpg" value="50" min="1" style="' + inputStyle + '" />' +
            '<div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">' +
              '<button class="cc-preset" data-target="ccMpg" data-value="40" style="' + presetStyle + '">Sportsbike ~40</button>' +
              '<button class="cc-preset" data-target="ccMpg" data-value="50" style="' + presetStyle + '">Tourer ~50</button>' +
              '<button class="cc-preset" data-target="ccMpg" data-value="45" style="' + presetStyle + '">Adventure ~45</button>' +
              '<button class="cc-preset" data-target="ccMpg" data-value="65" style="' + presetStyle + '">Small bike ~65</button>' +
            '</div>' +
          '</div>' +

          '<div>' +
            '<label style="' + labelStyle + '">Fuel Price per Litre (£)</label>' +
            '<input type="number" id="ccFuelPrice" value="1.45" min="0" step="0.01" style="' + inputStyle + '" />' +
          '</div>' +

          '<div>' +
            '<label style="' + labelStyle + '">Accommodation per Night (£)</label>' +
            '<input type="number" id="ccAccom" value="0" min="0" style="' + inputStyle + '" />' +
            '<div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">' +
              '<button class="cc-preset" data-target="ccAccom" data-value="0" style="' + presetStyle + '">Wild camping £0</button>' +
              '<button class="cc-preset" data-target="ccAccom" data-value="15" style="' + presetStyle + '">Camping £15</button>' +
              '<button class="cc-preset" data-target="ccAccom" data-value="70" style="' + presetStyle + '">B&amp;B £70</button>' +
              '<button class="cc-preset" data-target="ccAccom" data-value="100" style="' + presetStyle + '">Hotel £100</button>' +
            '</div>' +
          '</div>' +

          '<div>' +
            '<label style="' + labelStyle + '">Food per Day (£)</label>' +
            '<input type="number" id="ccFood" value="25" min="0" style="' + inputStyle + '" />' +
            '<div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">' +
              '<button class="cc-preset" data-target="ccFood" data-value="15" style="' + presetStyle + '">Self-catering £15</button>' +
              '<button class="cc-preset" data-target="ccFood" data-value="30" style="' + presetStyle + '">Pub grub £30</button>' +
              '<button class="cc-preset" data-target="ccFood" data-value="50" style="' + presetStyle + '">Restaurants £50</button>' +
            '</div>' +
          '</div>' +

          '<div>' +
            '<label style="' + labelStyle + '">Ferry Costs (£)</label>' +
            '<input type="number" id="ccFerry" value="0" min="0" style="' + inputStyle + '" />' +
          '</div>' +

          '<div>' +
            '<label style="' + labelStyle + '">Extras (£)</label>' +
            '<input type="number" id="ccExtras" value="0" min="0" style="' + inputStyle + '" />' +
            '<small style="color:var(--muted);display:block;margin-top:4px;">Attractions, parking, tolls, etc.</small>' +
          '</div>' +

        '</div>' +

        '<div id="ccResults" style="background:var(--card-bg);border:1px solid var(--border);border-radius:12px;padding:24px;margin-bottom:24px;"></div>' +
        '<div id="ccChart" style="margin-bottom:24px;"></div>' +

        '<div style="display:flex;gap:12px;margin-top:24px;">' +
          '<button id="ccSave" class="hero-cta" style="display:inline-flex;align-items:center;gap:8px;"><i class="fas fa-save"></i> Save Estimate</button>' +
          '<button id="ccShare" class="btn-outline" style="display:inline-flex;align-items:center;gap:8px;"><i class="fas fa-share-alt"></i> Share</button>' +
        '</div>' +

      '</div>' +
    '</section>' + this.renderFooter();

    // ── Live cost calculation ──────────────────────────────────
    function updateCalc() {
      var distance = parseFloat(document.getElementById('ccDistance').value) || 0;
      var days = parseInt(document.getElementById('ccDays').value) || 1;
      var mpg = parseFloat(document.getElementById('ccMpg').value) || 50;
      var fuelPrice = parseFloat(document.getElementById('ccFuelPrice').value) || 1.45;
      var accomRate = parseFloat(document.getElementById('ccAccom').value) || 0;
      var foodRate = parseFloat(document.getElementById('ccFood').value) || 0;
      var ferry = parseFloat(document.getElementById('ccFerry').value) || 0;
      var extras = parseFloat(document.getElementById('ccExtras').value) || 0;

      var nights = Math.max(days - 1, 0);
      var fuelCost = distance / mpg * 4.546 * fuelPrice;
      var accomTotal = nights * accomRate;
      var foodTotal = days * foodRate;
      var total = fuelCost + accomTotal + foodTotal + ferry + extras;
      var costPerDay = days > 0 ? total / days : 0;
      var costPerMile = distance > 0 ? total / distance : 0;

      var resultsEl = document.getElementById('ccResults');
      if (resultsEl) {
        resultsEl.innerHTML = '' +
          '<h3 style="margin:0 0 16px;font-size:18px;"><i class="fas fa-receipt" style="margin-right:8px;color:var(--accent);"></i>Cost Breakdown</h3>' +
          '<div style="display:grid;grid-template-columns:1fr auto;gap:8px 16px;font-size:15px;">' +
            '<span><i class="fas fa-gas-pump" style="width:20px;color:#3b82f6;"></i> Fuel cost</span><span style="text-align:right;">£' + fuelCost.toFixed(2) + '</span>' +
            '<span><i class="fas fa-bed" style="width:20px;color:#10b981;"></i> Accommodation (' + nights + ' night' + (nights !== 1 ? 's' : '') + ')</span><span style="text-align:right;">£' + accomTotal.toFixed(2) + '</span>' +
            '<span><i class="fas fa-utensils" style="width:20px;color:#f59e0b;"></i> Food (' + days + ' day' + (days !== 1 ? 's' : '') + ')</span><span style="text-align:right;">£' + foodTotal.toFixed(2) + '</span>' +
            '<span><i class="fas fa-ship" style="width:20px;color:#8b5cf6;"></i> Ferry costs</span><span style="text-align:right;">£' + ferry.toFixed(2) + '</span>' +
            '<span><i class="fas fa-ticket" style="width:20px;color:#6b7280;"></i> Extras</span><span style="text-align:right;">£' + extras.toFixed(2) + '</span>' +
          '</div>' +
          '<hr style="border:none;border-top:2px solid var(--accent);margin:16px 0;" />' +
          '<div style="display:grid;grid-template-columns:1fr auto;gap:8px 16px;">' +
            '<span style="font-size:20px;font-weight:700;">TOTAL</span><span style="font-size:20px;font-weight:700;text-align:right;color:var(--accent);">£' + total.toFixed(2) + '</span>' +
            '<span style="font-size:14px;color:var(--muted);">Cost per day</span><span style="font-size:14px;color:var(--muted);text-align:right;">£' + costPerDay.toFixed(2) + '</span>' +
            '<span style="font-size:14px;color:var(--muted);">Cost per mile</span><span style="font-size:14px;color:var(--muted);text-align:right;">£' + costPerMile.toFixed(2) + '</span>' +
          '</div>';
      }

      var chartEl = document.getElementById('ccChart');
      if (chartEl) {
        var items = [
          { label: 'Fuel', value: fuelCost, color: '#3b82f6' },
          { label: 'Accommodation', value: accomTotal, color: '#10b981' },
          { label: 'Food', value: foodTotal, color: '#f59e0b' },
          { label: 'Ferry', value: ferry, color: '#8b5cf6' },
          { label: 'Extras', value: extras, color: '#6b7280' }
        ];
        var chartTotal = total > 0 ? total : 1;
        var barHtml = '<div style="display:flex;height:32px;border-radius:8px;overflow:hidden;margin-bottom:12px;background:var(--border);">';
        items.forEach(function(item) {
          var pct = item.value / chartTotal * 100;
          if (pct > 0) {
            barHtml += '<div style="width:' + pct + '%;background:' + item.color + ';min-width:2px;transition:width 0.3s;" title="' + item.label + ': £' + item.value.toFixed(2) + '"></div>';
          }
        });
        barHtml += '</div>';
        barHtml += '<div style="display:flex;gap:16px;flex-wrap:wrap;">';
        items.forEach(function(item) {
          barHtml += '<div style="display:flex;align-items:center;gap:6px;font-size:13px;"><span style="width:12px;height:12px;border-radius:3px;background:' + item.color + ';display:inline-block;"></span>' + item.label + ' £' + item.value.toFixed(2) + '</div>';
        });
        barHtml += '</div>';
        chartEl.innerHTML = barHtml;
      }
    }

    // Bind input listeners for live updating
    var inputIds = ['ccDistance', 'ccDays', 'ccMpg', 'ccFuelPrice', 'ccAccom', 'ccFood', 'ccFerry', 'ccExtras'];
    inputIds.forEach(function(id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', updateCalc);
        el.addEventListener('change', updateCalc);
      }
    });

    // Preset button handlers
    document.querySelectorAll('.cc-preset').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var target = btn.getAttribute('data-target');
        var value = btn.getAttribute('data-value');
        var el = document.getElementById(target);
        if (el) {
          el.value = value;
          updateCalc();
        }
      });
    });

    // Save Estimate — store to localStorage
    var saveBtn = document.getElementById('ccSave');
    if (saveBtn) {
      saveBtn.addEventListener('click', function() {
        var estimate = {
          date: new Date().toISOString(),
          distance: parseFloat(document.getElementById('ccDistance').value) || 0,
          days: parseInt(document.getElementById('ccDays').value) || 1,
          mpg: parseFloat(document.getElementById('ccMpg').value) || 50,
          fuelPrice: parseFloat(document.getElementById('ccFuelPrice').value) || 1.45,
          accomRate: parseFloat(document.getElementById('ccAccom').value) || 0,
          foodRate: parseFloat(document.getElementById('ccFood').value) || 0,
          ferry: parseFloat(document.getElementById('ccFerry').value) || 0,
          extras: parseFloat(document.getElementById('ccExtras').value) || 0
        };
        var nights = Math.max(estimate.days - 1, 0);
        estimate.total = (estimate.distance / estimate.mpg * 4.546 * estimate.fuelPrice) + (nights * estimate.accomRate) + (estimate.days * estimate.foodRate) + estimate.ferry + estimate.extras;
        var saved = [];
        try { saved = JSON.parse(localStorage.getItem('visorup_cost_estimates') || '[]'); } catch(e) { saved = []; }
        saved.push(estimate);
        localStorage.setItem('visorup_cost_estimates', JSON.stringify(saved));
        saveBtn.innerHTML = '<i class="fas fa-check"></i> Saved!';
        setTimeout(function() { saveBtn.innerHTML = '<i class="fas fa-save"></i> Save Estimate'; }, 2000);
      });
    }

    // Share — copy text summary to clipboard
    var shareBtn = document.getElementById('ccShare');
    if (shareBtn) {
      shareBtn.addEventListener('click', function() {
        var distance = parseFloat(document.getElementById('ccDistance').value) || 0;
        var days = parseInt(document.getElementById('ccDays').value) || 1;
        var nights = Math.max(days - 1, 0);
        var mpg = parseFloat(document.getElementById('ccMpg').value) || 50;
        var fuelPrice = parseFloat(document.getElementById('ccFuelPrice').value) || 1.45;
        var accomRate = parseFloat(document.getElementById('ccAccom').value) || 0;
        var foodRate = parseFloat(document.getElementById('ccFood').value) || 0;
        var ferry = parseFloat(document.getElementById('ccFerry').value) || 0;
        var extras = parseFloat(document.getElementById('ccExtras').value) || 0;
        var fuelCost = distance / mpg * 4.546 * fuelPrice;
        var accomTotal = nights * accomRate;
        var foodTotal = days * foodRate;
        var total = fuelCost + accomTotal + foodTotal + ferry + extras;

        var text = 'Motorcycle Trip Cost Estimate\n' +
          '------------------------\n' +
          'Distance: ' + distance + ' miles | ' + days + ' day' + (days !== 1 ? 's' : '') + '\n' +
          'Fuel: £' + fuelCost.toFixed(2) + ' (' + mpg + ' MPG @ £' + fuelPrice.toFixed(2) + '/L)\n' +
          'Accommodation: £' + accomTotal.toFixed(2) + ' (' + nights + ' night' + (nights !== 1 ? 's' : '') + ')\n' +
          'Food: £' + foodTotal.toFixed(2) + '\n' +
          'Ferry: £' + ferry.toFixed(2) + '\n' +
          'Extras: £' + extras.toFixed(2) + '\n' +
          '------------------------\n' +
          'TOTAL: £' + total.toFixed(2) + '\n' +
          'Calculated at visorup.com';

        if (navigator.clipboard) {
          navigator.clipboard.writeText(text).then(function() {
            shareBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(function() { shareBtn.innerHTML = '<i class="fas fa-share-alt"></i> Share'; }, 2000);
          });
        }
      });
    }

    // Run initial calculation
    updateCalc();
  }

  renderEmergencyCard() {
    var self = this;
    var saved = {};
    try { saved = JSON.parse(localStorage.getItem('vu_emergency_card')) || {}; } catch(e) { saved = {}; }

    var bloodTypes = ['A+','A-','B+','B-','AB+','AB-','O+','O-','Unknown'];
    var bloodOptions = bloodTypes.map(function(bt) {
      return '<option value="' + bt + '"' + (saved.bloodType === bt ? ' selected' : '') + '>' + bt + '</option>';
    }).join('');

    this.pageContent.innerHTML = '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/homepage.jpg)">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Emergency Info Card</h1>' +
        '<p class="page-hero-sub">Ride prepared \u2014 carry your ICE details everywhere</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<p class="section-desc" style="max-width:720px;margin:0 auto 32px;text-align:center;">Create a printable emergency card with your medical info, ICE contacts, and breakdown cover details. Print it, laminate it, and keep it in your jacket.</p>' +

        '<div class="ice-layout">' +

          '<div>' +
            '<div class="ice-form-section">' +
              '<h3 class="ice-form-heading"><i class="fas fa-user"></i> Rider Info</h3>' +
              '<label class="ice-label">Full Name</label>' +
              '<input type="text" class="ice-input" id="iceFullName" placeholder="Your full name" value="' + (saved.fullName || '').replace(/"/g, '&quot;') + '">' +
              '<label class="ice-label">Blood Type</label>' +
              '<select class="ice-input" id="iceBloodType"><option value="">Select</option>' + bloodOptions + '</select>' +
              '<label class="ice-label">Allergies / Medical Conditions</label>' +
              '<textarea class="ice-input ice-textarea" id="iceAllergies" placeholder="e.g. Penicillin allergy, asthma, diabetes">' + (saved.allergies || '') + '</textarea>' +
              '<label class="ice-label">Medications</label>' +
              '<input type="text" class="ice-input" id="iceMedications" placeholder="e.g. Insulin, Ventolin" value="' + (saved.medications || '').replace(/"/g, '&quot;') + '">' +
            '</div>' +

            '<div class="ice-form-section">' +
              '<h3 class="ice-form-heading"><i class="fas fa-phone"></i> Emergency Contacts</h3>' +
              '<label class="ice-label">ICE 1 \u2014 Name</label>' +
              '<input type="text" class="ice-input" id="iceContact1Name" placeholder="Contact name" value="' + (saved.contact1Name || '').replace(/"/g, '&quot;') + '">' +
              '<label class="ice-label">ICE 1 \u2014 Phone</label>' +
              '<input type="tel" class="ice-input" id="iceContact1Phone" placeholder="Phone number" value="' + (saved.contact1Phone || '').replace(/"/g, '&quot;') + '">' +
              '<label class="ice-label">ICE 2 \u2014 Name</label>' +
              '<input type="text" class="ice-input" id="iceContact2Name" placeholder="Contact name" value="' + (saved.contact2Name || '').replace(/"/g, '&quot;') + '">' +
              '<label class="ice-label">ICE 2 \u2014 Phone</label>' +
              '<input type="tel" class="ice-input" id="iceContact2Phone" placeholder="Phone number" value="' + (saved.contact2Phone || '').replace(/"/g, '&quot;') + '">' +
            '</div>' +

            '<div class="ice-form-section">' +
              '<h3 class="ice-form-heading"><i class="fas fa-motorcycle"></i> Bike Details</h3>' +
              '<label class="ice-label">Make / Model</label>' +
              '<input type="text" class="ice-input" id="iceBikeMake" placeholder="e.g. Triumph Tiger 900" value="' + (saved.bikeMake || '').replace(/"/g, '&quot;') + '">' +
              '<label class="ice-label">Registration</label>' +
              '<input type="text" class="ice-input" id="iceBikeReg" placeholder="e.g. AB12 CDE" value="' + (saved.bikeReg || '').replace(/"/g, '&quot;') + '">' +
              '<label class="ice-label">Colour</label>' +
              '<input type="text" class="ice-input" id="iceBikeColour" placeholder="e.g. Matt Black" value="' + (saved.bikeColour || '').replace(/"/g, '&quot;') + '">' +
            '</div>' +

            '<div class="ice-form-section">' +
              '<h3 class="ice-form-heading"><i class="fas fa-shield-halved"></i> Cover Details</h3>' +
              '<label class="ice-label">Breakdown Cover Provider</label>' +
              '<input type="text" class="ice-input" id="iceBreakdownProvider" placeholder="e.g. RAC, AA" value="' + (saved.breakdownProvider || '').replace(/"/g, '&quot;') + '">' +
              '<label class="ice-label">Breakdown Policy Number</label>' +
              '<input type="text" class="ice-input" id="iceBreakdownPolicy" placeholder="Policy number" value="' + (saved.breakdownPolicy || '').replace(/"/g, '&quot;') + '">' +
              '<label class="ice-label">Insurance Provider</label>' +
              '<input type="text" class="ice-input" id="iceInsuranceProvider" placeholder="e.g. Bennetts, Devitt" value="' + (saved.insuranceProvider || '').replace(/"/g, '&quot;') + '">' +
              '<label class="ice-label">Insurance Policy Number</label>' +
              '<input type="text" class="ice-input" id="iceInsurancePolicy" placeholder="Policy number" value="' + (saved.insurancePolicy || '').replace(/"/g, '&quot;') + '">' +
            '</div>' +
          '</div>' +

          '<div style="position:sticky;top:80px;">' +
            '<h3 class="ice-form-heading" style="margin-bottom:16px;"><i class="fas fa-eye"></i> Live Preview</h3>' +
            '<div id="iceCardPreview" class="ice-card">' +
              '<div class="ice-card-inner">' +
                '<div class="ice-card-header">' +
                  '<span class="ice-card-logo"><i class="fas fa-motorcycle"></i> VISOR<strong>UP</strong></span>' +
                  '<span class="ice-card-title">IN CASE OF EMERGENCY</span>' +
                '</div>' +
                '<div class="ice-card-body">' +
                  '<div class="ice-card-rider">' +
                    '<span class="ice-card-name" id="icePreviewName">Your Name</span>' +
                    '<span class="ice-card-blood" id="icePreviewBlood">?</span>' +
                  '</div>' +
                  '<div class="ice-card-row" id="icePreviewMedical"><span class="ice-card-dim">Medical: </span><span>\u2014</span></div>' +
                  '<div class="ice-card-row" id="icePreviewMeds"><span class="ice-card-dim">Meds: </span><span>\u2014</span></div>' +
                  '<div class="ice-card-divider"></div>' +
                  '<div class="ice-card-contacts">' +
                    '<div class="ice-card-contact"><span class="ice-card-dim">ICE 1:</span> <span id="icePreviewICE1">\u2014</span></div>' +
                    '<div class="ice-card-contact"><span class="ice-card-dim">ICE 2:</span> <span id="icePreviewICE2">\u2014</span></div>' +
                  '</div>' +
                  '<div class="ice-card-divider"></div>' +
                  '<div class="ice-card-row" id="icePreviewBike"><span class="ice-card-dim">Bike: </span><span>\u2014</span></div>' +
                  '<div class="ice-card-row" id="icePreviewReg"><span class="ice-card-dim">Reg: </span><span>\u2014</span></div>' +
                  '<div class="ice-card-divider"></div>' +
                  '<div class="ice-card-row" id="icePreviewBreakdown"><span class="ice-card-dim">Breakdown: </span><span>\u2014</span></div>' +
                  '<div class="ice-card-row" id="icePreviewInsurance"><span class="ice-card-dim">Insurance: </span><span>\u2014</span></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="ice-card-actions">' +
              '<button class="btn-primary" id="icePrintBtn"><i class="fas fa-print"></i> Print Card</button>' +
              '<button class="btn-outline" id="iceSaveImgBtn"><i class="fas fa-mobile-screen"></i> Save to Phone</button>' +
            '</div>' +
          '</div>' +

        '</div>' +

        '<div class="ice-safety-note">' +
          '<i class="fas fa-heart-pulse"></i>' +
          '<p><strong>This card could save your life.</strong> First responders look for ICE (In Case of Emergency) information. Always carry this with your riding documents.</p>' +
        '</div>' +

      '</div>' +
    '</section>' + this.renderFooter();

    /* ── Style injection ── */
    if (!document.getElementById('iceCardStyles')) {
      var style = document.createElement('style');
      style.id = 'iceCardStyles';
      style.textContent = '' +
        '.ice-layout{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:start}' +
        '@media(max-width:860px){.ice-layout{grid-template-columns:1fr!important}}' +
        '.ice-form-section{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:24px;margin-bottom:20px}' +
        '.ice-form-heading{font-size:15px;font-weight:700;color:var(--text);margin:0 0 16px;display:flex;align-items:center;gap:8px}' +
        '.ice-form-heading i{color:var(--accent);font-size:14px}' +
        '.ice-label{display:block;font-size:12px;font-weight:600;color:var(--text-secondary);margin:0 0 4px;text-transform:uppercase;letter-spacing:0.5px}' +
        '.ice-input{display:block;width:100%;padding:10px 12px;margin-bottom:12px;background:var(--bg-surface);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text);font-size:14px;font-family:inherit;transition:border-color var(--transition);box-sizing:border-box}' +
        '.ice-input:focus{outline:none;border-color:var(--accent)}' +
        '.ice-textarea{min-height:60px;resize:vertical}' +
        '.ice-card{background:#111;border-radius:14px;border:2px solid #D68A2D;padding:0;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,0.4);max-width:420px;display:flex;flex-direction:column}' +
        '.ice-card-inner{padding:20px 22px 16px;display:flex;flex-direction:column}' +
        '.ice-card-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}' +
        '.ice-card-logo{font-size:11px;color:#888;letter-spacing:1px}' +
        '.ice-card-logo i{color:#D68A2D;margin-right:4px}' +
        '.ice-card-logo strong{color:#D68A2D}' +
        '.ice-card-title{font-size:11px;font-weight:800;color:#D68A2D;letter-spacing:1.5px;text-transform:uppercase}' +
        '.ice-card-body{flex:1;display:flex;flex-direction:column;justify-content:space-between}' +
        '.ice-card-rider{display:flex;align-items:center;gap:10px;margin-bottom:8px}' +
        '.ice-card-name{font-size:18px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
        '.ice-card-blood{background:#D68A2D;color:#111;font-size:11px;font-weight:800;padding:2px 8px;border-radius:4px;letter-spacing:0.5px}' +
        '.ice-card-row{font-size:12px;color:#ccc;margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
        '.ice-card-dim{color:#777}' +
        '.ice-card-divider{height:1px;background:#333;margin:6px 0}' +
        '.ice-card-contacts{display:grid;grid-template-columns:1fr 1fr;gap:4px}' +
        '.ice-card-contact{font-size:12px;color:#ccc}' +
        '.ice-card-actions{display:flex;gap:12px;margin-top:20px}' +
        '.ice-card-actions .btn-primary,.ice-card-actions .btn-outline{flex:1;text-align:center;font-size:13px;padding:12px 16px}' +
        '.ice-safety-note{display:flex;align-items:flex-start;gap:16px;margin-top:48px;padding:24px;background:var(--bg-card);border:1px solid var(--border);border-left:4px solid #D68A2D;border-radius:var(--radius)}' +
        '.ice-safety-note i{font-size:24px;color:#D68A2D;flex-shrink:0;margin-top:2px}' +
        '.ice-safety-note p{font-size:14px;color:var(--text-secondary);line-height:1.6;margin:0}' +
        '.ice-safety-note strong{color:var(--text)}' +
        '@media print{' +
          'body *{visibility:hidden!important}' +
          '#iceCardPreview,#iceCardPreview *{visibility:visible!important}' +
          '#iceCardPreview{position:fixed!important;top:10mm!important;left:50%!important;transform:translateX(-50%)!important;width:86mm!important;height:auto!important;max-width:none!important;aspect-ratio:auto!important;border:2px solid #D68A2D!important;box-shadow:none!important;-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}' +
        '}';
      document.head.appendChild(style);
    }

    /* ── Live preview updater ── */
    function updatePreview() {
      var fullName = document.getElementById('iceFullName').value.trim();
      var bloodType = document.getElementById('iceBloodType').value;
      var allergies = document.getElementById('iceAllergies').value.trim();
      var medications = document.getElementById('iceMedications').value.trim();
      var c1Name = document.getElementById('iceContact1Name').value.trim();
      var c1Phone = document.getElementById('iceContact1Phone').value.trim();
      var c2Name = document.getElementById('iceContact2Name').value.trim();
      var c2Phone = document.getElementById('iceContact2Phone').value.trim();
      var bikeMake = document.getElementById('iceBikeMake').value.trim();
      var bikeReg = document.getElementById('iceBikeReg').value.trim();
      var bikeColour = document.getElementById('iceBikeColour').value.trim();
      var breakdownProvider = document.getElementById('iceBreakdownProvider').value.trim();
      var breakdownPolicy = document.getElementById('iceBreakdownPolicy').value.trim();
      var insuranceProvider = document.getElementById('iceInsuranceProvider').value.trim();
      var insurancePolicy = document.getElementById('iceInsurancePolicy').value.trim();

      document.getElementById('icePreviewName').textContent = fullName || 'Your Name';
      document.getElementById('icePreviewBlood').textContent = bloodType || '?';
      document.getElementById('icePreviewMedical').innerHTML = '<span class="ice-card-dim">Medical: </span><span>' + (allergies || '\u2014') + '</span>';
      document.getElementById('icePreviewMeds').innerHTML = '<span class="ice-card-dim">Meds: </span><span>' + (medications || '\u2014') + '</span>';

      var ice1 = c1Name ? (c1Name + (c1Phone ? ' \u2014 ' + c1Phone : '')) : '\u2014';
      var ice2 = c2Name ? (c2Name + (c2Phone ? ' \u2014 ' + c2Phone : '')) : '\u2014';
      document.getElementById('icePreviewICE1').textContent = ice1;
      document.getElementById('icePreviewICE2').textContent = ice2;

      var bikeStr = bikeMake || '\u2014';
      if (bikeColour && bikeMake) bikeStr = bikeMake + ' (' + bikeColour + ')';
      document.getElementById('icePreviewBike').innerHTML = '<span class="ice-card-dim">Bike: </span><span>' + bikeStr + '</span>';
      document.getElementById('icePreviewReg').innerHTML = '<span class="ice-card-dim">Reg: </span><span>' + (bikeReg || '\u2014') + '</span>';

      var bdStr = breakdownProvider ? (breakdownProvider + (breakdownPolicy ? ' #' + breakdownPolicy : '')) : '\u2014';
      var insStr = insuranceProvider ? (insuranceProvider + (insurancePolicy ? ' #' + insurancePolicy : '')) : '\u2014';
      document.getElementById('icePreviewBreakdown').innerHTML = '<span class="ice-card-dim">Breakdown: </span><span>' + bdStr + '</span>';
      document.getElementById('icePreviewInsurance').innerHTML = '<span class="ice-card-dim">Insurance: </span><span>' + insStr + '</span>';

      /* Auto-save to localStorage */
      var data = {
        fullName: fullName,
        bloodType: bloodType,
        allergies: allergies,
        medications: medications,
        contact1Name: c1Name,
        contact1Phone: c1Phone,
        contact2Name: c2Name,
        contact2Phone: c2Phone,
        bikeMake: bikeMake,
        bikeReg: bikeReg,
        bikeColour: bikeColour,
        breakdownProvider: breakdownProvider,
        breakdownPolicy: breakdownPolicy,
        insuranceProvider: insuranceProvider,
        insurancePolicy: insurancePolicy
      };
      try { localStorage.setItem('vu_emergency_card', JSON.stringify(data)); } catch(e) {}
    }

    /* ── Bind input events ── */
    var fields = [
      'iceFullName','iceBloodType','iceAllergies','iceMedications',
      'iceContact1Name','iceContact1Phone','iceContact2Name','iceContact2Phone',
      'iceBikeMake','iceBikeReg','iceBikeColour',
      'iceBreakdownProvider','iceBreakdownPolicy','iceInsuranceProvider','iceInsurancePolicy'
    ];
    fields.forEach(function(id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', updatePreview);
        el.addEventListener('change', updatePreview);
      }
    });

    /* ── Print button ── */
    document.getElementById('icePrintBtn').addEventListener('click', function() {
      window.print();
    });

    /* ── Save to Phone button ── */
    document.getElementById('iceSaveImgBtn').addEventListener('click', function() {
      var card = document.getElementById('iceCardPreview');
      var canvas = document.createElement('canvas');
      var scale = 2;
      var w = card.offsetWidth;
      var h = card.offsetHeight;
      canvas.width = w * scale;
      canvas.height = h * scale;
      var ctx = canvas.getContext('2d');
      ctx.scale(scale, scale);

      /* Draw card background */
      ctx.fillStyle = '#111';
      ctx.beginPath();
      ctx.roundRect(0, 0, w, h, 14);
      ctx.fill();

      /* Draw accent border */
      ctx.strokeStyle = '#D68A2D';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(1.5, 1.5, w - 3, h - 3, 13);
      ctx.stroke();

      var px = 22;
      var py = 20;
      var fullName = document.getElementById('iceFullName').value.trim() || 'Your Name';
      var bloodType = document.getElementById('iceBloodType').value || '?';
      var allergies = document.getElementById('iceAllergies').value.trim() || '\u2014';
      var medications = document.getElementById('iceMedications').value.trim() || '\u2014';
      var c1Name = document.getElementById('iceContact1Name').value.trim();
      var c1Phone = document.getElementById('iceContact1Phone').value.trim();
      var c2Name = document.getElementById('iceContact2Name').value.trim();
      var c2Phone = document.getElementById('iceContact2Phone').value.trim();
      var bikeMake = document.getElementById('iceBikeMake').value.trim();
      var bikeColour = document.getElementById('iceBikeColour').value.trim();
      var bikeReg = document.getElementById('iceBikeReg').value.trim();
      var breakdownProvider = document.getElementById('iceBreakdownProvider').value.trim();
      var breakdownPolicy = document.getElementById('iceBreakdownPolicy').value.trim();
      var insuranceProvider = document.getElementById('iceInsuranceProvider').value.trim();
      var insurancePolicy = document.getElementById('iceInsurancePolicy').value.trim();

      /* Header */
      ctx.font = '11px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillStyle = '#888';
      ctx.fillText('\u{1F3CD} VISORUP', px, py + 10);
      ctx.fillStyle = '#D68A2D';
      ctx.font = 'bold 11px -apple-system, BlinkMacSystemFont, sans-serif';
      var titleText = 'IN CASE OF EMERGENCY';
      var titleW = ctx.measureText(titleText).width;
      ctx.fillText(titleText, w - px - titleW, py + 10);

      var y = py + 30;

      /* Rider name + blood type */
      ctx.font = 'bold 18px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillStyle = '#fff';
      ctx.fillText(fullName, px, y);
      var nameW = ctx.measureText(fullName).width;
      ctx.fillStyle = '#D68A2D';
      ctx.beginPath();
      ctx.roundRect(px + nameW + 10, y - 12, ctx.measureText(bloodType).width + 16, 18, 4);
      ctx.fill();
      ctx.fillStyle = '#111';
      ctx.font = 'bold 11px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(bloodType, px + nameW + 18, y - 1);

      y += 18;
      ctx.font = '12px -apple-system, BlinkMacSystemFont, sans-serif';

      /* Medical */
      ctx.fillStyle = '#777';
      ctx.fillText('Medical: ', px, y);
      ctx.fillStyle = '#ccc';
      ctx.fillText(allergies, px + ctx.measureText('Medical: ').width, y);
      y += 16;
      ctx.fillStyle = '#777';
      ctx.fillText('Meds: ', px, y);
      ctx.fillStyle = '#ccc';
      ctx.fillText(medications, px + ctx.measureText('Meds: ').width, y);

      /* Divider */
      y += 10;
      ctx.fillStyle = '#333';
      ctx.fillRect(px, y, w - px * 2, 1);
      y += 10;

      /* ICE contacts */
      var ice1 = c1Name ? (c1Name + (c1Phone ? ' \u2014 ' + c1Phone : '')) : '\u2014';
      var ice2 = c2Name ? (c2Name + (c2Phone ? ' \u2014 ' + c2Phone : '')) : '\u2014';
      ctx.fillStyle = '#777';
      ctx.fillText('ICE 1: ', px, y);
      ctx.fillStyle = '#ccc';
      ctx.fillText(ice1, px + ctx.measureText('ICE 1: ').width, y);
      y += 16;
      ctx.fillStyle = '#777';
      ctx.fillText('ICE 2: ', px, y);
      ctx.fillStyle = '#ccc';
      ctx.fillText(ice2, px + ctx.measureText('ICE 2: ').width, y);

      /* Divider */
      y += 10;
      ctx.fillStyle = '#333';
      ctx.fillRect(px, y, w - px * 2, 1);
      y += 10;

      /* Bike */
      var bikeStr = bikeMake || '\u2014';
      if (bikeColour && bikeMake) bikeStr = bikeMake + ' (' + bikeColour + ')';
      ctx.fillStyle = '#777';
      ctx.fillText('Bike: ', px, y);
      ctx.fillStyle = '#ccc';
      ctx.fillText(bikeStr, px + ctx.measureText('Bike: ').width, y);
      y += 16;
      ctx.fillStyle = '#777';
      ctx.fillText('Reg: ', px, y);
      ctx.fillStyle = '#ccc';
      ctx.fillText(bikeReg || '\u2014', px + ctx.measureText('Reg: ').width, y);

      /* Divider */
      y += 10;
      ctx.fillStyle = '#333';
      ctx.fillRect(px, y, w - px * 2, 1);
      y += 10;

      /* Cover */
      var bdStr = breakdownProvider ? (breakdownProvider + (breakdownPolicy ? ' #' + breakdownPolicy : '')) : '\u2014';
      var insStr = insuranceProvider ? (insuranceProvider + (insurancePolicy ? ' #' + insurancePolicy : '')) : '\u2014';
      ctx.fillStyle = '#777';
      ctx.fillText('Breakdown: ', px, y);
      ctx.fillStyle = '#ccc';
      ctx.fillText(bdStr, px + ctx.measureText('Breakdown: ').width, y);
      y += 16;
      ctx.fillStyle = '#777';
      ctx.fillText('Insurance: ', px, y);
      ctx.fillStyle = '#ccc';
      ctx.fillText(insStr, px + ctx.measureText('Insurance: ').width, y);

      /* Download */
      var link = document.createElement('a');
      link.download = 'visorup-emergency-card.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    });

    /* Run initial preview with saved data */
    updatePreview();
    this._initLazyImages();
  }

  renderWeatherDashboard() {
    var self = this;
    var presets = [
      { name: 'Inverness', lat: 57.4778, lon: -4.2247 },
      { name: 'Fort William', lat: 56.8198, lon: -5.1052 },
      { name: 'Snowdonia', lat: 52.9184, lon: -3.8918 },
      { name: 'Lake District', lat: 54.4609, lon: -3.0886 },
      { name: 'Peak District', lat: 53.3497, lon: -1.8311 },
      { name: 'Bath', lat: 51.3811, lon: -2.3590 },
      { name: 'Isle of Skye', lat: 57.2736, lon: -6.2155 }
    ];

    var presetBtns = presets.map(function(p) {
      return '<button class="weather-preset-btn" data-lat="' + p.lat + '" data-lon="' + p.lon + '" data-name="' + p.name + '" style="padding:8px 16px;background:var(--bg-card);border:1px solid var(--border);border-radius:50px;color:var(--text);font-size:13px;cursor:pointer;transition:all var(--transition);font-family:inherit;">' + p.name + '</button>';
    }).join('');

    this.pageContent.innerHTML = '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/homepage.jpg)">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Riding Weather</h1>' +
        '<p class="page-hero-sub">Check conditions before you head out</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<p class="section-desc" style="margin-bottom:24px">Plan your ride around the weather. We check 7-day forecasts for any UK location so you can pick the best days to get out on two wheels.</p>' +
        '<div style="max-width:600px;margin:0 auto 32px;">' +
          '<div style="display:flex;gap:8px;margin-bottom:12px;">' +
            '<input type="text" id="weatherLocationInput" placeholder="Enter a UK location..." style="flex:1;padding:12px 16px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);color:var(--text);font-size:14px;font-family:inherit;outline:none;">' +
            '<button id="weatherSearchBtn" class="btn-outline" style="white-space:nowrap;padding:12px 20px;"><i class="fas fa-search"></i> Search</button>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;">' + presetBtns + '</div>' +
        '</div>' +
        '<div id="weatherResults"></div>' +
      '</div>' +
    '</section>' + this.renderFooter();

    function getWeatherEmoji(code) {
      if (code === 0) return '☀️';
      if (code >= 1 && code <= 3) return '⛅';
      if (code >= 45 && code <= 48) return '🌫️';
      if (code >= 51 && code <= 67) return '🌧️';
      if (code >= 71 && code <= 77) return '🌨️';
      if (code >= 80 && code <= 82) return '🌦️';
      if (code >= 95 && code <= 99) return '⛈️';
      return '🌤️';
    }

    function getWeatherLabel(code) {
      if (code === 0) return 'Clear';
      if (code >= 1 && code <= 3) return 'Partly cloudy';
      if (code >= 45 && code <= 48) return 'Foggy';
      if (code >= 51 && code <= 55) return 'Drizzle';
      if (code >= 56 && code <= 57) return 'Freezing drizzle';
      if (code >= 61 && code <= 63) return 'Rain';
      if (code >= 65 && code <= 67) return 'Heavy rain';
      if (code >= 71 && code <= 75) return 'Snow';
      if (code >= 77 && code <= 77) return 'Snow grains';
      if (code >= 80 && code <= 82) return 'Showers';
      if (code >= 95 && code <= 99) return 'Thunderstorm';
      return 'Mixed';
    }

    function getRidingVerdict(code, precipMm, windMph) {
      var heavyRain = (code >= 65 && code <= 67) || code === 82 || (code >= 95 && code <= 99);
      var snow = code >= 71 && code <= 77;
      if (heavyRain || snow || precipMm > 10 || windMph > 45) return { text: 'Stay in', color: '#e74c3c' };
      var dry = code <= 3 || (code >= 45 && code <= 48);
      if (dry && windMph < 30 && precipMm < 2) return { text: 'Great riding', color: '#27ae60' };
      return { text: 'Rideable', color: '#f39c12' };
    }

    function getDayName(dateStr) {
      var d = new Date(dateStr + 'T00:00:00');
      var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      return days[d.getDay()];
    }

    function getFullDayName(dateStr) {
      var d = new Date(dateStr + 'T00:00:00');
      var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      return days[d.getDay()];
    }

    function fetchWeather(lat, lon, name) {
      var resultsDiv = document.getElementById('weatherResults');
      resultsDiv.innerHTML = '<div style="text-align:center;padding:48px;color:var(--text-muted);"><i class="fas fa-spinner fa-spin" style="font-size:24px;"></i><p style="margin-top:12px;">Loading forecast for ' + name + '...</p></div>';

      var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon + '&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,windspeed_10m_max,weathercode&timezone=Europe/London';

      fetch(url)
        .then(function(r) { return r.json(); })
        .then(function(data) {
          if (!data.daily || !data.daily.time) {
            resultsDiv.innerHTML = '<div class="tips-callout"><div class="tips-callout-icon"><i class="fas fa-exclamation-triangle"></i></div><div class="tips-callout-body"><h4>No Data</h4><p>Could not load forecast data for this location. Try another search.</p></div></div>';
            return;
          }

          var daily = data.daily;
          var bestDays = [];
          var cards = '';

          for (var i = 0; i < daily.time.length; i++) {
            var code = daily.weathercode[i];
            var maxTemp = daily.temperature_2m_max[i];
            var minTemp = daily.temperature_2m_min[i];
            var precip = daily.precipitation_sum[i];
            var windKmh = daily.windspeed_10m_max[i];
            var windMph = Math.round(windKmh * 0.621);
            var emoji = getWeatherEmoji(code);
            var label = getWeatherLabel(code);
            var verdict = getRidingVerdict(code, precip, windMph);
            var dayName = getDayName(daily.time[i]);
            var fullDay = getFullDayName(daily.time[i]);

            if (verdict.text === 'Great riding') bestDays.push(fullDay);

            cards += '' +
            '<div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:20px;text-align:center;min-width:140px;">' +
              '<div style="font-size:13px;font-weight:700;color:var(--text);margin-bottom:4px;">' + dayName + '</div>' +
              '<div style="font-size:12px;color:var(--text-muted);margin-bottom:12px;">' + daily.time[i] + '</div>' +
              '<div style="font-size:36px;margin-bottom:8px;">' + emoji + '</div>' +
              '<div style="font-size:12px;color:var(--text-secondary);margin-bottom:12px;">' + label + '</div>' +
              '<div style="font-size:18px;font-weight:700;color:var(--text);margin-bottom:2px;">' + Math.round(maxTemp) + '°<span style="color:var(--text-muted);font-size:14px;font-weight:400;">/' + Math.round(minTemp) + '°C</span></div>' +
              '<div style="display:flex;justify-content:center;gap:12px;margin:10px 0;font-size:12px;color:var(--text-secondary);">' +
                '<span><i class="fas fa-droplet" style="color:#3498db;"></i> ' + precip.toFixed(1) + 'mm</span>' +
                '<span><i class="fas fa-wind" style="color:#95a5a6;"></i> ' + windMph + 'mph</span>' +
              '</div>' +
              '<div style="padding:6px 12px;border-radius:50px;font-size:12px;font-weight:700;color:#fff;background:' + verdict.color + ';display:inline-block;">' + verdict.text + '</div>' +
            '</div>';
          }

          var summaryHTML = '';
          if (bestDays.length > 0) {
            summaryHTML = '<div class="tips-callout" style="margin-bottom:32px;border-left:4px solid #27ae60;">' +
              '<div class="tips-callout-icon" style="background:#27ae60;"><i class="fas fa-motorcycle"></i></div>' +
              '<div class="tips-callout-body">' +
                '<h4 style="color:#27ae60;">Best riding days this week: ' + bestDays.join(', ') + '</h4>' +
                '<p>Dry skies and manageable winds — get out there!</p>' +
              '</div>' +
            '</div>';
          } else {
            summaryHTML = '<div class="tips-callout" style="margin-bottom:32px;border-left:4px solid #e74c3c;">' +
              '<div class="tips-callout-icon" style="background:#e74c3c;"><i class="fas fa-cloud-rain"></i></div>' +
              '<div class="tips-callout-body">' +
                '<h4 style="color:#e74c3c;">Tough week ahead</h4>' +
                '<p>No perfect riding days in this forecast — but check back, British weather changes fast!</p>' +
              '</div>' +
            '</div>';
          }

          resultsDiv.innerHTML = '' +
            '<h2 class="section-heading" style="margin-bottom:8px;">7-Day Forecast for ' + name + '</h2>' +
            '<p class="section-desc" style="margin-bottom:24px;">Temperatures in °C, wind in mph, rainfall in mm.</p>' +
            summaryHTML +
            '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;">' + cards + '</div>';
        })
        .catch(function() {
          resultsDiv.innerHTML = '<div class="tips-callout" style="border-left:4px solid #e74c3c;"><div class="tips-callout-icon" style="background:#e74c3c;"><i class="fas fa-exclamation-triangle"></i></div><div class="tips-callout-body"><h4 style="color:#e74c3c;">Connection Error</h4><p>Failed to load weather data. Please check your connection and try again.</p></div></div>';
        });
    }

    function searchLocation(query) {
      var resultsDiv = document.getElementById('weatherResults');
      resultsDiv.innerHTML = '<div style="text-align:center;padding:48px;color:var(--text-muted);"><i class="fas fa-spinner fa-spin" style="font-size:24px;"></i><p style="margin-top:12px;">Searching...</p></div>';

      fetch('https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(query) + '&count=5&language=en&format=json')
        .then(function(r) { return r.json(); })
        .then(function(data) {
          if (data.results && data.results.length) {
            var loc = data.results[0];
            fetchWeather(loc.latitude, loc.longitude, loc.name);
          } else {
            resultsDiv.innerHTML = '<div class="tips-callout"><div class="tips-callout-icon"><i class="fas fa-map-marker-alt"></i></div><div class="tips-callout-body"><h4>No Location Found</h4><p>We couldn\'t find that location. Try a town or city name, e.g. "Fort William" or "Keswick".</p></div></div>';
          }
        })
        .catch(function() {
          resultsDiv.innerHTML = '<div class="tips-callout" style="border-left:4px solid #e74c3c;"><div class="tips-callout-icon" style="background:#e74c3c;"><i class="fas fa-exclamation-triangle"></i></div><div class="tips-callout-body"><h4 style="color:#e74c3c;">Connection Error</h4><p>Failed to search location. Please check your connection and try again.</p></div></div>';
        });
    }

    var searchBtn = document.getElementById('weatherSearchBtn');
    var locationInput = document.getElementById('weatherLocationInput');

    searchBtn.addEventListener('click', function() {
      var query = locationInput.value.trim();
      if (query) searchLocation(query);
    });

    locationInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        var query = locationInput.value.trim();
        if (query) searchLocation(query);
      }
    });

    document.querySelectorAll('.weather-preset-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var lat = parseFloat(btn.dataset.lat);
        var lon = parseFloat(btn.dataset.lon);
        var name = btn.dataset.name;
        locationInput.value = name;
        fetchWeather(lat, lon, name);
      });
    });
  }

  renderSunriseSunset() {
    var self = this;
    var presets = [
      { name: 'Inverness', lat: 57.4778, lon: -4.2247 },
      { name: 'Fort William', lat: 56.8198, lon: -5.1052 },
      { name: 'Snowdonia', lat: 52.9184, lon: -3.8918 },
      { name: 'Lake District', lat: 54.4609, lon: -3.0886 },
      { name: 'Peak District', lat: 53.3497, lon: -1.8311 },
      { name: 'Bath', lat: 51.3811, lon: -2.3590 },
      { name: 'Isle of Skye', lat: 57.2736, lon: -6.2155 }
    ];

    var today = new Date();
    var todayStr = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');

    var presetBtns = presets.map(function(p) {
      return '<button class="sunrise-preset-btn" data-lat="' + p.lat + '" data-lon="' + p.lon + '" data-name="' + p.name + '" style="padding:8px 16px;background:var(--bg-card);border:1px solid var(--border);border-radius:50px;color:var(--text);font-size:13px;cursor:pointer;transition:all var(--transition);font-family:inherit;">' + p.name + '</button>';
    }).join('');

    this.pageContent.innerHTML = '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/homepage.jpg)">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Sunrise & Sunset</h1>' +
        '<p class="page-hero-sub">Plan your riding hours</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<p class="section-desc" style="margin-bottom:24px">Make the most of every daylight hour. Check sunrise and sunset times for any UK location to plan your riding window, time golden hour photo stops, and know exactly when to set off and when to call it a day.</p>' +
        '<div style="max-width:600px;margin:0 auto 32px;">' +
          '<div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;">' +
            '<input type="text" id="sunriseLocationInput" placeholder="Enter a UK location..." style="flex:1;min-width:200px;padding:12px 16px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);color:var(--text);font-size:14px;font-family:inherit;outline:none;">' +
            '<input type="date" id="sunriseDateInput" value="' + todayStr + '" style="padding:12px 16px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);color:var(--text);font-size:14px;font-family:inherit;outline:none;">' +
            '<button id="sunriseSearchBtn" class="btn-outline" style="white-space:nowrap;padding:12px 20px;"><i class="fas fa-search"></i> Search</button>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;">' + presetBtns + '</div>' +
        '</div>' +
        '<div id="sunriseResults"></div>' +
      '</div>' +
    '</section>' + this.renderFooter();

    function formatTime(isoStr) {
      if (!isoStr) return '--:--';
      var d = new Date(isoStr);
      var h = d.getHours();
      var m = String(d.getMinutes()).padStart(2, '0');
      return String(h).padStart(2, '0') + ':' + m;
    }

    function parseHoursFromISO(isoStr) {
      if (!isoStr) return 0;
      var d = new Date(isoStr);
      return d.getHours() + d.getMinutes() / 60;
    }

    function getDayName(dateStr) {
      var d = new Date(dateStr + 'T00:00:00');
      var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      return days[d.getDay()];
    }

    function getFullDayName(dateStr) {
      var d = new Date(dateStr + 'T00:00:00');
      var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      return days[d.getDay()];
    }

    function buildTimeline(sunriseH, sunsetH) {
      var totalH = 24;
      var pctSunrise = (sunriseH / totalH) * 100;
      var pctSunset = (sunsetH / totalH) * 100;
      var goldenMornEnd = ((sunriseH + 1) / totalH) * 100;
      var goldenEveStart = ((sunsetH - 1) / totalH) * 100;
      var daylightWidth = pctSunset - pctSunrise;

      return '' +
      '<div style="position:relative;height:48px;background:var(--bg);border-radius:var(--radius);overflow:hidden;border:1px solid var(--border);margin:20px 0;">' +
        '<div style="position:absolute;left:' + pctSunrise + '%;width:' + daylightWidth + '%;height:100%;background:linear-gradient(90deg,#f39c12 0%,#f1c40f 15%,#3498db 50%,#f1c40f 85%,#e67e22 100%);opacity:0.3;"></div>' +
        '<div style="position:absolute;left:' + pctSunrise + '%;width:' + (goldenMornEnd - pctSunrise) + '%;height:100%;background:rgba(241,196,15,0.4);"></div>' +
        '<div style="position:absolute;left:' + goldenEveStart + '%;width:' + (pctSunset - goldenEveStart) + '%;height:100%;background:rgba(230,126,34,0.4);"></div>' +
        '<div style="position:absolute;left:' + pctSunrise + '%;top:0;bottom:0;width:2px;background:#f39c12;"></div>' +
        '<div style="position:absolute;left:' + pctSunset + '%;top:0;bottom:0;width:2px;background:#e67e22;"></div>' +
        '<div style="position:absolute;left:' + pctSunrise + '%;top:4px;transform:translateX(-50%);font-size:10px;color:var(--text);font-weight:700;">🌅</div>' +
        '<div style="position:absolute;left:' + pctSunset + '%;top:4px;transform:translateX(-50%);font-size:10px;color:var(--text);font-weight:700;">🌇</div>' +
        '<div style="position:absolute;bottom:2px;left:4px;font-size:9px;color:var(--text-muted);">00:00</div>' +
        '<div style="position:absolute;bottom:2px;left:50%;transform:translateX(-50%);font-size:9px;color:var(--text-muted);">12:00</div>' +
        '<div style="position:absolute;bottom:2px;right:4px;font-size:9px;color:var(--text-muted);">24:00</div>' +
      '</div>' +
      '<div style="display:flex;gap:16px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);margin-bottom:8px;">' +
        '<span><span style="display:inline-block;width:12px;height:12px;background:rgba(241,196,15,0.4);border-radius:2px;vertical-align:middle;margin-right:4px;"></span>Golden hour</span>' +
        '<span><span style="display:inline-block;width:12px;height:12px;background:rgba(52,152,219,0.3);border-radius:2px;vertical-align:middle;margin-right:4px;"></span>Daylight</span>' +
        '<span><span style="display:inline-block;width:12px;height:12px;background:var(--bg);border:1px solid var(--border);border-radius:2px;vertical-align:middle;margin-right:4px;"></span>Dark</span>' +
      '</div>';
    }

    function fetchSunrise(lat, lon, name, date) {
      var resultsDiv = document.getElementById('sunriseResults');
      resultsDiv.innerHTML = '<div style="text-align:center;padding:48px;color:var(--text-muted);"><i class="fas fa-spinner fa-spin" style="font-size:24px;"></i><p style="margin-top:12px;">Loading sunrise data for ' + name + '...</p></div>';

      var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon + '&daily=sunrise,sunset&timezone=Europe/London&start_date=' + date + '&end_date=' + date;

      fetch(url)
        .then(function(r) { return r.json(); })
        .then(function(data) {
          if (!data.daily || !data.daily.sunrise || !data.daily.sunrise[0]) {
            resultsDiv.innerHTML = '<div class="tips-callout"><div class="tips-callout-icon"><i class="fas fa-exclamation-triangle"></i></div><div class="tips-callout-body"><h4>No Data</h4><p>Could not load sunrise data for this location and date.</p></div></div>';
            return;
          }

          var sunrise = data.daily.sunrise[0];
          var sunset = data.daily.sunset[0];
          var sunriseTime = formatTime(sunrise);
          var sunsetTime = formatTime(sunset);
          var sunriseH = parseHoursFromISO(sunrise);
          var sunsetH = parseHoursFromISO(sunset);
          var daylightH = sunsetH - sunriseH;
          var daylightHrs = Math.floor(daylightH);
          var daylightMins = Math.round((daylightH - daylightHrs) * 60);

          var goldenMornEndDate = new Date(new Date(sunrise).getTime() + 60 * 60 * 1000);
          var goldenMornEnd = String(goldenMornEndDate.getHours()).padStart(2, '0') + ':' + String(goldenMornEndDate.getMinutes()).padStart(2, '0');
          var goldenEveStartDate = new Date(new Date(sunset).getTime() - 60 * 60 * 1000);
          var goldenEveStart = String(goldenEveStartDate.getHours()).padStart(2, '0') + ':' + String(goldenEveStartDate.getMinutes()).padStart(2, '0');

          var rideSuggestion = daylightH >= 14 ? 'plenty for a full day trip with stops' : daylightH >= 10 ? 'enough for a solid day ride' : daylightH >= 7 ? 'good for a half-day ride' : 'best for a short afternoon spin';
          var dayLabel = getFullDayName(date);

          var timeline = buildTimeline(sunriseH, sunsetH);

          var html = '' +
            '<h2 class="section-heading" style="margin-bottom:8px;">Daylight for ' + name + '</h2>' +
            '<p class="section-desc" style="margin-bottom:24px;">' + dayLabel + ' ' + date + '</p>' +
            '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px;margin-bottom:24px;">' +
              '<div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:20px;text-align:center;">' +
                '<div style="font-size:28px;margin-bottom:8px;">🌅</div>' +
                '<div style="font-size:12px;color:var(--text-muted);margin-bottom:4px;">Sunrise</div>' +
                '<div style="font-size:22px;font-weight:700;color:var(--text);">' + sunriseTime + '</div>' +
              '</div>' +
              '<div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:20px;text-align:center;">' +
                '<div style="font-size:28px;margin-bottom:8px;">🌇</div>' +
                '<div style="font-size:12px;color:var(--text-muted);margin-bottom:4px;">Sunset</div>' +
                '<div style="font-size:22px;font-weight:700;color:var(--text);">' + sunsetTime + '</div>' +
              '</div>' +
              '<div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:20px;text-align:center;">' +
                '<div style="font-size:28px;margin-bottom:8px;">☀️</div>' +
                '<div style="font-size:12px;color:var(--text-muted);margin-bottom:4px;">Daylight</div>' +
                '<div style="font-size:22px;font-weight:700;color:var(--text);">' + daylightHrs + 'h ' + daylightMins + 'm</div>' +
              '</div>' +
              '<div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:20px;text-align:center;">' +
                '<div style="font-size:28px;margin-bottom:8px;">📸</div>' +
                '<div style="font-size:12px;color:var(--text-muted);margin-bottom:4px;">Golden Hours</div>' +
                '<div style="font-size:14px;font-weight:600;color:var(--accent);">' + sunriseTime + '–' + goldenMornEnd + '</div>' +
                '<div style="font-size:14px;font-weight:600;color:var(--accent);">' + goldenEveStart + '–' + sunsetTime + '</div>' +
              '</div>' +
            '</div>' +
            '<h3 style="font-size:14px;color:var(--text-muted);font-weight:600;margin-bottom:4px;">Visual Timeline</h3>' +
            timeline +
            '<div class="tips-callout" style="margin:24px 0;border-left:4px solid var(--accent);">' +
              '<div class="tips-callout-icon"><i class="fas fa-motorcycle"></i></div>' +
              '<div class="tips-callout-body">' +
                '<h4>' + daylightHrs + ' hours ' + daylightMins + ' minutes of daylight</h4>' +
                '<p>That\'s ' + rideSuggestion + '. Golden hour is perfect for pulling over at a viewpoint with the camera.</p>' +
              '</div>' +
            '</div>' +
            '<div style="text-align:center;margin-top:24px;">' +
              '<button id="sunriseWeekBtn" class="btn-outline" style="padding:12px 24px;"><i class="fas fa-calendar-week"></i> Show Next 7 Days</button>' +
            '</div>' +
            '<div id="sunriseWeekTable"></div>';

          resultsDiv.innerHTML = html;

          document.getElementById('sunriseWeekBtn').addEventListener('click', function() {
            fetchWeekSunrise(lat, lon, name, date);
          });
        })
        .catch(function() {
          resultsDiv.innerHTML = '<div class="tips-callout" style="border-left:4px solid #e74c3c;"><div class="tips-callout-icon" style="background:#e74c3c;"><i class="fas fa-exclamation-triangle"></i></div><div class="tips-callout-body"><h4 style="color:#e74c3c;">Connection Error</h4><p>Failed to load sunrise data. Please check your connection and try again.</p></div></div>';
        });
    }

    function fetchWeekSunrise(lat, lon, name, startDate) {
      var start = new Date(startDate + 'T00:00:00');
      var end = new Date(start.getTime() + 6 * 24 * 60 * 60 * 1000);
      var endStr = end.getFullYear() + '-' + String(end.getMonth() + 1).padStart(2, '0') + '-' + String(end.getDate()).padStart(2, '0');

      var tableDiv = document.getElementById('sunriseWeekTable');
      tableDiv.innerHTML = '<div style="text-align:center;padding:24px;color:var(--text-muted);"><i class="fas fa-spinner fa-spin"></i> Loading week data...</div>';

      var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon + '&daily=sunrise,sunset&timezone=Europe/London&start_date=' + startDate + '&end_date=' + endStr;

      fetch(url)
        .then(function(r) { return r.json(); })
        .then(function(data) {
          if (!data.daily || !data.daily.sunrise) {
            tableDiv.innerHTML = '<p style="color:var(--text-muted);text-align:center;">Could not load week data.</p>';
            return;
          }

          var rows = '';
          for (var i = 0; i < data.daily.time.length; i++) {
            var sr = formatTime(data.daily.sunrise[i]);
            var ss = formatTime(data.daily.sunset[i]);
            var srH = parseHoursFromISO(data.daily.sunrise[i]);
            var ssH = parseHoursFromISO(data.daily.sunset[i]);
            var dl = ssH - srH;
            var dlH = Math.floor(dl);
            var dlM = Math.round((dl - dlH) * 60);
            var day = getDayName(data.daily.time[i]);

            rows += '<tr style="border-bottom:1px solid var(--border);">' +
              '<td style="padding:10px 12px;font-weight:600;color:var(--text);">' + day + '</td>' +
              '<td style="padding:10px 12px;color:var(--text-secondary);">' + data.daily.time[i] + '</td>' +
              '<td style="padding:10px 12px;color:var(--accent);font-weight:600;">🌅 ' + sr + '</td>' +
              '<td style="padding:10px 12px;color:var(--accent);font-weight:600;">🌇 ' + ss + '</td>' +
              '<td style="padding:10px 12px;color:var(--text);">' + dlH + 'h ' + dlM + 'm</td>' +
            '</tr>';
          }

          tableDiv.innerHTML = '' +
            '<h3 class="section-heading" style="margin-top:32px;margin-bottom:16px;">7-Day Sunrise & Sunset — ' + name + '</h3>' +
            '<div style="overflow-x:auto;">' +
              '<table style="width:100%;border-collapse:collapse;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;font-size:13px;">' +
                '<thead><tr style="background:var(--bg-surface);border-bottom:2px solid var(--border);">' +
                  '<th style="padding:10px 12px;text-align:left;font-size:11px;text-transform:uppercase;color:var(--text-muted);font-weight:600;">Day</th>' +
                  '<th style="padding:10px 12px;text-align:left;font-size:11px;text-transform:uppercase;color:var(--text-muted);font-weight:600;">Date</th>' +
                  '<th style="padding:10px 12px;text-align:left;font-size:11px;text-transform:uppercase;color:var(--text-muted);font-weight:600;">Sunrise</th>' +
                  '<th style="padding:10px 12px;text-align:left;font-size:11px;text-transform:uppercase;color:var(--text-muted);font-weight:600;">Sunset</th>' +
                  '<th style="padding:10px 12px;text-align:left;font-size:11px;text-transform:uppercase;color:var(--text-muted);font-weight:600;">Daylight</th>' +
                '</tr></thead>' +
                '<tbody>' + rows + '</tbody>' +
              '</table>' +
            '</div>';
        })
        .catch(function() {
          tableDiv.innerHTML = '<p style="color:#e74c3c;text-align:center;margin-top:16px;">Failed to load week data.</p>';
        });
    }

    function searchLocation(query) {
      var resultsDiv = document.getElementById('sunriseResults');
      resultsDiv.innerHTML = '<div style="text-align:center;padding:48px;color:var(--text-muted);"><i class="fas fa-spinner fa-spin" style="font-size:24px;"></i><p style="margin-top:12px;">Searching...</p></div>';
      var date = document.getElementById('sunriseDateInput').value || todayStr;

      fetch('https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(query) + '&count=5&language=en&format=json')
        .then(function(r) { return r.json(); })
        .then(function(data) {
          if (data.results && data.results.length) {
            var loc = data.results[0];
            fetchSunrise(loc.latitude, loc.longitude, loc.name, date);
          } else {
            resultsDiv.innerHTML = '<div class="tips-callout"><div class="tips-callout-icon"><i class="fas fa-map-marker-alt"></i></div><div class="tips-callout-body"><h4>No Location Found</h4><p>We couldn\'t find that location. Try a town or city name, e.g. "Fort William" or "Keswick".</p></div></div>';
          }
        })
        .catch(function() {
          resultsDiv.innerHTML = '<div class="tips-callout" style="border-left:4px solid #e74c3c;"><div class="tips-callout-icon" style="background:#e74c3c;"><i class="fas fa-exclamation-triangle"></i></div><div class="tips-callout-body"><h4 style="color:#e74c3c;">Connection Error</h4><p>Failed to search location. Please check your connection and try again.</p></div></div>';
        });
    }

    var searchBtn = document.getElementById('sunriseSearchBtn');
    var locationInput = document.getElementById('sunriseLocationInput');

    searchBtn.addEventListener('click', function() {
      var query = locationInput.value.trim();
      if (query) searchLocation(query);
    });

    locationInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        var query = locationInput.value.trim();
        if (query) searchLocation(query);
      }
    });

    document.querySelectorAll('.sunrise-preset-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var lat = parseFloat(btn.dataset.lat);
        var lon = parseFloat(btn.dataset.lon);
        var name = btn.dataset.name;
        var date = document.getElementById('sunriseDateInput').value || todayStr;
        locationInput.value = name;
        fetchSunrise(lat, lon, name, date);
      });
    });
  }

  renderComingSoon(title, desc, icon) {
    return '' +
    '<section class="coming-soon-page">' +
      '<div class="coming-soon-inner">' +
        '<div class="coming-soon-icon"><i class="fas ' + icon + '"></i></div>' +
        '<h1 class="coming-soon-title">' + title + '</h1>' +
        '<div class="coming-soon-badge">Coming Soon</div>' +
        '<p class="coming-soon-desc">' + desc + '</p>' +
        '<p class="coming-soon-note">We\'re working on <strong>' + title.toLowerCase() + '</strong> content. Check back soon or subscribe to get notified.</p>' +
        '<form class="newsletter-form" onsubmit="event.preventDefault();this.querySelector(\'.newsletter-btn\').textContent=\'Subscribed!\'">' +
          '<input type="email" class="newsletter-input" placeholder="your@email.com" required>' +
          '<button type="submit" class="newsletter-btn">Notify Me</button>' +
        '</form>' +
        '<a href="/" class="btn-outline" style="margin-top:24px"><i class="fas fa-arrow-left"></i> Back to Home</a>' +
      '</div>' +
    '</section>';
  }

  render404() {
    return '' +
    '<section class="coming-soon-page">' +
      '<div class="coming-soon-inner">' +
        '<div class="coming-soon-icon" style="font-size:64px">🏍️</div>' +
        '<h1 class="coming-soon-title">Wrong Turn</h1>' +
        '<p class="coming-soon-desc">Looks like you\'ve taken a wrong turn — this page doesn\'t exist. Even the best riders miss a junction sometimes.</p>' +
        '<a href="/" class="hero-cta"><i class="fas fa-home"></i> Back to Home</a>' +
      '</div>' +
    '</section>';
  }

  renderAdminDashboard() {
    var self = this;
    var savedPass = sessionStorage.getItem('vu_admin_auth');
    if (savedPass !== 'bealachNaBa99') {
      this.pageContent.innerHTML = '' +
        '<section class="page-section" style="min-height:80vh;display:flex;align-items:center;justify-content:center">' +
          '<div style="text-align:center;max-width:360px">' +
            '<i class="fas fa-lock" style="font-size:40px;color:var(--accent);margin-bottom:16px;display:block"></i>' +
            '<h2 style="margin:0 0 8px">HQ Access</h2>' +
            '<p style="color:var(--text-muted);font-size:13px;margin:0 0 20px">Enter the passphrase to continue.</p>' +
            '<input type="password" id="adminPassInput" style="width:100%;padding:12px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text);font-size:14px;text-align:center;font-family:inherit;box-sizing:border-box" placeholder="Passphrase">' +
            '<button class="btn-primary" id="adminPassBtn" style="margin-top:12px;width:100%;padding:12px"><i class="fas fa-key"></i> Enter</button>' +
            '<p id="adminPassError" style="color:#ff4444;font-size:12px;margin-top:10px;display:none">Incorrect passphrase.</p>' +
          '</div>' +
        '</section>';
      document.getElementById('adminPassBtn').addEventListener('click', function() {
        var val = document.getElementById('adminPassInput').value;
        if (val === 'bealachNaBa99') {
          sessionStorage.setItem('vu_admin_auth', val);
          self.renderAdminDashboard();
        } else {
          document.getElementById('adminPassError').style.display = '';
        }
      });
      document.getElementById('adminPassInput').addEventListener('keydown', function(e) {
        if (e.key === 'Enter') document.getElementById('adminPassBtn').click();
      });
      return;
    }

    // Gather community stats (localStorage)
    var communityData = {};
    try { communityData = JSON.parse(localStorage.getItem('vu_community')) || {}; } catch(e) {}
    var posts = communityData.posts || [];
    var totalLikes = 0;
    var totalComments = 0;
    posts.forEach(function(p) { totalLikes += (p.likeCount || 0); totalComments += (p.commentCount || 0); });
    var postsThisWeek = posts.filter(function(p) { return (Date.now() - new Date(p.createdAt).getTime()) < 7 * 86400000; }).length;

    var tagCounts = {};
    posts.forEach(function(p) { (p.tags || []).forEach(function(t) { tagCounts[t] = (tagCounts[t] || 0) + 1; }); });
    var topTags = Object.keys(tagCounts).sort(function(a, b) { return tagCounts[b] - tagCounts[a]; }).slice(0, 10);

    var recentPosts = posts.sort(function(a, b) { return new Date(b.createdAt) - new Date(a.createdAt); }).slice(0, 10);

    function sc(icon, label, value) {
      return '<div class="admin-stat"><div class="admin-stat-icon"><i class="fas ' + icon + '"></i></div><div class="admin-stat-info"><div class="admin-stat-value">' + value + '</div><div class="admin-stat-label">' + label + '</div></div></div>';
    }

    function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

    this.pageContent.innerHTML = '' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;flex-wrap:wrap;gap:12px">' +
          '<div><h1 style="margin:0;font-size:24px"><i class="fas fa-motorcycle" style="color:var(--accent);margin-right:8px"></i>Iron Horse HQ</h1>' +
          '<p style="color:var(--text-muted);font-size:13px;margin:4px 0 0">Business intelligence dashboard</p></div>' +
          '<div style="display:flex;gap:8px">' +
            '<a href="https://analytics.google.com/analytics/web/#/p/G-HXLLQLTLP0" target="_blank" class="btn-primary" style="font-size:12px;padding:8px 16px;text-decoration:none"><i class="fas fa-chart-bar"></i> GA4</a>' +
            '<button class="btn-outline" id="adminLogout" style="font-size:12px;padding:8px 16px"><i class="fas fa-sign-out-alt"></i> Lock</button>' +
          '</div>' +
        '</div>' +

        '<!-- Admin Tabs -->' +
        '<div class="admin-tabs" style="margin-bottom:24px">' +
          '<button class="admin-tab active" data-tab="dashboard"><i class="fas fa-chart-pie"></i> Dashboard</button>' +
          '<button class="admin-tab" data-tab="email"><i class="fas fa-envelope"></i> Email <span id="adminUnreadBadge" style="display:none;background:var(--accent);color:#0F1413;font-size:10px;font-weight:700;padding:2px 6px;border-radius:10px;margin-left:4px"></span></button>' +
        '</div>' +

        '<!-- Tab: Dashboard -->' +
        '<div id="adminTabDashboard" class="admin-tab-content">' +

        '<!-- Section: Revenue & Monetisation -->' +
        '<div class="admin-section-header"><i class="fas fa-sterling-sign"></i> Revenue & Monetisation</div>' +
        '<div class="admin-card" style="margin-bottom:24px">' +
          '<div class="admin-grid" style="margin:0">' +
            '<div>' +
              '<h3><i class="fas fa-link" style="color:var(--accent)"></i> Affiliate Clickouts</h3>' +
              '<p style="color:var(--text-secondary);font-size:13px;line-height:1.6;margin-bottom:12px">Every click on a SportsBikeShop link fires an <code class="admin-code">affiliate_click</code> event to GA4 with product name, source page, and URL.</p>' +
              '<div class="admin-ga4-path"><strong>View data:</strong> GA4 &rarr; Reports &rarr; Engagement &rarr; Events &rarr; <code class="admin-code">affiliate_click</code></div>' +
              '<div class="admin-ga4-path" style="margin-top:4px"><strong>Top products:</strong> GA4 &rarr; Explore &rarr; Event parameter: <code class="admin-code">product_name</code></div>' +
              '<div class="admin-ga4-path" style="margin-top:4px"><strong>Top pages:</strong> GA4 &rarr; Explore &rarr; Event parameter: <code class="admin-code">source_page</code></div>' +
              '<p style="color:var(--text-muted);font-size:12px;margin-top:12px">Tracking ID: <code class="admin-code">#/28914,3714,0</code> &middot; 160 product links across bike guides &middot; Packing checklist CTA</p>' +
            '</div>' +
            '<div>' +
              '<h3><i class="fas fa-bullseye" style="color:var(--accent)"></i> Conversion Funnel</h3>' +
              '<div class="admin-funnel">' +
                '<div class="admin-funnel-step"><span class="admin-funnel-label">Page Visit</span><span class="admin-funnel-event"><code class="admin-code">page_view</code></span></div>' +
                '<div class="admin-funnel-arrow"><i class="fas fa-arrow-down"></i></div>' +
                '<div class="admin-funnel-step"><span class="admin-funnel-label">Tool / Guide Used</span><span class="admin-funnel-event"><code class="admin-code">tool_used</code> <code class="admin-code">guide_viewed</code></span></div>' +
                '<div class="admin-funnel-arrow"><i class="fas fa-arrow-down"></i></div>' +
                '<div class="admin-funnel-step"><span class="admin-funnel-label">Sign Up</span><span class="admin-funnel-event"><code class="admin-code">sign_up</code></span></div>' +
                '<div class="admin-funnel-arrow"><i class="fas fa-arrow-down"></i></div>' +
                '<div class="admin-funnel-step admin-funnel-money"><span class="admin-funnel-label">Affiliate Click</span><span class="admin-funnel-event"><code class="admin-code">affiliate_click</code></span></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<!-- Section: Users & Growth -->' +
        '<div class="admin-section-header"><i class="fas fa-users"></i> Users & Growth</div>' +
        '<div id="adminUsersSection"><div class="admin-card"><p style="color:var(--text-muted);font-size:13px;padding:20px;text-align:center"><i class="fas fa-spinner fa-spin" style="margin-right:6px"></i>Loading from Supabase...</p></div></div>' +

        '<!-- Section: Engagement -->' +
        '<div class="admin-section-header"><i class="fas fa-fire"></i> Engagement</div>' +
        '<div class="admin-stats-grid" style="margin-bottom:20px">' +
          sc('fa-pen-fancy', 'Community Posts', posts.length) +
          sc('fa-pen-fancy', 'Posts This Week', postsThisWeek) +
          sc('fa-heart', 'Total Likes', totalLikes) +
          sc('fa-comment', 'Total Comments', totalComments) +
        '</div>' +
        '<div class="admin-grid">' +
          '<div class="admin-card">' +
            '<h3><i class="fas fa-hashtag" style="color:var(--accent)"></i> Top Tags</h3>' +
            (topTags.length > 0 ? topTags.map(function(t, i) {
              return '<div class="admin-tag-row"><span class="admin-tag-rank">' + (i + 1) + '</span><span class="admin-tag-name">#' + t + '</span><span class="admin-tag-count">' + tagCounts[t] + '</span></div>';
            }).join('') : '<p style="color:var(--text-muted);font-size:13px">No tags yet.</p>') +
          '</div>' +
          '<div class="admin-card">' +
            '<h3><i class="fas fa-clock" style="color:var(--accent)"></i> Recent Posts <span style="font-size:11px;font-weight:400;color:var(--text-muted);margin-left:auto">admin can delete</span></h3>' +
            (recentPosts.length > 0 ? recentPosts.map(function(p) {
              var date = new Date(p.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
              return '<div class="admin-post-row" data-post-id="' + p.id + '">' +
                '<div class="admin-post-info"><strong>' + esc(p.title || 'Untitled') + '</strong><span>' + esc(p.userName) + ' &middot; ' + date + '</span></div>' +
                '<div class="admin-post-stats"><span><i class="fas fa-heart"></i> ' + (p.likeCount || 0) + '</span><span><i class="fas fa-comment"></i> ' + (p.commentCount || 0) + '</span>' +
                '<button class="admin-delete-post" data-post-id="' + p.id + '" title="Delete"><i class="fas fa-trash"></i></button></div>' +
              '</div>';
            }).join('') : '<p style="color:var(--text-muted);font-size:13px">No posts yet.</p>') +
          '</div>' +
        '</div>' +

        '<!-- Section: Content Performance -->' +
        '<div class="admin-section-header"><i class="fas fa-book-open"></i> Content Performance</div>' +
        '<div class="admin-card" style="margin-bottom:24px">' +
          '<div class="admin-grid" style="margin:0">' +
            '<div>' +
              '<h3><i class="fas fa-book" style="color:var(--accent)"></i> Guide Views</h3>' +
              '<p style="color:var(--text-secondary);font-size:13px;line-height:1.6">250 guides across 7 categories. Views tracked via <code class="admin-code">guide_viewed</code> with slug and category.</p>' +
              '<div class="admin-ga4-path" style="margin-top:8px"><strong>Top guides:</strong> GA4 &rarr; Explore &rarr; Event: guide_viewed &rarr; Parameter: <code class="admin-code">guide_slug</code></div>' +
              '<div class="admin-ga4-path" style="margin-top:4px"><strong>By category:</strong> GA4 &rarr; Explore &rarr; Parameter: <code class="admin-code">guide_category</code></div>' +
            '</div>' +
            '<div>' +
              '<h3><i class="fas fa-tools" style="color:var(--accent)"></i> Tool Usage</h3>' +
              '<p style="color:var(--text-secondary);font-size:13px;line-height:1.6">10 tools tracked. Each visit fires <code class="admin-code">tool_used</code> with tool name.</p>' +
              '<div class="admin-ga4-path" style="margin-top:8px"><strong>Breakdown:</strong> GA4 &rarr; Events &rarr; tool_used &rarr; Parameter: <code class="admin-code">tool_name</code></div>' +
              '<p style="font-size:12px;color:var(--text-muted);margin-top:12px">Tools: build-route, plan-trip, packing-checklist, cost-calculator, weather, sunrise-sunset, service-tracker, mot-tax, emergency-card</p>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<!-- Section: GA4 Events Reference -->' +
        '<div class="admin-section-header"><i class="fas fa-code"></i> GA4 Events Reference</div>' +
        '<div class="admin-card" style="margin-bottom:24px">' +
          '<table class="admin-events-table">' +
            '<thead><tr><th>Event</th><th>Parameters</th><th>Where to Find</th></tr></thead>' +
            '<tbody>' +
              '<tr><td><code class="admin-code">affiliate_click</code></td><td>product_name, source_page, affiliate_url</td><td>Events &rarr; affiliate_click</td></tr>' +
              '<tr><td><code class="admin-code">tool_used</code></td><td>tool_name</td><td>Events &rarr; tool_used</td></tr>' +
              '<tr><td><code class="admin-code">guide_viewed</code></td><td>guide_slug, guide_category</td><td>Events &rarr; guide_viewed</td></tr>' +
              '<tr><td><code class="admin-code">sign_up</code></td><td>method</td><td>Events &rarr; sign_up</td></tr>' +
              '<tr><td><code class="admin-code">community_post</code></td><td>page</td><td>Events &rarr; community_post</td></tr>' +
              '<tr><td><code class="admin-code">button_click</code></td><td>button_name, context</td><td>Events &rarr; button_click</td></tr>' +
              '<tr><td><code class="admin-code">page_view</code></td><td>page_path, page_title</td><td>Reports &rarr; Pages</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +

        '</div><!-- /adminTabDashboard -->' +

        '<!-- Tab: Email -->' +
        '<div id="adminTabEmail" class="admin-tab-content" style="display:none">' +
          '<div class="admin-section-header"><i class="fas fa-envelope"></i> Email — hello@visorup.co.uk</div>' +

          '<!-- Email sub-tabs -->' +
          '<div style="display:flex;gap:8px;margin-bottom:16px">' +
            '<button class="btn-primary admin-email-subtab active" data-subtab="inbox" style="font-size:12px;padding:8px 16px"><i class="fas fa-inbox"></i> Inbox</button>' +
            '<button class="btn-outline admin-email-subtab" data-subtab="sent" style="font-size:12px;padding:8px 16px"><i class="fas fa-paper-plane"></i> Sent</button>' +
            '<button class="btn-outline admin-email-subtab" data-subtab="compose" style="font-size:12px;padding:8px 16px"><i class="fas fa-pen"></i> Compose</button>' +
          '</div>' +

          '<!-- Inbox -->' +
          '<div id="adminEmailInbox" class="admin-email-panel">' +
            '<div class="admin-card"><p style="color:var(--text-muted);text-align:center;padding:20px"><i class="fas fa-spinner fa-spin"></i> Loading inbox...</p></div>' +
          '</div>' +

          '<!-- Sent -->' +
          '<div id="adminEmailSent" class="admin-email-panel" style="display:none">' +
            '<div class="admin-card"><p style="color:var(--text-muted);text-align:center;padding:20px"><i class="fas fa-spinner fa-spin"></i> Loading sent...</p></div>' +
          '</div>' +

          '<!-- Compose -->' +
          '<div id="adminEmailCompose" class="admin-email-panel" style="display:none">' +
            '<div class="admin-card">' +
              '<div style="display:flex;flex-direction:column;gap:12px">' +
                '<div><label style="font-size:12px;font-weight:600;color:var(--text-muted);display:block;margin-bottom:4px">To</label>' +
                '<input type="email" id="composeEmailTo" placeholder="recipient@example.com" style="width:100%;padding:10px 12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text);font-size:14px;font-family:inherit;box-sizing:border-box"></div>' +
                '<div><label style="font-size:12px;font-weight:600;color:var(--text-muted);display:block;margin-bottom:4px">Subject</label>' +
                '<input type="text" id="composeEmailSubject" placeholder="Subject" style="width:100%;padding:10px 12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text);font-size:14px;font-family:inherit;box-sizing:border-box"></div>' +
                '<div><label style="font-size:12px;font-weight:600;color:var(--text-muted);display:block;margin-bottom:4px">Message</label>' +
                '<textarea id="composeEmailBody" rows="10" placeholder="Write your message..." style="width:100%;padding:10px 12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text);font-size:14px;font-family:inherit;resize:vertical;box-sizing:border-box"></textarea></div>' +
                '<div style="display:flex;gap:8px;justify-content:flex-end">' +
                  '<button class="btn-outline" id="composeClear" style="font-size:13px;padding:10px 20px"><i class="fas fa-times"></i> Clear</button>' +
                  '<button class="btn-primary" id="composeSend" style="font-size:13px;padding:10px 20px"><i class="fas fa-paper-plane"></i> Send</button>' +
                '</div>' +
                '<div id="composeStatus" style="display:none;font-size:13px;text-align:center;padding:8px"></div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<!-- Email detail viewer -->' +
          '<div id="adminEmailDetail" style="display:none"></div>' +

        '</div><!-- /adminTabEmail -->' +

      '</div>' +
    '</section>';

    // ── Admin tab switching ──
    var AGENT_API = 'https://visorup-agents-qkyks.ondigitalocean.app';
    var ADMIN_KEY = 'bealachNaBa99';

    function adminFetch(path, opts) {
      opts = opts || {};
      opts.headers = Object.assign({ 'X-Admin-Key': ADMIN_KEY, 'Content-Type': 'application/json' }, opts.headers || {});
      return fetch(AGENT_API + path, opts);
    }

    document.querySelectorAll('.admin-tab').forEach(function(tab) {
      tab.addEventListener('click', function() {
        document.querySelectorAll('.admin-tab').forEach(function(t) { t.classList.remove('active'); });
        tab.classList.add('active');
        var target = tab.dataset.tab;
        document.getElementById('adminTabDashboard').style.display = target === 'dashboard' ? '' : 'none';
        document.getElementById('adminTabEmail').style.display = target === 'email' ? '' : 'none';
        if (target === 'email') self._loadEmailInbox();
      });
    });

    // ── Email sub-tab switching ──
    document.querySelectorAll('.admin-email-subtab').forEach(function(btn) {
      btn.addEventListener('click', function() {
        document.querySelectorAll('.admin-email-subtab').forEach(function(b) { b.classList.remove('active'); b.className = b.className.replace('btn-primary', 'btn-outline'); });
        btn.classList.add('active');
        btn.className = btn.className.replace('btn-outline', 'btn-primary');
        var t = btn.dataset.subtab;
        document.getElementById('adminEmailInbox').style.display = t === 'inbox' ? '' : 'none';
        document.getElementById('adminEmailSent').style.display = t === 'sent' ? '' : 'none';
        document.getElementById('adminEmailCompose').style.display = t === 'compose' ? '' : 'none';
        document.getElementById('adminEmailDetail').style.display = 'none';
        if (t === 'inbox') self._loadEmailInbox();
        if (t === 'sent') self._loadEmailSent();
      });
    });

    // ── Compose handlers ──
    document.getElementById('composeSend').addEventListener('click', function() {
      var to = document.getElementById('composeEmailTo').value.trim();
      var subject = document.getElementById('composeEmailSubject').value.trim();
      var body = document.getElementById('composeEmailBody').value.trim();
      var status = document.getElementById('composeStatus');
      if (!to || !subject) { status.style.display = ''; status.style.color = '#ff4444'; status.textContent = 'To and Subject are required.'; return; }
      status.style.display = ''; status.style.color = 'var(--accent)'; status.textContent = 'Sending...';
      document.getElementById('composeSend').disabled = true;
      adminFetch('/api/emails/send', {
        method: 'POST',
        body: JSON.stringify({ to: to, subject: subject, html: '<div style="font-family:sans-serif;line-height:1.6">' + body.replace(/\n/g, '<br>') + '</div>' }),
      }).then(function(r) { return r.json(); }).then(function(data) {
        if (data.error) { status.style.color = '#ff4444'; status.textContent = 'Error: ' + data.error; }
        else { status.style.color = '#4CAF50'; status.textContent = 'Sent!'; document.getElementById('composeEmailTo').value = ''; document.getElementById('composeEmailSubject').value = ''; document.getElementById('composeEmailBody').value = ''; }
        document.getElementById('composeSend').disabled = false;
      }).catch(function(e) { status.style.color = '#ff4444'; status.textContent = 'Failed: ' + e.message; document.getElementById('composeSend').disabled = false; });
    });

    document.getElementById('composeClear').addEventListener('click', function() {
      document.getElementById('composeEmailTo').value = '';
      document.getElementById('composeEmailSubject').value = '';
      document.getElementById('composeEmailBody').value = '';
      document.getElementById('composeStatus').style.display = 'none';
    });

    // Bind logout
    document.getElementById('adminLogout').addEventListener('click', function() {
      sessionStorage.removeItem('vu_admin_auth');
      self.navigate('/');
    });

    // Bind post delete buttons
    document.querySelectorAll('.admin-delete-post').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var postId = btn.dataset.postId;
        if (!confirm('Delete this post permanently?')) return;
        if (typeof VisorUpCommunity !== 'undefined') VisorUpCommunity.deletePost(postId);
        var row = btn.closest('.admin-post-row');
        if (row) row.remove();
      });
    });

    // Load Supabase user data
    this._loadAdminUsers();
    this._checkUnreadEmails();
  }

  async _loadAdminUsers() {
    var section = document.getElementById('adminUsersSection');
    if (!section) return;

    var sb = typeof getSupabase === 'function' ? getSupabase() : null;
    var dbStats = null;

    if (sb) {
      try {
        var { data, error } = await sb.rpc('admin_dashboard_stats');
        if (!error && data) dbStats = data;
      } catch (e) { console.warn('Admin: Supabase RPC failed', e); }
    }

    function esc(s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; }

    if (dbStats && dbStats.users) {
      var users = dbStats.users || [];
      var usersHTML = '<div class="admin-stats-grid" style="margin-bottom:20px">';
      usersHTML += '<div class="admin-stat"><div class="admin-stat-icon"><i class="fas fa-users"></i></div><div class="admin-stat-info"><div class="admin-stat-value">' + (dbStats.total_users || 0) + '</div><div class="admin-stat-label">Total Users</div></div></div>';
      usersHTML += '<div class="admin-stat"><div class="admin-stat-icon"><i class="fas fa-user-plus"></i></div><div class="admin-stat-info"><div class="admin-stat-value">' + (dbStats.users_this_week || 0) + '</div><div class="admin-stat-label">New This Week</div></div></div>';
      usersHTML += '<div class="admin-stat"><div class="admin-stat-icon"><i class="fas fa-calendar-check"></i></div><div class="admin-stat-info"><div class="admin-stat-value">' + (dbStats.users_this_month || 0) + '</div><div class="admin-stat-label">New This Month</div></div></div>';
      usersHTML += '<div class="admin-stat"><div class="admin-stat-icon"><i class="fas fa-warehouse"></i></div><div class="admin-stat-info"><div class="admin-stat-value">' + (dbStats.total_bikes || 0) + '</div><div class="admin-stat-label">Total Garage Bikes</div></div></div>';
      usersHTML += '<div class="admin-stat"><div class="admin-stat-icon"><i class="fas fa-route"></i></div><div class="admin-stat-info"><div class="admin-stat-value">' + (dbStats.total_trips || 0) + '</div><div class="admin-stat-label">Saved Trips</div></div></div>';
      usersHTML += '<div class="admin-stat"><div class="admin-stat-icon"><i class="fas fa-share-alt"></i></div><div class="admin-stat-info"><div class="admin-stat-value">' + (dbStats.total_public_trips || 0) + '</div><div class="admin-stat-label">Public Trips</div></div></div>';
      usersHTML += '</div>';

      // Users table
      usersHTML += '<div class="admin-card" style="margin-bottom:20px"><h3><i class="fas fa-address-book" style="color:var(--accent)"></i> All Users <button class="btn-outline admin-export-emails" style="font-size:11px;padding:4px 12px;margin-left:auto"><i class="fas fa-copy"></i> Copy Emails</button></h3>';
      usersHTML += '<div class="admin-table-wrap"><table class="admin-users-table"><thead><tr><th>User</th><th>Email</th><th>Signed Up</th><th>Bikes</th><th>Trips</th><th>Garage</th></tr></thead><tbody>';
      users.forEach(function(u) {
        var signupDate = u.created_at ? new Date(u.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
        var bikesStr = '—';
        if (u.bikes && u.bikes.length > 0) {
          bikesStr = u.bikes.map(function(b) { return (b.nickname ? b.nickname + ' — ' : '') + (b.make || '') + ' ' + (b.model || ''); }).join(', ');
        }
        usersHTML += '<tr>' +
          '<td><strong>' + esc(u.display_name) + '</strong></td>' +
          '<td><a href="mailto:' + esc(u.email) + '" style="color:var(--accent);text-decoration:none">' + esc(u.email) + '</a></td>' +
          '<td>' + signupDate + '</td>' +
          '<td>' + (u.bike_count || 0) + '</td>' +
          '<td>' + (u.trip_count || 0) + '</td>' +
          '<td style="font-size:11px;color:var(--text-muted);max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="' + esc(bikesStr) + '">' + esc(bikesStr) + '</td>' +
        '</tr>';
      });
      usersHTML += '</tbody></table></div></div>';

      // Popular bikes
      if (dbStats.popular_bikes && dbStats.popular_bikes.length > 0) {
        usersHTML += '<div class="admin-card"><h3><i class="fas fa-motorcycle" style="color:var(--accent)"></i> Most Popular Bikes</h3>';
        dbStats.popular_bikes.forEach(function(b, i) {
          usersHTML += '<div class="admin-tag-row"><span class="admin-tag-rank">' + (i + 1) + '</span><span class="admin-tag-name">' + esc(b.make) + ' ' + esc(b.model) + '</span><span class="admin-tag-count">' + b.rider_count + ' riders</span></div>';
        });
        usersHTML += '</div>';
      }

      section.innerHTML = usersHTML;

      // Bind export emails
      var exportBtn = section.querySelector('.admin-export-emails');
      if (exportBtn) {
        exportBtn.addEventListener('click', function() {
          var emails = users.map(function(u) { return u.email; }).filter(Boolean).join('\n');
          navigator.clipboard.writeText(emails).then(function() {
            exportBtn.innerHTML = '<i class="fas fa-check"></i> Copied ' + users.length + ' emails';
            setTimeout(function() { exportBtn.innerHTML = '<i class="fas fa-copy"></i> Copy Emails'; }, 2000);
          });
        });
      }
    } else {
      section.innerHTML = '<div class="admin-card">' +
        '<h3><i class="fas fa-users" style="color:var(--accent)"></i> Users</h3>' +
        '<p style="color:var(--text-muted);font-size:13px;line-height:1.6">Could not load user data from Supabase. This requires:</p>' +
        '<ol style="color:var(--text-secondary);font-size:13px;line-height:1.8;padding-left:20px;margin:12px 0 0">' +
          '<li>Be logged in as <strong>jackchittenden@googlemail.com</strong></li>' +
          '<li>Run <code class="admin-code">supabase-admin-setup.sql</code> in Supabase SQL Editor</li>' +
          '<li>Refresh this page</li>' +
        '</ol>' +
      '</div>';
    }
  }

  _loadEmailInbox() {
    var self = this;
    var panel = document.getElementById('adminEmailInbox');
    var AGENT_API = 'https://visorup-agents-qkyks.ondigitalocean.app';
    var ADMIN_KEY = 'bealachNaBa99';
    if (!panel) return;
    panel.innerHTML = '<div class="admin-card"><p style="color:var(--text-muted);text-align:center;padding:20px"><i class="fas fa-spinner fa-spin"></i> Loading inbox...</p></div>';

    fetch(AGENT_API + '/api/emails/inbox', { headers: { 'X-Admin-Key': ADMIN_KEY } })
      .then(function(r) { return r.json(); })
      .then(function(data) {
        var badge = document.getElementById('adminUnreadBadge');
        if (badge && data.unread > 0) { badge.style.display = ''; badge.textContent = data.unread; }
        else if (badge) { badge.style.display = 'none'; }

        if (!data.emails || data.emails.length === 0) {
          panel.innerHTML = '<div class="admin-card"><p style="color:var(--text-muted);text-align:center;padding:40px"><i class="fas fa-inbox" style="font-size:32px;display:block;margin-bottom:12px;color:var(--border)"></i>No emails yet.<br><span style="font-size:12px">Emails to hello@visorup.co.uk will appear here.</span></p></div>';
          return;
        }

        function esc(s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; }
        var rows = data.emails.map(function(e) {
          var date = new Date(e.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
          var unreadDot = e.read ? '' : '<span style="width:8px;height:8px;border-radius:50%;background:var(--accent);display:inline-block;margin-right:6px;flex-shrink:0"></span>';
          var preview = (e.text || '').replace(/\s+/g, ' ').slice(0, 120);
          if (preview.length >= 120) preview += '...';
          var fontWeight = e.read ? '400' : '700';
          return '<div class="admin-email-row' + (e.read ? '' : ' unread') + '" data-email-id="' + e.id + '" style="cursor:pointer">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
              '<div style="display:flex;align-items:center;gap:4px;min-width:0">' + unreadDot + '<strong style="font-size:13px;font-weight:' + fontWeight + '">' + esc(e.from) + '</strong></div>' +
              '<span style="font-size:11px;color:var(--text-muted);white-space:nowrap;flex-shrink:0">' + date + '</span>' +
            '</div>' +
            '<div style="font-size:13px;color:var(--text);margin:4px 0 2px;font-weight:' + fontWeight + '">' + esc(e.subject) + '</div>' +
            (preview ? '<div style="font-size:12px;color:var(--text-muted);line-height:1.4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(preview) + '</div>' : '') +
          '</div>';
        }).join('');

        panel.innerHTML = '<div class="admin-card" style="padding:0;overflow:hidden">' + rows + '</div>';

        panel.querySelectorAll('.admin-email-row').forEach(function(row) {
          row.addEventListener('click', function() { self._openEmail(row.dataset.emailId); });
        });
      })
      .catch(function(err) {
        panel.innerHTML = '<div class="admin-card"><p style="color:#ff4444;text-align:center;padding:20px">Failed to load inbox: ' + err.message + '</p></div>';
      });
  }

  _loadEmailSent() {
    var self = this;
    var panel = document.getElementById('adminEmailSent');
    var AGENT_API = 'https://visorup-agents-qkyks.ondigitalocean.app';
    var ADMIN_KEY = 'bealachNaBa99';
    if (!panel) return;
    panel.innerHTML = '<div class="admin-card"><p style="color:var(--text-muted);text-align:center;padding:20px"><i class="fas fa-spinner fa-spin"></i> Loading sent...</p></div>';

    fetch(AGENT_API + '/api/emails/sent', { headers: { 'X-Admin-Key': ADMIN_KEY } })
      .then(function(r) { return r.json(); })
      .then(function(data) {
        if (!data.emails || data.emails.length === 0) {
          panel.innerHTML = '<div class="admin-card"><p style="color:var(--text-muted);text-align:center;padding:40px"><i class="fas fa-paper-plane" style="font-size:32px;display:block;margin-bottom:12px;color:var(--border)"></i>No sent emails yet.</p></div>';
          return;
        }

        function esc(s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; }
        var rows = data.emails.map(function(e) {
          var date = new Date(e.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
          var toStr = Array.isArray(e.to) ? e.to.join(', ') : e.to;
          var preview = (e.html || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').slice(0, 120);
          if (preview.length >= 120) preview += '...';
          return '<div class="admin-email-row" data-email-id="' + e.id + '" style="cursor:pointer">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
              '<div style="font-size:13px"><strong>To:</strong> ' + esc(toStr) + '</div>' +
              '<span style="font-size:11px;color:var(--text-muted);white-space:nowrap;flex-shrink:0">' + date + '</span>' +
            '</div>' +
            '<div style="font-size:13px;color:var(--text);margin:4px 0 2px">' + esc(e.subject) + '</div>' +
            (preview ? '<div style="font-size:12px;color:var(--text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(preview) + '</div>' : '') +
          '</div>';
        }).join('');

        panel.innerHTML = '<div class="admin-card" style="padding:0;overflow:hidden">' + rows + '</div>';

        panel.querySelectorAll('.admin-email-row').forEach(function(row) {
          row.addEventListener('click', function() { self._openEmailSent(row.dataset.emailId); });
        });
      })
      .catch(function(err) {
        panel.innerHTML = '<div class="admin-card"><p style="color:#ff4444;text-align:center;padding:20px">Failed to load sent: ' + err.message + '</p></div>';
      });
  }

  _openEmail(id) {
    var detail = document.getElementById('adminEmailDetail');
    var AGENT_API = 'https://visorup-agents-qkyks.ondigitalocean.app';
    var ADMIN_KEY = 'bealachNaBa99';
    var self = this;
    if (!detail) return;

    document.getElementById('adminEmailInbox').style.display = 'none';
    detail.style.display = '';
    detail.innerHTML = '<div class="admin-card"><p style="color:var(--text-muted);text-align:center;padding:20px"><i class="fas fa-spinner fa-spin"></i> Loading...</p></div>';

    fetch(AGENT_API + '/api/emails/' + id, { headers: { 'X-Admin-Key': ADMIN_KEY } })
      .then(function(r) { return r.json(); })
      .then(function(e) {
        if (e.error) { detail.innerHTML = '<div class="admin-card"><p style="color:#ff4444">Email not found</p></div>'; return; }
        function esc(s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; }
        var date = new Date(e.date).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

        detail.innerHTML = '<div class="admin-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:16px;flex-wrap:wrap;gap:8px">' +
            '<div>' +
              '<h3 style="margin:0 0 4px;font-size:18px">' + esc(e.subject) + '</h3>' +
              '<div style="font-size:13px;color:var(--text-muted)">From: <strong style="color:var(--text)">' + esc(e.from) + '</strong> &middot; ' + date + '</div>' +
            '</div>' +
            '<div style="display:flex;gap:8px">' +
              '<button class="btn-primary" id="emailReplyBtn" style="font-size:12px;padding:8px 14px"><i class="fas fa-reply"></i> Reply</button>' +
              '<button class="btn-outline" id="emailDeleteBtn" style="font-size:12px;padding:8px 14px;color:#ff4444;border-color:#ff4444"><i class="fas fa-trash"></i></button>' +
              '<button class="btn-outline" id="emailBackBtn" style="font-size:12px;padding:8px 14px"><i class="fas fa-arrow-left"></i> Back</button>' +
            '</div>' +
          '</div>' +
          '<div style="border-top:1px solid var(--border);padding-top:16px;font-size:14px;line-height:1.7;color:var(--text-secondary)">' +
            (e.html || esc(e.text || '').replace(/\n/g, '<br>')) +
          '</div>' +
        '</div>';

        document.getElementById('emailBackBtn').addEventListener('click', function() {
          detail.style.display = 'none';
          document.getElementById('adminEmailInbox').style.display = '';
          self._loadEmailInbox();
        });

        document.getElementById('emailDeleteBtn').addEventListener('click', function() {
          if (!confirm('Delete this email?')) return;
          fetch(AGENT_API + '/api/emails/' + id, { method: 'DELETE', headers: { 'X-Admin-Key': ADMIN_KEY } })
            .then(function() { detail.style.display = 'none'; document.getElementById('adminEmailInbox').style.display = ''; self._loadEmailInbox(); });
        });

        document.getElementById('emailReplyBtn').addEventListener('click', function() {
          detail.style.display = 'none';
          document.getElementById('adminEmailInbox').style.display = 'none';
          document.getElementById('adminEmailSent').style.display = 'none';
          document.getElementById('adminEmailCompose').style.display = '';
          document.querySelectorAll('.admin-email-subtab').forEach(function(b) { b.classList.remove('active'); b.className = b.className.replace('btn-primary', 'btn-outline'); });
          var composeTab = document.querySelector('.admin-email-subtab[data-subtab="compose"]');
          if (composeTab) { composeTab.classList.add('active'); composeTab.className = composeTab.className.replace('btn-outline', 'btn-primary'); }
          document.getElementById('composeEmailTo').value = e.from || '';
          document.getElementById('composeEmailSubject').value = (e.subject || '').startsWith('Re: ') ? e.subject : 'Re: ' + (e.subject || '');
          document.getElementById('composeEmailBody').value = '\n\n--- Original message ---\n' + (e.text || '');
        });
      })
      .catch(function(err) {
        detail.innerHTML = '<div class="admin-card"><p style="color:#ff4444">Failed to load: ' + err.message + '</p></div>';
      });
  }

  _openEmailSent(id) {
    var detail = document.getElementById('adminEmailDetail');
    var AGENT_API = 'https://visorup-agents-qkyks.ondigitalocean.app';
    var ADMIN_KEY = 'bealachNaBa99';
    var self = this;
    if (!detail) return;

    document.getElementById('adminEmailSent').style.display = 'none';
    detail.style.display = '';
    detail.innerHTML = '<div class="admin-card"><p style="color:var(--text-muted);text-align:center;padding:20px"><i class="fas fa-spinner fa-spin"></i> Loading...</p></div>';

    fetch(AGENT_API + '/api/emails/' + id, { headers: { 'X-Admin-Key': ADMIN_KEY } })
      .then(function(r) { return r.json(); })
      .then(function(e) {
        if (e.error) { detail.innerHTML = '<div class="admin-card"><p style="color:#ff4444">Email not found</p></div>'; return; }
        function esc(s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; }
        var date = new Date(e.date).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        var toStr = Array.isArray(e.to) ? e.to.join(', ') : (e.to || '');

        detail.innerHTML = '<div class="admin-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:16px;flex-wrap:wrap;gap:8px">' +
            '<div>' +
              '<h3 style="margin:0 0 4px;font-size:18px">' + esc(e.subject) + '</h3>' +
              '<div style="font-size:13px;color:var(--text-muted)">To: <strong style="color:var(--text)">' + esc(toStr) + '</strong> &middot; ' + date + '</div>' +
            '</div>' +
            '<button class="btn-outline" id="emailBackBtnSent" style="font-size:12px;padding:8px 14px"><i class="fas fa-arrow-left"></i> Back</button>' +
          '</div>' +
          '<div style="border-top:1px solid var(--border);padding-top:16px;font-size:14px;line-height:1.7;color:var(--text-secondary)">' +
            (e.html || esc(e.text || '').replace(/\n/g, '<br>')) +
          '</div>' +
        '</div>';

        document.getElementById('emailBackBtnSent').addEventListener('click', function() {
          detail.style.display = 'none';
          document.getElementById('adminEmailSent').style.display = '';
        });
      })
      .catch(function(err) {
        detail.innerHTML = '<div class="admin-card"><p style="color:#ff4444">Failed to load: ' + err.message + '</p></div>';
      });
  }

  // Check unread count on dashboard load
  _checkUnreadEmails() {
    var AGENT_API = 'https://visorup-agents-qkyks.ondigitalocean.app';
    var ADMIN_KEY = 'bealachNaBa99';
    fetch(AGENT_API + '/api/emails/inbox?page=1', { headers: { 'X-Admin-Key': ADMIN_KEY } })
      .then(function(r) { return r.json(); })
      .then(function(data) {
        var badge = document.getElementById('adminUnreadBadge');
        if (badge && data.unread > 0) { badge.style.display = ''; badge.textContent = data.unread; }
      }).catch(function() {});
  }

  renderAbout() {
    return '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/homepage.jpg">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">About VisorUp</h1>' +
        '<p class="page-hero-sub">Built by riders, for riders. The UK\'s most comprehensive motorcycle touring platform.</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<div class="detail-grid">' +
          '<div class="detail-main">' +
            '<h2 class="detail-heading">Our Story</h2>' +
            '<p class="detail-text">VisorUp was born from a simple frustration: there was no single place that brought together everything a UK motorcycle tourer needs. Route planners existed, but they didn\'t know which roads were actually fun on two wheels. Travel sites had accommodation, but didn\'t understand that bikers need secure parking and drying rooms. Ferry guides existed, but didn\'t tell you how to book bike spaces or where the tie-downs were.</p>' +
            '<p class="detail-text">So we built it. VisorUp combines curated routes tested by real riders, 500+ points of interest across 14 categories, interactive route planning with OSRM road-accurate mapping, ferry guides with biker-specific tips, elevation profiles, weather forecasts, fuel range calculations, and destination guides that tell you everything from road surface quality to where the sheep are worst.</p>' +
            '<h3 class="detail-heading" style="margin-top:32px">What We Do</h3>' +
            '<p class="detail-text">We cover every corner of the UK and its islands: from the Bealach na Ba in the Scottish Highlands to the lanes of Guernsey, from the TT course on the Isle of Man to the waterfalls of Brecon Beacons. Our routes are ridden, not generated. Our POI data is curated, not scraped. Every campsite has been checked, every fuel station verified, every twisty road rated.</p>' +
            '<div class="tips-callout" style="margin-top:24px">' +
              '<div class="tips-callout-icon"><i class="fas fa-motorcycle"></i></div>' +
              '<div class="tips-callout-body">' +
                '<h4>Our Mission</h4>' +
                '<p>To make motorcycle touring in Britain as accessible, enjoyable, and well-planned as possible. Whether you\'re a seasoned tourer or planning your first big trip, VisorUp gives you the tools and knowledge to make it unforgettable.</p>' +
              '</div>' +
            '</div>' +
            '<h3 class="detail-heading" style="margin-top:32px">The Team</h3>' +
            '<p class="detail-text">VisorUp is run by a small team of motorcycle enthusiasts based in the UK. Between us we\'ve ridden tens of thousands of miles across Britain on everything from sportbikes to adventure bikes. We know which roads make you grin, which campsites have the best views, and which pubs serve the best pint after a long day in the saddle.</p>' +
            '<p class="detail-text">We\'re always adding new routes, new POIs, and new features. If you\'ve got a suggestion, a correction, or a road we absolutely must ride, <a href="/contact" style="color:var(--accent)">get in touch</a>.</p>' +
          '</div>' +
          '<div class="detail-sidebar">' +
            '<div class="info-card"><h4><i class="fas fa-route"></i> Routes</h4><p>7 curated routes with interactive planners and GPX downloads</p></div>' +
            '<div class="info-card"><h4><i class="fas fa-map-marker-alt"></i> POIs</h4><p>500+ points of interest across 14 categories, UK-wide</p></div>' +
            '<div class="info-card"><h4><i class="fas fa-map"></i> Destinations</h4><p>13 in-depth destination guides with maps and rider tips</p></div>' +
            '<div class="info-card"><h4><i class="fas fa-ship"></i> Ferry Guides</h4><p>6 comprehensive ferry guides with biker-specific booking advice</p></div>' +
            '<div class="info-card"><h4><i class="fas fa-pencil-ruler"></i> Route Builder</h4><p>Full custom route planner with elevation, weather, fuel range, and cost tools</p></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  _bindSecureForm(formId, emailSubjectPrefix) {
    var form = document.getElementById(formId);
    if (!form) return;
    var loadTime = Date.now();
    var a = Math.floor(Math.random() * 10) + 1;
    var b = Math.floor(Math.random() * 10) + 1;
    var mathLabel = form.querySelector('.vu-math-label');
    if (mathLabel) mathLabel.textContent = 'What is ' + a + ' + ' + b + '?';
    form._mathAnswer = a + b;
    form._loadTime = loadTime;

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var honeypot = form.querySelector('[name="website"]');
      if (honeypot && honeypot.value) return;
      if (Date.now() - form._loadTime < 3000) { alert('Please wait a moment before submitting.'); return; }
      var mathInput = form.querySelector('[name="math_answer"]');
      if (parseInt(mathInput.value) !== form._mathAnswer) { alert('Incorrect answer to the security question.'); return; }

      var btn = form.querySelector('button[type="submit"]');
      var btnOriginal = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

      var data = new FormData(form);
      var fields = {};
      data.forEach(function(v, k) { if (k !== 'website' && k !== 'math_answer') fields[k] = v; });

      var subject = emailSubjectPrefix + (fields.subject ? ' — ' + fields.subject : (fields.title ? ' — ' + fields.title : ''));
      var rows = '';
      Object.keys(fields).forEach(function(k) {
        if (k === 'newsletter') return;
        var label = k.replace(/_/g, ' ').replace(/\b\w/g, function(c) { return c.toUpperCase(); });
        rows += '<tr><td style="padding:8px 12px;border:1px solid #e2e8f0;font-weight:600;background:#f7fafc;vertical-align:top;width:160px">' + label + '</td><td style="padding:8px 12px;border:1px solid #e2e8f0">' + (fields[k] || '').replace(/</g, '&lt;').replace(/\n/g, '<br>') + '</td></tr>';
      });
      if (fields.newsletter) {
        rows += '<tr><td style="padding:8px 12px;border:1px solid #e2e8f0;font-weight:600;background:#f7fafc;vertical-align:top;width:160px">Newsletter</td><td style="padding:8px 12px;border:1px solid #e2e8f0">Opted in</td></tr>';
      }
      var html = '<div style="font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;max-width:600px;margin:0 auto">' +
        '<div style="background:#1a1a2e;padding:24px 20px;border-radius:8px 8px 0 0">' +
          '<h2 style="color:#22d3ee;margin:0;font-size:20px">' + emailSubjectPrefix + '</h2>' +
          '<p style="color:#94a3b8;margin:6px 0 0;font-size:13px">Submitted via VisorUp</p>' +
        '</div>' +
        '<table style="width:100%;border-collapse:collapse;margin-top:0">' + rows + '</table>' +
        '<p style="color:#64748b;font-size:12px;margin-top:16px;padding:0 4px">Sent from visorup.co.uk at ' + new Date().toLocaleString('en-GB') + '</p>' +
      '</div>';

      fetch('https://visorup-agents-qkyks.ondigitalocean.app/api/emails/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Key': 'bealachNaBa99' },
        body: JSON.stringify({ to: 'hello@visorup.co.uk', subject: subject, html: html })
      }).then(function(res) {
        if (!res.ok) throw new Error('Failed');
        form.reset();
        form.innerHTML = '<div style="text-align:center;padding:40px 20px"><i class="fas fa-check-circle" style="font-size:48px;color:#22c55e;margin-bottom:16px;display:block"></i><h3 style="color:var(--text);margin-bottom:8px">Message Sent!</h3><p style="color:var(--text-muted)">Thanks for getting in touch. We\'ll get back to you soon.</p></div>';
      }).catch(function() {
        btn.disabled = false;
        btn.innerHTML = btnOriginal;
        alert('Something went wrong. Please try again or email us directly at hello@visorup.co.uk');
      });
    });
  }

  renderFeatureRequest() {
    return '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/routes.jpg)">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Feature Requests</h1>' +
        '<p class="page-hero-sub">Help us build the tools riders actually need.</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<div class="detail-grid">' +
          '<div class="detail-main">' +
            '<h2 class="detail-heading">Suggest a Feature</h2>' +
            '<p class="detail-text">Developed by <a href="https://spiresdigital.ca/">Spires Digital</a></p>' +
            '<p class="detail-text">VisorUp is built by riders, for riders. If there\'s something you wish the platform did, we want to hear about it. The best features come from the community.</p>' +

            '<h3 style="margin-top:32px;margin-bottom:16px;font-size:16px;color:var(--text)"><i class="fas fa-lightbulb" style="color:var(--accent);margin-right:8px"></i>The kind of requests we\'re looking for</h3>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:32px">' +
              '<div class="info-card" style="margin-bottom:0">' +
                '<h4 style="font-size:14px;margin-bottom:4px"><i class="fas fa-cloud-sun-rain" style="color:var(--accent);margin-right:6px"></i>Route weather overlay</h4>' +
                '<p style="font-size:13px;color:var(--text-muted);margin:0">Show live rain radar on the route builder map</p>' +
              '</div>' +
              '<div class="info-card" style="margin-bottom:0">' +
                '<h4 style="font-size:14px;margin-bottom:4px"><i class="fas fa-users" style="color:var(--accent);margin-right:6px"></i>Group ride planner</h4>' +
                '<p style="font-size:13px;color:var(--text-muted);margin:0">Coordinate rides with mates, share waypoints, set meeting points</p>' +
              '</div>' +
              '<div class="info-card" style="margin-bottom:0">' +
                '<h4 style="font-size:14px;margin-bottom:4px"><i class="fas fa-gas-pump" style="color:var(--accent);margin-right:6px"></i>Bike-specific fuel range</h4>' +
                '<p style="font-size:13px;color:var(--text-muted);margin:0">Factor in my bike\'s actual tank size and MPG</p>' +
              '</div>' +
              '<div class="info-card" style="margin-bottom:0">' +
                '<h4 style="font-size:14px;margin-bottom:4px"><i class="fas fa-moon" style="color:var(--accent);margin-right:6px"></i>Dark mode for night riding</h4>' +
                '<p style="font-size:13px;color:var(--text-muted);margin:0">Reduce glare when checking routes at night</p>' +
              '</div>' +
            '</div>' +

            '<form id="featureForm" style="margin-top:24px">' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Your Name</label>' +
                '<input type="text" name="name" required placeholder="Full name" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;box-sizing:border-box">' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Email Address</label>' +
                '<input type="email" name="email" required placeholder="you@example.com" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;box-sizing:border-box">' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Feature Title</label>' +
                '<input type="text" name="title" required placeholder="e.g. Route weather overlay" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;box-sizing:border-box">' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Description</label>' +
                '<textarea name="description" required rows="5" placeholder="Describe the feature in detail — what would it do, how would it work?" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;resize:vertical;box-sizing:border-box"></textarea>' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Priority</label>' +
                '<select name="priority" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;box-sizing:border-box">' +
                  '<option>Nice to have</option>' +
                  '<option>Important</option>' +
                  '<option>Critical</option>' +
                '</select>' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">How would this help your riding?</label>' +
                '<textarea name="use_case" rows="3" placeholder="Tell us how you\'d use this feature on the road..." style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;resize:vertical;box-sizing:border-box"></textarea>' +
              '</div>' +
              '<div style="position:absolute;left:-9999px;opacity:0;height:0;overflow:hidden" aria-hidden="true">' +
                '<input type="text" name="website" tabindex="-1" autocomplete="off">' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px" class="vu-math-label">What is ? + ?</label>' +
                '<input type="number" name="math_answer" required placeholder="Type the answer" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;box-sizing:border-box">' +
              '</div>' +
              '<button type="submit" class="btn-primary" style="width:100%"><i class="fas fa-paper-plane"></i> Submit Feature Request</button>' +
            '</form>' +
          '</div>' +
          '<div class="detail-sidebar">' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-cogs"></i> How It Works</h4>' +
              '<ol style="padding-left:18px;margin:8px 0 0;font-size:13px;color:var(--text-muted);line-height:1.7">' +
                '<li>You submit your idea below</li>' +
                '<li>We review and assess feasibility</li>' +
                '<li>Popular requests get prioritised</li>' +
                '<li>We build it and let you know</li>' +
              '</ol>' +
            '</div>' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-fire"></i> Top Requested</h4>' +
              '<ul style="padding-left:18px;margin:8px 0 0;font-size:13px;color:var(--text-muted);line-height:1.7">' +
                '<li>Offline map downloads</li>' +
                '<li>Group ride coordination</li>' +
                '<li>Live traffic overlay</li>' +
                '<li>Motorcycle-specific sat nav mode</li>' +
              '</ul>' +
            '</div>' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-envelope"></i> Prefer Email?</h4>' +
              '<p>Send feature ideas directly to <a href="mailto:hello@visorup.co.uk" style="color:var(--accent)">hello@visorup.co.uk</a> or use our <a href="#contact" style="color:var(--accent)">contact page</a>.</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  renderBugReport() {
    return '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/routes.jpg)">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Report a Bug</h1>' +
        '<p class="page-hero-sub">Spotted something broken? Let us know and we\'ll fix it.</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<div class="detail-grid">' +
          '<div class="detail-main">' +
            '<h2 class="detail-heading">Report an Issue</h2>' +
            '<p class="detail-text">Found a glitch, broken link, or something that\'s not working as expected? We take every report seriously. The more detail you can give us, the faster we can squash it.</p>' +

            '<h3 style="margin-top:32px;margin-bottom:16px;font-size:16px;color:var(--text)"><i class="fas fa-bug" style="color:var(--accent);margin-right:8px"></i>Example reports</h3>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:32px">' +
              '<div class="info-card" style="margin-bottom:0">' +
                '<h4 style="font-size:14px;margin-bottom:4px"><i class="fas fa-save" style="color:var(--accent);margin-right:6px"></i>Route builder won\'t save</h4>' +
                '<p style="font-size:13px;color:var(--text-muted);margin:0">Clicking save does nothing, console shows an error</p>' +
              '</div>' +
              '<div class="info-card" style="margin-bottom:0">' +
                '<h4 style="font-size:14px;margin-bottom:4px"><i class="fas fa-map-marker-alt" style="color:var(--accent);margin-right:6px"></i>Fuel station marker wrong</h4>' +
                '<p style="font-size:13px;color:var(--text-muted);margin:0">The Shell on the A82 at Tyndrum shows as closed but it\'s open</p>' +
              '</div>' +
              '<div class="info-card" style="margin-bottom:0">' +
                '<h4 style="font-size:14px;margin-bottom:4px"><i class="fas fa-mobile-alt" style="color:var(--accent);margin-right:6px"></i>Page won\'t load on mobile</h4>' +
                '<p style="font-size:13px;color:var(--text-muted);margin:0">The packing checklist page is blank on iPhone Safari</p>' +
              '</div>' +
              '<div class="info-card" style="margin-bottom:0">' +
                '<h4 style="font-size:14px;margin-bottom:4px"><i class="fas fa-file-export" style="color:var(--accent);margin-right:6px"></i>GPX export missing waypoints</h4>' +
                '<p style="font-size:13px;color:var(--text-muted);margin:0">Exported file only has start and end, missing intermediate stops</p>' +
              '</div>' +
            '</div>' +

            '<form id="bugForm" style="margin-top:24px">' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Your Name</label>' +
                '<input type="text" name="name" required placeholder="Full name" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;box-sizing:border-box">' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Email Address</label>' +
                '<input type="email" name="email" required placeholder="you@example.com" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;box-sizing:border-box">' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Bug Title</label>' +
                '<input type="text" name="title" required placeholder="e.g. Route builder won\'t save" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;box-sizing:border-box">' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">What happened?</label>' +
                '<textarea name="what_happened" required rows="4" placeholder="Describe what went wrong..." style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;resize:vertical;box-sizing:border-box"></textarea>' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">What did you expect?</label>' +
                '<textarea name="expected_behaviour" required rows="3" placeholder="What should have happened instead?" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;resize:vertical;box-sizing:border-box"></textarea>' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Steps to reproduce</label>' +
                '<textarea name="steps_to_reproduce" rows="3" placeholder="1. Go to route builder\n2. Add waypoints\n3. Click save..." style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;resize:vertical;box-sizing:border-box"></textarea>' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Browser / Device</label>' +
                '<input type="text" name="browser_device" placeholder="e.g. Chrome on iPhone 15, Safari on MacBook" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;box-sizing:border-box">' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Screenshot URL <span style="font-weight:400;color:var(--text-muted)">(optional)</span></label>' +
                '<input type="url" name="screenshot_url" placeholder="https://..." style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;box-sizing:border-box">' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Severity</label>' +
                '<select name="severity" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;box-sizing:border-box">' +
                  '<option>Minor</option>' +
                  '<option>Major</option>' +
                  '<option>Critical</option>' +
                '</select>' +
              '</div>' +
              '<div style="position:absolute;left:-9999px;opacity:0;height:0;overflow:hidden" aria-hidden="true">' +
                '<input type="text" name="website" tabindex="-1" autocomplete="off">' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px" class="vu-math-label">What is ? + ?</label>' +
                '<input type="number" name="math_answer" required placeholder="Type the answer" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;box-sizing:border-box">' +
              '</div>' +
              '<button type="submit" class="btn-primary" style="width:100%"><i class="fas fa-bug"></i> Submit Bug Report</button>' +
            '</form>' +
          '</div>' +
          '<div class="detail-sidebar">' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-clipboard-check"></i> What Makes a Good Report</h4>' +
              '<ul style="padding-left:18px;margin:8px 0 0;font-size:13px;color:var(--text-muted);line-height:1.7">' +
                '<li>Be specific — include the page URL</li>' +
                '<li>Describe what you expected vs what happened</li>' +
                '<li>Include steps to reproduce the issue</li>' +
                '<li>Mention your browser and device</li>' +
                '<li>Screenshots help enormously</li>' +
              '</ul>' +
            '</div>' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-clock"></i> Response Time</h4>' +
              '<p>Critical bugs are triaged within 24 hours. All other reports are reviewed within 48 hours. We\'ll email you when the fix is live.</p>' +
            '</div>' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-envelope"></i> Prefer Email?</h4>' +
              '<p>Send bug reports directly to <a href="mailto:hello@visorup.co.uk" style="color:var(--accent)">hello@visorup.co.uk</a> or use our <a href="#contact" style="color:var(--accent)">contact page</a>.</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  renderContact() {
    return '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/routes.jpg)">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Contact Us</h1>' +
        '<p class="page-hero-sub">Got a question, suggestion, or just want to say hello? We\'d love to hear from you.</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<div class="detail-grid">' +
          '<div class="detail-main">' +
            '<h2 class="detail-heading">Get In Touch</h2>' +
            '<p class="detail-text">Whether you\'ve found a road we need to add, spotted an error in our data, want to suggest a feature, or just want to share your ride photos, we\'re all ears.</p>' +
            '<form id="contactForm" style="margin-top:24px">' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Your Name</label>' +
                '<input type="text" name="name" required placeholder="Full name" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;box-sizing:border-box">' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Email Address</label>' +
                '<input type="email" name="email" required placeholder="you@example.com" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;box-sizing:border-box">' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Subject</label>' +
                '<select name="subject" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;box-sizing:border-box">' +
                  '<option>General Enquiry</option>' +
                  '<option>Route Suggestion</option>' +
                  '<option>Partnership / Advertising</option>' +
                  '<option>Press / Media</option>' +
                  '<option>Other</option>' +
                '</select>' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Message</label>' +
                '<textarea name="message" required rows="6" placeholder="Tell us what\'s on your mind..." style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;resize:vertical;box-sizing:border-box"></textarea>' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="font-size:12px;color:var(--text-muted);display:flex;align-items:flex-start;gap:8px">' +
                  '<input type="checkbox" name="newsletter" style="margin-top:3px"> I\'d like to receive occasional emails about new routes, destination guides, and VisorUp updates. You can unsubscribe at any time.' +
                '</label>' +
              '</div>' +
              '<div style="position:absolute;left:-9999px;opacity:0;height:0;overflow:hidden" aria-hidden="true">' +
                '<input type="text" name="website" tabindex="-1" autocomplete="off">' +
              '</div>' +
              '<div style="margin-bottom:16px">' +
                '<label style="display:block;font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px" class="vu-math-label">What is ? + ?</label>' +
                '<input type="number" name="math_answer" required placeholder="Type the answer" style="width:100%;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;box-sizing:border-box">' +
              '</div>' +
              '<button type="submit" class="btn-primary" style="width:100%"><i class="fas fa-paper-plane"></i> Send Message</button>' +
            '</form>' +
          '</div>' +
          '<div class="detail-sidebar">' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-envelope"></i> Email</h4>' +
              '<p><a href="mailto:hello@visorup.co.uk" style="color:var(--accent)">hello@visorup.co.uk</a></p>' +
            '</div>' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-clock"></i> Response Time</h4>' +
              '<p>We aim to reply within 48 hours. Route suggestions and data corrections are prioritised.</p>' +
            '</div>' +
            '<div class="info-card">' +
              '<h4><i class="fab fa-instagram"></i> Social</h4>' +
              '<p>Follow us for ride photos, route tips, and community updates.</p>' +
              '<p style="margin-top:8px">' +
                '<a href="#" style="color:var(--accent);margin-right:12px;font-size:18px"><i class="fab fa-instagram"></i></a>' +
                '<a href="#" style="color:var(--accent);margin-right:12px;font-size:18px"><i class="fab fa-facebook"></i></a>' +
                '<a href="#" style="color:var(--accent);margin-right:12px;font-size:18px"><i class="fab fa-youtube"></i></a>' +
                '<a href="#" style="color:var(--accent);font-size:18px"><i class="fab fa-x-twitter"></i></a>' +
              '</p>' +
            '</div>' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-handshake"></i> Partnerships</h4>' +
              '<p>Interested in partnering with VisorUp? We work with campsite operators, motorcycle gear brands, ferry companies, and tourism boards. Email us at <a href="mailto:partners@visorup.co.uk" style="color:var(--accent)">partners@visorup.co.uk</a></p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  renderPrivacy() {
    var updated = '13 June 2026';
    return '' +
    '<section class="page-hero" style="background:var(--bg-dark);min-height:200px;">' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Privacy Policy</h1>' +
        '<p class="page-hero-sub">Last updated: ' + updated + '</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container" style="max-width:800px;">' +
        '<div class="legal-content">' +

        '<h2>1. Who We Are</h2>' +
        '<p>VisorUp ("we", "us", "our") operates the website visorup.co.uk and the VisorUp motorcycle touring platform. We are a UK-based company committed to protecting your personal data in accordance with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.</p>' +
        '<p><b>Data Controller:</b> VisorUp<br><b>Contact:</b> <a href="mailto:privacy@visorup.co.uk" style="color:var(--accent)">privacy@visorup.co.uk</a></p>' +

        '<h2>2. What Data We Collect</h2>' +
        '<p>We collect the following categories of personal data:</p>' +
        '<h3>2.1 Data You Provide</h3>' +
        '<ul>' +
          '<li><b>Account information:</b> Name, email address, and password when you create an account</li>' +
          '<li><b>Contact form submissions:</b> Name, email, and message content when you contact us</li>' +
          '<li><b>Newsletter sign-up:</b> Email address when you subscribe to our mailing list</li>' +
          '<li><b>Route data:</b> Custom routes you create and save using our route builder</li>' +
        '</ul>' +
        '<h3>2.2 Data Collected Automatically</h3>' +
        '<ul>' +
          '<li><b>Usage data:</b> Pages visited, features used, time spent on site, referral source</li>' +
          '<li><b>Device data:</b> Browser type, operating system, screen resolution, device type</li>' +
          '<li><b>Location data:</b> Approximate location derived from IP address (not precise GPS)</li>' +
          '<li><b>Cookies and similar technologies:</b> See Section 5 for full details</li>' +
        '</ul>' +
        '<h3>2.3 Data From Third Parties</h3>' +
        '<ul>' +
          '<li><b>Affiliate partners:</b> If you click an affiliate link and make a purchase, our partners may share transaction confirmation data (not payment details) with us for commission tracking</li>' +
          '<li><b>Analytics providers:</b> Aggregated and pseudonymised usage data from analytics services</li>' +
        '</ul>' +
        '<h3>2.4 VisorUp Mobile App</h3>' +
        '<p>The VisorUp iOS and Android app may additionally collect the following, only with your explicit permission and only when you use the relevant feature:</p>' +
        '<ul>' +
          '<li><b>Precise location (GPS):</b> Used while you are actively navigating or recording a ride to show your position and progress along the route. Collected only while the app is in use (foreground) &mdash; we do not track your location in the background. You can deny or revoke this at any time in your device settings.</li>' +
          '<li><b>Photos:</b> Images you choose to attach to a ride or post are accessed only when you select them via your device&rsquo;s photo picker or camera.</li>' +
          '<li><b>Push notification token:</b> If you enable notifications, we store a device token so we can send ride and platform updates. You can disable notifications at any time in device settings.</li>' +
        '</ul>' +
        '<p>You can delete your account and all associated data at any time from within the app (Profile &rarr; Delete Account) or by emailing <a href="mailto:privacy@visorup.co.uk" style="color:var(--accent)">privacy@visorup.co.uk</a>.</p>' +

        '<h2>3. How We Use Your Data</h2>' +
        '<p>We use your personal data for the following purposes and legal bases:</p>' +
        '<table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:14px;">' +
          '<tr style="border-bottom:1px solid var(--border);">' +
            '<th style="text-align:left;padding:10px;color:var(--accent);">Purpose</th>' +
            '<th style="text-align:left;padding:10px;color:var(--accent);">Legal Basis</th>' +
          '</tr>' +
          '<tr style="border-bottom:1px solid var(--border);">' +
            '<td style="padding:10px;">Providing and improving the platform</td>' +
            '<td style="padding:10px;">Legitimate interest</td>' +
          '</tr>' +
          '<tr style="border-bottom:1px solid var(--border);">' +
            '<td style="padding:10px;">Sending marketing emails (routes, guides, updates)</td>' +
            '<td style="padding:10px;">Consent (opt-in)</td>' +
          '</tr>' +
          '<tr style="border-bottom:1px solid var(--border);">' +
            '<td style="padding:10px;">Tracking affiliate referrals and commissions</td>' +
            '<td style="padding:10px;">Legitimate interest</td>' +
          '</tr>' +
          '<tr style="border-bottom:1px solid var(--border);">' +
            '<td style="padding:10px;">Responding to contact form enquiries</td>' +
            '<td style="padding:10px;">Contractual necessity / Consent</td>' +
          '</tr>' +
          '<tr style="border-bottom:1px solid var(--border);">' +
            '<td style="padding:10px;">Analytics and site performance</td>' +
            '<td style="padding:10px;">Legitimate interest</td>' +
          '</tr>' +
          '<tr>' +
            '<td style="padding:10px;">Personalising content and recommendations</td>' +
            '<td style="padding:10px;">Consent</td>' +
          '</tr>' +
        '</table>' +

        '<h2>4. Email Marketing</h2>' +
        '<p>We will only send you marketing emails if you have explicitly opted in (e.g. by checking the newsletter box on our contact or sign-up forms). Marketing emails may include:</p>' +
        '<ul>' +
          '<li>New route announcements and destination guides</li>' +
          '<li>Platform feature updates</li>' +
          '<li>Curated partner offers (gear, accommodation, ferries)</li>' +
          '<li>Seasonal riding tips and event information</li>' +
        '</ul>' +
        '<p>Every marketing email includes a one-click unsubscribe link. You can also manage your email preferences from your account settings or by emailing <a href="mailto:privacy@visorup.co.uk" style="color:var(--accent)">privacy@visorup.co.uk</a>.</p>' +

        '<h2>5. Cookies &amp; Tracking Technologies</h2>' +
        '<p>We use cookies and similar technologies to operate and improve VisorUp. When you first visit, a cookie consent banner allows you to accept or reject non-essential cookies.</p>' +
        '<h3>5.1 Essential Cookies</h3>' +
        '<p>Required for the site to function. These cannot be disabled.</p>' +
        '<ul>' +
          '<li><b>Session cookie:</b> Maintains your login state</li>' +
          '<li><b>Theme preference:</b> Remembers your dark/light mode choice</li>' +
          '<li><b>Cookie consent:</b> Records your cookie preferences</li>' +
          '<li><b>Route builder state:</b> Saves your in-progress routes locally</li>' +
        '</ul>' +
        '<h3>5.2 Analytics Cookies</h3>' +
        '<p>Help us understand how visitors use the site. Set only with your consent.</p>' +
        '<ul>' +
          '<li><b>Google Analytics / Plausible:</b> Anonymous usage statistics (pages visited, session duration, referral source)</li>' +
        '</ul>' +
        '<h3>5.3 Affiliate &amp; Advertising Cookies</h3>' +
        '<p>Used to track referrals to our partner websites. Set only with your consent.</p>' +
        '<ul>' +
          '<li><b>Affiliate tracking cookies:</b> When you click a link to a partner (e.g. a campsite booking site, gear shop, or ferry company), a cookie may be placed to attribute any resulting purchase to VisorUp for commission purposes. These cookies are set by the partner\'s domain, not VisorUp.</li>' +
          '<li><b>Duration:</b> Typically 30-90 days depending on the partner programme</li>' +
          '<li><b>Data shared:</b> Click ID, timestamp, and referral source. We do not receive your payment details.</li>' +
        '</ul>' +
        '<h3>5.4 Managing Cookies</h3>' +
        '<p>You can change your cookie preferences at any time by clicking the cookie settings link in the footer, or by clearing cookies in your browser settings.</p>' +

        '<h2>6. Affiliate Links &amp; Partnerships</h2>' +
        '<p>VisorUp participates in affiliate programmes with selected partners. This means:</p>' +
        '<ul>' +
          '<li>Some links on our site (to campsites, ferry booking, gear shops, etc.) are affiliate links</li>' +
          '<li>If you click an affiliate link and make a purchase, we may earn a small commission at no extra cost to you</li>' +
          '<li>Affiliate relationships never influence our editorial content, route ratings, or POI data</li>' +
          '<li>Affiliate links are identified where required by advertising standards</li>' +
        '</ul>' +

        '<h2>7. Data Sharing</h2>' +
        '<p>We do not sell your personal data. We may share data with:</p>' +
        '<ul>' +
          '<li><b>Service providers:</b> Hosting (Cloudflare), email delivery, analytics — under data processing agreements</li>' +
          '<li><b>Affiliate partners:</b> Limited click/referral data as described in Section 6</li>' +
          '<li><b>Legal requirements:</b> If required by law, court order, or to protect our rights</li>' +
        '</ul>' +

        '<h2>8. Data Retention</h2>' +
        '<ul>' +
          '<li><b>Account data:</b> Retained until you delete your account</li>' +
          '<li><b>Contact form data:</b> 2 years from submission</li>' +
          '<li><b>Email marketing data:</b> Until you unsubscribe</li>' +
          '<li><b>Analytics data:</b> 26 months (anonymised)</li>' +
          '<li><b>Affiliate tracking data:</b> 90 days from click</li>' +
        '</ul>' +

        '<h2>9. Your Rights (UK GDPR)</h2>' +
        '<p>You have the right to:</p>' +
        '<ul>' +
          '<li><b>Access</b> your personal data (Subject Access Request)</li>' +
          '<li><b>Rectify</b> inaccurate data</li>' +
          '<li><b>Erase</b> your data ("right to be forgotten")</li>' +
          '<li><b>Restrict</b> processing of your data</li>' +
          '<li><b>Data portability</b> — receive your data in a machine-readable format</li>' +
          '<li><b>Object</b> to processing based on legitimate interest</li>' +
          '<li><b>Withdraw consent</b> at any time where processing is based on consent</li>' +
        '</ul>' +
        '<p>To exercise any of these rights, email <a href="mailto:privacy@visorup.co.uk" style="color:var(--accent)">privacy@visorup.co.uk</a>. We will respond within 30 days.</p>' +
        '<p>If you are not satisfied with our response, you have the right to lodge a complaint with the <a href="https://ico.org.uk" target="_blank" style="color:var(--accent)">Information Commissioner\'s Office (ICO)</a>.</p>' +

        '<h2>10. International Transfers</h2>' +
        '<p>Your data is primarily stored within the UK/EEA. Where data is transferred outside the UK (e.g. to cloud service providers), we ensure appropriate safeguards are in place, including Standard Contractual Clauses or adequacy decisions.</p>' +

        '<h2>11. Children</h2>' +
        '<p>VisorUp is not directed at children under 16. We do not knowingly collect personal data from children. If you believe we have collected data from a child, please contact us immediately.</p>' +

        '<h2>12. Changes to This Policy</h2>' +
        '<p>We may update this policy from time to time. Material changes will be communicated via email (if you have an account) and a notice on the website. The "last updated" date at the top of this page will always reflect the current version.</p>' +

        '</div>' +
      '</div>' +
    '</section>';
  }

  renderTerms() {
    var updated = '1 June 2026';
    return '' +
    '<section class="page-hero" style="background:var(--bg-dark);min-height:200px;">' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Terms of Service</h1>' +
        '<p class="page-hero-sub">Last updated: ' + updated + '</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container" style="max-width:800px;">' +
        '<div class="legal-content">' +

        '<h2>1. Acceptance of Terms</h2>' +
        '<p>By accessing or using the VisorUp website (visorup.co.uk) and its services ("the Platform"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree, you must not use the Platform.</p>' +

        '<h2>2. About the Service</h2>' +
        '<p>VisorUp provides motorcycle touring information, route planning tools, destination guides, ferry information, and points of interest data for the United Kingdom and its surrounding islands. The Platform includes:</p>' +
        '<ul>' +
          '<li>Curated route guides and interactive planners</li>' +
          '<li>A custom route builder with mapping, elevation, weather, and cost tools</li>' +
          '<li>Destination and ferry guides</li>' +
          '<li>Points of interest data across 14 categories</li>' +
          '<li>GPX file generation and download</li>' +
        '</ul>' +

        '<h2>3. User Accounts</h2>' +
        '<p>Some features may require you to create an account. You agree to:</p>' +
        '<ul>' +
          '<li>Provide accurate and complete registration information</li>' +
          '<li>Keep your password secure and confidential</li>' +
          '<li>Notify us immediately of any unauthorised use of your account</li>' +
          '<li>Accept responsibility for all activity under your account</li>' +
        '</ul>' +
        '<p>We reserve the right to suspend or terminate accounts that violate these Terms.</p>' +

        '<h2>4. Acceptable Use</h2>' +
        '<p>You agree not to:</p>' +
        '<ul>' +
          '<li>Use the Platform for any unlawful purpose</li>' +
          '<li>Scrape, crawl, or bulk-download data from the Platform without permission</li>' +
          '<li>Attempt to interfere with the Platform\'s infrastructure or security</li>' +
          '<li>Impersonate another person or misrepresent your affiliation</li>' +
          '<li>Upload malicious content, spam, or unsolicited advertising</li>' +
          '<li>Reverse-engineer or decompile any part of the Platform</li>' +
        '</ul>' +

        '<h2>5. Route Information &amp; Safety Disclaimer</h2>' +
        '<p><b>IMPORTANT: VisorUp provides route information for planning purposes only. You ride at your own risk.</b></p>' +
        '<ul>' +
          '<li>Route data, road surface ratings, and hazard warnings are provided as guidance and may not reflect current conditions</li>' +
          '<li>Roads may be closed, diverted, or deteriorated since our last assessment</li>' +
          '<li>Weather, road works, livestock, and other hazards can change without notice</li>' +
          '<li>Elevation profiles, distances, and ride times are estimates based on routing algorithms and may vary in practice</li>' +
          '<li>Speed limits, parking restrictions, and access rights may change. Always follow local signage</li>' +
          '<li>You are solely responsible for assessing road conditions, your riding ability, and the suitability of any route for your motorcycle</li>' +
        '</ul>' +
        '<p>We strongly recommend carrying physical maps, checking road reports before departure, and never relying solely on digital tools for navigation in remote areas.</p>' +

        '<h2>6. Third-Party Services &amp; Affiliate Links</h2>' +
        '<p>The Platform contains links to third-party websites (campsites, ferry operators, gear shops, etc.). Some of these are affiliate links — see our <a href="/privacy" style="color:var(--accent)">Privacy Policy</a> for details.</p>' +
        '<ul>' +
          '<li>We are not responsible for the content, availability, or accuracy of third-party websites</li>' +
          '<li>Your use of third-party services is governed by their own terms and privacy policies</li>' +
          '<li>Affiliate relationships do not influence our editorial content or recommendations</li>' +
        '</ul>' +

        '<h2>7. Intellectual Property</h2>' +
        '<p>All content on the Platform — including text, route data, POI data, maps, design, logos, and code — is owned by VisorUp or its licensors and protected by copyright and intellectual property laws.</p>' +
        '<ul>' +
          '<li>You may download GPX files for personal, non-commercial use</li>' +
          '<li>You may not reproduce, distribute, or commercially exploit Platform content without written permission</li>' +
          '<li>Map data is provided by OpenStreetMap contributors under the ODbL licence</li>' +
          '<li>Routing data is provided by OSRM (Open Source Routing Machine)</li>' +
          '<li>Weather data is provided by Open-Meteo</li>' +
          '<li>Elevation data is provided by Open-Meteo Elevation API</li>' +
        '</ul>' +

        '<h2>8. User-Generated Content</h2>' +
        '<p>If you submit content to the Platform (routes, ride reports, comments, suggestions, photos), you:</p>' +
        '<ul>' +
          '<li>Retain ownership of your original content</li>' +
          '<li>Grant VisorUp a non-exclusive, worldwide, royalty-free licence to use, display, and distribute your content on the Platform</li>' +
          '<li>Warrant that your content does not infringe any third party\'s rights</li>' +
        '</ul>' +

        '<h2>8a. Zero Tolerance for Objectionable Content &amp; Abusive Behaviour</h2>' +
        '<p><b>VisorUp has zero tolerance for objectionable content and abusive users.</b> This is a binding end-user licence agreement (EULA) for the VisorUp app and community features. By creating an account or posting any content, you agree that you will not submit, upload, or share content, or behave, in any way that is:</p>' +
        '<ul>' +
          '<li>Hateful, discriminatory, or that promotes violence against any individual or group</li>' +
          '<li>Harassing, bullying, threatening, or intended to intimidate other riders</li>' +
          '<li>Sexually explicit, obscene, or pornographic</li>' +
          '<li>Violent, graphic, or that depicts or encourages self-harm</li>' +
          '<li>Illegal, or that promotes dangerous or illegal activity</li>' +
          '<li>Spam, fraudulent, deceptive, or unsolicited advertising</li>' +
          '<li>Infringing on the intellectual property or privacy rights of others</li>' +
          '<li>Otherwise objectionable, as determined by VisorUp in its sole discretion</li>' +
        '</ul>' +
        '<p>To keep the community safe, VisorUp provides, and you agree to use responsibly:</p>' +
        '<ul>' +
          '<li><b>Content filtering:</b> submissions are screened and objectionable content may be blocked or removed automatically.</li>' +
          '<li><b>Reporting:</b> every post and comment can be flagged for review using the in-app report tool.</li>' +
          '<li><b>Blocking:</b> you can block any user, which instantly hides all of their content from you and notifies us for review.</li>' +
        '</ul>' +
        '<p>We review reported content and act on violations <b>within 24 hours</b>, removing offending content and ejecting (banning) users who post it. We may suspend or permanently terminate the account of any user who breaches these rules, without notice. There is no tolerance for abusive users.</p>' +
        '<p>To report objectionable content or abusive behaviour outside the app, contact us at <a href="mailto:hello@visorup.co.uk" style="color:var(--accent)">hello@visorup.co.uk</a> and we will respond within 24 hours.</p>' +

        '<h2>9. Limitation of Liability</h2>' +
        '<p>To the maximum extent permitted by law:</p>' +
        '<ul>' +
          '<li>The Platform is provided "as is" without warranties of any kind</li>' +
          '<li>We do not guarantee the accuracy, completeness, or reliability of route data, POI information, or any other content</li>' +
          '<li>We are not liable for any direct, indirect, incidental, or consequential damages arising from your use of the Platform or reliance on its content</li>' +
          '<li>Our total liability to you shall not exceed the amount you have paid to VisorUp (if any) in the 12 months preceding the claim</li>' +
        '</ul>' +
        '<p>Nothing in these Terms excludes or limits liability for death or personal injury caused by negligence, fraud, or any other liability that cannot be excluded by law.</p>' +

        '<h2>10. Indemnification</h2>' +
        '<p>You agree to indemnify and hold VisorUp harmless from any claims, damages, or expenses arising from your use of the Platform or violation of these Terms.</p>' +

        '<h2>11. Modifications</h2>' +
        '<p>We may modify these Terms at any time. Material changes will be notified via the Platform. Continued use after changes constitutes acceptance of the updated Terms.</p>' +

        '<h2>12. Governing Law</h2>' +
        '<p>These Terms are governed by the laws of England and Wales. Any disputes shall be subject to the exclusive jurisdiction of the courts of England and Wales.</p>' +

        '<h2>13. Contact</h2>' +
        '<p>For questions about these Terms, contact us at <a href="mailto:legal@visorup.co.uk" style="color:var(--accent)">legal@visorup.co.uk</a>.</p>' +

        '</div>' +
      '</div>' +
    '</section>';
  }

  // ── Bikes Section ───────────────────────────────────────────

  renderBikes() {
    var categories = ['All', 'Adventure', 'Sport Touring', 'Touring', 'Naked', 'Sport', 'Versatile', 'Classic', 'Cruiser', 'Electric', 'Maxi-Scooter'];
    var pills = categories.map(function(c) {
      var active = c === 'All' ? 'filter-pill-active' : '';
      return '<button class="filter-pill ' + active + '" data-filter="' + c + '">' + c + '</button>';
    }).join('');

    var cards = BIKES.map(function(b) {
      var scoreBar = function(label, val) {
        return '<div class="bike-score-row"><span class="bike-score-label">' + label + '</span><div class="bike-score-bar"><div class="bike-score-fill" style="width:' + val + '%"></div></div><span class="bike-score-val">' + val + '</span></div>';
      };
      return '<a href="/bikes/' + b.slug + '" class="bike-card" data-category="' + b.category + '">' +
        '<div class="bike-card-img" style="background-image:url(' + b.image + ')">' +
          '<span class="bike-card-category">' + b.category + '</span>' +
        '</div>' +
        '<div class="bike-card-body">' +
          '<h3 class="bike-card-title">' + b.name + '</h3>' +
          '<p class="bike-card-price">' + b.price + '</p>' +
          '<div class="bike-card-specs">' +
            '<span><i class="fas fa-bolt"></i> ' + b.specs.power + '</span>' +
            '<span><i class="fas fa-weight-hanging"></i> ' + b.specs.weight + '</span>' +
            '<span><i class="fas fa-gas-pump"></i> ' + b.specs.mpg + '</span>' +
          '</div>' +
          '<div class="bike-card-scores">' +
            scoreBar('Touring', b.scores.touring) +
            scoreBar('Comfort', b.scores.comfort) +
          '</div>' +
        '</div>' +
      '</a>';
    }).join('');

    var self = this;
    setTimeout(function() {
      document.addEventListener('click', function handler(e) {
        if (!e.target.classList.contains('filter-pill')) return;
        var section = e.target.closest('.page-section');
        if (!section || !section.querySelector('#bikeGrid')) return;
        var filter = e.target.dataset.filter;
        section.querySelectorAll('.filter-pill').forEach(function(p) { p.classList.remove('filter-pill-active'); });
        e.target.classList.add('filter-pill-active');
        section.querySelectorAll('#bikeGrid .bike-card').forEach(function(card) {
          if (filter === 'All') { card.style.display = ''; }
          else { card.style.display = card.getAttribute('data-category') === filter ? '' : 'none'; }
        });
      });
    }, 50);

    return '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/homepage.jpg)">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Motorcycle Touring Setup</h1>' +
        '<p class="page-hero-sub">Choose your machine. Every bike reviewed for real-world UK touring — specs, strengths, gear recommendations, and the routes they\'re built for.</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<div class="filter-pills">' + pills + '</div>' +
        '<div class="bike-grid" id="bikeGrid">' + cards + '</div>' +
      '</div>' +
    '</section>';
  }

  renderBikeDetail(b) {
    var scoreBar = function(label, val) {
      return '<div class="bike-score-row"><span class="bike-score-label">' + label + '</span><div class="bike-score-bar"><div class="bike-score-fill" style="width:' + val + '%"></div></div><span class="bike-score-val">' + val + '</span></div>';
    };

    var specsHTML = '' +
      '<tr><td><i class="fas fa-cog"></i> Engine</td><td>' + b.specs.engine + '</td></tr>' +
      '<tr><td><i class="fas fa-bolt"></i> Power</td><td>' + b.specs.power + '</td></tr>' +
      '<tr><td><i class="fas fa-arrows-rotate"></i> Torque</td><td>' + b.specs.torque + '</td></tr>' +
      '<tr><td><i class="fas fa-weight-hanging"></i> Weight</td><td>' + b.specs.weight + '</td></tr>' +
      '<tr><td><i class="fas fa-arrows-up-down"></i> Seat Height</td><td>' + b.specs.seatHeight + '</td></tr>' +
      '<tr><td><i class="fas fa-gas-pump"></i> Tank</td><td>' + b.specs.tankCapacity + '</td></tr>' +
      '<tr><td><i class="fas fa-gauge-high"></i> Economy</td><td>' + b.specs.mpg + '</td></tr>' +
      '<tr><td><i class="fas fa-road"></i> Range</td><td>' + b.specs.fuelRange + '</td></tr>';

    var strengths = b.strengths.map(function(s) { return '<li><i class="fas fa-check"></i> ' + s + '</li>'; }).join('');
    var weaknesses = b.weaknesses.map(function(w) { return '<li><i class="fas fa-times"></i> ' + w + '</li>'; }).join('');

    var routeLinks = b.bestRoutes.map(function(slug) {
      var r = ROUTES.find(function(route) { return route.slug === slug; });
      if (!r) return '';
      return '<a href="/routes/' + slug + '" class="bike-route-link"><i class="fas fa-route"></i> ' + r.name + ' <span>' + r.days + ' days · ' + r.miles + ' mi</span></a>';
    }).join('');

    var gearSections = b.gearRecommendations.map(function(cat) {
      var items = cat.items.map(function(item) {
        return '<a href="' + item.url + '" target="_blank" rel="noopener sponsored" class="gear-item">' +
          '<div class="gear-item-info">' +
            '<strong>' + item.name + '</strong>' +
            '<span class="gear-item-note">' + item.note + '</span>' +
          '</div>' +
          '<span class="gear-item-price">' + item.price + ' <i class="fas fa-external-link-alt" style="font-size:9px;opacity:0.5"></i></span>' +
        '</a>';
      }).join('');
      return '<div class="gear-category">' +
        '<h4 class="gear-category-title"><i class="fas fa-' +
          (cat.category === 'Luggage' ? 'suitcase-rolling' :
           cat.category === 'Protection' ? 'shield-halved' :
           cat.category === 'Comfort' ? 'couch' : 'microchip') +
        '"></i> ' + cat.category + '</h4>' + items + '</div>';
    }).join('');

    var tips = b.touringTips.map(function(t) { return '<li><i class="fas fa-lightbulb"></i> ' + t + '</li>'; }).join('');

    return '' +
    '<section class="page-hero" style="background-image:url(' + b.heroImage + ')">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<span class="bike-hero-category">' + b.category + ' · ' + b.year + '</span>' +
        '<h1 class="page-hero-title">' + b.name + '</h1>' +
        '<p class="page-hero-sub">' + b.price + '</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<nav class="breadcrumb"><a href="/">Home</a> <i class="fas fa-chevron-right"></i> <a href="/bikes">Bikes</a> <i class="fas fa-chevron-right"></i> <span>' + b.name + '</span></nav>' +

        '<div class="detail-grid">' +
          '<div class="detail-main">' +
            '<h2 class="detail-heading">Overview</h2>' +
            '<p class="detail-text">' + b.overview + '</p>' +

            '<h2 class="detail-heading" style="margin-top:36px;">UK Touring Review</h2>' +
            '<p class="detail-text">' + b.touringReview + '</p>' +

            '<div class="bike-scores-panel">' +
              '<h3 class="detail-heading"><i class="fas fa-chart-bar" style="color:var(--accent);margin-right:6px;"></i> Touring Scores</h3>' +
              scoreBar('Touring', b.scores.touring) +
              scoreBar('Comfort', b.scores.comfort) +
              scoreBar('Handling', b.scores.handling) +
              scoreBar('Value', b.scores.value) +
              scoreBar('Off-road', b.scores.offroad) +
              scoreBar('Pillion', b.scores.pillion) +
            '</div>' +

            '<div class="bike-strengths-weaknesses">' +
              '<div class="bike-sw-col">' +
                '<h3 class="detail-heading" style="color:#27ae60"><i class="fas fa-thumbs-up"></i> Touring Strengths</h3>' +
                '<ul class="bike-sw-list bike-sw-strengths">' + strengths + '</ul>' +
              '</div>' +
              '<div class="bike-sw-col">' +
                '<h3 class="detail-heading" style="color:#e74c3c"><i class="fas fa-thumbs-down"></i> Limitations</h3>' +
                '<ul class="bike-sw-list bike-sw-weaknesses">' + weaknesses + '</ul>' +
              '</div>' +
            '</div>' +

            (routeLinks ? '<h3 class="detail-heading" style="margin-top:36px;"><i class="fas fa-map-marked-alt" style="color:var(--accent);margin-right:6px;"></i> Best Routes For This Bike</h3>' +
              '<div class="bike-route-links">' + routeLinks + '</div>' : '') +

            '<h3 class="detail-heading" style="margin-top:36px;"><i class="fas fa-toolbox" style="color:var(--accent);margin-right:6px;"></i> Recommended Touring Gear</h3>' +
            '<div class="gear-grid">' + gearSections + '</div>' +

            '<div class="tips-callout" style="margin-top:36px;">' +
              '<div class="tips-callout-icon"><i class="fas fa-lightbulb"></i></div>' +
              '<div class="tips-callout-body">' +
                '<h4>Touring Tips for the ' + b.name + '</h4>' +
                '<ul class="bike-tips-list">' + tips + '</ul>' +
              '</div>' +
            '</div>' +

          '</div>' +

          '<div class="detail-sidebar">' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-motorcycle"></i> Specifications</h4>' +
              '<table class="bike-specs-table">' + specsHTML + '</table>' +
            '</div>' +
            '<div class="info-card">' +
              '<h4><i class="fas fa-chart-simple"></i> Quick Scores</h4>' +
              scoreBar('Touring', b.scores.touring) +
              scoreBar('Comfort', b.scores.comfort) +
              scoreBar('Handling', b.scores.handling) +
            '</div>' +
            '<div class="info-card">' +
              '<a href="/build-route" class="hero-cta" style="width:100%;text-align:center;font-size:14px;"><i class="fas fa-pencil-ruler"></i> Plan a Route</a>' +
            '</div>' +
          '</div>' +
        '</div>' +

      '</div>' +
    '</section>';
  }

  // ── Guides / Articles ───────────────────────────────────────

  renderGuides() {
    if (typeof ARTICLES === 'undefined' || !ARTICLES.length) return this.renderComingSoon('Guides', 'Content coming soon.', 'fa-book');
    var cats = ['All', 'buying-guides', 'gear', 'bikes', 'routes', 'destinations', 'planning', 'scenic', 'seasonal'];
    var pills = cats.map(function(c) {
      var label = c === 'All' ? 'All' : (c === 'buying-guides' ? 'Buying Guides' : c.charAt(0).toUpperCase() + c.slice(1));
      var active = c === 'All' ? 'filter-pill-active' : '';
      return '<button class="filter-pill ' + active + '" data-filter="' + c + '">' + label + '</button>';
    }).join('');

    var cards = ARTICLES.map(function(a) {
      return '<a href="/guides/' + a.category + '/' + a.slug + '" class="guide-card" data-category="' + a.category + '">' +
        '<div class="guide-card-img" data-bg="' + a.heroImage + '">' +
          '<span class="guide-card-cat">' + a.category + '</span>' +
        '</div>' +
        '<div class="guide-card-body">' +
          '<h3>' + a.title + '</h3>' +
          '<p>' + a.metaDescription + '</p>' +
          '<div class="guide-card-meta"><span><i class="fas fa-clock"></i> ' + a.readTime + '</span><span><i class="fas fa-calendar"></i> ' + a.publishDate + '</span></div>' +
        '</div>' +
      '</a>';
    }).join('');

    setTimeout(function() {
      document.addEventListener('click', function handler(e) {
        if (!e.target.classList.contains('filter-pill')) return;
        var section = e.target.closest('.page-section');
        if (!section || !section.querySelector('#guideGrid')) return;
        var filter = e.target.dataset.filter;
        section.querySelectorAll('.filter-pill').forEach(function(p) { p.classList.remove('filter-pill-active'); });
        e.target.classList.add('filter-pill-active');
        section.querySelectorAll('#guideGrid .guide-card').forEach(function(card) {
          card.style.display = (filter === 'All' || card.dataset.category === filter) ? '' : 'none';
        });
      });
    }, 50);

    return '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/routes.jpg)">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">Touring Guides</h1>' +
        '<p class="page-hero-sub">Gear reviews, route tips, bike setup, and everything you need to plan the perfect UK motorcycle tour.</p>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<div class="filter-pills">' + pills + '</div>' +
        '<div class="guide-grid" id="guideGrid">' + cards + '</div>' +
      '</div>' +
    '</section>';
  }

  renderGuideCategory(category) {
    if (typeof ARTICLES === 'undefined') return this.renderComingSoon('Guides', 'Content coming soon.', 'fa-book');
    var catArticles = ARTICLES.filter(function(a) { return a.category === category; });
    if (catArticles.length === 0) return this.render404();
    var catName = category === 'buying-guides' ? 'Buying Guides' : category.charAt(0).toUpperCase() + category.slice(1);

    var cards = catArticles.map(function(a) {
      return '<a href="/guides/' + a.category + '/' + a.slug + '" class="guide-card">' +
        '<div class="guide-card-img" data-bg="' + a.heroImage + '">' +
          '<span class="guide-card-cat">' + a.category + '</span>' +
        '</div>' +
        '<div class="guide-card-body">' +
          '<h3>' + a.title + '</h3>' +
          '<p>' + a.metaDescription + '</p>' +
          '<div class="guide-card-meta"><span><i class="fas fa-clock"></i> ' + a.readTime + '</span><span><i class="fas fa-calendar"></i> ' + a.publishDate + '</span></div>' +
        '</div>' +
      '</a>';
    }).join('');

    return '' +
    '<section class="page-hero" style="background-image:url(public/images/heroes/routes.jpg)">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<h1 class="page-hero-title">' + catName + ' Guides</h1>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<div class="guide-grid">' + cards + '</div>' +
      '</div>' +
    '</section>';
  }

  renderArticle(a) {
    var tags = a.tags.map(function(t) { return '<span class="article-tag">' + t + '</span>'; }).join('');

    var related = '';
    if (a.relatedSlugs && a.relatedSlugs.length > 0 && typeof ARTICLES !== 'undefined') {
      var relCards = a.relatedSlugs.map(function(slug) {
        var r = ARTICLES.find(function(ar) { return ar.slug === slug; });
        if (!r) return '';
        return '<a href="/guides/' + r.category + '/' + r.slug + '" class="related-card">' +
          '<div class="related-card-img" data-bg="' + r.heroImage + '"></div>' +
          '<div class="related-card-body"><h4>' + r.title + '</h4><span>' + r.readTime + '</span></div>' +
        '</a>';
      }).filter(Boolean).join('');
      if (relCards) {
        related = '<div class="article-related"><h3><i class="fas fa-book-open" style="color:var(--accent);margin-right:6px;"></i>Related Guides</h3><div class="related-grid">' + relCards + '</div></div>';
      }
    }

    var affiliates = '';
    if (a.affiliateLinks && a.affiliateLinks.length > 0) {
      var items = a.affiliateLinks.map(function(link) {
        return '<a href="' + link.url + '" target="_blank" rel="noopener sponsored" class="article-affiliate">' +
          '<span class="article-affiliate-name">' + link.name + '</span>' +
          '<span class="article-affiliate-price">' + link.price + '</span>' +
          '<span class="article-affiliate-cta">Check latest price <i class="fas fa-external-link-alt"></i></span>' +
        '</a>';
      }).join('');
      affiliates = '<div class="article-affiliate-box"><h4><i class="fas fa-shopping-bag" style="color:var(--accent);margin-right:6px;"></i>Products Mentioned</h4>' + items + '<p class="article-affiliate-disclosure">Prices are indicative and correct at the time of writing. VisorUp may earn a commission on purchases made through these links, at no extra cost to you.</p></div>';
    }

    var takeaways = '';
    if (a.keyTakeaways && a.keyTakeaways.length > 0) {
      takeaways = '<div class="article-takeaways"><h4><i class="fas fa-bolt"></i>Key Takeaways</h4><ul>' +
        a.keyTakeaways.map(function(t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>';
    }

    var comparison = '';
    if (a.comparisonTable && a.comparisonTable.headers && a.comparisonTable.rows) {
      var thead = '<tr>' + a.comparisonTable.headers.map(function(h) { return '<th>' + h + '</th>'; }).join('') + '</tr>';
      var tbody = a.comparisonTable.rows.map(function(row) {
        return '<tr>' + row.map(function(cell) { return '<td>' + cell + '</td>'; }).join('') + '</tr>';
      }).join('');
      var cap = a.comparisonTable.caption ? '<h2>' + a.comparisonTable.caption + '</h2>' : '';
      comparison = cap + '<div class="article-table-wrap"><table class="article-table"><thead>' + thead + '</thead><tbody>' + tbody + '</tbody></table></div>';
    }

    var prosCons = '';
    if (a.prosCons && (a.prosCons.pros || a.prosCons.cons)) {
      var prosItems = (a.prosCons.pros || []).map(function(p) { return '<li>' + p + '</li>'; }).join('');
      var consItems = (a.prosCons.cons || []).map(function(c) { return '<li>' + c + '</li>'; }).join('');
      prosCons = '<div class="article-proscons">' +
        '<div class="proscons-col proscons-pros"><h4><i class="fas fa-circle-check"></i>Pros</h4><ul>' + prosItems + '</ul></div>' +
        '<div class="proscons-col proscons-cons"><h4><i class="fas fa-circle-xmark"></i>Cons</h4><ul>' + consItems + '</ul></div>' +
      '</div>';
    }

    var faq = '';
    if (a.faq && a.faq.length > 0) {
      var qas = a.faq.map(function(item) {
        return '<details class="faq-item"><summary>' + item.q + '</summary><div class="faq-answer">' + item.a + '</div></details>';
      }).join('');
      faq = '<div class="article-faq"><h2>Frequently Asked Questions</h2>' + qas + '</div>';
    }

    var authorBio = this._authorBio();

    var catLabel = a.category === 'buying-guides' ? 'Buying Guides' : a.category.charAt(0).toUpperCase() + a.category.slice(1);

    var articleUrl = window.location.origin + '/guides/' + a.category + '/' + a.slug;
    var shareTitle = a.title;
    var shareText = a.metaDescription || a.title;

    var shareBar = '<div class="article-share-bar">' +
      '<span class="article-share-label">Share</span>' +
      '<a href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(articleUrl) + '" target="_blank" rel="noopener" class="article-share-btn share-facebook" title="Share on Facebook"><i class="fab fa-facebook-f"></i></a>' +
      '<a href="https://twitter.com/intent/tweet?url=' + encodeURIComponent(articleUrl) + '&text=' + encodeURIComponent(shareTitle) + '" target="_blank" rel="noopener" class="article-share-btn share-twitter" title="Share on X"><i class="fab fa-x-twitter"></i></a>' +
      '<a href="https://wa.me/?text=' + encodeURIComponent(shareTitle + ' ' + articleUrl) + '" target="_blank" rel="noopener" class="article-share-btn share-whatsapp" title="Share on WhatsApp"><i class="fab fa-whatsapp"></i></a>' +
      '<a href="https://www.reddit.com/submit?url=' + encodeURIComponent(articleUrl) + '&title=' + encodeURIComponent(shareTitle) + '" target="_blank" rel="noopener" class="article-share-btn share-reddit" title="Share on Reddit"><i class="fab fa-reddit-alien"></i></a>' +
      '<a href="mailto:?subject=' + encodeURIComponent(shareTitle) + '&body=' + encodeURIComponent(shareText + '\n\n' + articleUrl) + '" class="article-share-btn share-email" title="Share via Email"><i class="fas fa-envelope"></i></a>' +
      '<button class="article-share-btn share-copy" data-url="' + articleUrl + '" title="Copy link"><i class="fas fa-link"></i></button>' +
    '</div>';

    return '' +
    '<section class="page-hero" style="background-image:url(' + a.heroImage + ')">' +
      '<div class="hero-overlay"></div>' +
      '<div class="page-hero-content">' +
        '<span class="article-hero-cat">' + catLabel + '</span>' +
        '<h1 class="page-hero-title">' + a.title + '</h1>' +
        '<div class="article-hero-meta"><span><i class="fas fa-user"></i> ' + a.author + '</span><span><i class="fas fa-calendar"></i> ' + a.publishDate + '</span>' + (a.updatedDate ? '<span><i class="fas fa-rotate"></i> Updated ' + a.updatedDate + '</span>' : '') + '<span><i class="fas fa-clock"></i> ' + a.readTime + '</span></div>' +
      '</div>' +
    '</section>' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<nav class="breadcrumb"><a href="/">Home</a> <i class="fas fa-chevron-right"></i> <a href="/guides">Guides</a> <i class="fas fa-chevron-right"></i> <a href="/guides/' + a.category + '">' + catLabel + '</a> <i class="fas fa-chevron-right"></i> <span>' + a.title + '</span></nav>' +
        shareBar +
        '<div class="article-layout">' +
          '<article class="article-body">' +
            takeaways +
            a.content +
            comparison +
            prosCons +
            faq +
          '</article>' +
          '<aside class="article-sidebar">' +
            affiliates +
            this._rideReadyCTA(a) +
            '<div class="article-tags"><h4>Tags</h4>' + tags + '</div>' +
          '</aside>' +
        '</div>' +
        authorBio +
        related +
        shareBar +
      '</div>' +
    '</section>';
  }

  _authorBio() {
    return '<div class="article-author-bio">' +
      '<div class="author-bio-avatar"><i class="fas fa-motorcycle"></i></div>' +
      '<div class="author-bio-body">' +
        '<h4>The VisorUp Team</h4>' +
        '<p>VisorUp is a UK motorcycle touring resource run by riders. Our team road-tests routes, gear and bikes across Britain, from the North Coast 500 to the South Downs, and cross-checks every guide against manufacturer specs, current UK regulations and real-world riding before we publish. We update our guides regularly to keep prices, standards and recommendations accurate.</p>' +
      '</div>' +
    '</div>';
  }

  // Article bodies (content, faq, tables, etc.) are not in the eager metadata
  // index — they load on demand from /content/<slug>.json and are then cached
  // onto the article object so re-visits are instant. Resolves to the (merged)
  // article; on failure it still resolves with a friendly fallback body.
  _loadArticleBody(article) {
    if (!article) return Promise.resolve(article);
    if (typeof article.content === 'string') return Promise.resolve(article); // already loaded
    return fetch('/content/' + encodeURIComponent(article.slug) + '.json', { credentials: 'same-origin' })
      .then(function(r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function(body) {
        Object.assign(article, body);
        if (typeof article.content !== 'string') article.content = '';
        return article;
      })
      .catch(function() {
        article.content = '<div class="container" style="padding:24px 0"><p>Sorry, this guide could not be loaded. Please <a href="#" onclick="location.reload();return false;">refresh the page</a>.</p></div>';
        return article;
      });
  }

  _articleLoading() {
    return '<section class="page-section"><div class="container" style="padding:120px 0;text-align:center">' +
      '<i class="fas fa-spinner fa-spin" style="font-size:32px;color:var(--accent)"></i></div></section>';
  }

  // Contextual monetisation: a "Ride prepared" box linking to the relevant
  // partner hubs + buying guides for informational guides (which otherwise
  // carry no affiliate CTAs). Reuses the affiliate-box styles so it looks native.
  _rideReadyCTA(a) {
    var cat = (a.category || '').toLowerCase();
    if (cat === 'buying-guides' || cat === 'infographics') return '';
    if (a.tags && a.tags.indexOf('infographic') >= 0) return '';
    var HUBS = {
      'breakdown-cover': ['fa-truck-pickup', 'Breakdown cover'],
      'travel-insurance': ['fa-umbrella', 'Travel &amp; tour insurance'],
      'tyres': ['fa-circle-notch', 'Tyres compared'],
      'bike-security': ['fa-lock', 'Security &amp; trackers'],
      'insurance': ['fa-shield-halved', 'Bike insurance'],
    };
    var hubByCat = {
      routes: ['breakdown-cover', 'travel-insurance', 'tyres'],
      scenic: ['breakdown-cover', 'travel-insurance', 'tyres'],
      destinations: ['breakdown-cover', 'travel-insurance', 'bike-security'],
      seasonal: ['breakdown-cover', 'tyres', 'insurance'],
      planning: ['breakdown-cover', 'travel-insurance', 'bike-security'],
      bikes: ['insurance', 'breakdown-cover', 'bike-security'],
      gear: ['tyres', 'breakdown-cover', 'travel-insurance'],
      maintenance: ['tyres', 'breakdown-cover', 'insurance'],
    };
    var bgByCat = {
      routes: [['best-motorcycle-panniers-uk-2026', 'Best panniers &amp; luggage'], ['best-motorcycle-jackets-uk-2026', 'Best touring jackets']],
      scenic: [['best-motorcycle-jackets-uk-2026', 'Best touring jackets'], ['best-motorcycle-tank-bags-uk', 'Best tank bags']],
      destinations: [['best-motorcycle-panniers-uk-2026', 'Best panniers &amp; luggage'], ['best-motorcycle-jackets-uk-2026', 'Best touring jackets']],
      seasonal: [['best-waterproof-motorcycle-gloves-uk', 'Best waterproof gloves'], ['best-motorcycle-jackets-uk-2026', 'Best all-weather jackets']],
      planning: [['best-motorcycle-panniers-uk-2026', 'Best panniers &amp; luggage'], ['best-motorcycle-tank-bags-uk', 'Best tank bags']],
      bikes: [['best-full-face-helmets-uk-2026', 'Best full-face helmets'], ['best-motorcycle-jackets-uk-2026', 'Best jackets']],
      gear: [['best-motorcycle-boots-uk-2026', 'Best boots'], ['best-full-face-helmets-uk-2026', 'Best helmets']],
      maintenance: [['best-motorcycle-tank-bags-uk', 'Best tank bags'], ['best-motorcycle-panniers-uk-2026', 'Best luggage']],
    };
    function row(href, icon, label, cta) {
      return '<a href="' + href + '" class="article-affiliate">' +
        '<span class="article-affiliate-name"><i class="fas ' + icon + '" style="margin-right:8px;color:var(--accent);"></i>' + label + '</span>' +
        '<span class="article-affiliate-cta">' + cta + ' <i class="fas fa-chevron-right"></i></span>' +
      '</a>';
    }
    var hubs = hubByCat[cat] || ['breakdown-cover', 'travel-insurance', 'tyres'];
    var html = hubs.map(function(h) { var m = HUBS[h]; return row('/' + h, m[0], m[1], 'Compare'); }).join('');
    html += (bgByCat[cat] || []).map(function(g) { return row('/guides/buying-guides/' + g[0], 'fa-star', g[1], 'Read'); }).join('');
    return '<div class="article-affiliate-box article-ride-ready">' +
      '<h4><i class="fas fa-shield-halved" style="color:var(--accent);margin-right:6px;"></i>Ride prepared</h4>' +
      html +
      '<p class="article-affiliate-disclosure">Some links go to VisorUp partners; we may earn a commission at no extra cost to you.</p>' +
    '</div>';
  }

  renderInfographic(a) {
    var imgUrl = window.location.origin + '/' + a.heroImage;
    var pageUrl = window.location.origin + '/infographics/' + a.slug;
    var embedCode = '<a href="' + pageUrl + '" target="_blank" rel="noopener">' +
      '<img src="' + imgUrl + '" alt="' + a.title + '" style="max-width:100%;height:auto;" />' +
      '</a>\n<p>Source: <a href="https://visorup.co.uk" rel="follow">VisorUp.co.uk</a> — UK Motorcycle Touring</p>';

    var shareBar = '<div class="article-share-bar">' +
      '<span class="article-share-label">Share</span>' +
      '<a href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(pageUrl) + '" target="_blank" rel="noopener" class="article-share-btn share-facebook" title="Share on Facebook"><i class="fab fa-facebook-f"></i></a>' +
      '<a href="https://twitter.com/intent/tweet?url=' + encodeURIComponent(pageUrl) + '&text=' + encodeURIComponent(a.title + ' — free infographic from @VisorUp') + '" target="_blank" rel="noopener" class="article-share-btn share-twitter" title="Share on X"><i class="fab fa-x-twitter"></i></a>' +
      '<a href="https://www.pinterest.com/pin/create/button/?url=' + encodeURIComponent(pageUrl) + '&media=' + encodeURIComponent(imgUrl) + '&description=' + encodeURIComponent(a.title) + '" target="_blank" rel="noopener" class="article-share-btn share-pinterest" title="Pin on Pinterest"><i class="fab fa-pinterest-p"></i></a>' +
      '<a href="https://wa.me/?text=' + encodeURIComponent(a.title + ' ' + pageUrl) + '" target="_blank" rel="noopener" class="article-share-btn share-whatsapp" title="Share on WhatsApp"><i class="fab fa-whatsapp"></i></a>' +
      '<button class="article-share-btn share-copy" data-url="' + pageUrl + '" title="Copy link"><i class="fas fa-link"></i></button>' +
    '</div>';

    var otherInfographics = typeof ARTICLES !== 'undefined' ? ARTICLES.filter(function(ar) { return ar.tags && ar.tags.indexOf('infographic') >= 0 && ar.slug !== a.slug; }) : [];
    var moreCards = otherInfographics.map(function(ig) {
      return '<a href="/infographics/' + ig.slug + '" class="ig-card">' +
        '<div class="ig-card-img" style="background-image:url(' + ig.heroImage + ')"></div>' +
        '<h4>' + ig.title + '</h4>' +
      '</a>';
    }).join('');
    var moreSection = moreCards ? '<div class="ig-more"><h3><i class="fas fa-images" style="color:var(--accent);margin-right:8px"></i>More Infographics</h3><div class="ig-more-grid">' + moreCards + '</div></div>' : '';

    var igTakeaways = '';
    if (a.keyTakeaways && a.keyTakeaways.length > 0) {
      igTakeaways = '<div class="article-takeaways"><h4><i class="fas fa-bolt"></i>Key Takeaways</h4><ul>' +
        a.keyTakeaways.map(function(t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>';
    }
    var igComparison = '';
    if (a.comparisonTable && a.comparisonTable.headers && a.comparisonTable.rows) {
      var igThead = '<tr>' + a.comparisonTable.headers.map(function(h) { return '<th>' + h + '</th>'; }).join('') + '</tr>';
      var igTbody = a.comparisonTable.rows.map(function(row) {
        return '<tr>' + row.map(function(cell) { return '<td>' + cell + '</td>'; }).join('') + '</tr>';
      }).join('');
      var igCap = a.comparisonTable.caption ? '<h2>' + a.comparisonTable.caption + '</h2>' : '';
      igComparison = igCap + '<div class="article-table-wrap"><table class="article-table"><thead>' + igThead + '</thead><tbody>' + igTbody + '</tbody></table></div>';
    }
    var igFaq = '';
    if (a.faq && a.faq.length > 0) {
      var igQas = a.faq.map(function(item) {
        return '<details class="faq-item"><summary>' + item.q + '</summary><div class="faq-answer">' + item.a + '</div></details>';
      }).join('');
      igFaq = '<div class="article-faq"><h2>Frequently Asked Questions</h2>' + igQas + '</div>';
    }

    return '' +
    '<section class="page-section" style="padding-top:calc(var(--nav-h, 60px) + 32px)">' +
      '<div class="container" style="max-width:900px">' +
        '<nav class="breadcrumb"><a href="/">Home</a> <i class="fas fa-chevron-right"></i> <a href="/infographics">Infographics</a> <i class="fas fa-chevron-right"></i> <span>' + a.title + '</span></nav>' +
        '<h1 style="font-size:2rem;margin:0 0 8px;color:var(--text)">' + a.title + '</h1>' +
        '<p style="color:var(--text-muted);margin:0 0 24px;font-size:15px">' + a.metaDescription + '</p>' +
        shareBar +
        '<div class="ig-image-wrap" style="margin:24px 0;text-align:center;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg, 12px);padding:24px;overflow:hidden">' +
          '<img src="' + a.heroImage + '" alt="' + (a.metaDescription || a.title) + '" style="max-width:100%;height:auto;border-radius:8px" loading="lazy" decoding="async" />' +
        '</div>' +
        '<div style="display:flex;gap:12px;justify-content:center;margin:0 0 32px;flex-wrap:wrap">' +
          '<a href="' + a.heroImage + '" download class="btn-primary" style="display:inline-flex;align-items:center;gap:8px;padding:12px 24px;background:var(--accent);color:#080c0b;border-radius:8px;font-weight:700;font-size:14px;text-decoration:none"><i class="fas fa-download"></i> Download Full Size</a>' +
        '</div>' +
        '<div class="ig-embed-box" style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg, 12px);padding:24px;margin:0 0 32px">' +
          '<h3 style="margin:0 0 8px;font-size:18px;color:var(--text)"><i class="fas fa-code" style="color:var(--accent);margin-right:8px"></i>Embed This Infographic</h3>' +
          '<p style="margin:0 0 16px;font-size:14px;color:var(--text-muted)">Free to use on your website, blog, or forum. Just copy the code below — it includes a link back to VisorUp.</p>' +
          '<div style="position:relative">' +
            '<pre style="background:var(--bg-surface);border:1px solid var(--border);border-radius:8px;padding:16px 48px 16px 16px;overflow-x:auto;font-size:13px;line-height:1.6;color:var(--text-secondary);white-space:pre-wrap;word-break:break-all"><code id="igEmbedCode">' + embedCode.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;') + '</code></pre>' +
            '<button onclick="var code=document.getElementById(\'igEmbedCode\').textContent;navigator.clipboard.writeText(code);this.textContent=\'Copied!\';setTimeout(()=>this.innerHTML=\'<i class=\\\'fas fa-copy\\\'></i> Copy\',2000)" style="position:absolute;top:8px;right:8px;background:var(--accent);color:#080c0b;border:none;border-radius:6px;padding:6px 14px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit"><i class="fas fa-copy"></i> Copy</button>' +
          '</div>' +
          '<div style="margin-top:16px;padding:16px;background:var(--bg-surface);border:1px solid var(--border);border-radius:8px">' +
            '<h4 style="margin:0 0 8px;font-size:14px;color:var(--text)"><i class="fas fa-eye" style="color:var(--accent);margin-right:6px"></i>Preview</h4>' +
            '<div style="border:1px dashed var(--border);border-radius:6px;padding:12px;text-align:center">' +
              '<img src="' + a.heroImage + '" alt="' + a.title + ' preview" style="max-width:300px;height:auto;border-radius:4px" loading="lazy" decoding="async" />' +
              '<p style="font-size:12px;color:var(--text-muted);margin:8px 0 0">Source: <a href="https://visorup.co.uk" style="color:var(--accent)">VisorUp.co.uk</a> — UK Motorcycle Touring</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="article-body" style="margin:0 0 32px">' + igTakeaways + (a.content || '') + igComparison + igFaq + '</div>' +
        this._authorBio() +
        shareBar +
        moreSection +
      '</div>' +
    '</section>';
  }

  renderInfographicsListing(infographics) {
    var cards = infographics.map(function(ig) {
      return '<a href="/infographics/' + ig.slug + '" class="ig-list-card">' +
        '<div class="ig-list-img" style="background-image:url(' + ig.heroImage + ')"></div>' +
        '<div class="ig-list-body">' +
          '<h3>' + ig.title + '</h3>' +
          '<p>' + ig.metaDescription + '</p>' +
          '<span class="ig-list-cta"><i class="fas fa-eye"></i> View & Embed</span>' +
        '</div>' +
      '</a>';
    }).join('');

    var empty = infographics.length === 0 ? '<p style="color:var(--text-muted);text-align:center;padding:40px 0">Infographics coming soon. Check back shortly!</p>' : '';

    return '' +
    '<div class="content-hero" style="background:linear-gradient(135deg, var(--bg-primary), var(--bg-card))">' +
      '<div class="hero-content">' +
        '<span class="hero-badge"><i class="fas fa-images"></i> Free Resources</span>' +
        '<h1>Motorcycle Touring Infographics</h1>' +
        '<p class="hero-subtitle">Shareable infographics for riders, bloggers, and forums. Free to download and embed on your site with a link back to VisorUp.</p>' +
      '</div>' +
    '</div>' +
    '<section class="page-section">' +
      '<div class="container" style="max-width:1000px">' +
        '<div class="ig-listing-grid">' + cards + '</div>' +
        empty +
      '</div>' +
    '</section>';
  }

  _setMeta(opts) {
    if (typeof opts === 'string') opts = { description: opts };
    var title = opts.title || document.title;
    var desc = opts.description || '';
    var image = opts.image || '';
    var url = opts.url || (window.location.origin + window.location.pathname);
    var type = opts.type || 'website';

    function setTag(sel, attr, val) {
      var el = document.querySelector(sel);
      if (el) { el.setAttribute(attr, val); }
      else {
        el = document.createElement('meta');
        if (sel.indexOf('property=') !== -1) el.setAttribute('property', sel.match(/property="([^"]+)"/)[1]);
        else if (sel.indexOf('name=') !== -1) el.setAttribute('name', sel.match(/name="([^"]+)"/)[1]);
        el.setAttribute(attr, val);
        document.head.appendChild(el);
      }
    }

    if (desc) {
      setTag('meta[name="description"]', 'content', desc);
      setTag('meta[property="og:description"]', 'content', desc);
      setTag('meta[name="twitter:description"]', 'content', desc);
    }
    setTag('meta[property="og:title"]', 'content', title);
    setTag('meta[name="twitter:title"]', 'content', title);
    setTag('meta[property="og:url"]', 'content', url);
    setTag('meta[property="og:type"]', 'content', type);
    setTag('meta[name="twitter:card"]', 'content', 'summary_large_image');
    if (image) {
      var absImage = image.startsWith('http') ? image : (window.location.origin + '/' + image);
      setTag('meta[property="og:image"]', 'content', absImage);
      setTag('meta[name="twitter:image"]', 'content', absImage);
    }
    setTag('meta[property="og:site_name"]', 'content', 'VisorUp');

    var canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    var existing = document.querySelector('script[data-ld="page"]');
    if (existing) existing.remove();
    if (type === 'article' && desc) {
      var ld = document.createElement('script');
      ld.type = 'application/ld+json';
      ld.setAttribute('data-ld', 'page');
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        'headline': title,
        'description': desc,
        'url': url,
        'image': image ? (image.startsWith('http') ? image : (window.location.origin + '/' + image)) : undefined,
        'publisher': { '@type': 'Organization', 'name': 'VisorUp', 'url': 'https://visorup.co.uk' }
      });
      document.head.appendChild(ld);
    } else if (type === 'website' && window.location.pathname !== '/') {
      var ld = document.createElement('script');
      ld.type = 'application/ld+json';
      ld.setAttribute('data-ld', 'page');
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        'name': title,
        'description': desc,
        'url': url,
        'applicationCategory': 'TravelApplication',
        'operatingSystem': 'Web',
        'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'GBP' }
      });
      document.head.appendChild(ld);
    }
  }

  _bindShareCopyBtns() {
    document.querySelectorAll('.share-copy').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var url = btn.dataset.url;
        navigator.clipboard.writeText(url).then(function() {
          btn.innerHTML = '<i class="fas fa-check"></i>';
          setTimeout(function() { btn.innerHTML = '<i class="fas fa-link"></i>'; }, 1500);
        });
      });
    });
  }

  _injectJsonLd(article) {
    var existing = document.getElementById('visorup-jsonld');
    if (existing) existing.remove();
    // Drop the edge-prerendered Article JSON-LD; the richer client graph below replaces it.
    var pre = document.querySelector('script[data-ld="prerender"]');
    if (pre) pre.remove();
    var base = window.location.origin;
    var isInfographic = article.tags && article.tags.indexOf('infographic') >= 0;
    var pageUrl = isInfographic ? base + '/infographics/' + article.slug : base + '/guides/' + article.category + '/' + article.slug;
    var img = article.heroImage ? (article.heroImage.indexOf('http') === 0 ? article.heroImage : base + '/' + article.heroImage) : undefined;
    var catLabel = article.category === 'buying-guides' ? 'Buying Guides' : article.category.charAt(0).toUpperCase() + article.category.slice(1);
    var strip = function(html) { return (html || '').replace(/<[^>]+>/g, '').trim(); };
    var graph = [];
    graph.push({
      '@type': 'Article',
      'headline': article.title,
      'description': article.metaDescription,
      'image': img,
      'author': { '@type': 'Organization', 'name': 'The VisorUp Team', 'url': 'https://visorup.co.uk', 'description': 'UK motorcycle touring specialists who road-test routes, gear and bikes across Britain.' },
      'publisher': { '@type': 'Organization', 'name': 'VisorUp', 'url': 'https://visorup.co.uk', 'logo': { '@type': 'ImageObject', 'url': 'https://visorup.co.uk/public/images/heroes/homepage.jpg' } },
      'datePublished': article.publishDate,
      'dateModified': article.updatedDate || article.publishDate,
      'mainEntityOfPage': { '@type': 'WebPage', '@id': pageUrl },
      'keywords': (article.tags || []).join(', ')
    });
    graph.push({
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': base + '/' },
        { '@type': 'ListItem', 'position': 2, 'name': isInfographic ? 'Infographics' : 'Guides', 'item': isInfographic ? base + '/infographics' : base + '/guides' },
        { '@type': 'ListItem', 'position': 3, 'name': isInfographic ? article.title : catLabel, 'item': isInfographic ? pageUrl : base + '/guides/' + article.category },
        { '@type': 'ListItem', 'position': 4, 'name': article.title, 'item': pageUrl }
      ]
    });
    if (article.faq && article.faq.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        'mainEntity': article.faq.map(function(item) {
          return { '@type': 'Question', 'name': strip(item.q), 'acceptedAnswer': { '@type': 'Answer', 'text': strip(item.a) } };
        })
      });
    }
    if (article.howTo && article.howTo.length > 0) {
      graph.push({
        '@type': 'HowTo',
        'name': article.title,
        'step': article.howTo.map(function(s, i) {
          return { '@type': 'HowToStep', 'position': i + 1, 'name': strip(s.name) || ('Step ' + (i + 1)), 'text': strip(s.text) };
        })
      });
    }
    if (article.affiliateLinks && article.affiliateLinks.length > 0 && (article.category === 'buying-guides' || article.category === 'gear')) {
      graph.push({
        '@type': 'ItemList',
        'name': article.title,
        'itemListElement': article.affiliateLinks.map(function(l, i) {
          return { '@type': 'ListItem', 'position': i + 1, 'name': l.name, 'url': l.url };
        })
      });
    }
    var script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'visorup-jsonld';
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
    document.head.appendChild(script);
  }

  renderFooter() {
    return '' +
    '<footer class="site-footer">' +
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand">' +
            '<div class="footer-logo"><i class="fas fa-motorcycle"></i> VISOR<strong>UP</strong></div>' +
            '<p>Motorcycle Adventures Across Britain</p>' +
            '<p class="footer-tagline">From Island Roads To Highland Horizons</p>' +
            '<a href="https://apps.apple.com/app/id6778106869" target="_blank" rel="noopener" class="appstore-badge appstore-badge-sm" aria-label="Download VisorUp on the App Store"><i class="fab fa-apple"></i><span class="appstore-badge-text"><small>Download on the</small><strong>App Store</strong></span></a>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Explore</h4>' +
            '<a href="/routes">Routes</a>' +
            '<a href="/destinations">Destinations</a>' +
            '<a href="/ferries">Ferries</a>' +
            '<a href="/bikes">Bike Guides</a>' +
            '<a href="/planning">Trip Planning</a>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Rider Services</h4>' +
            '<a href="/insurance">Insurance</a>' +
            '<a href="/breakdown-cover">Breakdown Cover</a>' +
            '<a href="/travel-insurance">Travel Insurance</a>' +
            '<a href="/bike-security">Security &amp; Trackers</a>' +
            '<a href="/tyres">Tyres</a>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Destinations</h4>' +
            '<a href="/destinations/isle-of-skye">Isle of Skye</a>' +
            '<a href="/destinations/nc500">NC500</a>' +
            '<a href="/destinations/glencoe">Glencoe</a>' +
            '<a href="/destinations/lake-district">Lake District</a>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Company</h4>' +
            '<a href="/about">About</a>' +
            '<a href="/contact">Contact</a>' +
            '<a href="/privacy">Privacy Policy</a>' +
            '<a href="/terms">Terms of Service</a>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<p>&copy; 2026 VisorUp. All rights reserved. Ride safe.</p>' +
        '</div>' +
      '</div>' +
    '</footer>';
  }

  // ── Utilities ─────────────────────────────────────────────────

  setActiveNav(name) {
    // Mega trigger active states
    var explorePages = ['routes','destinations','ferries','bikes','museums'];
    var guidesPages = ['guides'];
    var toolsPages = ['planning','build-route','plan-trip'];
    document.querySelectorAll('.mega-trigger').forEach(function(t) {
      t.classList.remove('active');
    });
    document.querySelectorAll('.nav-links > a[data-nav]').forEach(function(a) {
      a.classList.remove('active');
      if (a.dataset.nav === name) a.classList.add('active');
    });
    if (explorePages.indexOf(name) >= 0) {
      var et = document.querySelector('.mega-trigger[data-nav="explore"]');
      if (et) et.classList.add('active');
    }
    if (guidesPages.indexOf(name) >= 0) {
      var gt = document.querySelector('.mega-trigger[data-nav="guides"]');
      if (gt) gt.classList.add('active');
    }
    if (toolsPages.indexOf(name) >= 0) {
      var tt = document.querySelector('.mega-trigger[data-nav="tools"]');
      if (tt) tt.classList.add('active');
    }
  }

  setTitle(page) {
    document.title = page ? page + ' | VisorUp' : 'VisorUp — Motorcycle Adventures Across Britain';
  }

  scrollToTop() {
    if (this.siteView) this.siteView.scrollTop = 0;
    window.scrollTo(0, 0);
    this._initLazyImages();
    this._syncFavourites();
  }

  _initLazyImages() {
    var els = document.querySelectorAll('[data-bg]:not([data-bg-loaded])');
    if (els.length === 0) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function(el) { el.style.backgroundImage = 'url(' + el.dataset.bg + ')'; el.setAttribute('data-bg-loaded', '1'); });
      return;
    }
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          el.style.backgroundImage = 'url(' + el.dataset.bg + ')';
          el.setAttribute('data-bg-loaded', '1');
          observer.unobserve(el);
        }
      });
    }, { rootMargin: '200px' });
    els.forEach(function(el) { observer.observe(el); });
  }

  async _syncFavourites() {
    if (typeof VisorUpAuth === 'undefined' || typeof VisorUpFavourites === 'undefined') return;
    var user = await VisorUpAuth.getUser();
    if (!user) return;
    var favs = await VisorUpFavourites.list();
    document.querySelectorAll('.fav-btn[data-fav-type]').forEach(function(btn) {
      var type = btn.dataset.favType;
      var slug = btn.dataset.favSlug;
      var isFav = favs.some(function(f) { return f.item_type === type && f.item_slug === slug; });
      btn.classList.toggle('fav-active', isFav);
    });
  }

  bindThemeToggle() {
    var toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    // Read saved theme
    var saved = localStorage.getItem('visorup-theme');
    if (saved) {
      document.documentElement.setAttribute('data-theme', saved);
      this._updateThemeIcon(toggle, saved);
    }

    var self = this;
    toggle.addEventListener('click', function() {
      var current = document.documentElement.getAttribute('data-theme') || 'dark';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('visorup-theme', next);
      self._updateThemeIcon(toggle, next);
    });
  }

  _updateThemeIcon(btn, theme) {
    var icon = btn.querySelector('i');
    if (!icon) return;
    if (theme === 'dark') {
      icon.className = 'fas fa-sun';
    } else {
      icon.className = 'fas fa-moon';
    }
  }

  bindMobileNav() {
    var menuBtn = document.getElementById('navMenuBtn');
    var mobileMenu = document.getElementById('navMobileMenu');
    if (!menuBtn || !mobileMenu) return;

    menuBtn.addEventListener('click', function() {
      mobileMenu.classList.toggle('open');
      var icon = menuBtn.querySelector('i');
      if (icon) {
        icon.className = mobileMenu.classList.contains('open') ? 'fas fa-times' : 'fas fa-bars';
      }
    });

    // Accordion toggles
    mobileMenu.querySelectorAll('.mob-heading').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var targetId = btn.dataset.mobToggle;
        var sub = document.getElementById(targetId);
        if (!sub) return;
        var isOpen = sub.classList.contains('open');
        // Close all
        mobileMenu.querySelectorAll('.mob-sub').forEach(function(s) { s.classList.remove('open'); });
        mobileMenu.querySelectorAll('.mob-heading').forEach(function(b) { b.classList.remove('open'); });
        if (!isOpen) {
          sub.classList.add('open');
          btn.classList.add('open');
        }
      });
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        mobileMenu.classList.remove('open');
        var icon = menuBtn.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      });
    });
  }

  bindPlannerBack() {
    var backBtn = document.getElementById('plannerBack');
    if (!backBtn) return;
    var self = this;
    backBtn.addEventListener('click', function() {
      self.navigate('/routes');
    });
  }

  bindNavLinks() {
    var self = this;

    // Desktop nav links
    document.querySelectorAll('.nav-links a[data-nav]').forEach(function(link) {
      link.addEventListener('click', function() {
        // Close mobile menu if open
        var mobileMenu = document.getElementById('navMobileMenu');
        if (mobileMenu) mobileMenu.classList.remove('open');
        var menuBtn = document.getElementById('navMenuBtn');
        if (menuBtn) {
          var icon = menuBtn.querySelector('i');
          if (icon) icon.className = 'fas fa-bars';
        }
      });
    });

    // Delegate clicks for filter pills (destinations page)
    document.addEventListener('click', function(e) {
      if (e.target.classList.contains('filter-pill')) {
        var filter = e.target.dataset.filter;
        document.querySelectorAll('.filter-pill').forEach(function(p) { p.classList.remove('filter-pill-active'); });
        e.target.classList.add('filter-pill-active');

        document.querySelectorAll('#destGrid .dest-card').forEach(function(card) {
          if (filter === 'All') {
            card.style.display = '';
          } else {
            var region = card.getAttribute('data-region') || '';
            card.style.display = region === filter ? '' : 'none';
          }
        });
      }
    });

    // Delegate click for favourite buttons
    document.addEventListener('click', function(e) {
      var favBtn = e.target.closest('.fav-btn');
      if (!favBtn) return;
      e.preventDefault();
      if (typeof VisorUpAuth === 'undefined' || typeof VisorUpFavourites === 'undefined') return;
      VisorUpAuth.getUser().then(function(user) {
        if (!user) { self.showAuthModal('login'); return; }
        var type = favBtn.dataset.favType;
        var slug = favBtn.dataset.favSlug;
        VisorUpFavourites.toggle(type, slug).then(function(isFav) {
          favBtn.classList.toggle('fav-active', isFav);
        });
      });
    });

    // Delegate click for hero scroll indicator
    document.addEventListener('click', function(e) {
      if (e.target.closest('.hero-scroll')) {
        var hero = e.target.closest('.hero');
        if (hero && hero.nextElementSibling) {
          hero.nextElementSibling.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

  // ── Auth ────────────────────────────────────────────────────

  bindAuth() {
    var self = this;
    var modal = document.getElementById('authModal');
    var closeBtn = document.getElementById('authModalClose');
    var googleBtn = document.getElementById('authGoogleBtn');
    var form = document.getElementById('authEmailForm');
    var toggleLink = document.getElementById('authToggleLink');
    var forgotLink = document.getElementById('authForgotLink');
    this._authMode = 'login';

    if (closeBtn) closeBtn.addEventListener('click', function() { self.hideAuthModal(); });
    if (modal) modal.addEventListener('click', function(e) { if (e.target === modal) self.hideAuthModal(); });

    if (googleBtn) googleBtn.addEventListener('click', function() {
      if (typeof VisorUpAuth !== 'undefined') VisorUpAuth.signInGoogle();
    });

    if (toggleLink) toggleLink.addEventListener('click', function(e) {
      e.preventDefault();
      self._authMode = self._authMode === 'login' ? 'signup' : 'login';
      self._updateAuthModal();
    });

    if (forgotLink) forgotLink.addEventListener('click', function(e) {
      e.preventDefault();
      var email = document.getElementById('authEmail').value;
      if (!email) { self._showAuthError('Enter your email address first'); return; }
      VisorUpAuth.resetPassword(email).then(function() {
        document.getElementById('authModalBody').style.display = 'none';
        document.getElementById('authSuccessBody').style.display = '';
        document.getElementById('authSuccessMsg').textContent = 'Password reset link sent to ' + email;
      }).catch(function(err) { self._showAuthError(err.message); });
    });

    if (form) form.addEventListener('submit', function(e) {
      e.preventDefault();
      var email = document.getElementById('authEmail').value;
      var password = document.getElementById('authPassword').value;
      var submitBtn = document.getElementById('authSubmitBtn');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Please wait...';
      self._hideAuthError();

      if (self._authMode === 'signup') {
        var name = document.getElementById('authName').value || email.split('@')[0];
        VisorUpAuth.signUpEmail(email, password, name).then(function(data) {
          if (data.user && !data.session) {
            document.getElementById('authModalBody').style.display = 'none';
            document.getElementById('authSuccessBody').style.display = '';
            document.getElementById('authSuccessMsg').textContent = 'Check your email to confirm your account.';
          } else {
            self.hideAuthModal();
            self._updateNavAuth();
          }
        }).catch(function(err) {
          self._showAuthError(err.message);
          submitBtn.disabled = false;
          submitBtn.textContent = 'Sign Up';
        });
      } else {
        VisorUpAuth.signInEmail(email, password).then(function() {
          self.hideAuthModal();
          self._updateNavAuth();
          self.navigate('/profile');
        }).catch(function(err) {
          self._showAuthError(err.message);
          submitBtn.disabled = false;
          submitBtn.textContent = 'Log In';
        });
      }
    });

    if (typeof VisorUpAuth !== 'undefined') {
      VisorUpAuth.onAuthChange(function(event) {
        self._updateNavAuth();
      });
      self._updateNavAuth();
    }
  }

  showAuthModal(mode) {
    this._authMode = mode || 'login';
    this._updateAuthModal();
    document.getElementById('authModalBody').style.display = '';
    document.getElementById('authSuccessBody').style.display = 'none';
    document.getElementById('authModal').style.display = '';
    this._hideAuthError();
    document.getElementById('authEmail').value = '';
    document.getElementById('authPassword').value = '';
    document.getElementById('authName').value = '';
  }

  hideAuthModal() {
    document.getElementById('authModal').style.display = 'none';
  }

  _updateAuthModal() {
    var isSignup = this._authMode === 'signup';
    document.getElementById('authModalTitle').textContent = isSignup ? 'Create Account' : 'Log In';
    document.getElementById('authModalSub').textContent = isSignup ? 'Join VisorUp to save trips and share routes.' : 'Save trips, favourite routes, and share adventures.';
    document.getElementById('authSubmitBtn').textContent = isSignup ? 'Sign Up' : 'Log In';
    document.getElementById('authSubmitBtn').disabled = false;
    document.getElementById('authName').style.display = isSignup ? '' : 'none';
    document.getElementById('authToggle').innerHTML = isSignup
      ? 'Already have an account? <a href="#" id="authToggleLink">Log in</a>'
      : 'Don\'t have an account? <a href="#" id="authToggleLink">Sign up</a>';
    var self = this;
    document.getElementById('authToggleLink').addEventListener('click', function(e) {
      e.preventDefault();
      self._authMode = self._authMode === 'login' ? 'signup' : 'login';
      self._updateAuthModal();
    });
  }

  _showAuthError(msg) {
    var el = document.getElementById('authError');
    el.textContent = msg;
    el.style.display = '';
  }

  _hideAuthError() {
    document.getElementById('authError').style.display = 'none';
  }

  async _updateNavAuth() {
    var loginBtn = document.getElementById('navLoginBtn');
    var profileBtn = document.getElementById('navProfileBtn');
    if (typeof VisorUpAuth === 'undefined') return;

    var user = await VisorUpAuth.getUser();
    if (user) {
      loginBtn.style.display = 'none';
      profileBtn.style.display = '';
      var profile = await VisorUpAuth.getProfile();
      if (profile) {
        document.getElementById('navUserName').textContent = profile.display_name || 'Profile';
        var avatar = document.getElementById('navAvatar');
        if (profile.avatar_url) {
          avatar.src = profile.avatar_url;
          avatar.style.display = '';
        } else {
          avatar.style.display = 'none';
        }
      }
    } else {
      loginBtn.style.display = '';
      profileBtn.style.display = 'none';
    }
  }

  // ── Profile Page ────────────────────────────────────────────

  async renderProfile() {
    if (typeof VisorUpAuth === 'undefined') { this.navigate('/login'); return; }
    var user = await VisorUpAuth.getUser();
    if (!user) { this.showAuthModal('login'); return; }

    this.setTitle('My Profile');
    this._setMeta({ description: 'Your VisorUp profile — saved routes, favourites, and motorcycle garage.' });
    this.pageContent.innerHTML = '<section class="page-section"><div class="container"><p style="color:var(--text-muted)">Loading profile...</p></div></section>' + this.renderFooter();

    var profile = null, trips = [], favs = [], garageBikes = [];
    try {
      var results = await Promise.all([
        VisorUpAuth.getProfile().catch(function() { return null; }),
        (typeof VisorUpTrips !== 'undefined') ? VisorUpTrips.list().catch(function() { return []; }) : [],
        (typeof VisorUpFavourites !== 'undefined') ? VisorUpFavourites.list().catch(function() { return []; }) : [],
        (typeof VisorUpGarage !== 'undefined') ? VisorUpGarage.list().catch(function() { return []; }) : []
      ]);
      profile = results[0];
      trips = results[1] || [];
      favs = results[2] || [];
      garageBikes = results[3] || [];
    } catch (e) {
      console.error('Profile data load error:', e);
    }

    var avatarInner = profile && profile.avatar_url
      ? '<img src="' + profile.avatar_url + '" class="profile-avatar" alt="">'
      : '<div class="profile-avatar-placeholder">' + ((profile && profile.display_name) || 'U').charAt(0).toUpperCase() + '</div>';
    var avatarHTML = '<label class="profile-avatar-upload" title="Click to change photo">' +
      avatarInner +
      '<input type="file" id="avatarUpload" accept="image/jpeg,image/png,image/webp" style="display:none">' +
      '<span class="profile-avatar-edit"><i class="fas fa-camera"></i></span>' +
    '</label>';

    var tripsHTML = '';
    if (trips.length === 0) {
      tripsHTML = '<div class="profile-empty"><i class="fas fa-route"></i><p>No saved trips yet. Build a route and save it!</p><a href="/build-route" class="hero-cta" style="display:inline-flex;margin-top:12px;font-size:13px;"><i class="fas fa-pencil-ruler"></i> Build a Route</a></div>';
    } else {
      tripsHTML = trips.map(function(t) {
        var stats = t.route_stats || {};
        var date = new Date(t.updated_at).toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' });
        return '<div class="saved-trip-card" data-trip-id="' + t.id + '">' +
          '<div class="saved-trip-info">' +
            '<h4>' + t.name + '</h4>' +
            '<p>' + (stats.distance || '?') + ' miles · ' + (stats.waypoints || '?') + ' stops · Updated ' + date + '</p>' +
          '</div>' +
          '<div class="saved-trip-actions">' +
            '<button class="trip-load-btn" data-id="' + t.id + '" title="Open in Route Builder"><i class="fas fa-map"></i></button>' +
            '<button class="trip-share-btn" data-id="' + t.id + '" data-public="' + (t.is_public ? '1' : '0') + '" title="' + (t.is_public ? 'Shared' : 'Share') + '"><i class="fas fa-' + (t.is_public ? 'link' : 'share-alt') + '"></i></button>' +
            '<button class="trip-delete-btn" data-id="' + t.id + '" title="Delete"><i class="fas fa-trash"></i></button>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    var favsHTML = '';
    if (favs.length === 0) {
      favsHTML = '<div class="profile-empty"><i class="fas fa-heart"></i><p>No favourites yet. Tap the heart on any destination or route.</p></div>';
    } else {
      favsHTML = favs.map(function(f) {
        var icon = f.item_type === 'destination' ? 'fa-map-pin' : f.item_type === 'route' ? 'fa-route' : 'fa-motorcycle';
        var href = '/' + f.item_type + 's/' + f.item_slug;
        var label = f.item_slug.replace(/-/g, ' ').replace(/\b\w/g, function(c) { return c.toUpperCase(); });
        return '<a href="' + href + '" class="fav-item"><i class="fas ' + icon + '"></i><span>' + label + '</span><span class="fav-type">' + f.item_type + '</span></a>';
      }).join('');
    }

    // Garage HTML
    var garageHTML = '';
    if (garageBikes.length === 0) {
      garageHTML = '<div class="profile-empty"><i class="fas fa-motorcycle"></i><p>No bikes in your garage yet. Add your first ride!</p></div>';
    } else {
      garageHTML = '<div class="garage-grid">' + garageBikes.map(function(b) {
        var photoHTML = b.photo_url
          ? '<img src="' + b.photo_url + '" class="garage-card-img" alt="' + b.make + ' ' + b.model + '">'
          : '<div class="garage-card-placeholder"><i class="fas fa-motorcycle"></i></div>';
        return '<div class="garage-card" data-bike-id="' + b.id + '">' +
          '<div class="garage-card-media">' +
            photoHTML +
            (b.is_primary ? '<span class="garage-primary-badge"><i class="fas fa-star"></i> Primary</span>' : '') +
            '<label class="garage-photo-upload" title="Upload photo"><input type="file" class="garage-photo-input" data-bike-id="' + b.id + '" accept="image/jpeg,image/png,image/webp" style="display:none"><span class="garage-photo-btn"><i class="fas fa-camera"></i></span></label>' +
          '</div>' +
          '<div class="garage-card-body">' +
            (b.nickname ? '<div class="garage-nickname">' + b.nickname + '</div>' : '') +
            '<div class="garage-make-model">' + b.make + ' ' + b.model + (b.year ? ' <span class="garage-year">' + b.year + '</span>' : '') + '</div>' +
            (b.tank_litres && b.mpg ? (function() {
              var r = (typeof calculateBikeRange !== 'undefined') ? calculateBikeRange(b.tank_litres, b.mpg) : null;
              return '<div class="garage-bike-range"><span><i class="fas fa-gas-pump"></i> ' + b.tank_litres + 'L</span><span><i class="fas fa-tachometer-alt"></i> ' + b.mpg + ' mpg</span>' + (r ? '<span><i class="fas fa-road"></i> ~' + r.safeRange + ' mi range</span>' : '') + '</div>';
            })() : '') +
            (b.notes ? '<div class="garage-notes">' + b.notes + '</div>' : '') +
          '</div>' +
          '<div class="garage-card-actions">' +
            (!b.is_primary ? '<button class="garage-action-btn garage-set-primary" data-bike-id="' + b.id + '" title="Set as primary"><i class="fas fa-star"></i></button>' : '') +
            '<button class="garage-action-btn garage-delete-btn" data-bike-id="' + b.id + '" title="Remove"><i class="fas fa-trash"></i></button>' +
          '</div>' +
        '</div>';
      }).join('') + '</div>';
    }

    var makeOptions = '<option value="">Select make...</option>';
    if (typeof BIKE_CATALOGUE !== 'undefined') {
      Object.keys(BIKE_CATALOGUE).sort().forEach(function(m) {
        makeOptions += '<option value="' + m + '">' + m + '</option>';
      });
    }
    makeOptions += '<option value="__other">Other</option>';

    var addBikeFormHTML = '' +
      '<div class="garage-add-form" id="garageAddForm" style="display:none">' +
        '<div class="garage-form-grid">' +
          '<div><label>Make *</label><select id="garageMake" class="garage-select">' + makeOptions + '</select><input type="text" id="garageMakeCustom" class="garage-custom-input" placeholder="Enter make..." style="display:none"></div>' +
          '<div><label>Model *</label><select id="garageModel" class="garage-select" disabled><option value="">Select make first...</option></select><input type="text" id="garageModelCustom" class="garage-custom-input" placeholder="Enter model..." style="display:none"></div>' +
          '<div><label>Year</label><input type="number" id="garageYear" placeholder="e.g. 2024" min="1950" max="2030"></div>' +
          '<div><label>Nickname</label><div class="garage-nickname-wrap"><input type="text" id="garageNickname" placeholder="e.g. The Beast"><button type="button" class="garage-nickname-gen" id="garageNicknameGen" title="Generate nickname"><i class="fas fa-dice"></i></button></div></div>' +
        '</div>' +
        '<div id="garageBikeSpecs" class="garage-bike-specs" style="display:none"></div>' +
        '<div style="margin-top:8px"><label>Notes</label><input type="text" id="garageNotes" placeholder="Mods, spec, stories..." style="width:100%"></div>' +
        '<div class="garage-form-actions">' +
          '<button class="btn-primary" id="garageSaveBtn" style="font-size:13px;padding:10px 20px;"><i class="fas fa-plus"></i> Add to Garage</button>' +
          '<button class="btn-outline" id="garageCancelBtn" style="font-size:13px;padding:10px 20px;">Cancel</button>' +
        '</div>' +
      '</div>';

    this.pageContent.innerHTML = '' +
    '<section class="page-section">' +
      '<div class="container">' +
        '<div class="profile-header">' +
          avatarHTML +
          '<div class="profile-info">' +
            '<h2>' + ((profile && profile.display_name) || 'Rider') + '</h2>' +
            '<p>' + (user.email || '') + '</p>' +
          '</div>' +
          '<div class="profile-actions">' +
            '<button class="auth-submit-btn" id="profileLogout" style="padding:8px 16px;font-size:12px;width:auto;"><i class="fas fa-sign-out-alt"></i> Log Out</button>' +
          '</div>' +
        '</div>' +

        (typeof VisorUpGamification !== 'undefined' ? (function() {
          VisorUpGamification.checkActivityBadges(trips, favs, garageBikes);
          var stats = VisorUpGamification.getStats();
          return '<div class="profile-section">' +
            VisorUpGamification.renderLevelBadge() +
            '<div class="profile-stats-row">' +
              '<div class="profile-stat-card"><span class="profile-stat-val">' + stats.rideCount + '</span><span class="profile-stat-label">Rides</span></div>' +
              '<div class="profile-stat-card"><span class="profile-stat-val">' + stats.totalMiles.toLocaleString() + '</span><span class="profile-stat-label">Miles</span></div>' +
              '<div class="profile-stat-card"><span class="profile-stat-val">' + stats.badgeCount + '/' + stats.totalBadges + '</span><span class="profile-stat-label">Badges</span></div>' +
              '<div class="profile-stat-card"><span class="profile-stat-val">' + stats.destinationsVisited + '/' + stats.totalDestinations + '</span><span class="profile-stat-label">Destinations</span></div>' +
            '</div>' +
          '</div>';
        })() : '') +

        '<div class="profile-section">' +
          '<h3><i class="fas fa-warehouse"></i> My Garage (' + garageBikes.length + ') <button class="garage-add-trigger" id="garageAddTrigger"><i class="fas fa-plus"></i> Add Bike</button></h3>' +
          garageHTML +
          addBikeFormHTML +
        '</div>' +

        '<div class="profile-section">' +
          '<h3><i class="fas fa-route"></i> Saved Trips (' + trips.length + ')</h3>' +
          tripsHTML +
        '</div>' +

        '<div class="profile-section">' +
          '<h3><i class="fas fa-heart"></i> Favourites (' + favs.length + ')</h3>' +
          favsHTML +
        '</div>' +

        (typeof VisorUpGamification !== 'undefined' ? '' +
        '<div class="profile-section">' +
          '<h3><i class="fas fa-motorcycle"></i> Ride Log <button class="garage-add-trigger" id="rideLogAddTrigger"><i class="fas fa-plus"></i> Log a Ride</button></h3>' +
          '<div class="ride-log-form" id="rideLogForm" style="display:none">' +
            '<div class="garage-form-grid">' +
              '<div><label>Ride Name *</label><input type="text" id="rideLogName" placeholder="e.g. NC500 Day 1"></div>' +
              '<div><label>Date *</label><input type="date" id="rideLogDate" value="' + new Date().toISOString().split('T')[0] + '"></div>' +
              '<div><label>Miles</label><input type="number" id="rideLogMiles" placeholder="e.g. 180"></div>' +
              '<div><label>Rating</label><select id="rideLogRating" class="garage-select"><option value="">Rate...</option><option value="5">★★★★★</option><option value="4">★★★★</option><option value="3">★★★</option><option value="2">★★</option><option value="1">★</option></select></div>' +
            '</div>' +
            '<div style="margin-top:8px"><label>Notes</label><input type="text" id="rideLogNotes" placeholder="Weather, highlights, memories..." style="width:100%"></div>' +
            '<div class="garage-form-actions"><button class="btn-primary" id="rideLogSaveBtn" style="font-size:13px;padding:10px 20px;"><i class="fas fa-plus"></i> Log Ride</button><button class="btn-outline" id="rideLogCancelBtn" style="font-size:13px;padding:10px 20px;">Cancel</button></div>' +
          '</div>' +
          VisorUpGamification.renderRideLog() +
        '</div>' +

        '<div class="profile-section">' +
          '<h3><i class="fas fa-map"></i> Scratch Map</h3>' +
          '<p class="section-desc" style="text-align:left;margin:0 0 16px;font-size:13px;color:var(--text-muted)">Tick off destinations as you ride them. Complete all regions to earn badges.</p>' +
          VisorUpGamification.renderScratchMap() +
        '</div>' +

        '<div class="profile-section">' +
          '<h3><i class="fas fa-medal"></i> Badges (' + VisorUpGamification.getEarnedBadges().length + '/' + BADGES.length + ')</h3>' +
          VisorUpGamification.renderBadgeGrid() +
        '</div>' : '') +

      '</div>' +
    '</section>' + this.renderFooter();

    var self = this;

    document.getElementById('profileLogout').addEventListener('click', function() {
      VisorUpAuth.signOut().then(function() {
        self._updateNavAuth();
        self.navigate('/');
      });
    });

    var avatarInput = document.getElementById('avatarUpload');
    if (avatarInput) {
      avatarInput.addEventListener('change', function(e) {
        var file = e.target.files[0];
        if (!file) return;
        var label = avatarInput.closest('.profile-avatar-upload');
        var editIcon = label.querySelector('.profile-avatar-edit');
        if (editIcon) editIcon.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        VisorUpAuth.uploadAvatar(file).then(function(newUrl) {
          var img = label.querySelector('img');
          var placeholder = label.querySelector('.profile-avatar-placeholder');
          if (img) {
            img.src = newUrl;
          } else if (placeholder) {
            var newImg = document.createElement('img');
            newImg.src = newUrl;
            newImg.className = 'profile-avatar';
            newImg.alt = '';
            placeholder.replaceWith(newImg);
          }
          if (editIcon) editIcon.innerHTML = '<i class="fas fa-camera"></i>';
          self._updateNavAuth();
        }).catch(function(err) {
          alert('Upload failed: ' + err.message);
          if (editIcon) editIcon.innerHTML = '<i class="fas fa-camera"></i>';
        });
      });
    }

    document.querySelectorAll('.trip-load-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var tripId = btn.dataset.id;
        sessionStorage.setItem('vu_load_trip', tripId);
        self.navigate('/build-route');
      });
    });

    document.querySelectorAll('.trip-share-btn').forEach(function(btn) {
      btn.addEventListener('click', async function() {
        var tripId = btn.dataset.id;
        try {
          var trip = await VisorUpTrips.togglePublic(tripId);
          if (trip.is_public) {
            var url = window.location.origin + '/shared/' + trip.share_slug;
            await navigator.clipboard.writeText(url);
            btn.innerHTML = '<i class="fas fa-check"></i>';
            btn.title = 'Link copied!';
            setTimeout(function() {
              btn.innerHTML = '<i class="fas fa-link"></i>';
              btn.dataset.public = '1';
            }, 2000);
          } else {
            btn.innerHTML = '<i class="fas fa-share-alt"></i>';
            btn.dataset.public = '0';
          }
        } catch (err) { console.error(err); }
      });
    });

    document.querySelectorAll('.trip-delete-btn').forEach(function(btn) {
      btn.addEventListener('click', async function() {
        if (!confirm('Delete this trip?')) return;
        var tripId = btn.dataset.id;
        await VisorUpTrips.delete(tripId);
        btn.closest('.saved-trip-card').remove();
      });
    });

    // Garage: Add bike toggle
    var addTrigger = document.getElementById('garageAddTrigger');
    var addForm = document.getElementById('garageAddForm');
    var _selectedBikeSpec = null;
    if (addTrigger && addForm) {
      addTrigger.addEventListener('click', function() {
        addForm.style.display = addForm.style.display === 'none' ? '' : 'none';
      });
      document.getElementById('garageCancelBtn').addEventListener('click', function() {
        addForm.style.display = 'none';
      });

      // Make dropdown -> populate models
      var makeSelect = document.getElementById('garageMake');
      var modelSelect = document.getElementById('garageModel');
      var makeCustom = document.getElementById('garageMakeCustom');
      var modelCustom = document.getElementById('garageModelCustom');
      var specsDiv = document.getElementById('garageBikeSpecs');

      makeSelect.addEventListener('change', function() {
        var make = makeSelect.value;
        _selectedBikeSpec = null;
        specsDiv.style.display = 'none';
        if (make === '__other') {
          makeCustom.style.display = '';
          modelCustom.style.display = '';
          modelSelect.style.display = 'none';
          modelSelect.disabled = true;
          makeCustom.focus();
          return;
        }
        makeCustom.style.display = 'none';
        modelCustom.style.display = 'none';
        modelSelect.style.display = '';
        if (!make || typeof BIKE_CATALOGUE === 'undefined' || !BIKE_CATALOGUE[make]) {
          modelSelect.innerHTML = '<option value="">Select make first...</option>';
          modelSelect.disabled = true;
          return;
        }
        var models = BIKE_CATALOGUE[make];
        var opts = '<option value="">Select model...</option>';
        models.forEach(function(m) {
          opts += '<option value="' + m.model + '">' + m.model + ' (' + m.category + ')</option>';
        });
        opts += '<option value="__other">Other</option>';
        modelSelect.innerHTML = opts;
        modelSelect.disabled = false;
      });

      // Model dropdown -> show specs
      modelSelect.addEventListener('change', function() {
        var make = makeSelect.value;
        var model = modelSelect.value;
        _selectedBikeSpec = null;
        if (model === '__other') {
          modelCustom.style.display = '';
          modelCustom.focus();
          specsDiv.style.display = 'none';
          return;
        }
        modelCustom.style.display = 'none';
        if (!make || !model || typeof BIKE_CATALOGUE === 'undefined') { specsDiv.style.display = 'none'; return; }
        var entry = BIKE_CATALOGUE[make] && BIKE_CATALOGUE[make].find(function(m) { return m.model === model; });
        if (entry) {
          _selectedBikeSpec = entry;
          var range = (typeof calculateBikeRange !== 'undefined') ? calculateBikeRange(entry.tank, entry.mpg) : null;
          specsDiv.innerHTML = '<div class="garage-specs-row">' +
            '<span><i class="fas fa-gas-pump"></i> ' + entry.tank + 'L tank</span>' +
            '<span><i class="fas fa-tachometer-alt"></i> ' + entry.mpg + ' mpg</span>' +
            (range ? '<span><i class="fas fa-road"></i> ~' + range.safeRange + ' mi safe range</span>' : '') +
            '<span><i class="fas fa-tag"></i> ' + entry.category + '</span>' +
          '</div>';
          specsDiv.style.display = '';
        } else {
          specsDiv.style.display = 'none';
        }
      });

      // Nickname generator
      document.getElementById('garageNicknameGen').addEventListener('click', function() {
        var make = makeSelect.value === '__other' ? makeCustom.value.trim() : makeSelect.value;
        var model = modelSelect.value === '__other' ? modelCustom.value.trim() : (modelSelect.disabled ? modelCustom.value.trim() : modelSelect.value);
        if (!make || !model) { alert('Select a make and model first'); return; }
        if (typeof generateBikeNickname !== 'undefined') {
          var suggestions = generateBikeNickname(make, model);
          var nicknameInput = document.getElementById('garageNickname');
          var current = nicknameInput.value.trim();
          var idx = current ? suggestions.indexOf(current) : -1;
          nicknameInput.value = suggestions[(idx + 1) % suggestions.length];
        }
      });

      // Save bike
      document.getElementById('garageSaveBtn').addEventListener('click', async function() {
        var make = makeSelect.value === '__other' ? makeCustom.value.trim() : makeSelect.value;
        var model = modelSelect.value === '__other' || modelSelect.disabled ? modelCustom.value.trim() : modelSelect.value;
        if (!make || !model) { alert('Make and model are required'); return; }
        try {
          await VisorUpGarage.add({
            make: make,
            model: model,
            year: parseInt(document.getElementById('garageYear').value) || null,
            nickname: document.getElementById('garageNickname').value.trim() || null,
            notes: document.getElementById('garageNotes').value.trim() || null,
            isPrimary: garageBikes.length === 0,
            tankLitres: _selectedBikeSpec ? _selectedBikeSpec.tank : null,
            mpg: _selectedBikeSpec ? _selectedBikeSpec.mpg : null
          });
          self.renderProfile();
        } catch (e) { alert('Failed to add bike: ' + e.message); }
      });
    }

    // Garage: Photo upload
    document.querySelectorAll('.garage-photo-input').forEach(function(input) {
      input.addEventListener('change', async function(e) {
        var file = e.target.files[0];
        if (!file) return;
        var bikeId = input.dataset.bikeId;
        var card = input.closest('.garage-card');
        var btn = card.querySelector('.garage-photo-btn');
        if (btn) btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        try {
          await VisorUpGarage.uploadPhoto(bikeId, file);
          self.renderProfile();
        } catch (err) {
          alert('Upload failed: ' + err.message);
          if (btn) btn.innerHTML = '<i class="fas fa-camera"></i>';
        }
      });
    });

    // Garage: Set primary
    document.querySelectorAll('.garage-set-primary').forEach(function(btn) {
      btn.addEventListener('click', async function() {
        try {
          await VisorUpGarage.setPrimary(btn.dataset.bikeId);
          self.renderProfile();
        } catch (e) { console.error(e); }
      });
    });

    // Garage: Delete
    document.querySelectorAll('.garage-delete-btn').forEach(function(btn) {
      btn.addEventListener('click', async function() {
        if (!confirm('Remove this bike from your garage?')) return;
        try {
          await VisorUpGarage.remove(btn.dataset.bikeId);
          btn.closest('.garage-card').remove();
        } catch (e) { console.error(e); }
      });
    });

    // Ride log
    var rideLogTrigger = document.getElementById('rideLogAddTrigger');
    var rideLogForm = document.getElementById('rideLogForm');
    if (rideLogTrigger && rideLogForm) {
      rideLogTrigger.addEventListener('click', function() {
        rideLogForm.style.display = rideLogForm.style.display === 'none' ? '' : 'none';
      });
      document.getElementById('rideLogCancelBtn').addEventListener('click', function() {
        rideLogForm.style.display = 'none';
      });
      document.getElementById('rideLogSaveBtn').addEventListener('click', function() {
        var name = document.getElementById('rideLogName').value.trim();
        var date = document.getElementById('rideLogDate').value;
        if (!name || !date) { alert('Name and date are required'); return; }
        VisorUpGamification.logRide({
          name: name,
          date: date,
          miles: parseInt(document.getElementById('rideLogMiles').value) || 0,
          rating: parseInt(document.getElementById('rideLogRating').value) || 0,
          notes: document.getElementById('rideLogNotes').value.trim() || ''
        });
        self.renderProfile();
      });
    }
    document.querySelectorAll('.ride-log-delete').forEach(function(btn) {
      btn.addEventListener('click', function() {
        if (!confirm('Delete this ride?')) return;
        VisorUpGamification.deleteRide(btn.dataset.rideId);
        btn.closest('.ride-log-item').remove();
      });
    });

    // Scratch map
    document.querySelectorAll('.scratch-dest').forEach(function(card) {
      card.addEventListener('click', function() {
        var slug = card.dataset.destSlug;
        var visited = VisorUpGamification.getVisitedDestinations();
        if (visited.indexOf(slug) !== -1) {
          VisorUpGamification.unvisitDestination(slug);
          card.classList.remove('scratch-visited');
          card.querySelector('.scratch-check, .scratch-unvisited').outerHTML = '<div class="scratch-unvisited"><i class="fas fa-map-pin"></i></div>';
        } else {
          VisorUpGamification.visitDestination(slug);
          card.classList.add('scratch-visited');
          card.querySelector('.scratch-check, .scratch-unvisited').outerHTML = '<div class="scratch-check"><i class="fas fa-check-circle"></i></div>';
        }
        // Update progress bar
        var allVisited = VisorUpGamification.getVisitedDestinations();
        var total = typeof DESTINATIONS !== 'undefined' ? DESTINATIONS.length : 13;
        var pct = Math.round((allVisited.length / total) * 100);
        var progText = document.querySelector('.scratch-progress-text');
        var progFill = document.querySelector('.scratch-progress-fill');
        if (progText) progText.textContent = allVisited.length + ' / ' + total + ' destinations visited (' + pct + '%)';
        if (progFill) progFill.style.width = pct + '%';
      });
    });
  }

  // ── Notifications ─────────────────────────────────────────

  bindNotifications() {
    var self = this;
    var bellBtn = document.getElementById('navNotifBtn');
    if (!bellBtn) return;

    // Update badge on load
    if (typeof VisorUpNotifications !== 'undefined') {
      VisorUpNotifications._updateBadge();
    }

    bellBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      var existing = document.getElementById('notifPanel');
      if (existing) { existing.remove(); return; }
      self._showNotifPanel();
    });

    document.addEventListener('click', function(e) {
      if (!e.target.closest('#notifPanel') && !e.target.closest('#navNotifBtn')) {
        var panel = document.getElementById('notifPanel');
        if (panel) panel.remove();
      }
    });
  }

  _showNotifPanel() {
    var self = this;
    var existing = document.getElementById('notifPanel');
    if (existing) existing.remove();

    var notifications = typeof VisorUpNotifications !== 'undefined' ? VisorUpNotifications.getAll() : [];

    var itemsHTML = '';
    if (notifications.length === 0) {
      itemsHTML = '<div class="notif-empty"><i class="fas fa-bell-slash"></i><p>No notifications yet</p></div>';
    } else {
      itemsHTML = notifications.map(function(n) {
        var readClass = n.read ? 'notif-item-read' : '';
        var timeAgo = self._notifTimeAgo(n.createdAt);
        return '<div class="notif-item ' + readClass + '" data-notif-id="' + n.id + '"' + (n.link ? ' data-notif-link="' + n.link + '"' : '') + '>' +
          '<div class="notif-item-icon"><i class="fas ' + (n.icon || 'fa-bell') + '"></i></div>' +
          '<div class="notif-item-body">' +
            '<div class="notif-item-msg">' + n.message + '</div>' +
            '<div class="notif-item-time">' + timeAgo + '</div>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    var panel = document.createElement('div');
    panel.id = 'notifPanel';
    panel.className = 'notif-panel';
    panel.innerHTML = '<div class="notif-panel-header">' +
      '<span class="notif-panel-title">Notifications</span>' +
      '<div class="notif-panel-actions">' +
        '<button class="notif-mark-all" id="notifMarkAll">Mark all read</button>' +
        '<button class="notif-clear-all" id="notifClearAll">Clear</button>' +
      '</div>' +
    '</div>' +
    '<div class="notif-panel-list">' + itemsHTML + '</div>';

    var bellBtn = document.getElementById('navNotifBtn');
    bellBtn.parentElement.appendChild(panel);

    // Mark all read
    var markAllBtn = document.getElementById('notifMarkAll');
    if (markAllBtn) {
      markAllBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (typeof VisorUpNotifications !== 'undefined') {
          VisorUpNotifications.markAllRead();
          panel.querySelectorAll('.notif-item').forEach(function(el) { el.classList.add('notif-item-read'); });
        }
      });
    }

    // Clear all
    var clearBtn = document.getElementById('notifClearAll');
    if (clearBtn) {
      clearBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (typeof VisorUpNotifications !== 'undefined') {
          VisorUpNotifications.clear();
          panel.querySelector('.notif-panel-list').innerHTML = '<div class="notif-empty"><i class="fas fa-bell-slash"></i><p>No notifications yet</p></div>';
        }
      });
    }

    // Click on item — mark read and navigate
    panel.querySelectorAll('.notif-item').forEach(function(item) {
      item.addEventListener('click', function() {
        var id = item.dataset.notifId;
        var link = item.dataset.notifLink;
        if (typeof VisorUpNotifications !== 'undefined') VisorUpNotifications.markRead(id);
        item.classList.add('notif-item-read');
        if (link) {
          panel.remove();
          self.navigate(link);
        }
      });
    });
  }

  _notifTimeAgo(dateStr) {
    var now = Date.now();
    var then = new Date(dateStr).getTime();
    var diff = now - then;
    var mins = Math.floor(diff / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return mins + 'm ago';
    var hours = Math.floor(mins / 60);
    if (hours < 24) return hours + 'h ago';
    var days = Math.floor(hours / 24);
    if (days < 7) return days + 'd ago';
    return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  }

  // ── Shared Trip Page ────────────────────────────────────────

  async renderSharedTrip(slug) {
    this.setTitle('Shared Trip');
    this.pageContent.innerHTML = '<section class="page-section"><div class="container"><p style="color:var(--text-muted)">Loading shared trip...</p></div></section>' + this.renderFooter();

    try {
      var trip = await VisorUpTrips.getByShareSlug(slug);
      if (!trip) { this.pageContent.innerHTML = this.render404(); return; }

      var stats = trip.route_stats || {};
      this.setTitle(trip.name + ' — Shared Trip');
      this.pageContent.innerHTML = '' +
      '<section class="page-hero" style="background-image:url(public/images/heroes/routes.jpg)">' +
        '<div class="hero-overlay"></div>' +
        '<div class="page-hero-content">' +
          '<span style="font-size:11px;text-transform:uppercase;letter-spacing:2px;color:var(--accent);font-weight:700;display:block;margin-bottom:8px;">Shared Trip</span>' +
          '<h1 class="page-hero-title">' + trip.name + '</h1>' +
          '<p class="page-hero-sub">' + (stats.distance || '?') + ' miles · ' + (stats.waypoints || '?') + ' stops</p>' +
        '</div>' +
      '</section>' +
      '<section class="page-section">' +
        '<div class="container">' +
          (trip.description ? '<p class="detail-text" style="margin-bottom:24px;">' + trip.description + '</p>' : '') +
          '<div id="sharedTripMap" style="width:100%;height:500px;border-radius:12px;border:1px solid var(--border);"></div>' +
          '<div style="margin-top:16px;display:flex;gap:12px;">' +
            '<button class="hero-cta" id="sharedTripCopy" style="font-size:13px;"><i class="fas fa-pencil-ruler"></i> Open in Route Builder</button>' +
          '</div>' +
        '</div>' +
      '</section>' + this.renderFooter();

      var self = this;
      document.getElementById('sharedTripCopy').addEventListener('click', function() {
        sessionStorage.setItem('vu_shared_waypoints', JSON.stringify(trip.waypoints));
        self.navigate('/build-route');
      });
    } catch (err) {
      this.pageContent.innerHTML = this.render404();
    }
  }
}


// ── GA4 Event Tracking ──────────────────────────────────────────

const VisorUpAnalytics = {
  _isBot: null,
  _checkBot() {
    if (this._isBot !== null) return this._isBot;
    var ua = navigator.userAgent || '';
    // Detect common bots, crawlers, headless browsers
    this._isBot = /bot|crawl|spider|slurp|facebookexternalhit|Bytespider|PetalBot|SemrushBot|AhrefsBot|DotBot|MJ12bot|Barkrowler|headless|puppet|phantom|prerender|lighthouse|pingdom|uptimerobot|StatusCake|GTmetrix|wget|curl|python-requests|Go-http-client|Apache-HttpClient|Java\//i.test(ua)
      || navigator.webdriver === true;
    return this._isBot;
  },
  track(eventName, params) {
    if (this._checkBot()) return;
    if (typeof gtag === 'function') {
      gtag('event', eventName, params || {});
    }
  },

  trackPageView(page) {
    this.track('page_view', { page_path: page, page_title: document.title });
  },

  trackToolUsage(tool) {
    this.track('tool_used', { tool_name: tool });
  },

  trackGuideView(slug, category) {
    this.track('guide_viewed', { guide_slug: slug, guide_category: category });
  },

  trackAffiliateClick(url, productName, sourcePage) {
    this.track('affiliate_click', {
      affiliate_url: url,
      product_name: productName || '',
      source_page: sourcePage || window.location.pathname,
      affiliate_partner: 'sportsbikeshop'
    });
  },

  trackButtonClick(buttonName, context) {
    this.track('button_click', { button_name: buttonName, context: context || '' });
  },

  trackSignup() {
    this.track('sign_up', { method: 'email' });
  },

  trackCommunityPost() {
    this.track('community_post', { page: '/community' });
  }
};

// Intercept all affiliate clicks globally
document.addEventListener('click', function(e) {
  var link = e.target.closest('a[href*="sportsbikeshop.co.uk"]');
  if (link) {
    var productEl = link.querySelector('strong') || link.querySelector('.article-affiliate-name');
    var productName = productEl ? productEl.textContent.trim() : link.textContent.trim().substring(0, 60);
    VisorUpAnalytics.trackAffiliateClick(link.href, productName, window.location.pathname);
  }
});

// ── Initialise ──────────────────────────────────────────────────

const site = new VisorUpSite();
document.addEventListener('DOMContentLoaded', function() { site.init(); });
