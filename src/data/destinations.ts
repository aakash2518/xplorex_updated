import { DESTINATION_ITINERARIES, getItinerary } from "./itineraries";

export type Trip = {
  title: string;
  duration: string;
  price: string;
  description: string;
  img?: string;
  category?: string; // Group, Private, Honeymoon, Adventure, etc.
  type?: string; // Regular, Luxury, Budget
};

export type ItineraryDay = {
  day: number;
  title: string;
  desc: string;
};

export type Destination = {
  slug: string;
  name: string;
  tagline: string;
  trips: number;
  from: string;
  img: string;
  intro: string[];
  highlights?: { heading: string; items: string[] }[];
  itinerary?: ItineraryDay[];
  packages: Trip[];
  region: string; // India, International
  tags?: string[];
  featured?: boolean;
  visaInfo?: string;
  flag?: string;
  visaStatus?: string;
  bestTime?: string;
  currency?: string;
};

export const destinations: Destination[] = [
  // International Destinations
  {
    slug: "bali",
    name: "Bali",
    tagline: "Island of Enchantment",
    trips: 4,
    from: "₹28,000",
    img: "/assets/dest-bali.jpg",
    region: "International",
    featured: true,
    visaInfo: "Visa on Arrival available for Indians",
    bestTime: "April to October",
    currency: "Indonesian Rupiah",
    intro: [
      "Escape to the Island of the Gods with our exclusive Bali Tour Packages.",
      "Experience a perfect blend of rich culture, stunning natural landscapes, and vibrant nightlife. From the spiritual tranquility of Ubud's terraced rice paddies to the bustling shores of Seminyak and Kuta, Bali offers an unforgettable retreat.",
      "Indulge in traditional Balinese spa treatments, explore ancient oceanfront temples like Uluwatu, and savor world-class dining as you discover why this Indonesian paradise is a favorite for travelers worldwide."
    ],
    tags: ["Southeast Asia"],
    visaStatus: "Visa on Arrival",
    flag: "🇮🇩",
    packages: [
      { title: "Best of Bali Group Tour", duration: "9 Days", price: "₹65,000", description: "Ubud, Gili Islands, Nusa Penida and Kuta adventure.", category: "Group", type: "Regular" },
      { title: "7 Days Amazing Bali: Culture & Nusa Penida", duration: "7 Days", price: "₹42,000", description: "Kintamani Volcano, Bali Swing, Gates of Heaven, and Nusa Penida.", category: "Group", type: "Regular" },
      { title: "Exciting Bali 5 Days with Jungle Swing", duration: "5 Days", price: "₹28,000", description: "Tanjung Benoa water sports, Uluwatu sunset & Kecak Fire Dance.", category: "Honeymoon", type: "Budget" },
      { title: "Romantic Bali Private Pool Villa Escape", duration: "6 Days", price: "₹52,000", description: "Private villa with pool, couple spa, candlelit dinner & sunset cruise.", category: "Honeymoon", type: "Luxury" },
    ],
  },
  {
    slug: "dubai",
    name: "Dubai",
    tagline: "City of Superlatives",
    trips: 5,
    from: "₹38,000",
    img: "/assets/dest-dubai.jpg",
    region: "International",
    featured: true,
    intro: [
      "Experience luxury shopping, futuristic architecture, and thrilling desert safaris.",
      "Dubai is a city of superlatives where you can stand atop the Burj Khalifa, the world's tallest building, and shop in mega-malls that feature indoor ski slopes and massive aquariums.",
      "Beyond the glitz and glamour, immerse yourself in the rich Arabian culture by exploring the traditional gold and spice souks, or embark on a mesmerizing desert safari complete with dune bashing and starlit dinners."
    ],
    tags: ["Middle East"],
    visaStatus: "E-Visa",
    flag: "🇦🇪",
    packages: [
      { title: "Dubai Luxury Experience", duration: "6 Days", price: "₹1,10,000", description: "Premium 5-star Dubai tour with Burj Khalifa and luxury desert safari.", category: "Luxury", type: "Premium" },
      { title: "Dazzling Dubai Tour With Desert Safari", duration: "5 Days", price: "₹38,000", description: "Marina Dhow Cruise, Dubai City Tour, Burj Khalifa & Evening Desert Safari.", category: "Group", type: "Regular" },
      { title: "Dubai Trip with Abu Dhabi & Ferrari World", duration: "7 Days", price: "₹62,000", description: "Museum of the Future, Miracle Garden, Abu Dhabi Grand Mosque & Ferrari World.", category: "Family", type: "Regular" },
      { title: "Best of Dubai Budget Explorer", duration: "5 Days", price: "₹32,000", description: "City tour, desert safari, Gold Souk shopping & Marina cruise.", category: "Group", type: "Budget" },
      { title: "Dubai Honeymoon Special with Limousine Ride", duration: "6 Days", price: "₹75,000", description: "Luxury stretch limo city ride, private yacht cruise & VIP desert camp.", category: "Honeymoon", type: "Luxury" },
    ],
  },
  {
    slug: "thailand",
    name: "Thailand",
    tagline: "Love and Adventure Unite in",
    trips: 4,
    from: "₹32,000",
    img: "/assets/dest-thailand.jpg",
    region: "International",
    featured: true,
    intro: [
      "Endless white sand beaches, golden temples, and vibrant street life await you.",
      "From the bustling, energetic streets of Bangkok to the serene, crystal-clear waters of Phuket and Krabi, Thailand is a destination that promises both adventure and relaxation.",
      "Relish the world-renowned Thai cuisine, explore ancient ruins and ornate Buddhist temples, and experience the warm hospitality that earns Thailand its nickname as the 'Land of Smiles'."
    ],
    tags: ["Southeast Asia"],
    visaStatus: "Visa-Free",
    flag: "🇹🇭",
    packages: [
      { title: "Phuket & Krabi Beach Escape", duration: "6 Days", price: "₹32,000", description: "Krabi 4 Island tour, Phuket, Phi Phi Islands & James Bond Island.", category: "Group", type: "Budget" },
      { title: "Exclusive Bangkok & Pattaya Tour", duration: "5 Days", price: "₹28,000", description: "Coral Island speedboat, Alcazar Cabaret, Golden Buddha & Safari World.", category: "Group", type: "Regular" },
      { title: "Fantastic 10 Days Grand Thailand Tour", duration: "10 Days", price: "₹65,000", description: "Phuket, Krabi, Pattaya, and Bangkok complete combo adventure.", category: "Group", type: "Premium" },
      { title: "Romantic Phuket & Koh Samui Honeymoon", duration: "7 Days", price: "₹58,000", description: "Luxury sea-view resort, island hopping & private sunset cruise.", category: "Honeymoon", type: "Luxury" },
    ],
  },
  {
    slug: "vietnam",
    name: "Vietnam",
    tagline: "Timeless Charm",
    trips: 3,
    from: "₹45,000",
    img: "/assets/dest-vietnam.jpg",
    region: "International",
    featured: true,
    intro: [
      "Discover the natural beauty, rich history, and exquisite culinary heritage of Vietnam.",
      "Cruise through the emerald waters and towering limestone pillars of Halong Bay, or wander the lantern-lit streets of ancient Hoi An.",
      "Vietnam offers a captivating journey through time, blending its tumultuous history with breathtaking landscapes, bustling city streets in Ho Chi Minh, and the tranquil charm of the Mekong Delta."
    ],
    tags: ["Southeast Asia"],
    visaStatus: "E-Visa",
    flag: "🇻🇳",
    packages: [
      { title: "Vietnam Highlights: Hanoi, Da Nang & Saigon", duration: "7 Days", price: "₹45,000", description: "Halong Bay luxury cruise, Ba Na Hills Golden Hands Bridge & Cu Chi Tunnels.", category: "Group", type: "Regular" },
      { title: "5 Days Vietnam: Hanoi's Charm & Da Nang's Shores", duration: "5 Days", price: "₹36,000", description: "Old Quarter cyclo tour, Halong Bay day cruise & Ba Na Hills.", category: "Group", type: "Budget" },
      { title: "8 Nights 9 Days Grand Vietnam with Phu Quoc Island", duration: "9 Days", price: "₹68,000", description: "Hanoi, Da Nang, tropical beaches of Phu Quoc Island & Ho Chi Minh City.", category: "Group", type: "Premium" },
    ],
  },
  {
    slug: "georgia",
    name: "Georgia",
    tagline: "Ancient Paths, Modern Wonders",
    trips: 3,
    from: "₹55,000",
    img: "/assets/dest-georgia.jpg",
    region: "International",
    featured: true,
    visaInfo: "E-visa available for Indians",
    bestTime: "May to October",
    currency: "Georgian Lari",
    intro: [
      "Explore the crossroads of Europe and Asia, where ancient paths meet modern wonders.",
      "Nestled in the Caucasus Mountains, Georgia boasts a rich heritage, ancient monasteries perched on dramatic cliffs, and a uniquely welcoming culture.",
      "Wander through the cobblestone streets of Tbilisi, taste some of the world's oldest and finest wines in the Kakheti region, and hike the stunning landscapes of Kazbegi for an adventure like no other."
    ],
    tags: ["Central Asia"],
    visaStatus: "E-Visa",
    flag: "🇬🇪",
    packages: [
      { title: "Tbilisi & Beyond: 6 Days Georgia Tour", duration: "6 Days", price: "₹55,000", description: "Tbilisi Old Town, Mtskheta UNESCO, Kazbegi Gergeti Trinity Church & Kakheti wine.", category: "Group", type: "Regular" },
      { title: "Best of Tbilisi & Batumi Black Sea Coast", duration: "7 Days", price: "₹65,000", description: "Tbilisi, Kazbegi, Batumi seaside promenade, Prometheus Cave & Martvili Canyon.", category: "Group", type: "Regular" },
      { title: "8 Days Georgia: Tbilisi, Kazbegi & Telavi Wine Tour", duration: "8 Days", price: "₹74,000", description: "Uplistsikhe rock-hewn town, Gori, and Kakheti royal wine estates.", category: "Group", type: "Premium" },
    ],
  },
  {
    slug: "sri-lanka",
    name: "Sri Lanka",
    tagline: "Isle of Serenity & Splendor",
    trips: 4,
    from: "₹35,000",
    img: "/assets/dest-srilanka.jpg",
    region: "International",
    featured: true,
    intro: [
      "Tropical beaches, ancient ruins, and rolling tea plantations await in this island paradise.",
      "Sri Lanka is a tear-drop shaped island boasting incredible biodiversity, from elephants roaming in Minneriya National Park to the elusive leopards of Yala.",
      "Climb the iconic Sigiriya Rock Fortress, relax on the golden shores of Mirissa, and take one of the most scenic train rides in the world through the misty hills of Ella."
    ],
    tags: ["Asia-Pacific"],
    visaStatus: "E-Visa",
    flag: "🇱🇰",
    packages: [
      { title: "Classic Sri Lanka Island Tour", duration: "8 Days", price: "₹35,000", description: "Colombo, Pinnawala elephants, Kandy Temple of Tooth, Nuwara Eliya tea & Bentota.", category: "Group", type: "Regular" },
      { title: "Romantic Sri Lanka Honeymoon Special", duration: "6 Days", price: "₹38,000", description: "Scenic hill train to Ella, Little Adam's Peak, Galle Fort & beach resort.", category: "Honeymoon", type: "Regular" },
      { title: "Sri Lanka Wildlife & Beach Safari", duration: "7 Days", price: "₹44,000", description: "Yala leopard safari, Mirissa whale watching & Sigiriya Rock Fortress.", category: "Adventure", type: "Regular" },
      { title: "Quick Sri Lanka Weekend Getaway", duration: "4 Days", price: "₹26,000", description: "Colombo city tour, shopping, Bentota watersports & Madu river boat safari.", category: "Group", type: "Budget" },
    ],
  },
  {
    slug: "japan",
    name: "Japan",
    tagline: "The Land Of The Rising Sun",
    trips: 3,
    from: "₹1,20,000",
    img: "/assets/dest-japan.png",
    region: "International",
    featured: true,
    intro: [
      "Tradition meets futuristic technology in the Land of the Rising Sun.",
      "Immerse yourself in a world where ancient Shinto shrines and serene Zen gardens coexist peacefully alongside neon-lit skyscrapers and bullet trains.",
      "Whether you are experiencing the delicate beauty of cherry blossoms in Kyoto, savoring authentic sushi in Tokyo, or relaxing in a natural hot spring (onsen) in the snowy mountains, Japan promises a truly unique journey."
    ],
    tags: ["Asia-Pacific"],
    visaStatus: "E-Visa",
    flag: "🇯🇵",
    packages: [
      { title: "Tokyo & Kyoto Explorer", duration: "7 Days", price: "₹1,20,000", description: "Tokyo Senso-ji, Mount Fuji, Bullet Train, Kyoto Fushimi Inari & Golden Pavilion.", category: "Group", type: "Luxury" },
      { title: "Grand Japan: Tokyo, Kyoto, Osaka & Hiroshima", duration: "10 Days", price: "₹1,85,000", description: "Complete Japan rail expedition with Nara deer park and Osaka Castle.", category: "Group", type: "Premium" },
      { title: "Cherry Blossom & Mountain Onsen Retreat", duration: "6 Days", price: "₹1,35,000", description: "Hakone hot spring ryokan stay, Lake Ashi cruise & Kyoto bamboo grove.", category: "Honeymoon", type: "Luxury" },
    ],
  },
  {
    slug: "europe",
    name: "Europe",
    tagline: "The Canvas of Your Dreams",
    trips: 10,
    from: "₹1,50,000",
    img: "/assets/dest-europe.png",
    region: "International",
    featured: true,
    intro: [
      "From Paris to Rome, explore the heart of Europe's rich history and diverse cultures.",
      "Embark on a grand tour across multiple countries, experiencing iconic landmarks like the Eiffel Tower, the Colosseum, and the Swiss Alps.",
      "Indulge in diverse culinary traditions, wander through world-class museums, and travel seamlessly across borders to uncover the romance, art, and architecture that define the European continent."
    ],
    tags: ["Europe"],
    visaStatus: "Schengen Visa",
    flag: "🇪🇺",
    packages: [
      { title: "Paris, Swiss & Italy Trio", duration: "10 Days", price: "₹1,85,000", description: "Eiffel Tower summit, Mt. Titlis cable car, Venice gondola ride & Rome Colosseum.", category: "Group", type: "Luxury" },
      { title: "Scenic Switzerland & French Riviera", duration: "8 Days", price: "₹1,65,000", description: "Interlaken, Jungfraujoch Top of Europe, Nice, Monaco & Cannes.", category: "Honeymoon", type: "Luxury" },
      { title: "Central Europe Heritage: Vienna, Prague & Budapest", duration: "8 Days", price: "₹1,45,000", description: "Imperial palaces, Danube river cruise, Charles Bridge & thermal baths.", category: "Group", type: "Regular" },
      { title: "Best of Spain & Portugal", duration: "9 Days", price: "₹1,55,000", description: "Madrid Royal Palace, Barcelona Sagrada Familia, Lisbon & Sintra castles.", category: "Group", type: "Regular" },
      { title: "Amsterdam, Brussels & Paris City Lights", duration: "7 Days", price: "₹1,35,000", description: "Canal cruises, Keukenhof tulip gardens, Grand Place & Louvre museum.", category: "Group", type: "Regular" },
      { title: "Scandinavian Wonders & Fjords", duration: "8 Days", price: "₹1,95,000", description: "Copenhagen, Oslo, Bergen fjord cruise & Stockholm royal palaces.", category: "Group", type: "Premium" },
      { title: "Romantic Italy: Rome, Florence, Venice & Amalfi", duration: "9 Days", price: "₹1,75,000", description: "Tuscan vineyards, Pisa Leaning Tower, Capri island & Amalfi Coast cliffs.", category: "Honeymoon", type: "Luxury" },
      { title: "London & Scotland Highlands Special", duration: "8 Days", price: "₹1,68,000", description: "London Eye, Buckingham Palace, Edinburgh Castle & Loch Ness boat ride.", category: "Group", type: "Regular" },
      { title: "Eastern Europe Budget Explorer", duration: "7 Days", price: "₹1,15,000", description: "Prague, Krakow, Bratislava & Vienna historic quarters.", category: "Group", type: "Budget" },
      { title: "Grand 15 Days All of Europe Panorama", duration: "15 Days", price: "₹2,60,000", description: "The ultimate grand tour across 6 European countries with luxury coach.", category: "Group", type: "Luxury" },
    ],
  },
  
  // Indian Destinations
  {
    slug: "kashmir",
    name: "Kashmir",
    tagline: "Paradise on Earth",
    trips: 5,
    from: "₹19,000",
    img: "/assets/dest-kashmir.jpg",
    region: "India",
    featured: true,
    intro: [
      "Experience the breathtaking beauty of Kashmir, often called Heaven on Earth.",
      "Glide across the serene waters of Dal Lake in a traditional shikara, surrounded by snow-capped Himalayan peaks and vibrant floating gardens.",
      "Whether you are skiing down the pristine slopes of Gulmarg, exploring the lush valleys of Pahalgam, or simply enjoying a warm cup of Kahwa, Kashmir offers an enchanting and peaceful escape."
    ],
    tags: ["Himalaya","Mountains"],
    bestTime: "Mar-Oct",
    packages: [
      { title: "Srinagar & Gulmarg Special", duration: "6 Days", price: "₹25,000", description: "Dal Lake houseboat, Gulmarg Gondola, Pahalgam saffron valleys & Sonamarg.", category: "Group", type: "Regular" },
      { title: "Enchanting Kashmir Couple Special", duration: "5 Days", price: "₹22,000", description: "Mughal Gardens, romantic Shikara ride, Gulmarg snow activities & Pahalgam.", category: "Honeymoon", type: "Regular" },
      { title: "Kashmir Paradise: Srinagar, Pahalgam & Doodhpathri", duration: "6 Days", price: "₹27,000", description: "Off-beat alpine meadows of Doodhpathri, Aru Valley & Betaab Valley.", category: "Family", type: "Regular" },
      { title: "Gurez Valley & Off-beat Kashmir Expedition", duration: "7 Days", price: "₹32,000", description: "Pristine Kishanganga river, Habba Khatoon peak & virgin Himalayan valleys.", category: "Adventure", type: "Regular" },
      { title: "Quick Kashmir 4 Days Highlights", duration: "4 Days", price: "₹19,000", description: "Dal Lake luxury houseboat, Gulmarg cable car & Srinagar old city shopping.", category: "Group", type: "Budget" },
    ],
  },
  {
    slug: "kerala",
    name: "Kerala",
    tagline: "God's Own Country",
    trips: 4,
    from: "₹18,000",
    img: "/assets/dest-kerala.png",
    region: "India",
    featured: true,
    intro: [
      "Discover Kerala's tranquil backwaters, lush hill stations, and rich cultural heritage.",
      "Cruise on traditional houseboats through the serene backwaters of Alleppey, lined with swaying palm trees and quaint villages.",
      "Relax on the pristine beaches of Kovalam, breathe in the aroma of spices and tea in the misty hills of Munnar, and rejuvenate your mind and body with authentic Ayurvedic treatments."
    ],
    tags: ["Beach","Heritage"],
    bestTime: "Sep-Mar",
    packages: [
      { title: "Munnar & Alleppey Houseboat", duration: "6 Days", price: "₹23,000", description: "Cochin waterfalls, Munnar tea estates, Thekkady spice plantations & backwater cruise.", category: "Group", type: "Regular" },
      { title: "Classic 5 Days Kerala Tour Package", duration: "5 Days", price: "₹19,000", description: "Cheeyappara waterfalls, Mattupetty dam, Periyar Lake & luxury houseboat.", category: "Group", type: "Budget" },
      { title: "Romantic Kerala Honeymoon with Treehouse Stay", duration: "6 Days", price: "₹28,000", description: "Private treehouse amidst tea gardens, candlelit dinner & houseboat cruise.", category: "Honeymoon", type: "Luxury" },
      { title: "Wayanad & Kozhikode Rainforest Retreat", duration: "5 Days", price: "₹21,000", description: "Edakkal caves, Banasura Sagar dam, Chembra peak heart lake & Malabar cuisine.", category: "Adventure", type: "Regular" },
    ],
  },
  {
    slug: "andaman",
    name: "Andaman",
    tagline: "Emerald Islands",
    trips: 4,
    from: "₹22,000",
    img: "/assets/dest-andaman.png",
    region: "India",
    featured: true,
    intro: [
      "Pristine beaches, crystal-clear waters, and rich marine life define the Emerald Islands.",
      "Dive into an underwater wonderland with world-class scuba diving and snorkeling in Havelock and Neil Islands, home to vibrant coral reefs.",
      "Relax on the powdery white sands of Radhanagar Beach, often ranked among the best in Asia, and explore the dense tropical forests and historical sites of Port Blair."
    ],
    tags: ["Beach","Adventure"],
    bestTime: "Oct-May",
    packages: [
      { title: "Havelock & Neil Island Explorer", duration: "6 Days", price: "₹33,000", description: "Port Blair Cellular Jail, Havelock Radhanagar Beach, Elephant Beach & Neil Island.", category: "Group", type: "Regular" },
      { title: "Top Selling Andaman Standard Package", duration: "5 Days", price: "₹26,000", description: "Port Blair, luxury ferry to Havelock, Elephant Beach snorkeling & Radhanagar sunset.", category: "Group", type: "Budget" },
      { title: "Andaman Great Escape Honeymoon Special", duration: "7 Days", price: "₹42,000", description: "Ross Island, North Bay coral reef, beachfront resort stay & couple photoshoot.", category: "Honeymoon", type: "Luxury" },
      { title: "Andaman Scuba Diving & Island Adventure", duration: "6 Days", price: "₹38,000", description: "Certified PADI discovery scuba dive, sea walk, jet ski & speed boat tours.", category: "Adventure", type: "Regular" },
    ],
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
    tagline: "Land of Kings",
    trips: 5,
    from: "₹20,000",
    img: "/assets/dest-rajasthan.png",
    region: "India",
    featured: true,
    intro: [
      "Experience royal heritage, majestic palaces, and the vibrant culture of the Land of Kings.",
      "Wander through the majestic forts of Jaipur, witness the blue-washed houses of Jodhpur, and take a romantic boat ride on the lakes of Udaipur.",
      "Rajasthan offers a glimpse into a glorious past, complete with desert safaris in Jaisalmer, colorful traditional folk dances, and stays in incredibly restored heritage palaces."
    ],
    tags: ["Desert","Heritage"],
    bestTime: "Oct-Mar",
    packages: [
      { title: "Jaipur, Jodhpur & Udaipur Heritage", duration: "8 Days", price: "₹28,000", description: "Amer Fort, Mehrangarh Fort, Lake Pichola sunset boat ride & Ranakpur temples.", category: "Group", type: "Regular" },
      { title: "Golden Triangle Royal Tour: Delhi, Agra & Jaipur", duration: "6 Days", price: "₹22,000", description: "Taj Mahal, Agra Fort, Hawa Mahal, City Palace & Chokhi Dhani ethnic resort.", category: "Group", type: "Regular" },
      { title: "Desert Kingdom: Jodhpur, Jaisalmer & Bikaner", duration: "7 Days", price: "₹26,000", description: "Sam sand dunes camel safari, desert camp folk dance, Golden Fort & havelis.", category: "Adventure", type: "Regular" },
      { title: "Royal Udaipur & Mount Abu Hill Retreat", duration: "5 Days", price: "₹20,000", description: "City Palace, Saheliyon Ki Bari, Dilwara Jain temples & Nakki Lake.", category: "Honeymoon", type: "Budget" },
      { title: "Grand Rajasthan 10 Days Palace Expedition", duration: "10 Days", price: "₹36,000", description: "Comprehensive royal tour covering Jaipur, Pushkar, Jodhpur, Jaisalmer & Udaipur.", category: "Group", type: "Premium" },
    ],
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    tagline: "Dreamy Alpine Escapes",
    trips: 4,
    from: "₹1,95,000",
    img: "/assets/dest-switzerland.png",
    region: "International",
    featured: true,
    intro: [
      "Experience the unparalleled beauty of the Swiss Alps and pristine mountain lakes.",
      "Ride world-famous panoramic trains like the Glacier Express through breathtaking alpine scenery, passing charming chalets and dramatic peaks.",
      "Whether you're skiing in Zermatt beneath the iconic Matterhorn, enjoying decadent Swiss chocolate, or cruising on Lake Lucerne, Switzerland is a flawless year-round destination."
    ],
    tags: ["Europe"],
    visaStatus: "Schengen Visa",
    flag: "🇨🇭",
    packages: [
      { title: "Swiss Alps & Lakes Classic", duration: "7 Days", price: "₹1,95,000", description: "Zurich, Lucerne Chapel Bridge, Mt. Titlis Rotair & Interlaken Lake Brienz.", category: "Group", type: "Luxury" },
      { title: "Top of Europe Jungfraujoch & Lauterbrunnen", duration: "6 Days", price: "₹1,80,000", description: "Grindelwald Eiger Express, Jungfraujoch summit & Valley of 72 Waterfalls.", category: "Group", type: "Luxury" },
      { title: "Zermatt Matterhorn & Glacier Express Panorama", duration: "8 Days", price: "₹2,25,000", description: "Panoramic mountain railways, car-free Zermatt village & Gornergrat view.", category: "Honeymoon", type: "Luxury" },
      { title: "Swiss Scenic Train Highlights", duration: "5 Days", price: "₹1,65,000", description: "GoldenPass scenic line, Lake Geneva Montreux, Chillon Castle & Zurich.", category: "Group", type: "Regular" },
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    tagline: "Adventure Down Under",
    trips: 5,
    from: "₹2,10,000",
    img: "/assets/dest-australia.png",
    region: "International",
    featured: true,
    intro: [
      "From the Great Barrier Reef to the Sydney Opera House, embark on an adventure Down Under.",
      "Explore a vast, diverse continent offering everything from ancient rainforests and the rugged Outback to vibrant, cosmopolitan coastal cities.",
      "Snorkel among vibrant marine life, meet unique wildlife like kangaroos and koalas, and drive along the stunning Great Ocean Road for the ultimate road trip."
    ],
    tags: ["Asia-Pacific"],
    visaStatus: "E-Visa",
    flag: "🇦🇺",
    packages: [
      { title: "Sydney & Gold Coast Highlights", duration: "8 Days", price: "₹2,10,000", description: "Sydney Opera House, Blue Mountains, Surfers Paradise & Movie World theme park.", category: "Group", type: "Regular" },
      { title: "Melbourne, Great Ocean Road & Sydney", duration: "8 Days", price: "₹2,15,000", description: "Twelve Apostles coastal drive, Phillip Island penguin parade & Sydney Harbour.", category: "Group", type: "Regular" },
      { title: "Cairns Great Barrier Reef & Tropical Rainforest", duration: "7 Days", price: "₹2,05,000", description: "Outer barrier reef catamaran cruise, Kuranda scenic railway & snorkel adventure.", category: "Adventure", type: "Regular" },
      { title: "Complete Australia Trio: Sydney, Cairns & Melbourne", duration: "10 Days", price: "₹2,65,000", description: "Comprehensive Aussie adventure with coral reefs, kangaroos and world cities.", category: "Group", type: "Premium" },
      { title: "Romantic Australia Honeymoon & Whitsundays", duration: "9 Days", price: "₹2,45,000", description: "Whitehaven Beach helicopter flight, luxury island resort & sunset harbour cruise.", category: "Honeymoon", type: "Luxury" },
    ],
  },
  {
    slug: "turkey",
    name: "Turkey",
    tagline: "Stories Carved in Stone",
    trips: 4,
    from: "₹85,000",
    img: "/assets/dest-turkey.png",
    region: "International",
    featured: true,
    intro: [
      "Explore the rich history, diverse landscapes, and vibrant culture where East meets West.",
      "Wander through the historic streets of Istanbul, marveling at the Hagia Sophia and the bustling Grand Bazaar.",
      "Experience the otherworldly landscapes of Cappadocia from a hot air balloon, relax in the thermal pools of Pamukkale, and explore ancient ruins along the stunning Turquoise Coast."
    ],
    tags: ["Middle East"],
    visaStatus: "E-Visa",
    flag: "🇹🇷",
    packages: [
      { title: "Cappadocia & Istanbul Classic", duration: "7 Days", price: "₹85,000", description: "Hagia Sophia, Blue Mosque, Grand Bazaar, Cappadocia cave hotel & fairy chimneys.", category: "Group", type: "Regular" },
      { title: "Best of Turkey with Antalya & Pamukkale", duration: "9 Days", price: "₹98,000", description: "Hot air balloon flight, Pamukkale thermal travertines & Antalya old town boat ride.", category: "Group", type: "Regular" },
      { title: "Aegean Coast & Ephesus Ancient Ruins", duration: "8 Days", price: "₹92,000", description: "Kusadasi, Temple of Artemis, UNESCO Ephesus amphitheatre & Bodrum beaches.", category: "Group", type: "Regular" },
      { title: "Romantic Turkey Cave & Mediterranean Honeymoon", duration: "8 Days", price: "₹1,15,000", description: "Luxury cave suite in Goreme, private hot air balloon & Bosphorus sunset yacht.", category: "Honeymoon", type: "Luxury" },
    ],
  },
  {
    slug: "kazakhstan",
    name: "Kazakhstan",
    tagline: "Blend of History & Modernity",
    trips: 3,
    from: "₹45,000",
    img: "/assets/dest-kazakhstan.jpg", // Fallback
    region: "International",
    featured: true,
    intro: [
      "Discover the untouched wonders and nomadic heritage of Central Asia.",
      "Kazakhstan contrasts the futuristic architecture of Astana with the stunning natural beauty of the Tian Shan mountains and vast steppes.",
      "Hike the breathtaking Charyn Canyon, visit the stunning alpine lakes like Kaindy and Kolsai, and experience the warm hospitality of this rapidly emerging destination."
    ],
    tags: ["Central Asia"],
    visaStatus: "Visa-Free",
    flag: "🇰🇿",
    packages: [
      { title: "Almaty City Break & Shymbulak Ski Resort", duration: "5 Days", price: "₹45,000", description: "Panfilov Park, Zenkov Cathedral, Kok Tobe cable car & Shymbulak mountains.", category: "Group", type: "Budget" },
      { title: "Lakes of Kazakhstan: Kaindy, Kolsai & Charyn Canyon", duration: "6 Days", price: "₹52,000", description: "Submerged forest of Kaindy Lake, turquoise Kolsai Lake & Charyn Grand Canyon.", category: "Adventure", type: "Regular" },
      { title: "Best of Almaty & Astana Modern Capitals", duration: "7 Days", price: "₹64,000", description: "Futuristic Astana architecture, Baiterek tower, Almaty green bazaar & Issyk Lake.", category: "Group", type: "Regular" },
    ],
  },
  {
    slug: "uttarakhand",
    name: "Uttarakhand",
    tagline: "Devbhoomi - Land of Gods",
    trips: 8,
    from: "₹12,000",
    img: "/assets/dest-uttarakhand.jpg",
    region: "India",
    featured: true,
    intro: [
      "Spiritual awakenings and thrilling adventures await in the Devbhoomi, the Land of Gods.",
      "Experience the holy atmosphere of Rishikesh along the banks of the Ganges, often regarded as the yoga capital of the world.",
      "Trek through the stunning Valley of Flowers, enjoy the colonial charm of Mussoorie and Nainital, and embark on spiritual pilgrimages surrounded by the majestic Himalayas."
    ],
    tags: ["Himalaya","Mountains"],
    bestTime: "Mar-Jun",
    packages: [
      { title: "Rishikesh & Mussoorie Special", duration: "5 Days", price: "₹15,000", description: "Ganga Aarti, white water river rafting, Kempty Falls & Lal Tibba Landour.", category: "Group", type: "Regular" },
      { title: "Nainital, Kausani & Corbett Wildlife Safari", duration: "6 Days", price: "₹18,000", description: "Naini Lake boating, Himalayan snow view, and Jim Corbett tiger jeep safari.", category: "Family", type: "Regular" },
      { title: "Chardham Yatra: Yamunotri, Gangotri, Kedarnath & Badrinath", duration: "10 Days", price: "₹32,000", description: "Holy spiritual Himalayan pilgrimage circuit with scenic mountain passes.", category: "Spiritual", type: "Regular" },
      { title: "Do Dham: Kedarnath & Badrinath Divine Tour", duration: "6 Days", price: "₹22,000", description: "Kedarnath temple helicopter/trek, Guptkashi, Chopta & Badrinath.", category: "Spiritual", type: "Regular" },
      { title: "Auli Skiing & Valley of Flowers Trek", duration: "6 Days", price: "₹21,000", description: "Auli ropeway, panoramic Nanda Devi views, Gorson Bugyal & alpine meadows.", category: "Adventure", type: "Regular" },
      { title: "Chopta Tungnath & Chandrashila Peak Trek", duration: "5 Days", price: "₹14,000", description: "World's highest Shiva temple (Tungnath) and 360-degree Himalayan summit.", category: "Adventure", type: "Budget" },
      { title: "Mussoorie, Dhanaulti & Kanatal Serenity", duration: "4 Days", price: "₹12,000", description: "Eco-park pine woods, apple orchards, mountain camps & adventure activities.", category: "Group", type: "Budget" },
      { title: "Romantic Ranikhet & Kausani Hills Escape", duration: "5 Days", price: "₹16,000", description: "Tranquil pine forests, tea estates, Gandhi Ashram & Trishul peak sunsets.", category: "Honeymoon", type: "Regular" },
    ],
  },
  {
    slug: "arunachal-pradesh",
    name: "Arunachal",
    tagline: "The Land of Dawn-lit Mountains",
    trips: 3,
    from: "₹28,000",
    img: "/assets/dest-arunachal.png",
    region: "India",
    featured: false,
    intro: [
      "Explore the hidden gem of Northeast India, the Land of Dawn-lit Mountains.",
      "Discover remote Buddhist monasteries perched on high ridges in Tawang and experience the unique tribal cultures in the verdant Ziro Valley.",
      "Unspoiled and adventurous, Arunachal Pradesh offers pristine lakes, high mountain passes, and dense forests perfect for off-the-beaten-path exploration."
    ],
    tags: ["Northeast","Mountains"],
    bestTime: "Oct-Apr",
    packages: [
      { title: "Tawang & Ziro Valley Expedition", duration: "8 Days", price: "₹32,000", description: "Sela Pass, 400-year-old Tawang Monastery, Bum La Pass & Madhuri Lake.", category: "Adventure", type: "Regular" },
      { title: "Dirang, Tawang & Bomdila Highlights", duration: "7 Days", price: "₹28,000", description: "Jaswant Garh memorial, Nuranang waterfalls, Tipi orchidarium & Dirang Dzong.", category: "Group", type: "Regular" },
      { title: "Ziro Valley Apatani Cultural Tour", duration: "5 Days", price: "₹24,000", description: "Unique tribal tattoo culture, bamboo groves, pine hills & fish-cum-paddy farms.", category: "Group", type: "Regular" },
    ],
  },
  {
    slug: "nagaland",
    name: "Nagaland",
    tagline: "Land of Festivals",
    trips: 2,
    from: "₹25,000",
    img: "/assets/dest-nagaland.png",
    region: "India",
    featured: false,
    intro: [
      "Experience the vibrant culture and fierce heritage of the diverse Naga tribes.",
      "Famous for the annual Hornbill Festival, Nagaland showcases a colorful tapestry of traditional dances, crafts, and indigenous cuisine.",
      "Trek the picturesque Dzukou Valley, known for its rolling green hills and seasonal flowers, and immerse yourself in the unspoiled, raw beauty of Northeast India."
    ],
    tags: ["Northeast","Heritage"],
    bestTime: "Oct-May",
    packages: [
      { title: "Hornbill Festival Cultural Extravaganza", duration: "6 Days", price: "₹28,000", description: "Kisama Heritage Village, all 17 Naga tribes dance, folk music & night bazaar.", category: "Group", type: "Regular" },
      { title: "Dzukou Valley Trek & Khonoma Green Village", duration: "5 Days", price: "₹25,000", description: "Trek through the emerald Dzukou lilies and stay at India's first green eco-village.", category: "Adventure", type: "Regular" },
    ],
  },
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    tagline: "Land of Snow",
    trips: 4,
    from: "₹16,000",
    img: "/assets/dest-himachal-new.jpg",
    region: "India",
    featured: true,
    intro: [
      "Explore scenic hill stations, lush valleys, and the towering peaks of the Himalayas.",
      "From the adventure hub of Manali to the colonial elegance of Shimla and the spiritual serenity of Dharamshala, Himachal offers something for every traveler.",
      "Engage in thrilling activities like paragliding in Bir Billing, trekking through the Parvati Valley, or simply relaxing in cozy cafes with mountain views."
    ],
    tags: ["Himalaya","Mountains"],
    bestTime: "Mar-Jun",
    packages: [
      { title: "Manali & Shimla Explorer", duration: "7 Days", price: "₹22,000", description: "Kufri snow park, Mall Road, Solang Valley paragliding & Atal Tunnel to Sissu.", category: "Group", type: "Regular" },
      { title: "Dharamshala, Dalhousie & Khajjiar ('Mini Switzerland')", duration: "6 Days", price: "₹20,000", description: "Dalai Lama Temple in McLeodGanj, Bhagsu falls, Khajjiar pine meadows & Kalatop.", category: "Family", type: "Regular" },
      { title: "Kasol, Tosh & Kheerganga Trek", duration: "5 Days", price: "₹16,000", description: "Parvati Valley cafes, Manikaran hot springs, pinewoods & natural sulphur bath.", category: "Adventure", type: "Budget" },
      { title: "Jibhi, Tirthan Valley & Great Himalayan National Park", duration: "5 Days", price: "₹18,000", description: "Serolsar Lake trek, Jalori Pass, Chehni Kothi wooden tower & trout fishing.", category: "Group", type: "Regular" },
    ],
  },
  {
    slug: "ladakh",
    name: "Ladakh",
    tagline: "The Land of High Passes",
    trips: 6,
    from: "₹25,000",
    img: "/assets/dest-ladakh.png",
    region: "India",
    featured: true,
    intro: [
      "Discover the stark, moon-like beauty of this cold mountain desert.",
      "Drive across some of the highest motorable passes in the world and find peace in ancient Tibetan Buddhist monasteries perched on rocky cliffs.",
      "Marvel at the shifting colors of Pangong Lake, explore the unique double-humped camels in Nubra Valley, and experience the thrill of a Himalayan road trip."
    ],
    tags: ["Himalaya","Desert"],
    bestTime: "May-Sep",
    packages: [
      { title: "Leh, Nubra & Pangong Lake Classic", duration: "7 Days", price: "₹28,000", description: "Khardung La Pass, Hunder sand dunes, double-humped camel & Pangong Lake camp.", category: "Adventure", type: "Regular" },
      { title: "Ladakh Sham Valley & Monastery Circuit", duration: "6 Days", price: "₹25,000", description: "Magnetic Hill, Indus-Zanskar Sangam, Hall of Fame, Thiksey & Shey Palace.", category: "Group", type: "Regular" },
      { title: "Tso Moriri & High Altitude Lakes Expedition", duration: "8 Days", price: "₹34,000", description: "Remote Changthang nomadic plains, Tso Moriri lake, Chumathang hot springs & Leh.", category: "Adventure", type: "Regular" },
      { title: "Zanskar Valley Hidden Kingdom Expedition", duration: "9 Days", price: "₹38,000", description: "Padum, Phuktal cliff monastery, Shinku La pass & wild mountain rivers.", category: "Adventure", type: "Premium" },
      { title: "Ladakh Bike Trip: Manali to Leh Highway", duration: "9 Days", price: "₹35,000", description: "Ride high mountain passes: Rohtang, Baralacha La, Tanglang La & Khardung La.", category: "Adventure", type: "Regular" },
      { title: "Quick Leh & Pangong Lake Getaway", duration: "5 Days", price: "₹22,000", description: "Acclimatization, Shanti Stupa, local market, Chang La pass & Pangong day trip.", category: "Group", type: "Budget" },
    ],
  },
  {
    slug: "spiti",
    name: "Spiti",
    tagline: "The Middle Land",
    trips: 3,
    from: "₹22,000",
    img: "/assets/dest-spiti.png",
    region: "India",
    featured: true,
    intro: [
      "Experience the remote, rugged beauty of the Middle Land nestled in the Himalayas.",
      "Often compared to a 'little Tibet', Spiti Valley is defined by its barren landscapes, winding roads, and ancient cliffside monasteries like Key Gompa.",
      "Perfect for adventure seekers, this pristine valley offers a raw, unfiltered connection with nature, far away from the bustle of modern life."
    ],
    tags: ["Himalaya","Desert"],
    bestTime: "May-Oct",
    packages: [
      { title: "Spiti Valley Complete Circuit Expedition", duration: "9 Days", price: "₹25,000", description: "Kinnaur, Kalpa Kinner Kailash, Nako Lake, Tabo, Dhankar, Kaza, Key & Chandratal.", category: "Adventure", type: "Regular" },
      { title: "Highest Villages & Monasteries: Key, Kibber & Hikkim", duration: "7 Days", price: "₹22,000", description: "Post a letter from the world's highest post office, Chicham Bridge & Langza Buddha.", category: "Adventure", type: "Regular" },
      { title: "Spiti Winter White Expedition", duration: "8 Days", price: "₹29,000", description: "Snow leopard spotting trail, frozen waterfalls and surreal winter landscapes.", category: "Adventure", type: "Premium" },
    ],
  },
  {
    slug: "meghalaya",
    name: "Meghalaya",
    tagline: "Abode of Clouds",
    trips: 4,
    from: "₹19,000",
    img: "/assets/dest-meghalaya.png",
    region: "India",
    featured: true,
    intro: [
      "Discover the lush waterfalls, living root bridges, and mystical caves of the Abode of Clouds.",
      "Trek through dense tropical forests to witness incredible bio-engineering feats like the double-decker living root bridge in Nongriat.",
      "Experience the pristine beauty of the crystal-clear Umngot River in Dawki and marvel at the majestic Nohkalikai Falls in Cherrapunji, one of the wettest places on earth."
    ],
    tags: ["Northeast","Mountains"],
    bestTime: "Oct-Jun",
    packages: [
      { title: "Cherrapunji, Shillong & Dawki Highlights", duration: "6 Days", price: "₹22,000", description: "Nohkalikai Falls, Mawsmai Cave, crystal clear Umngot river boating & Police Bazar.", category: "Group", type: "Regular" },
      { title: "Double Decker Living Root Bridge & Rainbow Falls Trek", duration: "5 Days", price: "₹19,000", description: "3,000-step rainforest trek to Nongriat, natural pools & Mawlynnong clean village.", category: "Adventure", type: "Regular" },
      { title: "Meghalaya Offbeat: Shnongpdeng & Krang Shuri Waterfalls", duration: "6 Days", price: "₹24,000", description: "Cliff jumping, scuba in Umngot river, Jowai turquoise cascades & bamboo bridges.", category: "Adventure", type: "Regular" },
      { title: "Guwahati & Meghalaya Complete Combo", duration: "7 Days", price: "₹26,000", description: "Kamakhya temple, Umiam lake, Elephant Falls, Cherrapunji gorges & Dawki border.", category: "Family", type: "Regular" },
    ],
  },
  {
    slug: "sikkim",
    name: "Sikkim",
    tagline: "Valley of Rice",
    trips: 4,
    from: "₹20,000",
    img: "/assets/dest-sikkim.png",
    region: "India",
    featured: false,
    intro: [
      "Explore vibrant Buddhist monasteries, alpine lakes, and stunning views of the Himalayas.",
      "Wake up to the breathtaking sight of Mount Kanchenjunga and drive to the high-altitude glacial waters of Tsomgo Lake.",
      "Sikkim perfectly blends nature and spirituality, offering peaceful retreats, vibrant prayer flags fluttering in the mountain breeze, and thrilling trekking routes in the North."
    ],
    tags: ["Northeast","Himalaya"],
    bestTime: "Mar-May",
    packages: [
      { title: "Gangtok & North Sikkim (Lachen, Lachung & Yumthang)", duration: "6 Days", price: "₹24,000", description: "Tsomgo Lake, Gurudongmar Lake at 17,800 ft, Valley of Flowers & Zero Point.", category: "Group", type: "Regular" },
      { title: "Pelling, Ravangla & Gangtok Himalayan Panorama", duration: "6 Days", price: "₹22,000", description: "Skywalk Pelling, Kanchenjunga waterfalls, Buddha Park Ravangla & MG Marg.", category: "Family", type: "Regular" },
      { title: "Best of Sikkim & Darjeeling Combo", duration: "7 Days", price: "₹27,000", description: "Tiger Hill sunrise over Mt. Kanchenjunga, Darjeeling Toy Train, tea gardens & Gangtok.", category: "Group", type: "Regular" },
      { title: "Quick Gangtok & Tsomgo Lake Break", duration: "4 Days", price: "₹16,000", description: "MG Marg evening stroll, Rumtek Monastery, ropeway cable car & Tsomgo glacial lake.", category: "Group", type: "Budget" },
    ],
  },
  {
    slug: "maldives",
    name: "Maldives",
    tagline: "Tropical Paradise",
    trips: 3,
    from: "₹85,000",
    img: "/assets/dest-maldives.jpg",
    region: "International",
    featured: true,
    intro: [
      "Crystal clear turquoise waters, pristine coral reefs, and luxurious overwater villas.",
      "Experience the ultimate tropical escape on private island resorts surrounded by the vibrant marine life of the Indian Ocean.",
      "Perfect for romance or relaxation, the Maldives offers world-class snorkeling, sunset dolphin cruises, and barefoot luxury in a true island paradise."
    ],
    tags: ["Asia-Pacific"],
    visaStatus: "Visa on Arrival",
    flag: "🇲🇻",
    packages: [
      { title: "Overwater Villa Luxury Experience", duration: "5 Days", price: "₹1,25,000", description: "Private water villa with lagoon steps, all-inclusive dining & sunset cruise.", category: "Honeymoon", type: "Luxury" },
      { title: "Beachfront Semi-Detached Villa Retreat", duration: "4 Days", price: "₹85,000", description: "Speedboat transfers, coral reef snorkeling trip, white sand beaches & spa.", category: "Group", type: "Regular" },
      { title: "Maldives Honeymoon with Floating Breakfast & Candlelight Dinner", duration: "5 Days", price: "₹1,45,000", description: "Signature floating breakfast in private plunge pool & starlit beach dinner.", category: "Honeymoon", type: "Luxury" },
    ],
  },
  {
    slug: "singapore",
    name: "Singapore",
    tagline: "Lion City",
    trips: 3,
    from: "₹55,000",
    img: "/assets/dest-singapore.jpg",
    region: "International",
    featured: false,
    intro: [
      "A modern city-state blending futuristic architecture with rich multicultural heritage.",
      "Marvel at the iconic Supertrees in Gardens by the Bay, ride the thrilling attractions at Universal Studios Sentosa, and shop along the famous Orchard Road.",
      "Singapore is a food lover's paradise, offering everything from Michelin-starred restaurants to vibrant hawker centers serving incredible local delicacies."
    ],
    tags: ["Southeast Asia"],
    visaStatus: "E-Visa",
    flag: "🇸🇬",
    packages: [
      { title: "Singapore City & Sentosa Island Tour", duration: "5 Days", price: "₹55,000", description: "Night Safari, Sentosa Cable Car, Madame Tussauds, Wings of Time & Marina Bay Sands.", category: "Group", type: "Regular" },
      { title: "Fun-Filled Singapore & Malaysia Combo", duration: "6 Days", price: "₹68,000", description: "Universal Studios, coach to Kuala Lumpur, Batu Caves & Genting Highlands.", category: "Family", type: "Regular" },
      { title: "Fully Loaded Singapore & Malaysia with Sunway Lagoon", duration: "8 Days", price: "₹82,000", description: "Night Safari, Gardens by the Bay, Universal Studios, KL Tower & Sunway Lagoon waterpark.", category: "Group", type: "Premium" },
    ],
  }

];

// Automatically populate each destination with its day-wise itinerary from old website
destinations.forEach((d) => {
  d.itinerary = getItinerary(d.slug, d.name);
});

export const getDestination = (slug: string) =>
  destinations.find((d) => d.slug === slug.toLowerCase());

// Helper functions for filtering
export const getIndiaDestinations = () => 
  destinations.filter(d => d.region === "India");

export const getInternationalDestinations = () => 
  destinations.filter(d => d.region === "International");

export const getFeaturedDestinations = () => 
  destinations.filter(d => d.featured === true);

export const getGroupTours = () => 
  destinations.flatMap(d => 
    d.packages
      .filter(p => p.category === "Group")
      .map(p => ({ ...p, destination: d.name, destinationSlug: d.slug }))
  );

export const getHoneymoonPackages = () => 
  destinations.flatMap(d => 
    d.packages
      .filter(p => p.category === "Honeymoon")
      .map(p => ({ ...p, destination: d.name, destinationSlug: d.slug }))
  );