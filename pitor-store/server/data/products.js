export const categories = [
  { id: "electronics", name: "Electronics", icon: "📱" },
  { id: "fashion", name: "Fashion", icon: "🧥" },
  { id: "home", name: "Home & Living", icon: "🛋️" },
  { id: "beauty", name: "Beauty", icon: "🧴" },
  { id: "sports", name: "Sports", icon: "👟" },
  { id: "toys", name: "Toys & Games", icon: "🧸" },
  { id: "automotive", name: "Automotive", icon: "🚗" },
  { id: "books", name: "Books", icon: "📚" },
];

const p = (id, name, category, price, mrp, rating, reviews, image, bestSeller, description) => ({
  id, name, category, price, mrp, rating, reviews, image, tint: "#f5f5f5", bestSeller, description,
});

export const products = [
  // Electronics
  p(1,  "boAt Airdopes 141 TWS Earbuds",       "electronics",  1299,  2990, 4.1, 85241, "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80", true,  "Bluetooth 5.0 earbuds with 42H total playback, IPX4 water resistance and ASAP charge."),
  p(2,  "Noise ColorFit Pro 4 Smart Watch",     "electronics",  2499,  5999, 4.2, 32100, "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", true,  "1.72\" HD display, SpO2, heart rate, 100+ sports modes and 7-day battery life."),
  p(3,  "Canon EOS 1500D DSLR Camera",          "electronics", 34990, 49990, 4.5,  9870, "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80", true,  "24.1MP APS-C sensor, Full HD video, Wi-Fi and NFC with 18-55mm kit lens."),
  p(4,  "JBL Flip 6 Bluetooth Speaker",         "electronics",  8999, 11999, 4.6, 14230, "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80", false, "IP67 waterproof, 12H playtime, PartyBoost for stereo pairing."),
  p(5,  "OnePlus Nord CE 3 Lite 5G",            "electronics", 19999, 24999, 4.3, 67800, "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80", true,  "108MP camera, 5000mAh battery, 67W SUPERVOOC charging, Snapdragon 695."),
  p(6,  "HP 15s Laptop Intel Core i5",          "electronics", 52990, 64990, 4.4, 23400, "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80", true,  "15.6\" FHD, 16GB RAM, 512GB SSD, Windows 11, Intel Iris Xe Graphics."),
  p(7,  "Sony WH-1000XM5 Headphones",           "electronics", 24990, 34990, 4.7,  8920, "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80", true,  "Industry-leading noise cancellation, 30H battery, multipoint connection."),
  p(8,  "Logitech MX Master 3S Mouse",          "electronics",  8995, 10995, 4.6,  5430, "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80", false, "8000 DPI, MagSpeed scroll, quiet clicks, works on any surface."),
  p(9,  "Samsung 32\" 4K Smart Monitor",        "electronics", 28990, 39990, 4.4,  3210, "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80", false, "UHD 4K, HDR10+, USB-C 65W charging, built-in speakers."),
  p(10, "Kindle Paperwhite 16GB",               "electronics",  9999, 13999, 4.6, 41200, "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80", false, "6.8\" display, adjustable warm light, waterproof, weeks of battery life."),

  // Fashion
  p(11, "Levi's 511 Slim Fit Jeans",            "fashion",  2999,  4999, 4.3, 18900, "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80", true,  "Slim fit below waist, sits below waist, slim through hip and thigh."),
  p(12, "Nike Air Max 270 Sneakers",            "fashion",  8995, 12995, 4.5, 12300, "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", true,  "Max Air unit in heel, breathable mesh upper, foam midsole for all-day comfort."),
  p(13, "Allen Solly Formal Shirt",             "fashion",  1299,  2499, 4.2, 23400, "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&q=80", false, "Regular fit, 100% cotton, full sleeves, spread collar."),
  p(14, "Roadster Oversized Hoodie",            "fashion",  1499,  2999, 4.1, 34500, "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&q=80", false, "Oversized fit, fleece fabric, kangaroo pocket, ribbed cuffs."),
  p(15, "Fastrack Analog Watch",                "fashion",  1995,  3495, 4.0, 28900, "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80", false, "Stainless steel case, mineral glass, water resistant up to 30m."),
  p(16, "Wildcraft Trekking Backpack 45L",      "fashion",  2499,  4499, 4.4,  9870, "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80", false, "Waterproof, padded shoulder straps, multiple compartments, rain cover."),
  p(17, "Puma Men's Running T-Shirt",           "fashion",   799,  1599, 4.2, 45600, "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80", false, "dryCELL technology, slim fit, reflective logo, moisture-wicking fabric."),
  p(18, "Adidas Ultraboost 22 Shoes",           "fashion",  9999, 15999, 4.6,  7800, "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80", true,  "BOOST midsole, Primeknit+ upper, Continental rubber outsole."),

  // Home & Living
  p(19, "Prestige Iris 750W Mixer Grinder",     "home",  2495,  3995, 4.3, 56700, "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&q=80", true,  "3 jars, 3 speed control with incher, stainless steel blades."),
  p(20, "Philips Air Fryer HD9200",             "home",  5995,  8995, 4.5, 34200, "https://images.unsplash.com/photo-1648146956341-d4e0e5e3e5e5?w=400&q=80", false, "4.1L capacity, Rapid Air technology, 90% less fat, 7 presets."),
  p(21, "IKEA KALLAX Shelf Unit",               "home",  6999, 10999, 4.4,  8900, "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80", false, "4 compartments, can be used horizontally or vertically, 77x77cm."),
  p(22, "Milton Thermosteel Flask 1L",          "home",   899,  1499, 4.5, 89000, "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80", false, "Keeps hot 24H, cold 48H, stainless steel inner, leak-proof lid."),
  p(23, "Bajaj 1200mm Ceiling Fan",             "home",  2199,  3499, 4.2, 23400, "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", false, "Energy efficient, 3 blades, 5 speed regulator, 2-year warranty."),
  p(24, "Solimo Microfibre Comforter",          "home",  1299,  2499, 4.3, 45600, "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80", false, "Double size, 233 GSM, machine washable, anti-allergic filling."),
  p(25, "Wonderchef Granite Cookware Set",      "home",  3499,  5999, 4.4, 12300, "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80", false, "5-piece set, non-stick granite coating, induction compatible, PFOA free."),
  p(26, "Dyson V8 Cordless Vacuum",             "home", 34900, 44900, 4.6,  5670, "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400&q=80", true,  "40 min run time, HEPA filtration, converts to handheld, 115 AW suction."),

  // Beauty
  p(27, "Lakme Absolute Skin Natural Mousse",   "beauty",  349,   699, 4.1, 67800, "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80", false, "SPF 8, 25g, natural finish, enriched with vitamin B3."),
  p(28, "Mamaearth Vitamin C Face Serum",       "beauty",  599,   999, 4.4, 89000, "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80", true,  "10% Vitamin C + Turmeric, brightens skin, reduces dark spots, 30ml."),
  p(29, "L'Oreal Paris Hair Color",             "beauty",  249,   449, 4.2, 45600, "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80", false, "Ammonia-free, 100% grey coverage, conditioning cream, lasts 8 weeks."),
  p(30, "Gillette Mach3 Razor + 6 Blades",     "beauty",  499,   899, 4.5, 78900, "https://images.unsplash.com/photo-1621607512214-68297480165e?w=400&q=80", false, "3 blades, lubrastrip, pivoting head, precision trimmer."),
  p(31, "Biotique Bio Papaya Scrub 75g",        "beauty",  149,   299, 4.0, 34500, "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&q=80", false, "Exfoliates dead skin, brightens complexion, natural ingredients."),
  p(32, "Dove Body Lotion 400ml",               "beauty",  299,   499, 4.3, 56700, "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&q=80", false, "Deep moisture, 24H nourishment, 1/4 moisturising cream formula."),
  p(33, "Maybelline Fit Me Foundation",         "beauty",  399,   699, 4.2, 67800, "https://images.unsplash.com/photo-1631214524020-3c69b3d5e5e5?w=400&q=80", false, "Natural finish, SPF 18, 30ml, available in 16 shades."),

  // Sports
  p(34, "Yonex Astrox 88S Badminton Racket",   "sports",  6999, 10999, 4.6,  8900, "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=400&q=80", true,  "Rotational Generator System, steep attack, 83g, isometric head shape."),
  p(35, "Cosco Footballs Size 5",              "sports",   599,   999, 4.3, 23400, "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400&q=80", false, "32-panel design, machine stitched, butyl bladder, all-weather use."),
  p(36, "Boldfit Gym Gloves",                  "sports",   499,   999, 4.2, 34500, "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80", false, "Anti-slip grip, wrist support, breathable mesh, unisex."),
  p(37, "Decathlon Kiprun Running Shoes",      "sports",  2999,  4999, 4.4, 12300, "https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&q=80", true,  "Cushioned midsole, breathable upper, rubber outsole, drop 10mm."),
  p(38, "Nivia Storm Football",                "sports",   799,  1299, 4.1, 18900, "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=400&q=80", false, "PVC material, machine stitched, nylon wound, butyl bladder."),
  p(39, "Strauss Yoga Mat 6mm",                "sports",   599,   999, 4.3, 45600, "https://images.unsplash.com/photo-1601925228008-f5e4c5e5e5e5?w=400&q=80", false, "Non-slip surface, carry strap, 183x61cm, eco-friendly TPE."),
  p(40, "Aurion Treadmill 2HP Motor",          "sports", 18999, 29999, 4.2,  5670, "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80", false, "2HP peak motor, 12 preset programs, LCD display, foldable."),

  // Toys & Games
  p(41, "LEGO Classic Creative Bricks 484pcs", "toys",  2999,  4499, 4.7, 12300, "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&q=80", true,  "484 pieces, 33 colours, compatible with all LEGO sets, ages 4+."),
  p(42, "Funskool Monopoly Board Game",        "toys",   899,  1499, 4.4, 23400, "https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=400&q=80", false, "Classic property trading game, 2-8 players, ages 8+."),
  p(43, "Hot Wheels 20-Car Gift Pack",         "toys",   999,  1799, 4.5, 34500, "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=400&q=80", false, "20 die-cast cars, 1:64 scale, collectible, ages 3+."),
  p(44, "Barbie Dreamhouse Playset",           "toys",  4999,  7999, 4.6,  8900, "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&q=80", false, "3-storey, 8 rooms, 70+ accessories, working elevator, ages 3+."),
  p(45, "Funskool Scrabble Classic",           "toys",   799,  1299, 4.3, 18900, "https://images.unsplash.com/photo-1632501641765-e568d28b0015?w=400&q=80", false, "Classic word game, 2-4 players, 100 letter tiles, ages 10+."),

  // Automotive
  p(46, "Bosch Car Battery 35Ah",              "automotive",  3499,  5499, 4.3,  5670, "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80", false, "Maintenance-free, 35Ah, 300A CCA, fits most hatchbacks."),
  p(47, "Viper Dash Camera 4K",                "automotive",  4999,  7999, 4.4,  8900, "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=400&q=80", false, "4K UHD, 170° wide angle, night vision, loop recording, G-sensor."),
  p(48, "3M Car Care Kit 9-in-1",              "automotive",  1299,  2499, 4.2, 12300, "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=400&q=80", false, "Includes wax, polish, glass cleaner, tyre shine and microfibre cloth."),
  p(49, "Michelin Pilot Sport 4 Tyre 195/65",  "automotive",  5999,  8999, 4.5,  3450, "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", false, "All-season, wet grip A, fuel efficiency B, 195/65 R15."),
  p(50, "Amaron Car Battery 55Ah",             "automotive",  4299,  6299, 4.4,  6780, "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80", false, "55Ah, 460A CCA, maintenance-free, 36-month warranty."),

  // Books
  p(51, "Atomic Habits – James Clear",         "books",   399,   799, 4.8, 89000, "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80", true,  "Tiny changes, remarkable results. The #1 New York Times bestseller."),
  p(52, "Rich Dad Poor Dad – Robert Kiyosaki", "books",   299,   595, 4.7, 67800, "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80", true,  "What the rich teach their kids about money that the poor and middle class do not."),
  p(53, "The Alchemist – Paulo Coelho",        "books",   199,   399, 4.7, 56700, "https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=400&q=80", false, "A magical story about following your dreams and listening to your heart."),
  p(54, "Wings of Fire – APJ Abdul Kalam",     "books",   149,   295, 4.8, 78900, "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80", false, "An autobiography of one of India's greatest scientists and presidents."),
  p(55, "Zero to One – Peter Thiel",           "books",   349,   699, 4.6, 34500, "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&q=80", false, "Notes on startups, or how to build the future."),

  // More Electronics
  p(56, "Realme Buds Air 3 Neo TWS",           "electronics",  1799,  2999, 4.0, 45600, "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80", false, "Active noise cancellation, 30H total playback, 10mm bass boost driver."),
  p(57, "Mi 43\" 4K Android TV",               "electronics", 29999, 42999, 4.4, 34500, "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=80", true,  "4K UHD, Dolby Vision, HDR10+, Android 11, built-in Chromecast."),
  p(58, "TP-Link Archer AX73 Wi-Fi 6 Router",  "electronics",  8999, 12999, 4.5,  8900, "https://images.unsplash.com/photo-1606904825846-647eb07f5be2?w=400&q=80", false, "AX5400, 6 antennas, MU-MIMO, OFDMA, covers 2500 sq ft."),
  p(59, "Portronics Power Brick 20000mAh",     "electronics",  1299,  2499, 4.2, 56700, "https://images.unsplash.com/photo-1609592806596-b8d7a49f4a0e?w=400&q=80", false, "20000mAh, 22.5W fast charge, dual USB-A + USB-C, LED indicator."),
  p(60, "HP LaserJet MFP M140w Printer",       "electronics", 14999, 19999, 4.3, 12300, "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400&q=80", false, "Print, scan, copy, Wi-Fi, mobile printing, 20ppm, compact design."),
];

export const getProduct = (id) => products.find((x) => x.id === Number(id));
export const formatPrice = (n) => `₹${n.toLocaleString("en-IN")}`;
