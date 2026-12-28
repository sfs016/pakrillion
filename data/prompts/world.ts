import "server-only";
import { prompt } from "./build";

export const world = [
  prompt("phone-apps", "fun", "Name an app on a Pakistani's phone", {
    open: true,
    gems: [
      ["Pak Identity|pak id|pakid|nadra app|nadra", "Renews your CNIC from the sofa, provided it accepts your fingerprints on attempt 14."],
      ["Muslim Pro|qibla|qibla finder|azan app|islam 360|islam360", "Azan times, qibla and Quran: the only notifications nobody dares to mute."],
    ],
    traps: [
      ["Torch|flashlight|torch app", "National infrastructure."],
      ["Flappy Bird|angry birds|temple run|subway surfers", "2013 called. It wants its high score back."],
      ["Calculator that hides photos|calculator vault|vault|app lock|secret calculator", "We've said too much already."],
    ],
    chai: "WhatsApp|whats app|wa; Facebook|fb; Instagram|insta|ig; YouTube|yt; TikTok|tik tok; Snapchat|snap; Google Maps|maps",
    galli: "Foodpanda|food panda; Daraz; Easypaisa|easy paisa; JazzCash|jazz cash; Uber; Careem; Netflix; Spotify; Gmail|email|mail; Twitter|x; PUBG|pubg mobile; Chrome|google|browser; Messenger|facebook messenger; Camera|gallery|photos; Calculator; Google Pay|wallet|google wallet; inDrive|indrive|in drive; Truecaller|true caller; Telegram; Ludo Star|ludo king|ludo; ChatGPT|chat gpt; Zoom",
    hidden: "Yango; Bykea; OLX; PakWheels|pak wheels; Sadapay|sada pay; Nayapay|naya pay; HBL Mobile|hbl|meezan app|meezan bank|ubl digital|mcb live|alfa|bank alfalah|bank app; LinkedIn|linked in; Pinterest; Candy Crush; Clash of Clans|clash royale; Free Fire|call of duty|cod mobile; Shazam; Capcut|cap cut; Canva; Tapmad|tamasha|tamasha app|myco; Cricinfo|espncricinfo|cricbuzz; Google Drive|drive|google photos; Google Translate|translate; Skype|imo|viber; Microsoft Teams|teams|slack|google meet; My Zong|jazz world|simosa|my telenor|ufone app|onic; Zameen|zameen.com|graana; Reddit|quora|discord; Calendar|clock|alarm|weather|notes; Google Classroom|duolingo; Threads; Claude|gemini|copilot",
    summit: "Marham|oladoc|sehat kahani|dawaai; Zindigi; K-Electric App|ke live|k electric|ke; Rozee|rozee.pk; Bookme|bookme.pk|sastaticket; Citizen Portal|pakistan citizen portal; Punjab Police App; Tez Financial|tax asaan|fbr; PTCL Smart TV|shoq|ptv sports|ary zap|geo news|ary news|ptv flix|begin; Airbnb|booking.com|agoda; Signal; Tinder|muzz|muzmatch|bumble|dil mil; Shein|temu|aliexpress|amazon; Strava|fitbit|step counter; Inshot|vsco|lightroom|remini|picsart|kinemaster; Audible|kindle|rekhta; Adobe Scan|camscanner|cam scanner|pdf reader; 8 Ball Pool|carrom pool|chess|chess.com|subway surfer; Binance; Period Tracker|flo; VPN|turbo vpn|vpn app; SoundCloud|patari; Prime Video|amazon prime|disney plus|hbo; Shareit|share it|xender; Wise|payoneer|paypal; Krave Mart|kravemart|pandamart|airlift; Hotstar; Uber Eats|cheetay|cheezious app|kfc app; Fiverr|upwork; Compass|recorder|voice recorder|radio|fm radio; Roblox|minecraft|among us|efootball|fifa|real cricket|wcc2",
  }),
  prompt("elements", "world", "Name a chemical element", {
    pool: "endless",
    gems: [
      ["Gadolinium", "It turns magnetic when you cool it below about room temperature."],
      ["Promethium", "The one rare earth with no stable form, so almost none of it exists in Earth's crust."],
    ],
    traps: [
      ["Water|pani|h2o|air|fire|earth", "Aristotle gives you full marks. Class 9 Chemistry does not."],
      ["Element of surprise|surprise", "Nobody expected it, which is the point."],
      ["Vibranium|adamantium|unobtanium", "Wakanda's board exam has a different syllabus."],
    ],
    chai: "Oxygen|o2; Hydrogen; Gold|sona; Iron|loha; Carbon; Silver|chandi; Helium",
    galli: "Nitrogen; Copper|tamba; Sodium; Aluminium|aluminum; Zinc; Calcium; Chlorine; Lead; Magnesium; Potassium; Uranium; Mercury|para; Neon; Sulphur|sulfur; Lithium; Silicon; Phosphorus; Iodine; Titanium; Platinum; Nickel; Tin",
    hidden: "Argon; Fluorine; Bromine; Boron; Cobalt; Chromium; Manganese; Radium; Plutonium; Xenon; Krypton; Radon; Arsenic; Barium; Tungsten; Beryllium; Bismuth; Caesium|cesium; Cadmium; Palladium; Strontium; Polonium; Thorium; Vanadium; Selenium; Antimony; Gallium; Germanium",
    summit: "Scandium; Yttrium; Zirconium; Niobium; Molybdenum; Technetium; Ruthenium; Rhodium; Indium; Tellurium; Lanthanum; Cerium; Praseodymium; Neodymium; Samarium; Europium; Terbium; Dysprosium; Holmium; Erbium; Thulium; Ytterbium; Lutetium; Hafnium; Tantalum; Rhenium; Osmium; Iridium; Thallium; Astatine; Francium; Actinium; Protactinium; Neptunium; Americium; Curium; Berkelium; Californium; Einsteinium; Fermium; Mendelevium; Nobelium; Lawrencium; Rutherfordium; Dubnium; Seaborgium; Bohrium; Hassium; Meitnerium; Darmstadtium; Roentgenium; Copernicium; Nihonium; Flerovium; Moscovium; Livermorium; Tennessine; Oganesson; Rubidium",
  }),
  prompt("space", "world", "Name something found in space", {
    open: true,
    pool: "endless",
    gems: [
      ["Magnetar|magnetars", "A neutron star whose magnetic field is so strong it could wipe a bank card from halfway to the Moon."],
      ["Enceladus", "Saturn's icy moon shoots geysers of its hidden ocean straight into space."],
    ],
    traps: [
      ["Space bar|spacebar|keyboard", "Technically found in every space."],
      ["Roti|gol roti|the perfect roti", "Round, distant, unattainable."],
      ["Karachi parking spot|parking space|parking|parking spot", "Theorised to exist. Never observed."],
    ],
    chai: "Stars|star|sitaray; Moon|chand; Sun|suraj; Planets|planet; Mars; Earth; Astronaut|astronauts; Black Hole|black holes",
    galli: "Saturn; Jupiter; Venus; Mercury; Neptune; Uranus; Pluto; Galaxy|galaxies|milky way; Asteroid|asteroids; Comet|comets; Meteor|meteors|meteorite|meteoroid; Rocket|rockets|spaceship|spacecraft; Satellite|satellites; Alien|aliens; International Space Station|iss|space station; Dust|cosmic dust|space dust; Gas|gases|hydrogen|helium",
    hidden: "Nebula|nebulae; Supernova|supernovas; Space Debris|space junk|debris|trash; Hubble Telescope|hubble|james webb telescope|james webb|telescope; Constellation|constellations|orion|big dipper|ursa major; Andromeda; Titan; Europa; Dark Matter|dark energy; Neutron Star|pulsar|neutron stars; Radiation|light|cosmic rays|solar wind|solar flare; Red Giant|white dwarf|red dwarf; Asteroid Belt|kuiper belt|oort cloud; Voyager|voyager 1|voyager 2|space probe|probe; Wormhole|worm hole; Rings|saturn's rings; Ice|water|rocks|rock; Ganymede|io|callisto; Halley's Comet|halleys comet; Moons|exoplanet|exoplanets; Vacuum|nothing|darkness|silence",
    summit: "Quasar|quasars; Ceres|eris|makemake|haumea; Sedna; Triton|charon; Phobos|deimos; Betelgeuse; Sirius; Polaris|pole star|north star; Proxima Centauri|alpha centauri; Sagittarius A*|sagittarius a|sagittarius a star; Sombrero Galaxy|triangulum|magellanic cloud|large magellanic cloud; Pleiades|star cluster|globular cluster; Tesla Roadster|elon's car|elon musk's car|tesla; Starlink|gps satellite|badr-1|badr 1|paksat; Neutrinos|neutrino|photon|photons|plasma; Brown Dwarf; Event Horizon|singularity|accretion disk; Oumuamua; Olympus Mons|great red spot; Mimas|miranda|rhea|dione|iapetus|tethys|titania|oberon; Lagrange Point; Cosmic Microwave Background|cmb|gravitational waves; Vega|rigel|aldebaran|antares|arcturus; Gold|diamond|diamonds|iron; Tiangong|chinese space station; Trojan Asteroids|bennu|vesta|apophis|pallas; Crab Nebula|horsehead nebula|orion nebula|pillars of creation",
  }),
  prompt("car-brands", "world", "Name a car brand", {
    pool: "endless",
    gems: [
      ["Adam Motors|adam revo|adam|revo", "Karachi's Adam Revo of 2005 was billed as Pakistan's first locally designed car. Few were ever built."],
      ["Pagani", "Founded by an Argentine who once swept floors at Lamborghini before building supercars of his own."],
    ],
    traps: [
      ["Mehran|corolla|civic|cultus|alto|vitz|land cruiser|prado|city|mira", "That's a model. Or, for the Mehran, a member of the family."],
      ["Chingchi|qingqi|chingqi|rickshaw|sazgar", "Seats two. Carries eleven."],
      ["Hot Wheels|hotwheels|matchbox", "The only one with no withholding tax."],
    ],
    chai: "Toyota; Honda; Suzuki; BMW; Mercedes|mercedes benz|mercedes-benz|merc; Audi; Kia; Hyundai",
    galli: "Ferrari; Lamborghini|lambo; Tesla; Ford; Porsche; Nissan; Rolls Royce|rolls-royce; Bugatti; Changan; MG|mg motors|morris garages; Range Rover|land rover; Bentley; Volkswagen|vw; Jaguar; Mazda; Lexus; Chevrolet|chevy; Daihatsu; Jeep; Haval; Mitsubishi; Volvo",
    hidden: "Proton; Peugeot; Subaru; Fiat; Renault; Maserati; Aston Martin; McLaren; Dodge; Cadillac; Isuzu; BYD; Chery; Skoda; Seat; Mini|mini cooper; Prince|prince dfsk|dfsk; United|united bravo; GMC; Alfa Romeo; Infiniti; Acura; Citroen; Opel; Tata; Mahindra; FAW; Daewoo; Deepal; Jaecoo|omoda; Rivian; Polestar",
    summit: "Koenigsegg; Lancia; Saab; Lada; Hino; Lincoln; Buick; Chrysler; Pontiac; Hummer; Lotus; Dacia; Geely; BAIC; GWM|great wall|great wall motors|tank|ora; Zeekr|nio|xpeng|xiaomi|li auto; Smart; Genesis; SsangYong; Maybach; Cupra; Vauxhall; Austin; Morris; Triumph; DeLorean; Datsun; Lucid; Oldsmobile; Plymouth; Studebaker; Packard; Rover; Hillman; Morgan; TVR; Caterham; Rimac; Hennessey; Alpine; DS|ds automobiles; Maruti|maruti suzuki; Hindustan|hindustan motors|ambassador; Perodua; Trabant; Wuling; JAC; Dongfeng; Honri; Seres; Vinfast; Ram; Fisker; Scion; Zotye|zotye z100; Bestune; Avatr; Holden",
  }),
  prompt("birds", "world", "Name a bird", {
    pool: "endless",
    gems: [
      ["Houbara Bustard|houbara|talor|tiloor|bustard", "The shy desert bird that has shaped Pakistani diplomacy every winter for decades."],
      ["Hoopoe|hudhud|hud hud", "Hazrat Sulaiman's messenger in the Quran wears its own crown."],
    ],
    traps: [
      ["PIA|plane|aeroplane|airplane|jf-17|shaheen airline", "Has wings, sometimes flies."],
      ["Chicken Tikka|chicken karahi|kfc|zinger", "A bird of great achievements, in a sense."],
      ["Batman|bat|chamgadar", "Mammal. Billionaire. Not a bird."],
    ],
    chai: "Sparrow|chirya; Crow|kawwa|kauwa; Parrot|tota; Pigeon|kabootar; Eagle|uqaab|cheel; Chicken|murgi|hen; Peacock|mor; Duck|batakh",
    galli: "Owl|ullu; Falcon|shaheen|baaz; Ostrich|shutar murgh; Penguin; Swan|hans; Flamingo; Hawk; Dove|fakhta; Turkey; Nightingale|bulbul; Goose|geese; Vulture|gidh; Seagull|gull; Woodpecker; Kingfisher; Hummingbird; Robin; Koel|cuckoo|koyal; Rooster|murgha; Pelican; Canary; Myna|mynah|maina",
    hidden: "Quail|batair|bater; Partridge|teetar|titar; Chukar|chakor|chukar partridge; Stork; Crane|koonj; Heron; Kite; Raven; Toucan; Emu; Kiwi; Albatross; Macaw; Cockatoo; Budgerigar|budgie|australian parrot|love bird|lovebird; Finch; Swallow|ababeel; Magpie; Pheasant; Egret|bagla; Starling; Condor; Puffin; Cardinal; Blue Jay|jay; Osprey; Drongo; Hornbill; Ibis; Lark; Buzzard; Harrier; Cockatiel; Guinea Fowl",
    summit: "Monal|himalayan monal; Tragopan|western tragopan; Snowcock|himalayan snowcock|ram chakor; Lammergeier|bearded vulture; Sandgrouse; Bee-eater|bee eater; Roller|indian roller|neelkanth; Babbler; Lapwing|tateeri|titahri|teetari; Prinia; Wagtail; Kestrel; Sparrowhawk; Goshawk; Peregrine|peregrine falcon; Merlin; Avocet; Sandpiper; Curlew; Coot; Moorhen; Cormorant; Grebe; Teal; Mallard; Pintail; Pochard; Shoveler; Wigeon; Spoonbill; Bittern; Cassowary; Rhea; Lyrebird; Kookaburra; Kakapo; Quetzal; Hoatzin; Shoebill; Secretary Bird; Marabou; Oriole; Warbler; Wren; Thrush; Blackbird; Bunting; Sunbird; Weaver|baya|weaver bird; Shrike; Nuthatch; Treecreeper; Dipper; Redstart; Tern; Skua; Gannet; Booby; Frigatebird; Petrel; Loon; Dodo; Grouse; Ptarmigan; Nightjar; Swift; Barbet; Rosella; Chough; Jackdaw; Rook; Tit; Goldfinch",
  }),
  prompt("currencies", "world", "Name a currency, past or present", {
    pool: "endless",
    gems: [
      ["Ngultrum", "Bhutan's currency sits at par with the Indian rupee and is much more fun to say."],
      ["Cowrie|cowrie shells|cowry|kauri|kauri shells", "Shells were money across the subcontinent for centuries. 'Phooti kauri' was the broken one."],
    ],
    traps: [
      ["Committee|bc|committee ka number", "Backed entirely by the reputation of one aunty."],
      ["Toffee|toffees|candy|chutta nahi hai", "Legal tender at every general store out of change."],
      ["Duas|dua|exposure|likes", "Accepted by relatives, not by K-Electric."],
    ],
    chai: "Rupee|rupees|pkr|pakistani rupee|indian rupee; Dollar|us dollar|usd|dollars; Pound|gbp|pound sterling|pounds; Euro; Riyal|saudi riyal|sar|rial; Dirham|aed|dirhams",
    galli: "Yen; Yuan|rmb|renminbi; Dinar|kuwaiti dinar; Taka; Lira; Afghani; Canadian Dollar|cad; Australian Dollar|aud; Bitcoin|btc; Won; Peso; Ringgit; Franc|swiss franc; Ruble|rouble; Omani Rial|iranian rial|qatari riyal",
    hidden: "Rand; Baht; Rupiah; Dong; Krona|krone; Shilling; Toman; Real; Ethereum|dogecoin|crypto|cryptocurrency|usdt; Rufiyaa; Singapore Dollar|new zealand dollar|hong kong dollar; Zloty; Forint; Naira; Shekel; Anna|annas|aana; Paisa|paise; Cent|penny|pence; Kyat; Cedi; Birr; Drachma; Mark|deutsche mark; Guilder; Egyptian Pound; Sri Lankan Rupee|nepalese rupee",
    summit: "Tenge; Som|sum; Manat; Somoni; Kip; Riel; Tugrik|togrog; Kwacha; Kwanza; Metical; Pula; Loti; Lilangeni; Ariary; Dalasi; Leone; Ouguiya; Nakfa; Dram; Lari; Hryvnia; Leu; Lev; Koruna; Denar; Lek; Kuna; Serbian Dinar; Quetzal; Lempira; Cordoba; Colon; Balboa; Bolivar; Sol; Boliviano; Guarani; Gourde; Pataca; Kina; Vatu; Paanga|pa'anga; Tala; Escudo; Peseta; Punt; Schilling; Florin; Ducat; Denarius; Doubloon; Groat; Farthing; Guinea; Mohur|gold mohur; Ashrafi; Dam; Tanka; Markka; Dobra; Pie|pai; Thaler; Rai Stones|rai",
  }),
  prompt("football-clubs", "world", "Name a football club", {
    pool: "endless",
    gems: [
      ["Khan Research Laboratories|krl|krl fc", "Yes, that KRL. The lab's team is a multiple-time Pakistan Premier League champion."],
      ["Young Boys|bsc young boys", "Bern's oldest punchline is also a serial Swiss champion."],
    ],
    traps: [
      ["Club Sandwich|night club|book club", "Three layers at the back, solid."],
      ["Lyari United Under-9s|my school team|my mohalla team|mohalla fc", "Would beat Manchester United this season."],
      ["Pakistan|brazil|argentina|portugal|germany", "That's a whole country, bhai."],
    ],
    chai: "Manchester United|man united|man u|man utd|manu; Real Madrid|madrid; Barcelona|barca|fc barcelona; Liverpool; Chelsea; Arsenal; Manchester City|man city|city; PSG|paris saint germain|paris saint-germain",
    galli: "Bayern Munich|bayern; Juventus|juve; Tottenham|spurs|tottenham hotspur; AC Milan|milan; Inter Milan|inter|internazionale; Borussia Dortmund|dortmund|bvb; Al Nassr|al-nassr|alnassr; Inter Miami; Atletico Madrid|atletico; Leicester City|leicester; Everton; Newcastle|newcastle united; Ajax; Al Hilal|al-hilal; Napoli; Roma|as roma; West Ham|west ham united; Aston Villa",
    hidden: "Porto|fc porto; Benfica; Sporting|sporting lisbon|sporting cp; Leeds|leeds united; Wolves|wolverhampton|wolverhampton wanderers; Crystal Palace; Brighton; Fulham; Southampton; Celtic; Rangers; Galatasaray; Fenerbahce; Besiktas; Sevilla; Valencia; Villarreal; Monaco|as monaco; Marseille; Lyon; Lazio; Atalanta; Fiorentina; Bayer Leverkusen|leverkusen; RB Leipzig|leipzig; LA Galaxy|galaxy; Al Ittihad|al-ittihad; Al Ahly; Santos; Boca Juniors|boca; River Plate; Nottingham Forest|forest; Burnley; Brentford; Bournemouth; PSV|psv eindhoven; Feyenoord",
    summit: "Flamengo; Palmeiras; Corinthians; Sao Paulo; Fluminense; Wrexham; Sunderland; Blackburn|blackburn rovers; Bolton; Portsmouth; Derby County|derby; Millwall; Norwich; Watford; Hull City|hull; Stoke|stoke city; Swansea; Cardiff; Middlesbrough; Sheffield United|sheffield wednesday; Queens Park Rangers|qpr; Birmingham City|birmingham; Real Sociedad; Athletic Bilbao|athletic club; Real Betis|betis; Girona; Espanyol; Getafe; Celta Vigo; Osasuna; Schalke|schalke 04; Hamburg|hsv; Werder Bremen; Wolfsburg; Eintracht Frankfurt|frankfurt; Stuttgart; Union Berlin|hertha berlin; Torino; Bologna; Parma; Genoa|sampdoria; Udinese; Como; Lille; Nice; Lens; Rennes; Anderlecht; Club Brugge; Shakhtar Donetsk|shakhtar; Dynamo Kyiv; Red Star Belgrade|red star; Dinamo Zagreb; Olympiacos; Panathinaikos; Basel; Red Bull Salzburg|salzburg; Zenit; Spartak Moscow|cska moscow; Trabzonspor; Al Ain; Al Sadd; Esteghlal|persepolis; Mohun Bagan|east bengal; Mohammedan|mohammedan sc; WAPDA|wapda fc; Karachi Port Trust|kpt; Pakistan Army|army fc; Afghan FC|afghan chaman|afghan club; Bodo/Glimt|bodo glimt; Seattle Sounders; LAFC; New York City FC|nycfc; Orlando City|atlanta united; Kaizer Chiefs|orlando pirates; Zamalek; Urawa Red Diamonds|kashima antlers; Penarol|nacional; Forest Green Rovers; Bohemian|bohemians|shamrock rovers",
  }),
  prompt("flowers", "world", "Name a flower", {
    pool: "endless",
    gems: [
      ["Raat ki Rani|night blooming jasmine|raat ki raani|night-blooming jasmine|night jasmine", "The 'queen of the night' is invisible all day, then perfumes the entire gali after dark."],
      ["Gul-e-Dawoodi|chrysanthemum|gul e dawoodi|guldaudi|guldawoodi", "Lahore and Islamabad hold whole winter shows for this one flower."],
    ],
    traps: [
      ["Phool Gobi|cauliflower|gobi|broccoli", "It says phool right there. Accepted with a sigh."],
      ["Flour|atta|aata|maida", "Spelling: zero. Paratha: ten."],
      ["April Fool|fool|bewaqoof", "Phool, fool, close enough."],
    ],
    chai: "Rose|gulab|roses; Jasmine|chambeli|chameli; Sunflower|suraj mukhi|surajmukhi; Tulip|tulips; Lily|lilies; Daisy|daisies; Marigold|genda|gainda",
    galli: "Lotus|kanwal|kamal; Orchid|orchids; Lavender; Motia|arabian jasmine|mogra; Cherry Blossom|sakura; Daffodil|nargis|narcissus|daffodils; Hibiscus|gurhal|gudhal; Bougainvillea|bougainvilla; Dandelion; Poppy|poppies; Carnation; Iris; Violet; Magnolia; Peony; Hydrangea; Petunia; Tuberose|rajnigandha",
    hidden: "Dahlia; Pansy; Gladiolus|gladioli; Geranium; Begonia; Snapdragon; Zinnia; Lilac; Hyacinth; Buttercup; Bluebell; Wisteria; Anemone; Forget-me-not|forget me not; Foxglove; Azalea; Rhododendron; Baby's Breath|babys breath|gypsophila; Gardenia; Camellia; Honeysuckle; Water Lily; Champa|frangipani|plumeria; Primrose; Aster; Gerbera; Crocus|saffron|zafran; Freesia; Heather; Mustard Flower|sarson; Cosmos; Morning Glory; Periwinkle|sada bahar",
    summit: "Amaltas|golden shower|laburnum; Gul Mohar|gulmohar|flamboyant; Kachnar|bauhinia|orchid tree; Harsingar|parijat|night-flowering jasmine|har singhar; Dhak|palash|flame of the forest; Lantana; Oleander|kaner; Ixora; Nasturtium; Verbena; Phlox; Salvia; Larkspur|delphinium; Lupin; Edelweiss; Amaryllis; Bird of Paradise; Ranunculus; Calendula; Hollyhock; Sweet Pea; Sweet William; Cornflower; Protea; Anthurium; Poinsettia; Clematis; Columbine|aquilegia; Hellebore; Snowdrop; Thistle; Yarrow; Echinacea|coneflower; Alyssum; Lobelia; Impatiens|balsam|gul mehndi; Portulaca|gul e dopehri|moss rose|gul dopehri; Cyclamen; Fuchsia; Lisianthus; Statice; Allium; Rafflesia|corpse flower|titan arum; Trillium; Celosia|cockscomb; Bottlebrush; Jacaranda; Mimosa|acacia|keekar; Passion Flower|passionflower; Canna; Heliconia; Gentian; Blue Poppy|himalayan blue poppy; Queen of the Night|night blooming cereus; Crown Imperial|fritillaria; Water Hyacinth; Gazania; Coreopsis; Black-eyed Susan|rudbeckia; Mallow; Tansy; Goldenrod",
  }),
  prompt("wild-animals", "world", "Name a wild animal found in Pakistan", {
    pool: "endless",
    gems: [
      ["Woolly Flying Squirrel|flying squirrel|giant flying squirrel", "Presumed extinct for some 70 years, then rediscovered near Gilgit in the 1990s."],
      ["Indus River Dolphin|blind dolphin|indus dolphin|andhi dolphin|bulhan|dolphin", "Nearly blind, it navigates the Indus by sound and swims on its side."],
    ],
    traps: [
      ["Lahori driver|minibus driver|bus driver|w11 driver|w-11", "Apex predator. No natural enemies, no indicators."],
      ["Baraati|my cousins|my students|class 7|kids", "Travels in herds. Attracted by the smell of qorma."],
      ["Lion|babbar sher|sher", "Not wild here. Sadly, sometimes in a Land Cruiser."],
    ],
    chai: "Markhor; Snow Leopard|barfani cheetah|snow leopards; Monkey|bandar|macaque|rhesus macaque; Snake|saanp|cobra|kobra; Leopard|cheeta|tendua|common leopard|cheetah; Bear|brown bear|black bear|reech|himalayan brown bear; Wolf|bheria|indian wolf",
    galli: "Fox|lomri|red fox; Jackal|geedar|gidar; Crocodile|magarmach|mugger crocodile|marsh crocodile; Deer|hiran|chital|spotted deer; Wild Boar|boar|suar|pig; Ibex|himalayan ibex|sindh ibex; Hyena|striped hyena|lakkar bagga; Eagle|shaheen|falcon; Porcupine|seh; Mongoose|nevla|newla; Rabbit|hare|khargosh; Camel|oont; Lizard|monitor lizard|goh; Yak; Turtle|kachwa|green turtle|tortoise; Scorpion|bichoo|bichu; Squirrel|gulehri; Hedgehog",
    hidden: "Marmot|golden marmot; Pangolin|indian pangolin; Marco Polo Sheep|marco polo; Urial|punjab urial|ladakh urial; Chinkara|indian gazelle; Blackbuck|kala hiran; Nilgai|neelgai|blue bull; Blue Sheep|bharal; Lynx; Otter|smooth coated otter|udbilao; Caracal; Jungle Cat|jungli billi; Fishing Cat; Langur|gray langur|grey langur; Houbara Bustard|houbara; Vulture|gidh; Hog Deer|para; Python|indian python; Viper|saw scaled viper|russell's viper|russells viper; Krait|sangchoor; Bat|chamgadar|fruit bat; Civet|small indian civet|palm civet; Goral|grey goral; Owl|ullu; Peacock|mor; Chukar|chakor; Whale|blue whale|humpback whale; Shark|whale shark",
    summit: "Musk Deer|kashmir musk deer; Ratel|honey badger; Sand Cat; Pallas's Cat|pallas cat|manul; Leopard Cat; Balochistan Black Bear|baluchistan bear; Yellow-throated Marten|marten|stone marten; Weasel|ermine|stoat; Himalayan Lynx; Himalayan Monal|monal; Western Tragopan|tragopan; Gharial; Desert Fox|sand fox|bengal fox|corsac fox; Barking Deer|muntjac; Hangul|kashmir stag; Pika; Jerboa; Gerbil; Vole|shrew; Kiang|tibetan wild ass|wild ass|onager; Dhole; Spiny-tailed Lizard|sanda|spiny tailed lizard|uromastyx; Chameleon; Gecko; Finless Porpoise|porpoise; Olive Ridley|olive ridley turtle|leatherback; Wildcat|asiatic wildcat|african wildcat; Lammergeier|bearded vulture; Flamingo; Manta Ray|stingray; Snow Partridge|snowcock; Desert Monitor; Bee Eater|hoopoe; Mouse Hare|palm squirrel; Swamp Deer|barasingha; Sambar",
  }),
  prompt("colours", "world", "Name a colour", {
    pool: "endless",
    gems: [
      ["Ferozi|feroza|firozi", "Named for feroza, turquoise: the shade of Multan's tiles and every aunty's favourite lawn suit."],
      ["Gulnar|gul-e-anar|gul e anar|gulanari|anari", "The red of a pomegranate blossom, and yes, your darzi knows exactly which one."],
    ],
    traps: [
      ["Skin|skin color|skin colour|nude", "Whose skin, Dollar Pencils? Whose?"],
      ["Gora|fair|gora rang|wheatish", "The rishta aunty has entered the chat."],
      ["Transparent|invisible|colourless|clear", "Bold strategy. We can see right through it."],
    ],
    chai: "Red|laal; Blue|neela; Green|sabz|hara; Yellow|peela|zard; Black|kala|siyah; White|safed|sufaid; Pink|gulabi",
    galli: "Orange|narangi; Purple|jamni|jamuni; Brown|bhoora|bhura; Grey|gray|surmai; Gold|golden|sunehra; Silver; Maroon; Navy Blue|navy; Sky Blue|asmani; Turquoise; Beige; Cream; Violet; Lavender; Magenta; Indigo; Peach|aaroo; Off White|off-white; Olive|mehndi|mehndi green; Teal; Tea Pink",
    hidden: "Mustard|sarson; Burgundy; Cyan; Aqua; Mauve; Lilac; Coral; Salmon; Crimson; Scarlet; Khaki; Mint; Lime|parrot green|lime green; Emerald; Rust; Copper; Bronze; Charcoal; Ivory; Tan; Fuchsia|shocking pink|hot pink; Rose Gold; Plum; Royal Blue; Baby Pink; Chocolate; Camel; Bottle Green; Aubergine|baingani; Amber; Ruby; Caramel; Zinc|zink; Sea Green; Rani Pink|rani",
    summit: "Chartreuse; Vermilion; Cerulean; Ochre; Umber|burnt umber; Sienna|burnt sienna; Ultramarine; Cobalt; Azure|lajward|lajwardi|lapis; Periwinkle; Taupe; Puce; Ecru; Sepia; Saffron|zafrani|kesari; Vanilla; Champagne; Mahogany; Sangria; Cerise; Cinnabar; Carmine; Alabaster; Sapphire; Jade; Pistachio|pistai|pista green; Angoori; Badami; Malai; Dhani; Kaasni|kasni; Unnabi|unabi; Aatishi Gulabi|aatishi|atishi; Kathai|katthai; Slate; Gunmetal; Pewter; Viridian; Heliotrope; Wisteria; Tangerine; Apricot; Bisque; Fawn; Buff; Oxblood; Claret; Prussian Blue; Tyrian Purple; Celadon; Verdigris; Eggshell; Vantablack; Wine; Ash|ash white|ash grey; Henna; Moss|moss green; Sage; Mulberry|shahtooti; Firebrick; Gamboge; Smalt; Fallow",
  }),
];
