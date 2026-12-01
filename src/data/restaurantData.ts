import { MenuItem, MenuCategoryTab, GalleryItem, Testimonial } from '../types';

export const RESTAURANT_INFO = {
  name: 'AURELIA',
  subname: 'The Grand Pavilion',
  owner: {
    name: 'Afsar Ali',
    title: 'Owner & Proprietor'
  },
  city: 'Chennai',
  state: 'Tamil Nadu, India',
  tagline: 'An Extraordinary Journey of Flavours',
  subheading: 'Exceptional multi-cuisine dining where diverse flavours meet luxury hospitality.',
  established: '2019',
  address: {
    line1: '142 Anna Salai',
    area: 'Teynampet',
    city: 'Chennai',
    state: 'Tamil Nadu',
    postal: '600018',
    country: 'India',
    landmark: 'Teynampet, Chennai',
    mapUrl: 'https://maps.google.com/?q=Teynampet+Chennai'
  },
  contact: {
    phone: '+91 76039 83557',
    mobile: '+91 76039 83557',
    whatsappNumber: '917603983557',
    whatsappUrl: 'https://wa.me/917603983557?text=Hello%20Aurelia%20Pavilion%2C%20I%20would%20like%20to%20reserve%20a%20table.',
    conciergeEmail: 'reservations@aureliachennai.com',
    privateEventsEmail: 'events@aureliachennai.com'
  },
  hours: [
    { days: 'Monday – Sunday', lunch: '12:00 PM – 3:30 PM', dinner: '7:00 PM – 11:45 PM' }
  ],
  dressCode: 'Smart Casual & Elegant — Traditional Indian ethnic wear or formal attire welcomed.',
  valet: 'Complimentary private valet parking with electric charging station on premises.',
  cuisinesList: [
    'South Indian',
    'North Indian',
    'Arabian',
    'Chinese',
    'Italian',
    'Continental',
    'Tandoori & Grill',
    'Seafood',
    'Desserts',
    'Beverages'
  ],
  stats: [
    { value: '10+', label: 'Global & Regional Cuisines', detail: 'Authentic masters for each culinary tradition' },
    { value: '180+', label: 'Artisanal Repertoire Dishes', detail: 'Single-estate spices and daily fresh landings' },
    { value: '4', label: 'Master Specialty Chefs', detail: 'Guiding dedicated culinary pavilions' },
    { value: '4.9', label: 'Guest Rating (2,400+ Reviews)', detail: 'Times Food Awards Multi-Cuisine Winner' }
  ]
};

