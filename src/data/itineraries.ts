export type ItineraryDay = {
  day: number;
  title: string;
  desc: string;
};

export const DESTINATION_ITINERARIES: Record<string, ItineraryDay[]> = {
  // ─── Kashmir (from old package "Enchanting Kashmir - Couple Special Tour Package")
  kashmir: [
    {
      day: 1,
      title: "Arrival in Srinagar & Srinagar Local Sightseeing",
      desc: "Arrive at Srinagar Airport, meet our representative and get transferred to your hotel. After check-in and fresh up, proceed for local sightseeing covering Nishat Bagh, Shalimar Bagh, Chashme Shahi Garden, Indira Gandhi Memorial Tulip Garden, Shankaracharya Temple, and Hazratbal Shrine. Enjoy a scenic evening in Srinagar. Overnight stay in Srinagar.",
    },
    {
      day: 2,
      title: "Day Visit to Gulmarg",
      desc: "After breakfast, proceed for a full-day excursion to Gulmarg (52 km / 2 hrs). Known as the 'Meadow of Flowers', visit Maharani Temple, St. Mary's Church, and take Asia's highest Gulmarg Gondola cable car ride up to Kongdoori and Apharwat Peak for breathtaking views of snow-covered Himalayan peaks. In the evening, drive back to Srinagar for overnight stay.",
    },
    {
      day: 3,
      title: "Transfer from Srinagar Hotel to Pahalgam & Sightseeing",
      desc: "After breakfast, check out and drive to Pahalgam along the scenic Lidder River via Pampore saffron fields, Avantipura ruins, Bijbehara, Khanabal, and Anantnag. Arrive in Pahalgam, check into hotel. Visit Betaab Valley, Aru Valley, and Chandanwari by local union cab. Enjoy the picturesque pine forests and mountain streams. Overnight stay in Pahalgam.",
    },
    {
      day: 4,
      title: "Transfer from Pahalgam to Srinagar Houseboat & Shikara Ride",
      desc: "After breakfast, check out from Pahalgam and drive back to Srinagar. Check in to a traditional luxury Houseboat on Dal Lake. In the afternoon/evening, enjoy a romantic 1-hour Shikara ride across Dal Lake witnessing floating vegetable markets and the sunset over the mountains. Overnight stay in Houseboat.",
    },
    {
      day: 5,
      title: "Departure from Srinagar",
      desc: "After a leisurely breakfast on the houseboat, check out with cherished memories. Get transferred to Srinagar Airport for your onward flight back home.",
    },
  ],

  // ─── Bali (from old packages: 7 Days Amazing Bali & 9 Days Best of Bali)
  bali: [
    {
      day: 1,
      title: "Arrival in Bali — Transfer to Ubud",
      desc: "Arrive at Ngurah Rai International Airport in Denpasar. Meet and greet by our local representative and transfer to Ubud, the cultural heart of Bali. Check in to your resort, relax after the flight, and spend the evening exploring traditional cafes or enjoying a welcome dinner. Overnight stay in Ubud.",
    },
    {
      day: 2,
      title: "Ubud Exploration, Kintamani Volcano & Tegallalang Rice Terraces",
      desc: "After breakfast, embark on a full-day tour: visit Tohpati village (traditional batik art), Celuk Village (gold and silversmiths), and Mas village (wood carvings). Drive up to Kintamani to enjoy panoramic views of Mount Batur active volcano and its crater lake. Visit the scenic Tegallalang Rice Terraces, Tegenungan Waterfall, and a local coffee plantation to taste authentic Kopi Luwak. Overnight in Ubud.",
    },
    {
      day: 3,
      title: "Bali Swing Adventure & Transfer to Kuta / Seminyak",
      desc: "After breakfast, experience the world-famous Bali Swing soaring high above tropical jungle valleys and river ravines with incredible photo nests. Afterwards, transfer from Ubud to Kuta / Seminyak. Check into your hotel and enjoy the vibrant beach vibes, sunset cafes, and lively nightlife. Overnight stay in Kuta.",
    },
    {
      day: 4,
      title: "Lempuyang Temple (Gates of Heaven), Tirta Gangga & Tukad Cepung Waterfall",
      desc: "Early morning departure to visit Pura Lempuyang, known as the 'Gates of Heaven' framing Mount Agung. Continue to Tirta Gangga, the majestic royal water palace with stepping stones across lotus ponds, and explore the hidden Tukad Cepung Waterfall where sunlight beams through a cavern ceiling. Return to Kuta for overnight stay.",
    },
    {
      day: 5,
      title: "Nusa Penida Island Day Tour",
      desc: "Transfer to Sanur Harbour for a thrilling fast boat ride to Nusa Penida Island. Visit the world-famous Kelingking 'T-Rex' Beach cliff, Angel's Billabong natural infinity pool, Broken Beach (Pasih Uug), and Crystal Bay. Enjoy swimming or snorkeling in turquoise waters before taking the speed boat back to Bali mainland. Overnight stay in Kuta.",
    },
    {
      day: 6,
      title: "Tanjung Benoa Water Sports, Uluwatu Cliff Temple & Kecak Fire Dance",
      desc: "Morning visit to Tanjung Benoa beach for thrilling water activities including banana boat ride, parasailing, and jet ski. Post lunch, visit the dramatic clifftop Uluwatu Temple perched 70 meters above the crashing Indian Ocean. Witness the captivating sunset accompanied by the traditional Balinese Kecak Fire Dance performance. Overnight in Kuta.",
    },
    {
      day: 7,
      title: "Departure from Bali",
      desc: "Enjoy a relaxed breakfast at the hotel. Free time for last-minute souvenir shopping at Kuta Art Market or Discovery Shopping Mall. Check out and transfer to Denpasar Airport for your return flight home.",
    },
  ],

  // ─── Dubai (from old packages: Dazzling Dubai, Best of Dubai & Dubai with Abu Dhabi)
  dubai: [
    {
      day: 1,
      title: "Arrival in Dubai & Marina Dhow Cruise with Dinner",
      desc: "Arrive at Dubai International Airport. Meet our representative and get transferred to your hotel. Check in and relax. In the evening, head out for a luxury Dubai Marina Dhow Cruise. Glide along the neon-lit Venetian-style canals surrounded by glittering skyscrapers while enjoying an international buffet dinner with live Tanoura dance show. Overnight stay in Dubai.",
    },
    {
      day: 2,
      title: "Half-Day Dubai City Tour, Dubai Mall & Burj Khalifa",
      desc: "After breakfast, set off on a panoramic city tour: drive through Jumeirah, photo stops at Jumeirah Mosque, Burj Al Arab (7-star luxury hotel), and Atlantis The Palm on Palm Jumeirah island. In the afternoon, visit the Dubai Mall, watch the captivating Dubai Fountain choreography, and ascend to the 124th & 125th floor observation deck of Burj Khalifa for breathtaking 360-degree city views. Overnight in Dubai.",
    },
    {
      day: 3,
      title: "Leisure Morning & Evening Premium Desert Safari with BBQ Dinner",
      desc: "Morning free at leisure for shopping at the Gold and Spice Souks. Around 3:00 PM, embark on an adventurous Desert Safari in a 4x4 Land Cruiser. Experience exhilarating dune bashing across golden red dunes, camel riding, sandboarding, henna painting, and shisha. Cap off the night with an open-air BBQ dinner under the stars accompanied by live Belly Dancing, Fire Show, and Tanoura performances. Overnight in Dubai.",
    },
    {
      day: 4,
      title: "Full-Day Abu Dhabi City Tour with Sheikh Zayed Grand Mosque",
      desc: "After breakfast, take a scenic 90-minute drive to Abu Dhabi passing Jebel Ali Port. Visit the awe-inspiring Sheikh Zayed Grand Mosque, an architectural masterpiece adorned with pristine white marble, colossal crystal chandeliers, and handcrafted Persian carpets. Drive past the Abu Dhabi Corniche, Emirates Palace, and visit Ferrari World on Yas Island for photos. Return to Dubai for overnight stay.",
    },
    {
      day: 5,
      title: "Museum of the Future, Miracle Garden & Global Village",
      desc: "Visit the iconic Museum of the Future featuring cutting-edge interactive exhibits of humanity's next 50 years. Later in the afternoon, wander among 150 million blooming flowers at Dubai Miracle Garden (seasonal) and explore Global Village showcasing cultural pavilions, handicrafts, and world street food from over 90 countries. Overnight in Dubai.",
    },
    {
      day: 6,
      title: "Departure from Dubai",
      desc: "Enjoy breakfast at your hotel, pack your bags, and finish any last-minute shopping. Check out and transfer to Dubai Airport for your flight back home carrying unforgettable memories.",
    },
  ],

  // ─── Vietnam (from old packages: 7 Days & 8N/9D Vietnam Packages)
  vietnam: [
    {
      day: 1,
      title: "Arrival in Hanoi & City Sightseeing",
      desc: "Arrive at Noi Bai International Airport in Hanoi. Transfer to hotel and check in. In the afternoon, explore Hanoi's historical heart: Ba Dinh Square, Ho Chi Minh Complex (Mausoleum exterior, presidential stilt house, One-Pillar Pagoda), and the ancient Temple of Literature (Vietnam's first university). In the evening, enjoy a 1-hour cyclo rickshaw tour through the vibrant 36 Old Quarter streets and around Hoan Kiem Lake. Overnight in Hanoi.",
    },
    {
      day: 2,
      title: "Full-Day Halong Bay Luxury Cruise Excursion",
      desc: "After breakfast, depart for Tuan Chau Marina, Halong Bay (~2.5 hrs). Board a traditional cruise vessel and enjoy a seafood set-menu lunch while navigating through thousands of emerald karst limestone islets. Explore the colossal Sung Sot (Surprise) Cave, kayak or take a bamboo boat through Luon Cave grotto, and hike to the viewpoint on Ti Top Island for panoramic bay vistas. Return to Hanoi by evening. Overnight in Hanoi.",
    },
    {
      day: 3,
      title: "Fly from Hanoi to Da Nang & Hoi An Ancient Town Walking Tour",
      desc: "Breakfast, check out and transfer to airport for a short flight to Da Nang. Check into hotel and drive to the UNESCO World Heritage town of Hoi An. Take a guided walking tour across the 400-year-old Japanese Covered Bridge, Chinese Assembly Halls, ancient merchants' residences, and experience the magical lantern-lit Thu Bon riverside night market. Return to Da Nang for overnight stay.",
    },
    {
      day: 4,
      title: "Ba Na Hills & Iconic Golden Hands Bridge Excursion",
      desc: "Take the world-record cable car up to Ba Na Hills (1,487m elevation). Walk along the iconic Golden Hands Bridge held up by giant stone hands in the clouds. Visit Le Jardin D'Amour flower gardens, Debay 100-year French wine cellar, Linh Ung Pagoda with its 27m Buddha statue, and enjoy indoor rides and games at Fantasy Park. Return to Da Nang in the evening. Overnight in Da Nang.",
    },
    {
      day: 5,
      title: "Fly from Da Nang to Ho Chi Minh City (Saigon) & City Tour",
      desc: "After breakfast, transfer to airport and fly to Ho Chi Minh City (Saigon). Check into hotel. Discover Saigon's colonial French landmarks: Notre Dame Cathedral (exterior), Central Post Office designed by Gustave Eiffel, the historic Reunification Palace, and War Remnants Museum. Evening free to shop at bustling Ben Thanh Market. Overnight in Ho Chi Minh City.",
    },
    {
      day: 6,
      title: "Cu Chi Tunnels Exploration & Mekong Delta River Cruise",
      desc: "Morning excursion to the legendary Cu Chi Tunnels, an immense underground network of 250 km built by Vietnamese fighters during the war. Crawl through historic tunnel segments and learn about guerilla tactics. In the afternoon, cruise the tranquil Mekong Delta on sampans among coconut groves and fruit orchards, tasting local honey tea and coconut candies. Overnight in Ho Chi Minh City.",
    },
    {
      day: 7,
      title: "Departure from Ho Chi Minh City",
      desc: "Enjoy breakfast at the hotel. Free time for last-minute Vietnamese coffee, silk, and souvenir shopping. Check out and transfer to Tan Son Nhat International Airport for your flight back home.",
    },
  ],

  // ─── Thailand (from old packages: Bangkok & Pattaya, Phuket & Krabi, 10 Days Thailand)
  thailand: [
    {
      day: 1,
      title: "Arrival in Phuket & Transfer to Krabi",
      desc: "Arrive at Phuket International Airport, meet our representative, and transfer to your beachfront resort in Krabi (~2.5 hrs). Check in and relax. Spend your evening strolling along Ao Nang Beach with stunning limestone cliff backdrops and seaside restaurants. Overnight stay in Krabi.",
    },
    {
      day: 2,
      title: "Krabi 4 Island Tour by Speedboat",
      desc: "After breakfast, embark on an exhilarating speedboat tour of Krabi's 4 famous islands: Phra Nang Cave Beach (sacred Princess Cave), Koh Tup & Koh Mor (sandbar connected at low tide), Koh Gai (Chicken Island) for vibrant coral snorkeling, and Koh Poda with powdery white sands and picnic lunch. Return to Krabi resort. Overnight in Krabi.",
    },
    {
      day: 3,
      title: "Transfer from Krabi to Phuket & Simon Cabaret Show",
      desc: "After breakfast, check out and drive back to Phuket. Check in to your hotel near Patong. In the evening, attend the world-renowned Simon Cabaret Show featuring glamorous costumes, music, and high-energy theatrical performances. Overnight in Phuket.",
    },
    {
      day: 4,
      title: "Full-Day Phi Phi Islands Tour by Speedboat with Lunch",
      desc: "Early morning speedboat excursion to the world-famous Phi Phi Islands: explore Maya Bay (famed film location of 'The Beach'), Viking Cave with swiftlet bird nests, Pileh Lagoon crystal-clear natural swimming pool, and Monkey Beach. Enjoy snorkeling among tropical fish and a beachside buffet lunch on Phi Phi Don. Return to Phuket hotel. Overnight in Phuket.",
    },
    {
      day: 5,
      title: "James Bond Island & Phang Nga Bay Sea Canoe Tour",
      desc: "Cruise through Phang Nga Bay's dramatic sea caverns and emerald waters. Visit Khao Phing Kan and Ko Tapu (iconic 20-meter needle rock featured in James Bond 'The Man with the Golden Gun'). Canoe through limestone sea caves at Talu Island and enjoy lunch at Koh Panyi floating Muslim fishing village. Overnight in Phuket.",
    },
    {
      day: 6,
      title: "Flight from Phuket to Bangkok & Transfer to Pattaya",
      desc: "Fly to Bangkok and transfer directly to Pattaya (~2 hrs). Check into hotel. In the evening, witness the dazzling Alcazar Cabaret Show with state-of-the-art sound, lighting, and extravagant performances. Overnight stay in Pattaya.",
    },
    {
      day: 7,
      title: "Coral Island (Koh Larn) Tour with Lunch",
      desc: "Board a speedboat to Koh Larn (Coral Island). Enjoy water sports such as parasailing, banana boat ride, jet skiing, or relax on the white sands. Relish a hot Indian buffet lunch on the island before returning to Pattaya. Evening free to explore Pattaya Walking Street. Overnight in Pattaya.",
    },
    {
      day: 8,
      title: "Transfer from Pattaya to Bangkok & Temple City Tour",
      desc: "After breakfast, drive to Bangkok. Embark on a guided city tour: visit Wat Traimit housing the world's largest 5.5-ton Solid Gold Buddha, Wat Benchamabophit (Marble Temple), and the Gems Gallery. Check into Bangkok hotel. Evening free to shop at MBK Center or Siam Paragon. Overnight in Bangkok.",
    },
    {
      day: 9,
      title: "Full-Day Safari World & Marine Park with Lunch",
      desc: "Spend an exciting day at Thailand's greatest open zoo and leisure park. Drive through Safari Park to spot lions, tigers, zebras, and giraffes in open habitats. At Marine Park, enjoy world-class Dolphin shows, Sea Lion shows, Spy War live stunts, and Bird shows. Buffet lunch included. Overnight in Bangkok.",
    },
    {
      day: 10,
      title: "Departure from Bangkok",
      desc: "After breakfast, check out of your hotel. Enjoy last-minute shopping at Pratunam or Platinum Fashion Mall before your transfer to Suvarnabhumi Airport for your return flight home.",
    },
  ],

  // ─── Singapore (from old packages: Best of Singapore 4N5D & Singapore Malaysia)
  singapore: [
    {
      day: 1,
      title: "Arrival in Singapore & World-Famous Night Safari",
      desc: "Arrive at Singapore Changi Airport. Meet our representative and transfer to your hotel. Check in and relax. In the evening, head to the world's first nocturnal wildlife park — Singapore Night Safari. Experience the Thumbuakar tribal fire performance, board the guided 40-minute Tram Safari ride through diverse global habitats, and watch the interactive Creatures of the Night show. Overnight stay in Singapore.",
    },
    {
      day: 2,
      title: "Sentosa Island, Cable Car, Madame Tussauds & Wings of Time",
      desc: "Board the scenic Mount Faber Cable Car Skypass across the harbour into Sentosa Island. Visit Madame Tussauds, Images of Singapore live historical show, Spirit of Singapore boat ride, and Marvel 4D Experience. Explore Sentosa Sensoryscape and beaches. In the evening, watch the spectacular Wings of Time multi-sensory laser, fire, and water show against the open sea. Overnight in Singapore.",
    },
    {
      day: 3,
      title: "Full-Day Universal Studios Singapore Tour",
      desc: "Spend the entire day at Southeast Asia's first Hollywood movie theme park at Resorts World Sentosa. Experience 24 cutting-edge rides across 7 themed zones: Battlestar Galactica dueling roller coasters in Sci-Fi City, Transformers The Ride 3D, Revenge of the Mummy, Jurassic Park Rapids Adventure in The Lost World, and Far Far Away. Overnight in Singapore.",
    },
    {
      day: 4,
      title: "Singapore City Tour, Gardens by the Bay & Marina Bay Sands SkyPark",
      desc: "Morning city tour: Merlion Park photo-stop, Civic District, Padang, Chinatown, Buddha Tooth Relic Temple, and Little India. Afternoon visit to Gardens by the Bay: walk inside the Flower Dome (world's largest glass greenhouse) and Cloud Forest with its 35-meter indoor waterfall. In the evening, ascend to the 57th level Marina Bay Sands SkyPark Observation Deck for panoramic skyline views. Overnight in Singapore.",
    },
    {
      day: 5,
      title: "Shopping & Departure from Singapore",
      desc: "After breakfast, check out and leave luggage at concierge. Free time for shopping at Mustafa Centre, Orchard Road, and Bugis Street. In time, transfer to Changi Airport (visit the famous Jewel Changi Rain Vortex waterfall) for your flight back home.",
    },
  ],

  // ─── Andaman (from old packages: Bestselling Exclusive, Standard & Great Escape)
  andaman: [
    {
      day: 1,
      title: "Arrival at Port Blair, Cellular Jail & Sound & Light Show",
      desc: "Arrive at Veer Savarkar International Airport in Port Blair. Transfer to hotel, check in and freshen up. In the afternoon, visit the historic Cellular Jail (Kala Pani) and witness the stirring Sound & Light Show depicting India's freedom struggle. Overnight stay in Port Blair.",
    },
    {
      day: 2,
      title: "Cruise Transfer from Port Blair to Havelock Island & Radhanagar Beach",
      desc: "Early morning boarding of a private cruise/ferry from Port Blair to Havelock Island (Swaraj Dweep). Arrive and check into your beach resort. In the afternoon, visit Radhanagar Beach (Beach No. 7), consistently rated among Asia's best beaches. Enjoy the white sands, turquoise waters, and a breathtaking sunset. Overnight stay in Havelock.",
    },
    {
      day: 3,
      title: "Speedboat Excursion to Elephant Beach for Snorkeling",
      desc: "Board a 40-minute speedboat to Elephant Beach, famed for its shallow, crystal-clear waters and vibrant coral reefs. Enjoy complimentary snorkeling, sea walk, or glass-bottom boat rides (optional). Return to Havelock resort for leisure and a couple's beach stroll. Overnight on Havelock Island.",
    },
    {
      day: 4,
      title: "Cruise to Neil Island & Sightseeing (Bharatpur, Laxmanpur & Natural Bridge)",
      desc: "After breakfast, board a cruise to Neil Island (Shaheed Dweep). Check in to resort. Tour the island: explore the unique Natural Rock Formation (Howrah Bridge), relax at the white sands of Bharatpur Beach, and witness the magical sunset at Laxmanpur Beach. Overnight stay on Neil Island.",
    },
    {
      day: 5,
      title: "Ferry Return to Port Blair & Local Souvenir Shopping",
      desc: "Board the morning cruise back to Port Blair. Check into your hotel. Afternoon visit to Aberdeen Bazaar and Sagarika Government Cottage Industries Emporium to purchase authentic Andaman pearl jewelry, seashells, and handcrafted wooden artifacts. Overnight in Port Blair.",
    },
    {
      day: 6,
      title: "Departure from Port Blair",
      desc: "After breakfast, check out of your hotel. Transfer to Port Blair Airport for your return flight carrying sun-soaked tropical island memories.",
    },
  ],

  // ─── Kerala (from old package "Classic 5 Days Kerala Tour Package")
  kerala: [
    {
      day: 1,
      title: "Arrival at Cochin & Transfer to Munnar via Waterfalls",
      desc: "Pickup from Cochin Airport or Railway Station. Embark on a scenic drive to Munnar (130 km / 4 hrs) through rolling green tea hills. En route, stop to admire Cheeyappara Waterfalls, Valara Waterfalls, and spice plantations. Arrive in Munnar, check into hotel, and spend a relaxing evening in the cool mountain climate. Overnight stay in Munnar.",
    },
    {
      day: 2,
      title: "Full-Day Munnar Sightseeing Tour",
      desc: "After breakfast, explore Munnar: visit Eravikulam National Park (home to the endangered Nilgiri Tahr mountain goat), Mattupetty Dam with speedboating options, Echo Point, Kundala Lake, Photo Point, and the Tea Museum to learn how Ceylon tea is processed. Overnight stay in Munnar.",
    },
    {
      day: 3,
      title: "Transfer from Munnar to Thekkady (Periyar Tiger Reserve)",
      desc: "After breakfast, check out and drive to Thekkady (85 km / 3 hrs). Check into your resort. In the afternoon, enjoy a scenic boat safari on Periyar Lake inside the Periyar Wildlife Sanctuary spotting elephants, bison, and deer on the riverbanks. Visit spice plantations for cardamom, pepper, and cinnamon, and watch an evening Kalaripayattu martial arts show. Overnight in Thekkady.",
    },
    {
      day: 4,
      title: "Transfer from Thekkady to Alleppey Houseboat Cruise",
      desc: "Drive to Alleppey (Alappuzha) and board a traditional thatched-roof luxury Houseboat (Kettuvallam) at 12:30 PM. Cruise through tranquil backwaters, palm-fringed canals, paddy fields, and coir villages. Relish authentic Kerala lunch, evening snacks, and dinner cooked fresh onboard by your private chef. Overnight stay on Houseboat.",
    },
    {
      day: 5,
      title: "Houseboat Checkout & Departure via Cochin",
      desc: "Enjoy breakfast on the backwaters as the boat cruises to the jetty. Check out at 9:00 AM. Transfer to Cochin Airport or Ernakulam Railway Station for your onward journey home.",
    },
  ],

  // ─── Georgia (from old packages: 5D, 7D & 8D Georgia Tour Packages)
  georgia: [
    {
      day: 1,
      title: "Arrival in Tbilisi — Welcome to Georgia",
      desc: "Arrive at Shota Rustaveli Tbilisi International Airport. Meet our representative and transfer to your hotel in Tbilisi. Check in, relax, and explore the charming cobblestone streets and cafes of the capital city. Overnight stay in Tbilisi.",
    },
    {
      day: 2,
      title: "UNESCO Mtskheta Tour & Old Tbilisi City Exploration",
      desc: "Drive to Mtskheta, Georgia's ancient capital: visit UNESCO-listed Jvari Monastery (6th century) perched on a cliff overlooking the Aragvi and Mtkvari river confluence, and Svetitskhoveli Cathedral. Return to Tbilisi: ride the aerial cable car to Narikala Fortress and Mother Georgia statue, explore Old Town, Sulphur Bathhouse district, Bridge of Peace, and Chronicles of Georgia monument. Overnight in Tbilisi.",
    },
    {
      day: 3,
      title: "Georgian Military Highway, Gudauri & Kazbegi Expedition",
      desc: "Drive north along the dramatic Georgian Military Highway. Stop at Zhinvali Water Reservoir and the 17th-century Ananuri Fortress. Pass through Gudauri ski resort and the Cross Pass Russia-Georgia Friendship Monument. Board a 4x4 Delica jeep up to Gergeti Holy Trinity Church (2,170m) directly under the towering snowy peak of Mount Kazbek (5,054m). Return to Tbilisi for overnight stay.",
    },
    {
      day: 4,
      title: "Kakheti Wine Region, Bodbe Monastery & Sighnaghi 'City of Love'",
      desc: "Travel east to Kakheti, Georgia's cradle of 8,000-year-old winemaking. Visit a traditional wine cellar in Patardzeuli for wine and chacha tasting. Visit Bodbe Monastery, resting place of Saint Nino who introduced Christianity to Georgia. Walk along the defensive fortress walls of Sighnaghi overlooking the vast Alazani Valley and Caucasus Mountains. Return to Tbilisi for overnight stay.",
    },
    {
      day: 5,
      title: "Scenic Transfer to Batumi & Black Sea Coast Tour",
      desc: "Transfer to Batumi, the pearl of the Black Sea. Explore Europe Square, the iconic kinetic Ali & Nino love statue, Alphabetic Tower, Batumi Boulevard promenade, and Piazza Square with its Venetian architecture. Enjoy seaside cafes and evening musical dancing fountains. Overnight stay in Batumi.",
    },
    {
      day: 6,
      title: "Prometheus Cave & Martvili Canyon Adventure",
      desc: "Day trip to Prometheus Cave near Kutaisi: marvel at illuminated stalactites, stalagmites, and take an underground riverboat ride. Continue to Martvili Canyon: take an inflatable boat ride through emerald-green water gorges flanked by cascading waterfalls and prehistoric limestone cliffs. Return to Batumi. Overnight in Batumi.",
    },
    {
      day: 7,
      title: "Departure from Georgia",
      desc: "After breakfast, check out from the hotel. Transfer to the airport for your flight back home, carrying lifetime memories of Caucasian hospitality, wine, and mountain landscapes.",
    },
  ],

  // ─── Turkey (from old package "Best of Turkey with Antalya")
  turkey: [
    {
      day: 1,
      title: "Arrival in Istanbul — Welcome to Turkey",
      desc: "Arrive at Istanbul Airport. Meet our representative and transfer to your hotel. In the evening, enjoy a welcome stroll along vibrant Istiklal Street and Taksim Square with an authentic dinner. Overnight stay in Istanbul.",
    },
    {
      day: 2,
      title: "Historic Istanbul Tour: Hagia Sophia, Blue Mosque & Grand Bazaar",
      desc: "Guided full-day historical tour: visit Hagia Sophia Grand Mosque, the Sultanahmet Blue Mosque with six minarets and blue Iznik tiles, Byzantine Hippodrome, Topkapi Palace (imperial residence of Ottoman Sultans), and bargain shop across 4,000 shops in the Grand Bazaar. Overnight in Istanbul.",
    },
    {
      day: 3,
      title: "Flight to Cappadocia & Fairy Chimney Landscapes",
      desc: "Transfer to airport and take a 1-hour flight to Cappadocia. Marvel at the surreal volcanic lunar landscape of fairy chimneys, rock houses, and caves. Check into a traditional cave-style hotel. Afternoon ATV quad bike safari through the Love and Rose Valleys at sunset. Overnight in Cappadocia.",
    },
    {
      day: 4,
      title: "Hot Air Balloon Flight & Cappadocia Underground City Tour",
      desc: "Early morning optional sunrise Hot Air Balloon ride floating over Cappadocian valleys. After breakfast, tour Goreme Open Air Museum with rock-cut Byzantine cave churches and frescoes, Derinkuyu or Kaymakli multi-level Underground City, Pigeon Valley, and Uchisar Rock Castle viewpoint. Overnight in Cappadocia.",
    },
    {
      day: 5,
      title: "Cappadocia to Pamukkale via Konya (Mevlana Rumi Museum)",
      desc: "Drive west toward Pamukkale. Stop in Konya, city of the Whirling Dervishes, to visit the Mevlana Museum housing the mausoleum of Sufi mystic Jalaluddin Rumi and Selimiye Mosque. Continue to Pamukkale and check into hotel. Overnight in Pamukkale.",
    },
    {
      day: 6,
      title: "Pamukkale Cotton Castle, Hierapolis Ancient City & Drive to Antalya",
      desc: "Walk barefoot on the snow-white calcium travertine terraces and thermal mineral pools of Pamukkale ('Cotton Castle'). Explore UNESCO Hierapolis: ancient amphitheatre, Roman baths, and Cleopatra's Antique Pool with submerged marble pillars. Drive to the Mediterranean coastal city of Antalya. Overnight in Antalya.",
    },
    {
      day: 7,
      title: "Antalya Old City (Kaleiçi), Duden Waterfalls & Boat Cruise",
      desc: "Discover Kaleiçi (Antalya's historic old town): pass through Hadrian's Roman Gate, the Fluted Minaret, and the ancient Roman harbour. Take a scenic Mediterranean boat cruise and visit Lower Duden Waterfall cascading 40 meters directly into the sea. Overnight in Antalya.",
    },
    {
      day: 8,
      title: "Flight back to Istanbul, Spice Bazaar & Bosphorus Cruise",
      desc: "Fly back to Istanbul. Visit the aromatic Egyptian Spice Bazaar. In the afternoon, embark on a scenic Bosphorus Strait Cruise sailing between two continents (Europe and Asia) viewing Dolmabahce Palace, Bosphorus suspension bridges, and Rumeli Fortress. Farewell dinner. Overnight in Istanbul.",
    },
    {
      day: 9,
      title: "Departure from Istanbul",
      desc: "Breakfast at the hotel, check out, and transfer to Istanbul International Airport for your return flight home.",
    },
  ],

  // ─── Kazakhstan (from old package "Best of Almaty in 5 Days: Kazakhstan Tour Package")
  kazakhstan: [
    {
      day: 1,
      title: "Arrival in Almaty — Welcome to Kazakhstan",
      desc: "Arrive at Almaty International Airport. Meet and greet by our representative and transfer to hotel. Check in and rest after travel. Enjoy an evening walk in the leafy avenues of Kazakhstan's cultural capital. Overnight stay in Almaty.",
    },
    {
      day: 2,
      title: "Issyk Lake, Alma-Arasan Gorge & Sunkar Falcon Show",
      desc: "Drive into the Trans-Ili Alatau mountains to visit Issyk Lake (1,760m), a high-altitude turquoise alpine lake surrounded by thick forests. Continue to Alma-Arasan Gorge for a nature hike. In the evening, visit Sunkar Raptor Sanctuary to witness a live falconry and bird-of-prey demonstration. Overnight in Almaty.",
    },
    {
      day: 3,
      title: "Almaty City Tour & Sunset at Kok Tobe Hill",
      desc: "Morning city tour: visit Panfilov Park, the magnificent multi-colored Zenkov (Ascension) Wooden Cathedral built entirely without metal nails, and the Memorial of Glory. In the late afternoon, ride the cable car up to Kok Tobe Hill (1,100m) for panoramic sunset and night views of the city, amusement rides, and the famous Beatles bronze monument. Overnight in Almaty.",
    },
    {
      day: 4,
      title: "Medeu Gorge, Shymbulak Ski Resort & Green Bazaar Shopping",
      desc: "Drive to Medeu Gorge, home to the world's highest outdoor Olympic speed skating rink (1,691m). Take the scenic 3-stage gondola cable car to Shymbulak Ski Resort reaching Talgar Pass (3,200m) with panoramic snow-capped mountain views. Return to Almaty to shop for Kazakh dried fruits, spices, and sweets at Green Bazaar and Rakhat Chocolate store. Overnight in Almaty.",
    },
    {
      day: 5,
      title: "Departure from Almaty",
      desc: "After breakfast, check out from the hotel. Transfer to Almaty International Airport for your flight back home.",
    },
  ],

  // ─── Maldives (from old package "Fantastic Maldives Tour Package from India")
  maldives: [
    {
      day: 1,
      title: "Arrival in Maldives & Speedboat Transfer to Island Resort",
      desc: "Arrive at Velana International Airport in Malé. Warm meet and greet by our resort representative and board a speedboat or seaplane across turquoise waters to your private island resort. Check in to your beach villa, sip a welcome drink, and unwind on pristine white sands. Overnight at resort.",
    },
    {
      day: 2,
      title: "Tropical Island Bliss & Optional Water Sports",
      desc: "Wake up to endless ocean views and enjoy a lavish breakfast. Spend your day sunbathing, swimming in crystal lagoons, or indulging in thrilling water activities: guided coral reef snorkeling, kayaking, windsurfing, or banana boat rides. Enjoy a romantic sunset on the beach. Overnight at resort.",
    },
    {
      day: 3,
      title: "Overwater Villa Experience & Traditional Night Fishing",
      desc: "Check into a luxury Overwater Villa with direct lagoon access from your private deck. In the evening, join a traditional Maldivian Night Fishing excursion on a wooden Dhoni boat under the starry sky using hand lines. Have your fresh catch grilled for dinner. Overnight in Overwater Villa.",
    },
    {
      day: 4,
      title: "Day at Leisure, Couple Spa & Sunset Dolphin Cruise",
      desc: "Indulge in a relaxing Balinese couple massage at the overwater spa. In the late afternoon, set sail on a Sunset Dolphin Cruise watching playful spinner dolphins leap alongside the boat against vibrant orange skies. Conclude with a romantic candlelit dinner by the beach. Overnight at resort.",
    },
    {
      day: 5,
      title: "Departure from Maldives",
      desc: "Savor a leisurely breakfast overlooking the ocean. Check out and take the speedboat transfer back to Malé International Airport for your flight back home with unforgettable island memories.",
    },
  ],

  // ─── Sri Lanka (from old package "Romantic Sri Lanka Honeymoon Package")
  "sri-lanka": [
    {
      day: 1,
      title: "Arrival in Colombo & Transfer to Kandy",
      desc: "Arrive at Bandaranaike International Airport in Colombo. Meet our representative and journey to Kandy, the cultural capital. En route, visit the Pinnawala Elephant Orphanage or a traditional Ayurvedic Spice Garden. Arrive in Kandy, check into hotel, and attend an evening Kandyan Cultural Dance performance. Overnight stay in Kandy.",
    },
    {
      day: 2,
      title: "Kandy Sacred Temple of the Tooth & Royal Botanical Gardens",
      desc: "Visit Sri Dalada Maligawa (Temple of the Sacred Tooth Relic), one of Buddhism's most revered shrines. Stroll through the lush 147-acre Peradeniya Royal Botanical Gardens featuring giant bamboo groves and orchid houses. Stroll around Kandy Lake and browse local gem and batik shops. Overnight in Kandy.",
    },
    {
      day: 3,
      title: "Scenic Train to Nuwara Eliya — 'Little England'",
      desc: "Board the world-famous scenic hill country train passing cascading waterfalls, mist-shrouded valleys, and emerald Ceylon tea estates to Nuwara Eliya. Visit a working tea factory and plantation, walk around Gregory Lake, and admire colonial-era British architecture. Overnight in Nuwara Eliya.",
    },
    {
      day: 4,
      title: "Ella Little Adam's Peak & Nine Arches Bridge",
      desc: "Drive to Ella: hike up Little Adam's Peak for panoramic views of Ella Gap. Visit the iconic colonial-era Nine Arches Bridge nestled amidst thick jungle and watch trains cross. Visit Ravana Waterfalls before driving to your coastal resort in Bentota / Galle. Overnight stay in Bentota.",
    },
    {
      day: 5,
      title: "Galle Dutch Fort, Turtle Hatchery & Madu River Boat Safari",
      desc: "Explore the UNESCO World Heritage Galle Dutch Fort with its cobblestone ramparts, lighthouse, and boutique shops. Visit a Sea Turtle Conservation Hatchery and take a scenic mangrove boat safari on Madu River spotting water monitors and cinnamon islanders. Overnight in Bentota.",
    },
    {
      day: 6,
      title: "Colombo City Tour & Departure",
      desc: "Drive to Colombo for a city orientation: visit Gangaramaya Temple, Independence Memorial Square, Galle Face Green, and shop at Odel. Transfer to Colombo International Airport for your onward journey home.",
    },
  ],

  // ─── Rajasthan (Jaipur, Jodhpur & Udaipur)
  rajasthan: [
    {
      day: 1,
      title: "Arrival in Jaipur — The Pink City",
      desc: "Arrive at Jaipur Airport or Railway Station, meet our representative and transfer to your heritage hotel. After fresh up, visit the colorful Bapu Bazaar and Johari Bazaar. In the evening, visit Chokhi Dhani ethnic village resort for traditional Rajasthani folk dances, puppet shows, and a royal Thali dinner. Overnight stay in Jaipur.",
    },
    {
      day: 2,
      title: "Jaipur Royal Forts & Palaces",
      desc: "Full day sightseeing: visit the hilltop Amer Fort (Amber Fort) with an elephant/jeep ride up to the courtyards, photo stop at the floating Jal Mahal, admire the intricate 953 windows of Hawa Mahal (Palace of Winds), explore the City Palace museum, and UNESCO Jantar Mantar astronomical observatory. Overnight in Jaipur.",
    },
    {
      day: 3,
      title: "Jaipur to Jodhpur — The Blue City via Pushkar",
      desc: "Drive to Jodhpur (330 km / 5 hrs). En route, stop in the sacred holy town of Pushkar to visit the rare Lord Brahma Temple and the holy Pushkar Lake. Continue to Jodhpur, check into hotel, and spend a relaxing evening admiring the illuminated Mehrangarh Fort. Overnight in Jodhpur.",
    },
    {
      day: 4,
      title: "Jodhpur Sightseeing: Mehrangarh Fort, Jaswant Thada & Clock Tower",
      desc: "Visit the colossal Mehrangarh Fort towering 400 feet above the city, exploring Sheesh Mahal and Phool Mahal. Visit Jaswant Thada (royal white marble cenotaph) and Umaid Bhawan Palace museum. Wander through the vibrant Sardar Market around the historic Ghanta Ghar (Clock Tower). Overnight in Jodhpur.",
    },
    {
      day: 5,
      title: "Jodhpur to Udaipur — City of Lakes via Ranakpur Jain Temples",
      desc: "Drive to Udaipur (260 km / 5 hrs). En route, visit the spectacular 15th-century Ranakpur Jain Temple complex, renowned for its 1,444 uniquely carved marble pillars. Continue to Udaipur, check into your lakeside hotel, and enjoy an evening sunset boat ride on Lake Pichola past Jag Mandir and Lake Palace. Overnight in Udaipur.",
    },
    {
      day: 6,
      title: "Udaipur Royal Sightseeing",
      desc: "Explore Udaipur: tour the grand City Palace complex, Jagdish Temple, Saheliyon-ki-Bari (Courtyard of Maidens) with ornamental fountains and lotus pools, and Fateh Sagar Lake. Attend the evening Dharohar folk dance show at Bagore Ki Haveli. Overnight in Udaipur.",
    },
    {
      day: 7,
      title: "Departure from Udaipur",
      desc: "After breakfast, check out of hotel. Transfer to Udaipur Maharana Pratap Airport or Railway Station for your return flight or train.",
    },
  ],

  // ─── Himachal Pradesh (Manali & Shimla)
  "himachal-pradesh": [
    {
      day: 1,
      title: "Delhi / Chandigarh to Shimla — Queen of Hills",
      desc: "Pickup from Delhi or Chandigarh and drive up the winding pine-covered hills to Shimla (2,200m). Arrive and check into your hotel. In the evening, stroll along the pedestrian-only Mall Road, visit The Ridge, and admire the neo-Gothic Christ Church. Overnight in Shimla.",
    },
    {
      day: 2,
      title: "Kufri Excursion & Shimla Local Sightseeing",
      desc: "Drive to Kufri (2,600m), Shimla's winter sports capital. Enjoy horse/yak rides, adventure sports, and Himalayan Nature Park. Later, visit Jakhoo Temple (dedicated to Lord Hanuman with a 108-ft statue) and the Viceregal Lodge (Indian Institute of Advanced Study). Overnight in Shimla.",
    },
    {
      day: 3,
      title: "Scenic Drive from Shimla to Manali via Kullu Valley",
      desc: "Drive to Manali (260 km / 7-8 hrs) along the sparkling Beas River. En route, stop at Pandoh Dam, Hanogi Mata Temple, and a Kullu Shawl weaving factory. Try river rafting in Kullu (optional). Arrive in Manali, check in to your mountain resort. Overnight in Manali.",
    },
    {
      day: 4,
      title: "Solang Valley & Atal Tunnel Adventure",
      desc: "Full-day excursion to Solang Valley: enjoy paragliding, zorbing, quad biking, and cable car rides. Drive through the engineering marvel of Atal Tunnel (9.02 km) to Sissu in Lahaul Valley to marvel at snow peaks and waterfalls. (Rohtang Pass subject to NGT permit & weather). Return to Manali for overnight stay.",
    },
    {
      day: 5,
      title: "Manali Local Sightseeing: Hadimba Temple, Vashisht & Old Manali",
      desc: "Visit the 450-year-old wooden Hadimba Devi Temple set in cedar deodar forest, Manu Temple, Tibetan Monasteries, and the natural hot sulphur springs at Vashisht Village. Spend the afternoon exploring cafes and art boutiques in Old Manali. Overnight in Manali.",
    },
    {
      day: 6,
      title: "Departure from Manali",
      desc: "After breakfast, check out from the hotel. Drive to Chandigarh or Delhi for your onward journey carrying crisp mountain memories.",
    },
  ],

  // ─── Ladakh (Leh, Nubra Valley & Pangong Lake)
  ladakh: [
    {
      day: 1,
      title: "Arrival in Leh (3,500m) & Acclimatization",
      desc: "Arrive at Kushok Bakula Rimpochee Airport in Leh. Transfer to hotel. Full day of complete rest is strictly mandatory for high-altitude acclimatization. In the evening, take a gentle walk around Leh Main Bazaar and visit Shanti Stupa for sunset views over Leh town. Overnight in Leh.",
    },
    {
      day: 2,
      title: "Leh Sham Valley Tour: Hall of Fame, Magnetic Hill & Sangam",
      desc: "Visit the Hall of Fame war museum, Kali Mata Temple, Gurudwara Pathar Sahib, and the gravity-defying Magnetic Hill. Continue to the confluence (Sangam) of the turquoise Indus and muddy Zanskar rivers. Visit the 1,000-year-old Alchi Monastery. Return to Leh. Overnight in Leh.",
    },
    {
      day: 3,
      title: "Leh to Nubra Valley via Khardung La Pass (5,359m)",
      desc: "Drive across Khardung La Pass (one of the world's highest motorable roads at 17,582 ft) into Nubra Valley ('Valley of Flowers'). Arrive at Hunder and ride unique double-humped Bactrian camels on the high-altitude sand dunes. Visit Diskit Monastery with its towering 32m Maitreya Buddha statue. Overnight in Nubra camp/hotel.",
    },
    {
      day: 4,
      title: "Nubra Valley to Pangong Lake via Shyok River Route",
      desc: "Drive along the wild Shyok River route to the world-famous high-altitude saltwater Pangong Lake (4,250m). Arrive and be captivated by the lake's color shifting from deep blue to turquoise and green. Stroll along the banks where the climax of '3 Idiots' was filmed. Overnight in Pangong camp under a canopy of millions of stars.",
    },
    {
      day: 5,
      title: "Pangong Lake Sunrise to Leh via Chang La Pass (5,360m)",
      desc: "Witness a breathtaking sunrise over Pangong Lake. After breakfast, drive back to Leh crossing Chang La Pass (17,590 ft). En route, visit the magnificent cliffside Thiksey Monastery (resembling Tibet's Potala Palace) and Shey Palace. Evening free in Leh. Overnight in Leh.",
    },
    {
      day: 6,
      title: "Departure from Leh",
      desc: "Early morning transfer to Leh Airport for your return flight, enjoying aerial views of the snow-crested Himalayas.",
    },
  ],

  // ─── Uttarakhand (Rishikesh, Mussoorie & Haridwar)
  uttarakhand: [
    {
      day: 1,
      title: "Arrival in Dehradun / Haridwar & Transfer to Rishikesh",
      desc: "Pickup from Dehradun Airport or Haridwar Railway Station and transfer to Rishikesh (Yoga Capital of the World). Check into your hotel/resort by the Ganges. In the evening, visit Triveni Ghat to witness the divine Maha Ganga Aarti with chanting, ringing bells, and floating earthen oil lamps. Overnight in Rishikesh.",
    },
    {
      day: 2,
      title: "Rishikesh Adventure & Iconic Suspension Bridges",
      desc: "Morning exhilarating white water rafting on the Ganges (16 km Shivpuri to Rishikesh) with cliff jumping. Visit the iconic suspension bridges Ram Jhula and Lakshman Jhula, the Beatles Ashram (Chaurasi Kutia) adorned with graffiti, and Parmarth Niketan. Enjoy healthy organic cafes in Tapovan. Overnight in Rishikesh.",
    },
    {
      day: 3,
      title: "Rishikesh to Mussoorie — Queen of Hills",
      desc: "Drive to Mussoorie (80 km / 2.5 hrs). En route, stop at Sahastradhara sulphur water springs or Robber's Cave in Dehradun. Arrive in Mussoorie, check into your hotel. Stroll along the vibrant Mall Road and Kulri Bazaar in the evening. Overnight in Mussoorie.",
    },
    {
      day: 4,
      title: "Mussoorie Sightseeing: Kempty Falls, Gun Hill & Lal Tibba",
      desc: "Visit the roaring Kempty Falls for a refreshing dip, ride the ropeway cable car to Gun Hill (second highest peak of Mussoorie) for 360-degree Himalayan views, visit Company Garden and Cloud's End. In the evening, visit Lal Tibba in Landour for sunset and stop by Char Dukan for pancakes. Overnight in Mussoorie.",
    },
    {
      day: 5,
      title: "Departure via Dehradun",
      desc: "After breakfast, check out and drive down to Dehradun Airport or Haridwar Railway Station for your onward journey home.",
    },
  ],

  // ─── Spiti Valley (Epic Himalayan Circuit)
  spiti: [
    {
      day: 1,
      title: "Shimla to Kalpa via Sangla & Kinnaur Valley",
      desc: "Drive from Shimla along the Sutlej River through Kinnaur's carved cliff roads into Kalpa. View the sacred Kinner Kailash peak (6,050m) directly from your balcony. Overnight in Kalpa.",
    },
    {
      day: 2,
      title: "Kalpa to Nako & Tabo Monastery (1,000-Year-Old UNESCO Site)",
      desc: "Enter Spiti Valley crossing the Khab confluence. Visit the high-altitude Nako Lake and the 1,000-year-old Tabo Monastery, known as the 'Ajanta of the Himalayas' for its preserved ancient frescoes and stucco statues. Overnight in Tabo.",
    },
    {
      day: 3,
      title: "Tabo to Dhankar Monastery & Kaza",
      desc: "Visit the dramatic cliff-hanging Dhankar Monastery perched precariously on a rock spur overlooking the Pin and Spiti river confluence. Drive to Kaza, the administrative headquarters of Spiti. Check into hotel and explore the local market. Overnight in Kaza.",
    },
    {
      day: 4,
      title: "Key Monastery, Kibber, Chicham Bridge & Highest Villages",
      desc: "Visit the iconic multi-tiered Key Gompa (monastery) perched at 4,166m. Cross Chicham Bridge (Asia's highest suspension bridge at 4,037m) to Kibber. Visit Hikkim (world's highest post office at 4,440m to post a postcard), Komic (world's highest motorable village), and Langza (fossil village with giant Buddha statue). Overnight in Kaza.",
    },
    {
      day: 5,
      title: "Kaza to Chandratal Lake ('Moon Lake') via Kunzum Pass (4,590m)",
      desc: "Drive over the rugged Kunzum Pass (15,060 ft) with prayer flags fluttering. Trek to the mesmerizing crescent-shaped Chandratal Lake reflecting snow peaks. Stay in luxury tents near the lake under crystal-clear starry skies. Overnight at Chandratal camp.",
    },
    {
      day: 6,
      title: "Chandratal to Manali via Atal Tunnel & Departure",
      desc: "Drive across rough riverbeds of Batal and Gramphu, cross the Atal Tunnel, and reach Manali for departure onward to Delhi or Chandigarh.",
    },
  ],

  // ─── Meghalaya (Cherrapunji, Shillong, Dawki)
  meghalaya: [
    {
      day: 1,
      title: "Arrival at Guwahati & Transfer to Shillong ('Scotland of the East')",
      desc: "Pickup from Guwahati Airport/Railway Station. Drive to Shillong (100 km / 3 hrs). En route, stop at the picturesque Umiam Lake (Barapani) for watersports and photography. Arrive in Shillong, check into hotel, and visit Police Bazar for shopping and local Khasi street food. Overnight in Shillong.",
    },
    {
      day: 2,
      title: "Shillong to Cherrapunji (Sohra) via Waterfalls & Mawsmai Cave",
      desc: "Drive to Cherrapunji, one of the wettest places on earth. Visit Elephant Falls, Shillong Peak, Mawkdok Dympep Valley viewpoint with ziplining, roaring Nohkalikai Falls (India's tallest plunge waterfall), Seven Sisters Falls, and explore the limestone formations inside Mawsmai Cave. Overnight in Cherrapunji.",
    },
    {
      day: 3,
      title: "Trek to Double Decker Living Root Bridge (Nongriat)",
      desc: "Embark on an iconic trek down 3,000 stone steps through lush tropical jungle and suspension bridges to the UNESCO Double Decker Living Root Bridge in Nongriat village, bio-engineered from living rubber tree roots. Swim in natural turquoise pools at Rainbow Falls. Trek back or stay overnight in Cherrapunji.",
    },
    {
      day: 4,
      title: "Mawlynnong (Asia's Cleanest Village) & Dawki Umngot River",
      desc: "Drive to Mawlynnong, recognized as Asia's Cleanest Village, with bamboo dustbins and flower-lined streets. Walk on the Single Living Root Bridge in Riwai. Continue to Dawki on the Indo-Bangladesh border and take a boat ride on the crystal-clear Umngot River, where boats appear to float on air. Overnight in Dawki / Shnongpdeng riverside camp.",
    },
    {
      day: 5,
      title: "Krang Shuri Waterfalls & Return to Shillong",
      desc: "Visit the stunning turquoise-blue Krang Shuri Waterfalls in Jowai for swimming and photography. Return to Shillong: visit Don Bosco Museum and Ward's Lake. Overnight in Shillong.",
    },
    {
      day: 6,
      title: "Departure via Kamakhya Temple Guwahati",
      desc: "After breakfast, check out and drive to Guwahati. Visit the sacred Kamakhya Temple atop Nilachal Hill before transferring to Guwahati Airport for your flight back home.",
    },
  ],

  // ─── Sikkim (Gangtok, Tsomgo Lake & North Sikkim)
  sikkim: [
    {
      day: 1,
      title: "Arrival at Bagdogra / NJP & Transfer to Gangtok",
      desc: "Pickup from Bagdogra Airport or New Jalpaiguri (NJP) Railway Station. Drive along the Teesta River to Gangtok (125 km / 4.5 hrs). Arrive and check into your hotel. In the evening, stroll along the pedestrian-only MG Marg, lined with cafes, bars, and souvenir stores. Overnight in Gangtok.",
    },
    {
      day: 2,
      title: "Excursion to Sacred Tsomgo Lake & Baba Mandir (Optional Nathula Pass)",
      desc: "Drive to high-altitude glacial Tsomgo (Changu) Lake (3,753m), sacred to locals and surrounded by rugged snow mountains. Visit the Baba Harbhajan Singh Memorial Temple. (Optional permit trip to Nathula Pass on the Indo-China border). Return to Gangtok. Overnight in Gangtok.",
    },
    {
      day: 3,
      title: "Gangtok to Lachen (North Sikkim) via Seven Sister Waterfalls",
      desc: "Morning pickup from Gangtok and scenic drive to Lachen (120 km / 6 hrs) in North Sikkim. En route, stop at Singhik viewpoint, Seven Sister Waterfalls, and Chungthang confluence. Arrive in the quaint wooden mountain village of Lachen (2,750m). Overnight in Lachen.",
    },
    {
      day: 4,
      title: "Gurudongmar Lake (5,430m) & Transfer to Lachung",
      desc: "Early morning drive to Gurudongmar Lake, one of the world's highest freshwater alpine lakes sacred to Sikhs, Buddhists, and Hindus with stunning views of Mount Siniolchu. Return to Lachen for lunch and drive to Lachung village. Overnight in Lachung.",
    },
    {
      day: 5,
      title: "Yumthang Valley ('Valley of Flowers') & Return to Gangtok",
      desc: "Visit Yumthang Valley (3,564m), famous for blooming rhododendrons, hot springs, and grazing yaks against snow-capped peaks. (Optional visit to Zero Point / Yumesamdong at 15,300 ft). Drive back to Gangtok by evening. Overnight in Gangtok.",
    },
    {
      day: 6,
      title: "Departure from Gangtok via Bagdogra",
      desc: "After breakfast, check out and transfer to Bagdogra Airport or NJP Railway Station for your return journey.",
    },
  ],

  // ─── Europe (Grand European Highlights)
  europe: [
    {
      day: 1,
      title: "Arrival in Paris — City of Lights",
      desc: "Arrive at Paris Charles de Gaulle Airport. Meet your tour manager and transfer to your hotel. Evening Seine River cruise admiring the illuminated Eiffel Tower, Notre Dame Cathedral, and Louvre Palace. Overnight in Paris.",
    },
    {
      day: 2,
      title: "Paris City Tour & Eiffel Tower Summit",
      desc: "Guided tour covering Champs-Élysées, Arc de Triomphe, Place de la Concorde, and Opera Garnier. Ascend to the 2nd/3rd level of the iconic Eiffel Tower for panoramic views over Paris. Free time to explore Montmartre and Sacré-Cœur Basilica. Overnight in Paris.",
    },
    {
      day: 3,
      title: "Paris to Central Switzerland via Alsace",
      desc: "Drive through the picturesque vineyards of Alsace into Switzerland. Arrive in the scenic Lucerne region surrounded by mountains and Lake Lucerne. Check into your alpine hotel. Overnight in Central Switzerland.",
    },
    {
      day: 4,
      title: "Mount Titlis Rotair Cable Car & Lucerne City Tour",
      desc: "Ascend Mount Titlis (3,020m) on the world's first revolving cable car — the Rotair. Walk through the Glacier Cave and cross the Titlis Cliff Walk suspension bridge. In the afternoon, explore Lucerne: Chapel Bridge (Kapellbrücke), Lion Monument, and Lake Lucerne. Overnight in Switzerland.",
    },
    {
      day: 5,
      title: "Jungfraujoch — Top of Europe Excursion",
      desc: "Cogwheel train or Eiger Express tricable gondola up to Jungfraujoch (3,454m), the highest railway station in Europe. Step out onto the Sphinx Observation Deck overlooking the Aletsch Glacier, visit the Ice Palace, and explore Interlaken. Overnight in Switzerland.",
    },
    {
      day: 6,
      title: "Switzerland to Venice — The Floating City",
      desc: "Cross the scenic Gotthard pass into northern Italy. Arrive in Venice, take a private water taxi to St. Mark's Square, admire the Doge's Palace, Bridge of Sighs, and enjoy a romantic gondola ride through narrow canals. Overnight in Venice / Mestre.",
    },
    {
      day: 7,
      title: "Venice to Florence & Pisa",
      desc: "Drive across Tuscany to Florence (Cradle of the Renaissance): visit the Duomo, Giotto's Campanile, and Ponte Vecchio. Continue to Pisa to marvel at the world-famous Leaning Tower of Pisa on the Field of Miracles. Overnight in Tuscany.",
    },
    {
      day: 8,
      title: "Rome & Vatican City Exploration",
      desc: "Arrive in Rome. Visit Vatican City: St. Peter's Basilica and St. Peter's Square. Tour ancient Rome: photo stop at the Colosseum, Roman Forum, toss a coin into the Trevi Fountain, and visit the Pantheon and Spanish Steps. Overnight in Rome.",
    },
    {
      day: 9,
      title: "Departure from Rome",
      desc: "After breakfast, transfer to Rome Fiumicino International Airport for your return flight home.",
    },
  ],

  // ─── Switzerland (Dreamy Alpine Escapes)
  switzerland: [
    {
      day: 1,
      title: "Arrival in Zurich & Transfer to Lucerne",
      desc: "Arrive at Zurich Airport. Board the Swiss scenic train to Lucerne nestled on Lake Lucerne. Check into your hotel. Walk across the 14th-century wooden Chapel Bridge, visit the Lion Monument, and take an evening boat cruise on Lake Lucerne. Overnight in Lucerne.",
    },
    {
      day: 2,
      title: "Mount Pilatus Golden Round Trip",
      desc: "Embark on the Golden Round Trip: scenic boat ride on Lake Lucerne, ascend Mount Pilatus (2,132m) on the world's steepest cogwheel railway (48% gradient), enjoy panoramic views across 73 alpine peaks, and descend via aerial cable car and gondola. Overnight in Lucerne.",
    },
    {
      day: 3,
      title: "Interlaken & Lauterbrunnen Valley of 72 Waterfalls",
      desc: "Train to Interlaken situated between Lake Thun and Lake Brienz. Take a short excursion into Lauterbrunnen Valley surrounded by vertical cliff faces and 72 waterfalls including the roaring Staubbach Falls and Trümmelbach glacial waterfalls inside the mountain. Overnight in Interlaken.",
    },
    {
      day: 4,
      title: "Jungfraujoch — Top of Europe",
      desc: "Ride the state-of-the-art Eiger Express cable car from Grindelwald Terminal up to Eiger Glacier station, then board the cogwheel train to Jungfraujoch (3,454m). Experience eternal snow and ice, the Sphinx Terrace overlooking the Aletsch Glacier, and the Ice Palace sculptures. Overnight in Interlaken.",
    },
    {
      day: 5,
      title: "Zermatt & Iconic Matterhorn",
      desc: "Scenic train journey to the car-free mountain resort of Zermatt. Take the Gornergrat cogwheel railway up to 3,089m for breathtaking up-close views of the pyramid-shaped Matterhorn peak and surrounding glaciers. Overnight in Zermatt.",
    },
    {
      day: 6,
      title: "Glacier Express Route to Zurich",
      desc: "Travel along portions of the world-famous Glacier Express panoramic route through the Swiss cantons back to Zurich. Explore Bahnhofstrasse luxury shopping and the historic Old Town (Altstadt). Overnight in Zurich.",
    },
    {
      day: 7,
      title: "Departure from Zurich",
      desc: "After breakfast, transfer to Zurich Airport for your flight back home.",
    },
  ],

  // ─── Australia (Sydney & Gold Coast)
  australia: [
    {
      day: 1,
      title: "Arrival in Sydney — Harbour City",
      desc: "Arrive at Sydney Kingsford Smith Airport. Transfer to your hotel and check in. Stroll through Darling Harbour, Barangaroo, and enjoy dinner with waterfront views. Overnight in Sydney.",
    },
    {
      day: 2,
      title: "Sydney Opera House, Harbour Bridge & Bondi Beach",
      desc: "Guided tour of the world-famous Sydney Opera House. Drive through The Rocks historic district, Mrs Macquarie's Chair for iconic photos, and take the scenic coastal walk along Bondi Beach. In the evening, enjoy a sunset Sydney Harbour dinner cruise. Overnight in Sydney.",
    },
    {
      day: 3,
      title: "Blue Mountains & Scenic World Excursion",
      desc: "Full-day tour to the UNESCO Blue Mountains: marvel at the Three Sisters rock formation in Jamison Valley. Ride the Scenic Railway (world's steepest passenger railway), Scenic Cableway, and Scenic Skyway with glass floor above the rainforest canopy. Visit Featherdale Wildlife Park to hand-feed kangaroos and meet koalas. Overnight in Sydney.",
    },
    {
      day: 4,
      title: "Flight from Sydney to Gold Coast",
      desc: "Transfer to Sydney Airport and fly to the Gold Coast. Check into your hotel in Surfers Paradise. Spend the afternoon lounging on golden beaches and swimming in the Pacific surf. In the evening, visit SkyPoint Observation Deck on the 77th floor of Q1 tower for 360-degree coastal night views. Overnight in Gold Coast.",
    },
    {
      day: 5,
      title: "Warner Bros. Movie World Experience",
      desc: "Spend an action-packed day at Warner Bros. Movie World: ride world-class roller coasters like DC Rivals HyperCoaster, Superman Escape, and Green Lantern. Watch the Hollywood Stunt Driver show and meet iconic DC Superheroes and Looney Tunes characters. Overnight in Gold Coast.",
    },
    {
      day: 6,
      title: "Sea World Marine Theme Park & Dolphin Show",
      desc: "Full day at Sea World Gold Coast: see polar bears, penguins, sharks, and watch the spectacular Affection Dolphin presentation. Experience thrilling flume rides and marine educational encounters. Overnight in Gold Coast.",
    },
    {
      day: 7,
      title: "Departure from Gold Coast / Brisbane",
      desc: "After breakfast, check out and transfer to Brisbane or Gold Coast Airport for your onward flight home.",
    },
  ],

  // ─── Japan (Tokyo & Kyoto Explorer)
  japan: [
    {
      day: 1,
      title: "Arrival in Tokyo — Land of the Rising Sun",
      desc: "Arrive at Tokyo Narita or Haneda Airport. Transfer to your hotel via the Limousine Bus or Narita Express. Check in and rest. In the evening, take a stroll through the neon-drenched streets of Shinjuku or Shibuya Crossing. Overnight in Tokyo.",
    },
    {
      day: 2,
      title: "Tokyo Highlights: Senso-ji, Meiji Shrine & Shibuya Crossing",
      desc: "Visit Senso-ji, Tokyo's oldest Buddhist temple in Asakusa, and browse traditional Nakamise shopping street. Visit the tranquil Meiji Jingu Shrine set inside an evergreen forest in Harajuku. Walk through trendy Takeshita Street and experience the world's busiest pedestrian crossing at Shibuya Crossing alongside the Hachiko statue. Overnight in Tokyo.",
    },
    {
      day: 3,
      title: "Mount Fuji & Lake Kawaguchiko Day Tour",
      desc: "Day trip to Mount Fuji: drive up to Mt. Fuji 5th Station (2,300m) for breathtaking panoramic vistas above the clouds. Cruise on Lake Kawaguchiko reflecting Mt. Fuji, ride the Mt. Fuji Panoramic Ropeway, and visit the traditional thatched-roof Oshino Hakkai spring ponds. Return to Tokyo. Overnight in Tokyo.",
    },
    {
      day: 4,
      title: "Bullet Train (Shinkansen) to Kyoto — Cultural Capital",
      desc: "Board the high-speed Shinkansen Bullet Train to Kyoto (reaching speeds of 320 km/h). Check into hotel. Visit Fushimi Inari Shrine and walk through the mesmerizing corridor of over 10,000 bright vermilion Torii gates climbing Mount Inari. In the evening, take a quiet walk through the historic Gion geisha district. Overnight in Kyoto.",
    },
    {
      day: 5,
      title: "Kinkaku-ji (Golden Pavilion) & Arashiyama Bamboo Grove",
      desc: "Visit the stunning Kinkaku-ji (Golden Pavilion), completely covered in gold leaf and reflecting in the pond. Travel to western Kyoto to walk through the towering green stalks of Arashiyama Bamboo Grove, visit Tenryu-ji Zen temple gardens, and cross Togetsukyo Bridge. Overnight in Kyoto.",
    },
    {
      day: 6,
      title: "Day Trip to Nara Deer Park & Osaka Castle",
      desc: "Short train to Nara: visit Todai-ji Temple housing the Great Bronze Buddha (Daibutsu) and bow to free-roaming sacred sika deer in Nara Park. Continue to Osaka: visit Osaka Castle and explore Dotonbori's famous neon food district (tasting Takoyaki and Okonomiyaki). Return to Kyoto for overnight stay.",
    },
    {
      day: 7,
      title: "Departure from Osaka / Tokyo",
      desc: "Check out after breakfast. Transfer to Kansai International Airport (KIX) in Osaka or take the Shinkansen back to Tokyo for your flight home.",
    },
  ],

  // ─── Arunachal Pradesh (Tawang & Ziro Valley)
  "arunachal-pradesh": [
    {
      day: 1,
      title: "Arrival at Guwahati & Transfer to Bhalukpong",
      desc: "Arrive at Guwahati Airport/Railway Station. Complete Inner Line Permit (ILP) formalities and drive to Bhalukpong (240 km / 5 hrs) on the border of Assam and Arunachal Pradesh. Check into hotel along the Kameng River. Overnight in Bhalukpong.",
    },
    {
      day: 2,
      title: "Bhalukpong to Dirang via Tipi Orchidarium",
      desc: "Drive to Dirang (140 km / 4.5 hrs). En route, visit the Tipi Orchid Research Centre hosting over 500 species of orchids. In Dirang, explore the 500-year-old Dirang Dzong fort village and hot water springs. Overnight in Dirang.",
    },
    {
      day: 3,
      title: "Dirang to Tawang via Sela Pass (4,170m) & Jaswant Garh",
      desc: "Drive across the snow-clad Sela Pass (13,700 ft) past frozen Sela Lake. Pay homage at Jaswant Garh War Memorial honoring hero Jaswant Singh Rawat (1962 war). Stop at the magnificent Nuranang (Jang) Waterfalls cascading 100 meters. Arrive in Tawang (3,048m). Overnight in Tawang.",
    },
    {
      day: 4,
      title: "Tawang Monastery, Urgelling & War Memorial",
      desc: "Visit the 400-year-old Tawang Monastery (Galden Namgyal Lhatse), the largest Buddhist monastery in India and second largest in the world. Visit Urgelling Monastery (birthplace of the 6th Dalai Lama) and attend the solemn evening sound and light show at Tawang War Memorial. Overnight in Tawang.",
    },
    {
      day: 5,
      title: "Bum La Pass (Indo-China Border) & Madhuri Lake Excursion",
      desc: "Full-day excursion by local 4x4 to Bum La Pass (15,200 ft) on the Indo-China border. Visit Sangetsar Lake (popularly known as Madhuri Lake after the movie 'Koyla') with dead tree trunks emerging from the water. Return to Tawang. Overnight in Tawang.",
    },
    {
      day: 6,
      title: "Tawang to Bomdila",
      desc: "Drive back towards Bomdila (180 km / 6 hrs). Visit Bomdila Monastery (Gentse Gaden Rabgyel Lling) and enjoy panoramic views of the Eastern Himalayan peaks from Bomdila viewpoint. Overnight in Bomdila.",
    },
    {
      day: 7,
      title: "Bomdila to Guwahati & Departure",
      desc: "Early morning drive back to Guwahati (280 km / 7-8 hrs). Transfer to Guwahati Airport for your return flight home.",
    },
  ],

  // ─── Nagaland (Hornbill Festival & Dzukou Valley)
  nagaland: [
    {
      day: 1,
      title: "Arrival at Dimapur & Transfer to Kohima",
      desc: "Arrive at Dimapur Airport / Railway Station. Complete Inner Line Permit (ILP) check and drive up to Kohima (74 km / 2.5 hrs), the capital of Nagaland perched at 1,444m. Check into hotel and relax. In the evening, explore Kohima Night Bazaar. Overnight in Kohima.",
    },
    {
      day: 2,
      title: "Kohima War Cemetery & Kisama Heritage Village (Hornbill Venue)",
      desc: "Visit the historic Kohima Commonwealth War Cemetery dedicated to soldiers of the Battle of Kohima (WWII). Visit the Kohima Cathedral and State Museum. Drive to Kisama Heritage Village, venue of the famous Hornbill Festival, to explore traditional morungs (tribal huts) of all 17 Naga tribes. Overnight in Kohima.",
    },
    {
      day: 3,
      title: "Trek to Dzukou Valley — Valley of Flowers",
      desc: "Drive to Viswema village and begin the breathtaking trek to Dzukou Valley (2,452m), famous for rolling emerald-green hills, natural caves, meandering streams, and seasonal Dzukou lilies. Spend the day admiring this untouched natural paradise. Overnight in Dzukou rest house / camp.",
    },
    {
      day: 4,
      title: "Dzukou Valley to Khonoma Green Village",
      desc: "Trek down from Dzukou Valley and drive to Khonoma, India's first Green Village. Learn about the Angami tribe's sustainable conservation practices, alder agriculture, and heroic resistance against British colonization. Overnight homestay in Khonoma.",
    },
    {
      day: 5,
      title: "Khonoma to Dimapur & Departure",
      desc: "After breakfast, drive down to Dimapur. Visit Kachari Ruins (10th-century monolithic mushroom pillars) before transferring to Dimapur Airport for your return journey.",
    },
  ],

  // ─── Bhutan (from old package "Bhutan Itinerary from India: Explore the Majestic Tiger’s Nest")
  bhutan: [
    {
      day: 1,
      title: "Arrival at Bagdogra — Transfer to Phuentsholing",
      desc: "Land at Bagdogra Airport, meet our representative and board a private transfer to the Bhutan border. Cross into Phuentsholing, complete immigration permit formalities, check into hotel, and spend a peaceful evening exploring the border town. Overnight in Phuentsholing.",
    },
    {
      day: 2,
      title: "Phuentsholing to Thimphu — Capital City",
      desc: "After breakfast, embark on a scenic mountain drive to Thimphu (170 km / 5 hrs) through lush hills, waterfalls, and pine forests. Stop at Chuzom Bridge to view the confluence of the Paro and Thimphu rivers. Check into hotel in Thimphu and explore the local handicraft market. Overnight in Thimphu.",
    },
    {
      day: 3,
      title: "Full-Day Thimphu Local Sightseeing",
      desc: "Tour Thimphu: visit the National Memorial Chorten, the gigantic 51m bronze Buddha Dordenma (Buddha Point), Simtokha Dzong, Motithang Takin Preserve (Bhutan's national animal), and Tashichho Dzong (seat of government and religion). In the evening, visit the National Handicrafts Emporium. Overnight in Thimphu.",
    },
    {
      day: 4,
      title: "Thimphu to Paro — Tachogang Lhakhang Visit",
      desc: "Drive to Paro (50 km / 1.5 hrs). En route, cross the historic 15th-century iron suspension bridge at Tachogang Lhakhang. Arrive in Paro, check into hotel, visit Ta Dzong (National Museum of Bhutan) and Rinpung Dzong. Enjoy leisure time in Paro town. Overnight in Paro.",
    },
    {
      day: 5,
      title: "Hike to Tiger’s Nest (Taktsang Monastery)",
      desc: "The highlight of Bhutan! Embark on an exhilarating hike up to Taktsang Monastery (Tiger's Nest), clinging dramatically to a granite cliff 900 meters above Paro Valley. Meditate in ancient cave shrines and enjoy panoramic Himalayan views. Return to Paro for evening leisure. Overnight in Paro.",
    },
    {
      day: 6,
      title: "Sightseeing in Paro & Transfer to Phuentsholing",
      desc: "Visit Drukgyel Dzong (historic fortress ruins) and Kyichu Lhakhang (one of Bhutan's oldest 7th-century temples). Afterwards, drive back to Phuentsholing for your overnight stay.",
    },
    {
      day: 7,
      title: "Departure: Phuentsholing to Bagdogra Airport",
      desc: "After morning breakfast, check out and drive back to Bagdogra Airport for your flight home, carrying the peace and spiritual bliss of Bhutan.",
    },
  ],
};

export function getItinerary(slug: string, name: string): ItineraryDay[] {
  const normalized = slug.toLowerCase().trim();
  if (DESTINATION_ITINERARIES[normalized]) {
    return DESTINATION_ITINERARIES[normalized];
  }
  // Default fallback
  return [
    { day: 1, title: `Arrival in ${name}`, desc: `Welcome to ${name}! Transfer to your hotel. Evening orientation walk. Welcome dinner with local cuisine.` },
    { day: 2, title: "Day Excursion & Sightseeing", desc: `Full-day guided sightseeing covering the top landmarks of ${name}. Lunch at a local restaurant, photography stops.` },
    { day: 3, title: "Adventure & Local Culture", desc: "Immerse yourself in the local culture. Visit markets, try regional food, enjoy an optional adventure activity." },
    { day: 4, title: "Leisure Day & Hidden Gems", desc: "Free morning to explore at your own pace. Afternoon guided visit to lesser-known, off-beat spots." },
    { day: 5, title: "Departure", desc: `Check-out after breakfast. Transfer to the airport. Fond farewell — see you on the next adventure!` },
  ];
}