export const MENU_CATEGORIES: MenuCategoryTab[] = [
  {
    id: 'all',
    name: 'All Cuisines',
    tagline: 'The Complete Pavilion Portfolio',
    description: 'Explore the full spectrum of global gastronomy curated for the discerning palate.'
  },
  {
    id: 'south_indian',
    name: 'South Indian',
    tagline: 'Coastal & Heritage Terroir',
    description: 'Fragrant Chettinad spices, Malabar pepper roasts, and crisp hand-swirled appams from Southern coasts.'
  },
  {
    id: 'north_indian',
    name: 'North Indian',
    tagline: 'Royal Awadhi & Mughlai Heritage',
    description: 'Slow-simmered handi gravies, royal Awadhi dum biryanis, and 24-hour slow-cooked black lentils.'
  },
  {
    id: 'arabian',
    name: 'Arabian',
    tagline: 'Middle Eastern Ember Feasts',
    description: 'Smoked lamb shank Mandi, creamy truffle hummus, charred sumac kebabs, and warm khubz.'
  },
  {
    id: 'chinese',
    name: 'Chinese',
    tagline: 'Cantonese & Szechuan Atelier',
    description: 'Handcrafted dim sum baskets, crispy lotus stems, wok-tossed king prawns, and master stocks.'
  },
  {
    id: 'italian',
    name: 'Italian',
    tagline: 'Artisanal Trattoria & Pasticceria',
    description: '48-hour fermented sourdough wood-fired pizzas, handmade pappardelle, and molten burrata.'
  },
  {
    id: 'continental',
    name: 'Continental',
    tagline: 'Classic European Excellence',
    description: 'Pan-seared Norwegian salmon, grilled tenderloin steaks, and velvet truffle pomme purée.'
  },
  {
    id: 'tandoori_grill',
    name: 'Tandoori & Grill',
    tagline: 'Charcoal & Clay Oven Mastery',
    description: 'Smoky Murgh Malai, melt-in-mouth Galouti kebabs, and live binchotan skewers.'
  },
  {
    id: 'seafood',
    name: 'Seafood',
    tagline: 'Bay of Bengal & Ocean Catch',
    description: 'Fresh morning catches: jumbo tiger prawns, soft shell crab, and lobster prepared your way.'
  },
  {
    id: 'desserts',
    name: 'Desserts',
    tagline: 'Decadent Sweet Endings',
    description: 'Elaneer tender coconut payasam, saffron shahi tukda, and grand Valrhona chocolate sphere.'
  },
  {
    id: 'beverages',
    name: 'Beverages',
    tagline: 'Artisanal Elixirs & Brews',
    description: 'Signature botanical mocktails, artisanal Madras filter coffee infusions, and chilled sherbets.'
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // --- SOUTH INDIAN ---
  {
    id: 'si-1',
    name: 'Chettinad King Prawn Roast & Appam',
    regionalName: 'செட்டிநாடு இறால் வறுவல்',
    category: 'south_indian',
    categoryLabel: 'South Indian',
    description: 'Bay of Bengal jumbo prawns tossed in stone-ground tellicherry black peppercorns, shallots, curry leaves, served with soft lacy hopper appams.',
    ingredients: ['Bay of Bengal Prawns', 'Tellicherry Black Pepper', 'Shallots', 'Curry Leaves', 'Coconut Milk'],
    price: 980,
    currency: '₹',
    isVeg: false,
    isChefsSpecial: true,
    isPopular: true,
    spiceLevel: 'Fiery',
    image: '/src/assets/images/south_indian_seafood_feast_1796107242184.jpg'
  },
  {
    id: 'si-2',
    name: 'Madurai Mutton Sukka Melagu',
    regionalName: 'மதுரை மட்டன் சுக்கா',
    category: 'south_indian',
    categoryLabel: 'South Indian',
    description: 'Tender baby goat cuts slow-roasted with country coriander seeds, crushed garlic, cinnamon bark and ghee.',
    ingredients: ['Tender Goat Meat', 'Coriander Seed', 'Crushed Garlic', 'Pure Ghee'],
    price: 840,
    currency: '₹',
    isVeg: false,
    isPopular: true,
    spiceLevel: 'Fiery'
  },
  {
    id: 'si-3',
    name: 'Vazhaipoo Vadai & Mango Ginger Chutney',
    regionalName: 'வாழைப்பூ வடை',
    category: 'south_indian',
    categoryLabel: 'South Indian',
    description: 'Crisp golden banana blossom fritters infused with chana dal, fennel seeds, and served with tangy raw mango ginger relish.',
    ingredients: ['Tender Banana Blossom', 'Chana Dal', 'Fennel Seed', 'Raw Mango', 'Ginger'],
    price: 460,
    currency: '₹',
    isVeg: true,
    isChefsSpecial: true,
    spiceLevel: 'Medium'
  },
  {
    id: 'si-4',
    name: 'Alleppey Coconut Fish Curry',
    regionalName: 'ആലപ്പുഴ മീൻ കറി',
    category: 'south_indian',
    categoryLabel: 'South Indian',
    description: 'Wild sea bass simmered in raw mango, fresh pressed coconut milk, tempered with mustard seeds and fresh curry sprigs.',
    ingredients: ['Wild Sea Bass', 'Raw Mango', 'First Press Coconut Milk', 'Mustard Seed'],
    price: 890,
    currency: '₹',
    isVeg: false,
    spiceLevel: 'Medium'
  },

  // --- NORTH INDIAN ---
  {
    id: 'ni-1',
    name: 'Awadhi Shahi Dum Biryani',
    regionalName: 'अवधी दम बिरयानी',
    category: 'north_indian',
    categoryLabel: 'North Indian',
    description: 'Royal long-grain aged Basmati rice layered with prime marinated cuts, Kashmiri saffron, kewra water, and sealed under dough crust. Served with Burani raita.',
    ingredients: ['Aged Dehradun Basmati', 'Kashmiri Saffron', 'Prime Mutton', 'Crisp Onion', 'Pure Cow Ghee'],
    price: 920,
    currency: '₹',
    isVeg: false,
    isChefsSpecial: true,
    isPopular: true,
    spiceLevel: 'Medium',
    image: '/src/assets/images/chennai_royal_biryani_1796107244084.jpg'
  },
  {
    id: 'ni-2',
    name: 'Aurelia Dal Bukhara (24hr Simmered)',
    regionalName: 'दाल बुखारा',
    category: 'north_indian',
    categoryLabel: 'North Indian',
    description: 'Whole black urad lentils slow-cooked over charcoal embers for twenty-four hours with San Marzano tomato purée and churned white butter.',
    ingredients: ['Black Urad Lentils', 'Tomato Reduction', 'Country White Butter', 'Fenugreek Leaf'],
    price: 640,
    currency: '₹',
    isVeg: true,
    isPopular: true,
    spiceLevel: 'Mild'
  },
  {
    id: 'ni-3',
    name: 'Paneer Lababdar Angara',
    regionalName: 'पनीर लबाबदार अंगारा',
    category: 'north_indian',
    categoryLabel: 'North Indian',
    description: 'House-churned cottage cheese simmered in a luscious cashew, onion, and char-grilled bell pepper gravy smoked with clove embers.',
    ingredients: ['Artisanal Malai Paneer', 'Cashew Paste', 'Charred Capsicum', 'Clove Smoke'],
    price: 680,
    currency: '₹',
    isVeg: true,
    spiceLevel: 'Medium'
  },

  // --- ARABIAN ---
  {
    id: 'ar-1',
    name: 'Grand Royal Lamb Shank Mandi',
    regionalName: 'لحم مندي ملكي',
    category: 'arabian',
    categoryLabel: 'Arabian',
    description: 'Fall-off-the-bone slow-braised Australian lamb shank resting on aromatic spiced yellow rice, garnished with toasted pine nuts, raisins, and charred tomatoes.',
    ingredients: ['Braised Lamb Shank', 'Mandi Spiced Rice', 'Toasted Pine Nuts', 'Golden Sultanas', 'Daqqous Sauce'],
    price: 1350,
    currency: '₹',
    isVeg: false,
    isChefsSpecial: true,
    isPopular: true,
    spiceLevel: 'Mild',
    image: '/src/assets/images/arabian_mandi_grill_1796107244569.jpg'
  },
  {
    id: 'ar-2',
    name: 'Smoked Truffle Hummus & Warm Khubz',
    regionalName: 'حمص بالكمأة',
    category: 'arabian',
    categoryLabel: 'Arabian',
    description: 'Velvety Lebanese chickpea purée infused with black truffle oil, topped with whole chickpeas, extra virgin olive oil, and freshly baked pita.',
    ingredients: ['Chickpea Purée', 'Tahini Paste', 'Black Truffle Oil', 'Sumac', 'Warm Khubz'],
    price: 520,
    currency: '₹',
    isVeg: true,
    isPopular: true,
    spiceLevel: 'Mild'
  },
  {
    id: 'ar-3',
    name: 'Shish Taouk Charcoal Skewers',
    regionalName: 'شيش طاووق',
    category: 'arabian',
    categoryLabel: 'Arabian',
    description: 'Boneless chicken cubes steeped in garlic toum, yogurt, lemon juice, and Aleppo pepper, grilled over glowing charcoal.',
    ingredients: ['Tender Chicken', 'Garlic Toum', 'Aleppo Pepper', 'Lemon Marinade'],
    price: 760,
    currency: '₹',
    isVeg: false,
    spiceLevel: 'Medium'
  },

  // --- CHINESE ---
  {
    id: 'cn-1',
    name: 'Imperial Dim Sum Basket (Truffle & Prawn)',
    regionalName: '黑松露虾饺',
    category: 'chinese',
    categoryLabel: 'Chinese',
    description: 'Steaming bamboo basket of translucent crystal prawn har gow and truffled chicken siu mai, accented with 24k gold leaf and chili garlic glaze.',
    ingredients: ['Wild Prawns', 'Truffle Shavings', 'Bamboo Shoot', 'Chili Crisp', 'Gold Leaf'],
    price: 790,
    currency: '₹',
    isVeg: false,
    isChefsSpecial: true,
    isPopular: true,
    spiceLevel: 'Mild',
    image: '/src/assets/images/dimsum_craft_basket_1796107245073.jpg'
  },
  {
    id: 'cn-2',
    name: 'Crispy Honey Lotus Stem & Water Chestnut',
    regionalName: '蜜汁脆藕片',
    category: 'chinese',
    categoryLabel: 'Chinese',
    description: 'Flash-fried thin lotus root crisps glazed with wild mountain honey, smoked red chili, toasted sesame, and spring scallions.',
    ingredients: ['Fresh Lotus Stem', 'Water Chestnut', 'Wild Honey', 'Red Chili Oil', 'Toasted Sesame'],
    price: 520,
    currency: '₹',
    isVeg: true,
    isPopular: true,
    spiceLevel: 'Medium'
  },
  {
    id: 'cn-3',
    name: 'Wok-Tossed Szechuan Rock Lobster',
    regionalName: '四川香辣龙虾',
    category: 'chinese',
    categoryLabel: 'Chinese',
    description: 'Succulent chunks of fresh rock lobster tossed in wok hei with fiery Szechuan peppercorns, scallions, and aged Shaoxing reduction.',
    ingredients: ['Rock Lobster Meat', 'Szechuan Pepper', 'Dry Red Chili', 'Shaoxing Glaze'],
    price: 1850,
    currency: '₹',
    isVeg: false,
    isChefsSpecial: true,
    spiceLevel: 'Fiery'
  },

  // --- ITALIAN ---
  {
    id: 'it-1',
    name: 'Wood-Fired Burrata & Black Truffle Pizza',
    regionalName: 'Pizza Al Tartufo e Burrata',
    category: 'italian',
    categoryLabel: 'Italian',
    description: '48-hour fermented sourdough crust baked in our custom Stefano Ferrara brick oven, creamy pugliese burrata, shaved Umbrian black truffles, and wild chanterelles.',
    ingredients: ['Sourdough Base', 'Pugliese Burrata', 'Black Truffle', 'Fior di Latte', 'Wild Basil'],
    price: 990,
    currency: '₹',
    isVeg: true,
    isChefsSpecial: true,
    isPopular: true,
    spiceLevel: 'Mild',
    image: '/src/assets/images/woodfired_truffle_pizza_1796107244112.jpg'
  },
  {
    id: 'it-2',
    name: 'Handcrafted Wild Mushroom Pappardelle',
    regionalName: 'Pappardelle Ai Funghi Porcini',
    category: 'italian',
    categoryLabel: 'Italian',
    description: 'Wide ribbons of bronze-cut fresh pasta tossed with imported porcini mushrooms, thyme butter emulsion, and 24-month aged Parmigiano Reggiano.',
    ingredients: ['Egg Pappardelle', 'Porcini Mushrooms', 'Thyme Butter', 'Parmigiano Reggiano'],
    price: 780,
    currency: '₹',
    isVeg: true,
    spiceLevel: 'Mild'
  },

  // --- CONTINENTAL ---
  {
    id: 'co-1',
    name: 'Pan-Seared Norwegian Salmon & Saffron Velouté',
    regionalName: 'Saumon Rôti au Safran',
    category: 'continental',
    categoryLabel: 'Continental',
    description: 'Crisp-skinned fresh Norwegian salmon fillet served on a bed of buttered asparagus, fingerling potatoes, and delicate saffron velouté.',
    ingredients: ['Norwegian Salmon Fillet', 'Saffron Reduction', 'Tender Asparagus', 'Fingerling Potatoes'],
    price: 1450,
    currency: '₹',
    isVeg: false,
    isChefsSpecial: true,
    isPopular: true,
    spiceLevel: 'Mild',
    image: '/src/assets/images/hero_culinary_art_1796106431308.jpg'
  },
  {
    id: 'co-2',
    name: 'Char-Grilled Tenderloin Steak with Peppercorn Jus',
    regionalName: 'Steak au Poivre',
    category: 'continental',
    categoryLabel: 'Continental',
    description: 'Prime cut tenderloin grilled to your preference, served with crushed Madagascar green peppercorn jus, roasted marrow bone, and potato gratin.',
    ingredients: ['Prime Tenderloin Cut', 'Madagascar Peppercorn', 'Cognac Reduction', 'Dauphinoise Potato'],
    price: 1650,
    currency: '₹',
    isVeg: false,
    isPopular: true,
    spiceLevel: 'Medium',
    image: '/src/assets/images/signature_wagyu_dish_1796106431285.jpg'
  },

  // --- TANDOORI & GRILL ---
  {
    id: 'tg-1',
    name: 'Murgh Malai Kebab Aur Chandi Ka Vark',
    regionalName: 'मुर्ग मलाई कबाब',
    category: 'tandoori_grill',
    categoryLabel: 'Tandoori & Grill',
    description: 'Velvety boneless chicken fillets marinated in clotted cream, green cardamom, processed cheese, roasted in high-heat tandoor with silver leaf.',
    ingredients: ['Chicken Fillet', 'Fresh Malai Cream', 'Green Cardamom', 'Silver Vark', 'Mint Chutney'],
    price: 760,
    currency: '₹',
    isVeg: false,
    isPopular: true,
    spiceLevel: 'Mild'
  },
  {
    id: 'tg-2',
    name: 'Bhatthi Ka Tandoori Paneer Tikka',
    regionalName: 'भट्टी का पनीर टिक्का',
    category: 'tandoori_grill',
    categoryLabel: 'Tandoori & Grill',
    description: 'Thick slabs of artisanal paneer marinated in yellow chili, smoked mustard oil, hung curd, and roasted with bell pepper rings.',
    ingredients: ['Fresh Paneer', 'Mustard Oil', 'Hung Curd', 'Kashmiri Chili', 'Crisp Peppers'],
    price: 650,
    currency: '₹',
    isVeg: true,
    isPopular: true,
    spiceLevel: 'Medium'
  },

  // --- SEAFOOD ---
  {
    id: 'sf-1',
    name: 'Bay of Bengal Tawa Seer Fish Fry (Vanjaram)',
    regionalName: 'வஞ்சிரம் மீன் வறுவல்',
    category: 'seafood',
    categoryLabel: 'Seafood',
    description: 'Thick center-cut King Fish (Vanjaram) marinated in rustic shallot masala, lemon juice, shallow-fried on cast-iron tawa with curry leaves.',
    ingredients: ['Fresh Vanjaram Fish', 'Country Chili Masala', 'Cold-Pressed Coconut Oil', 'Curry Leaves'],
    price: 980,
    currency: '₹',
    isVeg: false,
    isChefsSpecial: true,
    isPopular: true,
    spiceLevel: 'Fiery'
  },
  {
    id: 'sf-2',
    name: 'Garlic Butter Tiger Prawns (Jumbo)',
    regionalName: 'Garlic Butter Prawns',
    category: 'seafood',
    categoryLabel: 'Seafood',
    description: 'Massive live prawns seared in foaming French butter, confit garlic cloves, parsley, and dry white wine emulsion.',
    ingredients: ['Jumbo Tiger Prawns', 'Normandy Butter', 'Confit Garlic', 'Fresh Parsley'],
    price: 1250,
    currency: '₹',
    isVeg: false,
    spiceLevel: 'Mild'
  },

  // --- DESSERTS ---
  {
    id: 'de-1',
    name: 'Signature Valrhona Chocolate Sphere',
    regionalName: 'Sphère De Chocolat Noir',
    category: 'desserts',
    categoryLabel: 'Desserts',
    description: '72% dark Valrhona cacao sphere filled with passionfruit caramel, raspberry pearls, edible gold leaf, melted tableside with hot espresso ganache.',
    ingredients: ['Valrhona 72% Dark Chocolate', 'Passionfruit Caramel', 'Raspberry Pearls', 'Edible Gold'],
    price: 580,
    currency: '₹',
    isVeg: true,
    isChefsSpecial: true,
    isPopular: true,
    image: '/src/assets/images/luxury_dessert_art_1796106433753.jpg'
  },
  {
    id: 'de-2',
    name: 'Elaneer Payasam & Roasted Cashews',
    regionalName: 'இளநீர் பாயாசம்',
    category: 'desserts',
    categoryLabel: 'Desserts',
    description: 'Chilled Pollachi tender coconut pulp and water blended with reduced sweetened milk, green cardamom, and golden ghee-roasted cashews.',
    ingredients: ['Pollachi Tender Coconut', 'Condensed Milk', 'Green Cardamom', 'Roasted Cashews'],
    price: 440,
    currency: '₹',
    isVeg: true,
    isChefsSpecial: true,
    isPopular: true
  },
  {
    id: 'de-3',
    name: 'Awadhi Shahi Tukda with Rabri Foam',
    regionalName: 'शाही टुकड़ा',
    category: 'desserts',
    categoryLabel: 'Desserts',
    description: 'Ghee-crisped brioche steeped in saffron sugar syrup, blanketed with slow-cooked pistachio rabri and edible silver foil.',
    ingredients: ['Artisan Brioche', 'Pure Ghee', 'Saffron Syrup', 'Slow-Reduced Rabri', 'Pistachios'],
    price: 490,
    currency: '₹',
    isVeg: true,
    isPopular: true
  },

  // --- BEVERAGES ---
  {
    id: 'bv-1',
    name: 'Madras Filter Coffee Cold Infusion',
    regionalName: 'மதராஸ் பில்டர் காபி',
    category: 'beverages',
    categoryLabel: 'Beverages',
    description: '18-hour cold brew of heritage Peaberry coffee beans from Chikmagalur estates, velvety condensed milk, and sea salt caramel foam.',
    ingredients: ['Chikmagalur Peaberry', 'Chicory Essence', 'Condensed Milk', 'Caramel Foam'],
    price: 360,
    currency: '₹',
    isVeg: true,
    isChefsSpecial: true,
    isPopular: true
  },
  {
    id: 'bv-2',
    name: 'Kolkata Paan & Rose Petal Cooler',
    regionalName: 'पान रोज कूलर',
    category: 'beverages',
    categoryLabel: 'Beverages',
    description: 'Refreshing muddle of fresh betel leaves, organic Damascus rose preserve (gulkand), sparkling soda, and lime squeeze.',
    ingredients: ['Betel Leaf Extract', 'Organic Gulkand', 'Sparkling Soda', 'Lime Zest'],
    price: 380,
    currency: '₹',
    isVeg: true,
    isPopular: true
  },
  {
    id: 'bv-3',
    name: 'Saffron Mango Cardamom Lassi',
    regionalName: 'केसर आम लस्सी',
    category: 'beverages',
    categoryLabel: 'Beverages',
    description: 'Creamy yogurt churned with Ratnagiri Alphonso mango pulp, Kashmiri saffron threads, and crushed green cardamom.',
    ingredients: ['Alphonso Mango', 'Creamy Curd', 'Kashmiri Saffron', 'Pistachio Crumble'],
    price: 390,
    currency: '₹',
    isVeg: true
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'The Grand Multi-Cuisine Pavilion',
    category: 'interior',
    categoryLabel: 'Restaurant Interior',
    imageUrl: '/src/assets/images/restaurant_chennai_interior_1796107244649.jpg',
    aspectRatio: 'landscape',
    description: 'Majestic chandeliers, champagne gold accents, and private ivory velvet booths designed for unhurried celebrations in Chennai.'
  },
  {
    id: 'g-2',
    title: 'Awadhi Royal Dum Biryani Handi',
    category: 'food',
    categoryLabel: 'Food Photography',
    imageUrl: '/src/assets/images/chennai_royal_biryani_1796107244084.jpg',
    aspectRatio: 'landscape',
    description: 'Aged basmati rice sealed in beaten copper handi with whole spices, tender meat, and edible silver vark.'
  },
  {
    id: 'g-3',
    title: 'Bay of Bengal Coastal Seafood Feast',
    category: 'food',
    categoryLabel: 'Food Photography',
    imageUrl: '/src/assets/images/south_indian_seafood_feast_1796107242184.jpg',
    aspectRatio: 'landscape',
    description: 'Fresh jumbo tiger prawns and lobster roasted in Chettinad peppercorn spices served over tender banana leaves.'
  },
  {
    id: 'g-4',
    title: 'Arabian Mandi & Sumac Charcoal Grill',
    category: 'food',
    categoryLabel: 'Food Photography',
    imageUrl: '/src/assets/images/arabian_mandi_grill_1796107244569.jpg',
    aspectRatio: 'landscape',
    description: 'Middle Eastern lamb shank roasted over scented embers, served with golden spiced rice on antique bronze platters.'
  },
  {
    id: 'g-5',
    title: 'Wood-Fired Truffle & Burrata Sourdough Pizza',
    category: 'food',
    categoryLabel: 'Food Photography',
    imageUrl: '/src/assets/images/woodfired_truffle_pizza_1796107244112.jpg',
    aspectRatio: 'landscape',
    description: 'Authentic Italian wood-fired artisanal pizza with molten burrata cheese and freshly shaved black truffles.'
  },
  {
    id: 'g-6',
    title: 'Master Dim Sum Atelier Basket',
    category: 'kitchen',
    categoryLabel: 'Chef & Kitchen',
    imageUrl: '/src/assets/images/dimsum_craft_basket_1796107245073.jpg',
    aspectRatio: 'landscape',
    description: 'Translucent crystal prawn har gow and truffled siu mai delicately pleated by our master Cantonese chefs.'
  },
  {
    id: 'g-7',
    title: 'Executive Chef Julian & Culinary Masters',
    category: 'kitchen',
    categoryLabel: 'Chef & Kitchen',
    imageUrl: '/src/assets/images/chef_portrait_1796106433191.jpg',
    aspectRatio: 'portrait',
    description: 'Precision plating at our open show kitchen where Indian tandoors, clay ovens, and wok stations perform in harmony.'
  },
  {
    id: 'g-8',
    title: 'Atmospheric Private Dining Lounge',
    category: 'experience',
    categoryLabel: 'Dining Experiences',
    imageUrl: '/src/assets/images/restaurant_interior_1796106432814.jpg',
    aspectRatio: 'landscape',
    description: 'Dedicated private rooms for family banquets, corporate conclaves, and celebratory anniversaries.'
  },
  {
    id: 'g-9',
    title: 'Signature Valrhona Chocolate Sphere',
    category: 'food',
    categoryLabel: 'Food Photography',
    imageUrl: '/src/assets/images/luxury_dessert_art_1796106433753.jpg',
    aspectRatio: 'landscape',
    description: 'Decadent 72% dark chocolate art sculpture finished tableside with aromatic hot espresso smoke.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    quote: "A culinary revelation in Chennai. Having authentic Awadhi dum biryani, wood-fired truffle pizza, and Chettinad prawns prepared with such extraordinary finesse under one roof is unmatched in India.",
    author: "Shashi Tharoor",
    designation: "Author & Diplomat",
    source: "Times Food & Nightlife Awards 2024",
    ratingStars: 5
  },
  {
    id: 't-2',
    quote: "Aurelia sets a new benchmark for luxury multi-cuisine dining. The Arabian lamb Mandi and the dim sums are equal to the finest tables in Dubai and Hong Kong.",
    author: "Sanjeev Kapoor",
    designation: "Master Chef & Culinary Critic",
    source: "Condé Nast Traveller India",
    ratingStars: 5
  },
  {
    id: 't-3',
    quote: "The ambience at Teynampet is sheer royalty. Service is warm and unhurried, and every dish from the filter coffee cold brew to the lobster roast is impeccable.",
    author: "Malavika Mohanan",
    designation: "Actor & Food Connoisseur",
    source: "Chennai Dining Review",
    ratingStars: 5
  }
];

export const SEATING_AREAS = [
  {
    id: 'grand_pavilion',
    name: 'The Grand Main Pavilion',
    description: 'Under soaring chandeliers with velvet booths, ideal for family celebrations and elegant dinners.',
    capacity: '2 to 10 Guests'
  },
  {
    id: 'tandoor_atelier',
    name: "The Chef's Live Tandoor & Wok Counter",
    description: 'Interactive high-table seating fronting our master chefs at the live charcoal tandoor and wok stations.',
    capacity: '1 to 4 Guests'
  },
  {
    id: 'marina_salon',
    name: 'Marina Private Dining Salon',
    description: 'Exclusive private dining enclave with bespoke butler service, custom soundscape, and personalized multi-course menus.',
    capacity: '8 to 20 Guests'
  },
  {
    id: 'veranda_courtyard',
    name: 'The Palm Veranda Courtyard',
    description: 'Al fresco twilight dining surrounded by verdant palms, water fountains, and gentle evening Chennai breeze.',
    capacity: '2 to 6 Guests'
  }
];
