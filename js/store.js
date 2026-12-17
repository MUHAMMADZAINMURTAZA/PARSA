/**
 * PARSA Refreshments — Unified Menu, Cart, Order & Live Firebase Store
 * Single source of truth for all pages (Home, Menu, Product, Cart, Checkout, Order Tracker).
 * Includes the full Official Menu from PARSARefreshmentMenuCardA4.pdf + Frozen Packs.
 */

(function (global) {
  const STORAGE_KEYS = {
    CART: "parsa_cart_v2",
    LEGACY_CART: "cart",
    FAVORITES: "parsa_favorites_v1",
    ORDERS: "parsa_orders_v1",
    CLOUD_PRODUCTS: "parsa_cloud_products_v1",
    CLOUD_SETTINGS: "parsa_cloud_settings_v1"
  };

  const IMAGE_CACHE_NAME = "parsa-image-cache-v1";

  const DEFAULT_SETTINGS = {
    shopName: "PARSA Refreshments",
    tagline: "Everyday Hygienic & Fresh",
    isOpen: true,
    openTime: "07:00",
    closeTime: "22:00",
    estimatedDelivery: "30-45 mins",
    minimumOrder: 300,
    freeDeliveryAbove: 2500,
    pickupAddress: "PARSA Refreshments, Jinnah Garden Phase 1, Civic Center, Islamabad",
    whatsappNumber: "923215038600",
    phoneDisplay: "0321-5038600",
    phoneTel: "+923215038600",
    deliveryAreas: [
      { id: "jinnah-garden", name: "Jinnah Garden", fee: 150 },
      { id: "soan-garden", name: "Soan Garden", fee: 150 },
      { id: "pwd", name: "PWD", fee: 150 },
      { id: "naval-anchorage", name: "Naval Anchorage", fee: 200 },
      { id: "gulberg-green", name: "Gulberg Green", fee: 200 }
    ],
    paymentAccounts: {
      bank: {
        label: "Allied Bank",
        bankName: "Allied Bank",
        title: "MUHAMMAD ZAIN MURTAZA",
        accountNumber: "10040010153640560013",
        number: "10040010153640560013",
        supportedApps: "JazzCash, Easypaisa, or any Bank App"
      }
    }
  };

  const DEFAULT_PRODUCTS = [
    // ==================== MORNING BREAKFAST ====================
    {
      id: "full-halwa-puri-nashta",
      name: "Full Halwa Puri Nashta",
      urduName: "حلوہ پوری ناشتہ",
      categories: ["breakfast"],
      price: 250,
      baseUnit: 1,
      unitType: "plate",
      unitLabel: "/ plate",
      variant: "card--golden",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Full Halwa Puri Nashta from PARSA Refreshments Islamabad",
      shortDesc: "Traditional morning nashta with hot puris, chane, and fresh suji halwa.",
      description: "Start your morning right with PARSA's Full Halwa Puri Nashta — freshly fried golden puris served with flavorful Lahori chane and warm, pure suji halwa.",
      details: ["Served fresh every morning", "Prepared hygienically in Dalda", "Available for pickup & delivery"],
      bestSeller: true,
      inStock: true,
      visible: true,
      sortOrder: 1
    },
    {
      id: "per-puri",
      name: "Per Puri",
      urduName: "فی پوری",
      categories: ["breakfast"],
      price: 80,
      baseUnit: 1,
      unitType: "pc",
      unitLabel: "/ pc",
      variant: "card--yellow",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Fresh Puri from PARSA Refreshments",
      shortDesc: "Light, fluffy, golden puri fried fresh to order.",
      description: "Extra hot, soft, and puffed golden puri prepared fresh for your breakfast.",
      details: ["1 fresh puri per unit", "Fried clean in Dalda"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 2
    },
    {
      id: "lahori-chane",
      name: "Lahori Chane",
      urduName: "لاہوری چنے",
      categories: ["breakfast"],
      price: 170,
      baseUnit: 1,
      unitType: "plate",
      unitLabel: "/ plate",
      variant: "card--sunset",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Lahori Chane from PARSA Refreshments",
      shortDesc: "Rich, slow-simmered traditional Lahori style chane.",
      description: "Authentic Lahori chane cooked with balanced spices for a hearty morning breakfast.",
      details: ["1 full plate", "Cooked fresh daily"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 3
    },
    {
      id: "lahori-chane-chawal",
      name: "Lahori Chane Chawal",
      urduName: "لاہوری چنے چاول",
      categories: ["breakfast"],
      price: 170,
      baseUnit: 1,
      unitType: "plate",
      unitLabel: "/ plate",
      variant: "card--orange",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Lahori Chane Chawal from PARSA Refreshments",
      shortDesc: "Steamed rice paired with our signature Lahori chane.",
      description: "Wholesome steamed rice topped with rich Lahori chane — a classic filling meal.",
      details: ["1 full plate", "Fresh & hygienic preparation"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 4
    },

    // ==================== SNACKS, KABAB & CHAAT ====================
    {
      id: "big-samosa",
      name: "Bade Samose (Big Samosa)",
      urduName: "بڑے سموسے",
      categories: ["snacks"],
      price: 60,
      baseUnit: 1,
      unitType: "pc",
      unitLabel: "/ pc",
      variant: "card--sunset",
      img: "assets/images/products/samosa-big.webp",
      alt: "Bade Samose (Big Samosa) from PARSA Refreshments",
      shortDesc: "Full-size, crispy aloo samosa fried in Dalda — filling and golden.",
      description: "Our signature large aloo samosa stuffed with flavorful spiced potatoes and fried crisp in pure Dalda Banaspati.",
      details: ["1 large samosa per unit", "Fried fresh in Dalda Banaspati", "Crispy & never greasy"],
      bestSeller: true,
      inStock: true,
      visible: true,
      sortOrder: 5
    },
    {
      id: "small-samosa",
      name: "Mini Aloo Samosa",
      urduName: "چھوٹے سموسے آلو",
      categories: ["snacks"],
      price: 35,
      baseUnit: 1,
      unitType: "pc",
      unitLabel: "/ pc",
      variant: "card--yellow",
      img: "assets/images/products/samosa.webp",
      alt: "Mini Aloo Samosa from PARSA Refreshments",
      shortDesc: "Crispy bite-sized aloo samosa — perfect with evening chai.",
      description: "Golden, crunchy mini aloo samosas made with clean ingredients and fried in pure Dalda Banaspati.",
      details: ["1 mini samosa per unit", "Light & crispy tea-time snack"],
      bestSeller: true,
      inStock: true,
      visible: true,
      sortOrder: 6
    },
    {
      id: "chicken-samosa",
      name: "Chicken Samosa",
      urduName: "چکن سموسہ",
      categories: ["snacks"],
      price: 60,
      baseUnit: 1,
      unitType: "pc",
      unitLabel: "/ pc",
      variant: "card--spice",
      img: "assets/images/products/samosa.webp",
      alt: "Chicken Samosa from PARSA Refreshments",
      shortDesc: "Crunchy pastry packed with spiced minced chicken filling.",
      description: "Freshly fried chicken samosa filled with seasoned, tender chicken and herbs.",
      details: ["1 chicken samosa per unit", "100% pure chicken filling", "Fried in Dalda Banaspati"],
      bestSeller: true,
      inStock: true,
      visible: true,
      sortOrder: 7
    },
    {
      id: "chicken-roll",
      name: "Chicken Veg Roll",
      urduName: "چکن ویجیٹیبل رول",
      categories: ["snacks"],
      price: 80,
      baseUnit: 1,
      unitType: "pc",
      unitLabel: "/ pc",
      variant: "card--spice",
      img: "assets/images/products/chicken-roll.webp",
      alt: "Chicken Veg Roll from PARSA Refreshments",
      shortDesc: "Crispy spring roll filled with seasoned chicken & fresh veggies.",
      description: "Customer favorite crispy roll stuffed with juicy chicken and fresh vegetables, fried golden in Dalda Banaspati.",
      details: ["1 roll per unit", "Fresh chicken & vegetable filling", "Strict kitchen hygiene"],
      bestSeller: true,
      inStock: true,
      visible: true,
      sortOrder: 8
    },
    {
      id: "chicken-shami",
      name: "Chicken Shami",
      urduName: "چکن شامی",
      categories: ["snacks"],
      price: 60,
      baseUnit: 1,
      unitType: "pc",
      unitLabel: "/ pc",
      variant: "card--golden",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Chicken Shami Kabab from PARSA Refreshments",
      shortDesc: "Homestyle chicken & chana dal shami kabab, lightly spiced and crisp.",
      description: "Tender, flavorful chicken shami kabab prepared fresh daily with pure spices and clean cooking oil.",
      details: ["1 shami kabab per unit", "Great as a snack or with meals"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 9
    },
    {
      id: "chicken-kabab",
      name: "Chicken Kabab",
      urduName: "چکن کباب",
      categories: ["snacks"],
      price: 120,
      baseUnit: 1,
      unitType: "pc",
      unitLabel: "/ pc",
      variant: "card--sunset",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Chicken Kabab from PARSA Refreshments",
      shortDesc: "Juicy, freshly cooked seasoned chicken kabab.",
      description: "Savory, tender chicken kabab grilled/fried fresh with authentic Pakistani spices.",
      details: ["1 chicken kabab per unit", "Prepared fresh to order"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 10
    },
    {
      id: "samosa-chaat-single",
      name: "Samosa Chaat (Single)",
      urduName: "سموسہ چاٹ (سنگل)",
      categories: ["snacks"],
      price: 150,
      doublePrice: 250,
      baseUnit: 1,
      unitType: "plate",
      unitLabel: "/ single",
      variant: "card--orange",
      img: "assets/images/products/samosa-big.webp",
      alt: "Samosa Chaat Single from PARSA Refreshments",
      shortDesc: "Crushed crispy samosa topped with chane, yogurt & tangy chutneys.",
      description: "Single serving of our street-style hygienic Samosa Chaat layered with spiced chane, fresh yogurt, and homemade tamarind & mint chutneys.",
      details: ["Single plate serving", "Fresh yogurt & homemade chutneys"],
      bestSeller: true,
      inStock: true,
      visible: true,
      sortOrder: 11
    },
    {
      id: "samosa-chaat-double",
      name: "Samosa Chaat (Double)",
      urduName: "سموسہ چاٹ (ڈبل)",
      categories: ["snacks"],
      price: 250,
      baseUnit: 1,
      unitType: "plate",
      unitLabel: "/ double",
      variant: "card--sunset",
      img: "assets/images/products/samosa-big.webp",
      alt: "Samosa Chaat Double from PARSA Refreshments",
      shortDesc: "Double-samosa loaded chaat with chane, dahi & signature chutneys.",
      description: "Generous double serving of crispy Samosa Chaat loaded with chane, creamy dahi, onions, and tangy chutneys.",
      details: ["Double samosa full plate", "Rich chutneys & spices"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 12
    },
    {
      id: "dahi-bhalle",
      name: "Dahi Bhalle",
      urduName: "دہی بھلے",
      categories: ["snacks"],
      price: 250,
      baseUnit: 1,
      unitType: "plate",
      unitLabel: "/ plate",
      variant: "card--lavender",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Dahi Bhalle from PARSA Refreshments",
      shortDesc: "Soft, fluffy bhalle soaked in creamy chilled yogurt & chaat masala.",
      description: "Freshly made soft lentil bhalle served in smooth whipped dahi with sweet & spicy chutneys and fresh toppings.",
      details: ["1 full plate", "Chilled fresh yogurt & hygienic prep"],
      bestSeller: true,
      inStock: true,
      visible: true,
      sortOrder: 13
    },
    {
      id: "chana-chaat",
      name: "Chana Chaat",
      urduName: "چنا چاٹ",
      categories: ["snacks"],
      price: 250,
      baseUnit: 1,
      unitType: "plate",
      unitLabel: "/ plate",
      variant: "card--leaf",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Chana Chaat from PARSA Refreshments",
      shortDesc: "Tangy, fresh chana chaat tossed with veggies, spices & chutneys.",
      description: "Wholesome chickpeas tossed with diced potatoes, tomatoes, onions, fresh coriander, yogurt, and tangy chaat chutney.",
      details: ["1 full plate", "Fresh cut vegetables & spices"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 14
    },
    {
      id: "fruit-chaat",
      name: "Fruit Chaat",
      urduName: "فروٹ چاٹ",
      categories: ["snacks"],
      price: 250,
      baseUnit: 1,
      unitType: "plate",
      unitLabel: "/ plate",
      variant: "card--mint",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Fresh Fruit Chaat from PARSA Refreshments",
      shortDesc: "Fresh seasonal fruits tossed in light tangy citrus & chaat masala.",
      description: "Hand-cut fresh seasonal fruits prepared cleanly and lightly seasoned with traditional chaat masala.",
      details: ["1 full plate", "Freshly cut daily"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 15
    },
    {
      id: "gol-gappe-6",
      name: "Gol Gappe (6 pcs)",
      urduName: "گول گپے (6 عدد)",
      categories: ["snacks"],
      price: 150,
      baseUnit: 6,
      unitType: "pcs",
      unitLabel: "/ 6 pcs",
      variant: "card--mint-2",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Gol Gappe 6 pcs from PARSA Refreshments",
      shortDesc: "6 crispy puris with spiced chana-aloo filling & chilled khatta pani.",
      description: "Crispy hygienic gol gappe packed neatly with chana-potato filling, sweet chutney, and tangy spiced pani.",
      details: ["6 crispy gol gappe", "Packed with separate khatta & meetha pani"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 16
    },
    {
      id: "gol-gappe-12",
      name: "Gol Gappe (12 pcs)",
      urduName: "گول گپے (12 عدد)",
      categories: ["snacks"],
      price: 250,
      baseUnit: 12,
      unitType: "pcs",
      unitLabel: "/ 12 pcs",
      variant: "card--leaf",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Gol Gappe 12 pcs from PARSA Refreshments",
      shortDesc: "12 crispy puris with filling & chilled khatta + meetha pani.",
      description: "Full 12-piece sharing box of crispy gol gappe with spiced potato-chickpea mix and fresh chilled khatta & meetha chutneys.",
      details: ["12 crispy gol gappe", "Great value sharing pack"],
      bestSeller: true,
      inStock: true,
      visible: true,
      sortOrder: 17
    },

    // ==================== JUICES & SHAKES ====================
    {
      id: "carrot-juice",
      name: "Carrot Juice",
      urduName: "گاجر کا جوس",
      categories: ["juices"],
      price: 180,
      baseUnit: 1,
      unitType: "glass",
      unitLabel: "/ glass",
      variant: "card--orange",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Fresh Carrot Juice from PARSA Refreshments",
      shortDesc: "100% fresh pressed seasonal red carrot juice — naturally sweet.",
      description: "Pure, freshly extracted carrot juice with no artificial flavors or preservatives.",
      details: ["Pressed fresh to order", "Pure & natural"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 18
    },
    {
      id: "orange-juice",
      name: "Orange Juice",
      urduName: "مالٹے کا جوس",
      categories: ["juices"],
      price: 200,
      baseUnit: 1,
      unitType: "glass",
      unitLabel: "/ glass",
      variant: "card--sunset",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Fresh Orange Juice from PARSA Refreshments",
      shortDesc: "Refreshing freshly squeezed orange (malta) juice.",
      description: "Bright, vitamin-rich fresh orange juice squeezed cleanly to order.",
      details: ["Freshly squeezed", "No artificial syrup"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 19
    },
    {
      id: "phalsa-drink",
      name: "Phalsa Drink",
      urduName: "فالسے کا شیک",
      categories: ["juices"],
      price: 200,
      baseUnit: 1,
      unitType: "glass",
      unitLabel: "/ glass",
      variant: "card--lavender",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Fresh Phalsa Drink from PARSA Refreshments",
      shortDesc: "Chilled sweet-and-tangy fresh phalsa cooler.",
      description: "Refreshing chilled phalsa drink blended fresh with black salt and light sugar.",
      details: ["Prepared fresh", "Served chilled"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 20
    },
    {
      id: "pomegranate-juice",
      name: "Pomegranate Juice",
      urduName: "انار کا جوس",
      categories: ["juices"],
      price: 800,
      baseUnit: 1,
      unitType: "serving",
      unitLabel: "/ serving",
      variant: "card--rose",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Pure Pomegranate Juice from PARSA Refreshments",
      shortDesc: "100% pure fresh pomegranate (anar) juice.",
      description: "Rich, pure freshly extracted pomegranate juice made from hand-selected fresh anar.",
      details: ["100% pure fresh anar", "Zero added water or colors"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 21
    },
    {
      id: "milkshake",
      name: "Milkshake",
      urduName: "ملک شیک",
      categories: ["juices"],
      price: 250,
      baseUnit: 1,
      unitType: "glass",
      unitLabel: "/ glass",
      variant: "card--mint",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Fresh Milkshake from PARSA Refreshments",
      shortDesc: "Creamy chilled milkshake blended fresh with pure milk.",
      description: "Thick, creamy fresh milkshake made with chilled pure milk.",
      details: ["Blended fresh to order", "Pure milk"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 22
    },
    {
      id: "dates-shake",
      name: "Dates Shake",
      urduName: "کھجور ملک شیک",
      categories: ["juices"],
      price: 250,
      baseUnit: 1,
      unitType: "glass",
      unitLabel: "/ glass",
      variant: "card--sunset",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Dates Milkshake from PARSA Refreshments",
      shortDesc: "Energy-packed shake blended with soft dates & chilled milk.",
      description: "Rich, naturally sweet milkshake made with premium pitted dates and pure chilled milk.",
      details: ["Rich in natural energy", "Blended fresh"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 23
    },
    {
      id: "mango-shake",
      name: "Mango Shake",
      urduName: "مینگو ملک شیک",
      categories: ["juices"],
      price: 250,
      baseUnit: 1,
      unitType: "glass",
      unitLabel: "/ glass",
      variant: "card--yellow",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Mango Milkshake from PARSA Refreshments",
      shortDesc: "Thick, velvety mango milkshake made with sweet ripe mangoes.",
      description: "Classic Pakistani summer favorite — creamy chilled mango shake blended fresh to order.",
      details: ["Fresh ripe mangoes & pure milk", "Served chilled"],
      bestSeller: true,
      inStock: true,
      visible: true,
      sortOrder: 24
    },
    {
      id: "strawberry-shake",
      name: "Strawberry Shake",
      urduName: "اسٹرابیری شیک",
      categories: ["juices"],
      price: 250,
      baseUnit: 1,
      unitType: "glass",
      unitLabel: "/ glass",
      variant: "card--rose",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Strawberry Milkshake from PARSA Refreshments",
      shortDesc: "Sweet, refreshing strawberry milkshake blended with pure milk.",
      description: "Creamy pink strawberry shake blended fresh with real strawberries and chilled milk.",
      details: ["Real fruit & pure milk", "Served chilled"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 25
    },

    // ==================== SWEETS & NIMKO ====================
    {
      id: "makhan-jalebi",
      name: "Makhan Jalebi",
      urduName: "مکھن جلیبی",
      categories: ["sweets"],
      price: 880,
      baseUnit: 1,
      unitType: "kg",
      unitLabel: "/ 1 kg",
      variant: "card--orange",
      img: "assets/images/products/jalebi.webp",
      alt: "Traditional Makhan Jalebi from PARSA Refreshments Islamabad",
      shortDesc: "Melt-in-mouth traditional Makhan Jalebi fried crisp in Dalda Banaspati.",
      description: "Our signature Makhan Jalebi crafted with a traditional blend of maida, chana besan, and dal mash, fried golden in pure Dalda Banaspati.",
      details: ["1 kg fresh batch", "Fried in pure Dalda Banaspati", "Rich traditional melt-in-mouth taste"],
      bestSeller: true,
      inStock: true,
      visible: true,
      sortOrder: 26
    },
    {
      id: "special-barfi",
      name: "Special Barfi",
      urduName: "سپیشل برفی",
      categories: ["sweets"],
      price: 1600,
      baseUnit: 1,
      unitType: "kg",
      unitLabel: "/ 1 kg",
      variant: "card--yellow",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Special Barfi from PARSA Refreshments",
      shortDesc: "Rich, creamy traditional khoya Special Barfi.",
      description: "Smooth, rich Special Barfi made with pure milk khoya and subtle cardamom — ideal for celebrations and gifts.",
      details: ["1 kg box", "Pure milk khoya", "Freshly prepared"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 27
    },
    {
      id: "kalakand",
      name: "Kalakand",
      urduName: "کلاکند",
      categories: ["sweets"],
      price: 1600,
      baseUnit: 1,
      unitType: "kg",
      unitLabel: "/ 1 kg",
      variant: "card--golden",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Fresh Kalakand from PARSA Refreshments",
      shortDesc: "Soft, grainy milk-fudge Kalakand garnished with nuts.",
      description: "Classic soft, milky Kalakand slow-cooked from pure milk for authentic flavor and moist texture.",
      details: ["1 kg box", "Pure milk sweet", "Great for family gatherings"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 28
    },
    {
      id: "desi-laddu",
      name: "Desi Laddu",
      urduName: "دیسی لڈو",
      categories: ["sweets"],
      price: 1000,
      baseUnit: 1,
      unitType: "kg",
      unitLabel: "/ 1 kg",
      variant: "card--sunset",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Desi Laddu from PARSA Refreshments",
      shortDesc: "Classic golden motichoor-style Desi Laddu.",
      description: "Traditional Desi Laddu prepared with fine besan boondi, aromatic cardamom, and pure syrup.",
      details: ["1 kg box", "Traditional festive sweet"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 29
    },
    {
      id: "khoya-gujiya",
      name: "Khoya Gujiya",
      urduName: "کھوئے والی گوجیا",
      categories: ["sweets"],
      price: 1000,
      baseUnit: 1,
      unitType: "kg",
      unitLabel: "/ 1 kg",
      variant: "card--orange",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Khoya Gujiya from PARSA Refreshments",
      shortDesc: "Crispy pastry crescents stuffed with rich sweet khoya.",
      description: "Traditional crispy golden gujiya filled with sweetened khoya and dry fruit notes.",
      details: ["1 kg pack", "Rich khoya filling"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 30
    },
    {
      id: "gajrela",
      name: "Gajrela",
      urduName: "گجریلا",
      categories: ["sweets"],
      price: 1000,
      baseUnit: 1,
      unitType: "kg",
      unitLabel: "/ 1 kg",
      variant: "card--spice",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Fresh Gajrela from PARSA Refreshments",
      shortDesc: "Slow-cooked winter classic carrot halwa (Gajrela) with khoya.",
      description: "Rich, aromatic Gajrela slow-simmered with fresh red carrots, milk, khoya, and nuts.",
      details: ["1 kg box", "Made with fresh carrots & khoya"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 31
    },
    {
      id: "sooji-halwa",
      name: "Sooji Halwa",
      urduName: "سوجی کا حلوہ",
      categories: ["sweets", "breakfast"],
      price: 1000,
      baseUnit: 1,
      unitType: "kg",
      unitLabel: "/ 1 kg",
      variant: "card--golden",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Sooji Halwa from PARSA Refreshments",
      shortDesc: "Warm, fragrant, golden Sooji Halwa made fresh daily.",
      description: "Traditional smooth Sooji Halwa cooked to perfection with cardamom and clean ingredients.",
      details: ["1 kg box", "Freshly prepared daily"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 32
    },
    {
      id: "shakar-paray",
      name: "Shakarpare",
      urduName: "شکر پارے",
      categories: ["sweets"],
      price: 880,
      baseUnit: 1,
      unitType: "kg",
      unitLabel: "/ 1 kg",
      variant: "card--leaf",
      img: "assets/images/products/shakar-pare.webp",
      alt: "Sweet Shakarpare from PARSA Refreshments",
      shortDesc: "Light, crunchy sugar-glazed bites — clean, traditional, and tea-ready.",
      description: "Crunchy golden Shakarpare lightly coated in pure sugar syrup and fried in clean Dalda Banaspati.",
      details: ["1 kg fresh pack", "Stays crisp for days"],
      bestSeller: true,
      inStock: true,
      visible: true,
      sortOrder: 33
    },
    {
      id: "namak-paray",
      name: "Namak Pare",
      urduName: "نمک پارے",
      categories: ["sweets", "snacks"],
      price: 880,
      baseUnit: 1,
      unitType: "kg",
      unitLabel: "/ 1 kg",
      variant: "card--lavender",
      img: "assets/images/products/namak-pare.webp",
      alt: "Crunchy Namak Pare from PARSA Refreshments",
      shortDesc: "Savory, flaky, salted crunch — fried clean for guilt-free tea time.",
      description: "Flaky, crispy Namak Pare fried in pure Dalda Banaspati so they stay crunchy without tasting greasy.",
      details: ["1 kg fresh pack", "Great for evening chai"],
      bestSeller: true,
      inStock: true,
      visible: true,
      sortOrder: 34
    },

    // ==================== FROZEN PACKS ====================
    {
      id: "frozen-samosa",
      name: "Frozen Samosa",
      urduName: "فریز سموسہ",
      categories: ["frozen"],
      price: 240,
      baseUnit: 12,
      unitType: "pcs",
      unitLabel: "/ 12 pcs",
      variant: "card--mint-2",
      img: "assets/images/products/frozen-samosa.webp",
      alt: "Ready-to-Fry Frozen Samosas from PARSA Refreshments",
      shortDesc: "Ready-to-fry samosas for your freezer — hot & crispy at home anytime.",
      description: "Enjoy our famous samosas straight from your own kitchen! Prepared with the same high-quality ingredients and strict hygiene as our fresh batch.",
      details: ["12 ready-to-fry samosas per pack", "Hygienically sealed for freezer storage"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 35
    },
    {
      id: "frozen-chicken-roll",
      name: "Frozen Chicken Roll",
      urduName: "فریز چکن رول",
      categories: ["frozen"],
      price: 420,
      baseUnit: 6,
      unitType: "pcs",
      unitLabel: "/ 6 pcs",
      variant: "card--mint",
      img: "assets/images/products/frozen-chicken-roll.webp",
      alt: "Ready-to-Fry Frozen Chicken Rolls from PARSA Refreshments",
      shortDesc: "Pure chicken rolls packed fresh for your freezer — fry whenever you crave.",
      description: "Keep a pack of our pure-chicken rolls in your freezer! Stuffed with tender seasoned chicken and no fillers.",
      details: ["6 ready-to-fry chicken rolls per pack", "Fry in minutes"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 36
    },
    {
      id: "samosa-patti",
      name: "Samosa Patti",
      urduName: "سموسہ پٹی",
      categories: ["frozen"],
      price: 400,
      baseUnit: 1,
      unitType: "kg",
      unitLabel: "/ 1 kg",
      variant: "card--rose",
      img: "assets/images/products/samosa-patti.webp",
      alt: "Fresh Samosa Patti Sheets from PARSA Refreshments",
      shortDesc: "Thin, easy-to-peel samosa sheets made fresh for homemade samosas.",
      description: "Make crispy homemade samosas effortlessly with our thin, even Samosa Patti sheets.",
      details: ["1 kg pack of fresh samosa patti sheets", "Easy to peel & fold"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 37
    }
  ];

  function loadInitialCatalogState() {
    const cachedProducts = safeParse(STORAGE_KEYS.CLOUD_PRODUCTS, null);
    const cachedSettings = safeParse(STORAGE_KEYS.CLOUD_SETTINGS, null);
    return {
      products:
        Array.isArray(cachedProducts) && cachedProducts.length > 0
          ? cachedProducts
          : [...DEFAULT_PRODUCTS],
      settings:
        cachedSettings && typeof cachedSettings === "object"
          ? { ...DEFAULT_SETTINGS, ...cachedSettings }
          : { ...DEFAULT_SETTINGS },
      cloudConnected: false
    };
  }

  let catalogState = loadInitialCatalogState();

  const fb = {
    readyPromise: null,
    active: false,
    app: null,
    auth: null,
    db: null,
    sdk: null
  };

  const LEGACY_IMAGE_MAP = {
    "parsa logo.webp": "assets/images/brand/parsa-logo.png",
    "parsa logo.png": "assets/images/brand/parsa-logo.png",
    "assets/images/brand/parsa-logo.webp": "assets/images/brand/parsa-logo.png",
    "parsa.jpg": "assets/images/brand/parsa-og.jpg",
    "samosa big.webp": "assets/images/products/samosa-big.webp",
    "samosa.webp": "assets/images/products/samosa.webp",
    "chicken roll.webp": "assets/images/products/chicken-roll.webp",
    "jalebi.webp": "assets/images/products/jalebi.webp",
    "namak pary.webp": "assets/images/products/namak-pare.webp",
    "shakar pary.webp": "assets/images/products/shakar-pare.webp",
    "pakoray.webp": "assets/images/products/pakoray.webp",
    "frozen samosa.webp": "assets/images/products/frozen-samosa.webp",
    "frozen chicken roll.webp": "assets/images/products/frozen-chicken-roll.webp",
    "samosa patti.webp": "assets/images/products/samosa-patti.webp"
  };

  function resolveImageUrl(imgPath, prefix = "") {
    if (!imgPath || typeof imgPath !== "string") {
      return `${prefix}assets/images/brand/parsa-logo.png`;
    }
    const trimmed = imgPath.trim();
    if (/^(https?:|data:|blob:|\/)/i.test(trimmed)) {
      return trimmed;
    }
    const mapped = LEGACY_IMAGE_MAP[trimmed] || trimmed;
    return `${prefix}${mapped}`;
  }

  async function cacheImageUrls(urls) {
    if (typeof window === "undefined" || !("caches" in window)) return;
    if (window.location?.protocol !== "http:" && window.location?.protocol !== "https:") return;
    try {
      const uniqueExternal = Array.from(
        new Set(
          (urls || [])
            .map((u) => (typeof u === "string" ? u.trim() : ""))
            .filter((u) => /^https?:\/\//i.test(u))
        )
      );
      if (uniqueExternal.length === 0) return;

      const cache = await window.caches.open(IMAGE_CACHE_NAME);
      await Promise.allSettled(
        uniqueExternal.map(async (url) => {
          const hit = await cache.match(url);
          if (!hit) {
            await cache.add(new Request(url, { mode: "no-cors" }));
          }
        })
      );
    } catch (err) {
      console.warn("Image cache warm-up skipped:", err?.message || err);
    }
  }

  async function initFirebase() {
    if (fb.readyPromise) return fb.readyPromise;

    fb.readyPromise = (async () => {
      const cfg = global.PARSA_CONFIG?.firebase;
      const isHttp =
        typeof window !== "undefined" &&
        (window.location?.protocol === "http:" || window.location?.protocol === "https:");

      if (!cfg || !cfg.enabled || !cfg.config?.apiKey || !isHttp) {
        return false;
      }

      try {
        const [appMod, authMod, fsMod] = await Promise.all([
          import("https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js"),
          import("https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js"),
          import("https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js")
        ]);

        fb.sdk = { appMod, authMod, fsMod };
        fb.app = appMod.getApps().length
          ? appMod.getApp()
          : appMod.initializeApp(cfg.config);
        fb.auth = authMod.getAuth(fb.app);
        fb.db = fsMod.getFirestore(fb.app);

        await new Promise((resolve) => {
          const unsub = authMod.onAuthStateChanged(fb.auth, async (user) => {
            unsub();
            if (user) {
              resolve(user);
            } else {
              try {
                const cred = await authMod.signInAnonymously(fb.auth);
                resolve(cred.user);
              } catch (authErr) {
                console.warn("Firebase guest sign-in skipped:", authErr.message);
                resolve(null);
              }
            }
          });
        });

        if (!fb.auth.currentUser) {
          return false;
        }

        fb.active = true;
        startLiveCatalogListeners();
        return true;
      } catch (err) {
        console.warn("Firebase init fallback to local mode:", err);
        fb.active = false;
        return false;
      }
    })();

    return fb.readyPromise;
  }

  function startLiveCatalogListeners() {
    if (!fb.active || !fb.db || !fb.sdk) return;
    const { fsMod } = fb.sdk;

    try {
      const productsQ = fsMod.query(
        fsMod.collection(fb.db, "products"),
        fsMod.where("visible", "==", true)
      );

      fsMod.onSnapshot(
        productsQ,
        (snap) => {
          if (!snap.empty) {
            const list = [];
            snap.forEach((docSnap) => {
              list.push({ id: docSnap.id, ...docSnap.data() });
            });
            catalogState.products = list.sort(
              (a, b) => (a.sortOrder || 999) - (b.sortOrder || 999)
            );
            catalogState.cloudConnected = true;
            safeSave(STORAGE_KEYS.CLOUD_PRODUCTS, catalogState.products);
            cacheImageUrls(catalogState.products.map((p) => p.img));
            dispatchCatalogUpdate();
          }
        },
        (err) => console.warn("Live products listener warning:", err.message)
      );

      fsMod.onSnapshot(
        fsMod.doc(fb.db, "settings", "shop"),
        (docSnap) => {
          if (docSnap.exists()) {
            catalogState.settings = { ...DEFAULT_SETTINGS, ...docSnap.data() };
            catalogState.cloudConnected = true;
            safeSave(STORAGE_KEYS.CLOUD_SETTINGS, catalogState.settings);
            dispatchCatalogUpdate();
          }
        },
        (err) => console.warn("Live settings listener warning:", err.message)
      );
    } catch (err) {
      console.warn("Could not start catalog listeners:", err);
    }
  }

  function dispatchCatalogUpdate() {
    global.dispatchEvent(new CustomEvent("parsa:catalog-updated"));
    global.dispatchEvent(new CustomEvent("parsa:cart-updated", { detail: getCartSummary() }));
  }

  function safeParse(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeSave(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn("Could not save to localStorage:", err);
    }
  }

  function migrateLegacyCart() {
    const v2 = safeParse(STORAGE_KEYS.CART, null);
    if (Array.isArray(v2)) return v2;

    const legacy = safeParse(STORAGE_KEYS.LEGACY_CART, []);
    if (!Array.isArray(legacy) || legacy.length === 0) return [];

    const migrated = [];
    legacy.forEach((oldItem) => {
      const found = catalogState.products.find(
        (p) => p.name.toLowerCase() === String(oldItem.name || "").trim().toLowerCase()
      );
      if (found) {
        migrated.push({
          id: found.id,
          qty: Math.max(1, Number(oldItem.qty) || 1),
          note: ""
        });
      }
    });
    safeSave(STORAGE_KEYS.CART, migrated);
    localStorage.removeItem(STORAGE_KEYS.LEGACY_CART);
    return migrated;
  }

  function getProducts({ includeHidden = false, onlyBestSellers = false } = {}) {
    return catalogState.products
      .filter((p) => (includeHidden ? true : p.visible !== false))
      .filter((p) => (onlyBestSellers ? p.bestSeller !== false : true))
      .sort((a, b) => (a.sortOrder || 999) - (b.sortOrder || 999));
  }

  function getProductById(id) {
    if (!id) return null;
    return catalogState.products.find((p) => p.id === id) || null;
  }

  function getSettings() {
    return catalogState.settings;
  }

  function isShopOpenNow() {
    const settings = getSettings();
    if (!settings.isOpen) return false;
    if (settings.openTime && settings.closeTime) {
      const now = new Date();
      const minutesNow = now.getHours() * 60 + now.getMinutes();
      const [oh, om] = settings.openTime.split(":").map(Number);
      const [ch, cm] = settings.closeTime.split(":").map(Number);
      const openMins = oh * 60 + om;
      const closeMins = ch * 60 + cm;
      if (!Number.isNaN(openMins) && !Number.isNaN(closeMins)) {
        return minutesNow >= openMins && minutesNow <= closeMins;
      }
    }
    return true;
  }

  function formatTime12h(hhmm) {
    if (!hhmm || !hhmm.includes(":")) return hhmm || "";
    const [hStr, mStr] = hhmm.split(":");
    let h = parseInt(hStr, 10);
    const suffix = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${mStr} ${suffix}`;
  }

  function getDoublePlatePrice(product) {
    const single = Number(product?.price || 0);
    const custom = Number(product?.doublePrice);
    return custom > 0 ? custom : single * 2;
  }

  function getUnitConfig(product, plateOption = "single") {
    const unitType = String(product?.unitType || "pc").toLowerCase();
    const basePrice = Number(product?.price || 0);
    const baseUnit = Number(product?.baseUnit || 1) || 1;

    if (unitType === "kg") {
      const perKgPrice = basePrice / baseUnit;
      return {
        unitType,
        isKg: true,
        isPlate: false,
        isDozen: false,
        plateOption: "",
        step: 0.25,
        minQty: 0.25,
        unitPrice: perKgPrice,
        minPrice: Math.round(perKgPrice * 0.25)
      };
    }

    if (unitType === "plate") {
      const chosen = plateOption === "double" ? "double" : "single";
      return {
        unitType,
        isKg: false,
        isPlate: true,
        isDozen: false,
        plateOption: chosen,
        step: 1,
        minQty: 1,
        unitPrice: chosen === "double" ? getDoublePlatePrice(product) : basePrice,
        minPrice: chosen === "double" ? getDoublePlatePrice(product) : basePrice
      };
    }

    return {
      unitType,
      isKg: false,
      isPlate: false,
      isDozen: unitType === "dozen",
      plateOption: "",
      step: 1,
      minQty: 1,
      unitPrice: basePrice,
      minPrice: basePrice
    };
  }

  function formatQuantityDisplay(product, qty, plateOption = "single") {
    const unitType = String(product?.unitType || "pc").toLowerCase();
    const n = Number(qty || 0);

    if (unitType === "kg") {
      const grams = Math.max(250, Math.round(n * 1000));
      if (grams < 1000) return `${grams}g`;
      const kgs = grams / 1000;
      return `${Number(kgs.toFixed(2))} kg`;
    }

    if (unitType === "plate") {
      const count = Math.max(1, Math.round(n));
      const sizeLabel = plateOption === "double" ? "Double" : "Single";
      return `${count} ${sizeLabel} ${count === 1 ? "Plate" : "Plates"}`;
    }

    if (unitType === "dozen") {
      const count = Math.max(1, Math.round(n));
      return `${count} ${count === 1 ? "dozen" : "dozens"} (${count * 12} pcs)`;
    }

    const totalUnits = (Number(product?.baseUnit) || 1) * Math.max(1, Math.round(n));
    return `${totalUnits} ${product?.unitType || "pc"}`;
  }

  function getCartKey(productId, plateOption = "") {
    return plateOption ? `${productId}::${plateOption}` : productId;
  }

  function normalizeCartQty(product, rawQty) {
    const cfg = getUnitConfig(product);
    if (cfg.isKg) {
      const snapped = Math.round((Number(rawQty) || cfg.minQty) * 4) / 4;
      return Math.max(cfg.minQty, snapped);
    }
    return Math.max(1, Math.round(Number(rawQty) || 1));
  }

  function getCart() {
    const rawCart = migrateLegacyCart();
    return rawCart
      .map((entry) => {
        const product = getProductById(entry.id);
        if (!product || product.visible === false || product.inStock === false) return null;

        const isPlate = String(product.unitType || "").toLowerCase() === "plate";
        const plateOption = isPlate
          ? entry.plateOption === "double"
            ? "double"
            : "single"
          : "";
        const cfg = getUnitConfig(product, plateOption);
        const qty = normalizeCartQty(product, entry.qty);
        const lineTotal = Math.round(cfg.unitPrice * qty);
        const key = getCartKey(product.id, plateOption);

        return {
          key,
          id: product.id,
          name: product.name,
          displayName: isPlate
            ? `${product.name} (${plateOption === "double" ? "Double" : "Single"} Plate)`
            : product.name,
          urduName: product.urduName || "",
          price: cfg.unitPrice,
          baseUnit: product.baseUnit,
          unitType: product.unitType,
          unitLabel: product.unitLabel,
          isKg: cfg.isKg,
          isPlate: cfg.isPlate,
          isDozen: cfg.isDozen,
          plateOption,
          step: cfg.step,
          minQty: cfg.minQty,
          qty,
          unitText: formatQuantityDisplay(product, qty, plateOption),
          lineTotal,
          img: product.img,
          variant: product.variant,
          note: entry.note || ""
        };
      })
      .filter(Boolean);
  }

  function saveCart(items) {
    const clean = items.map((i) => {
      const plateOption = i.plateOption || "";
      return {
        key: i.key || getCartKey(i.id, plateOption),
        id: i.id,
        plateOption,
        qty: Number(i.qty) > 0 ? Number(i.qty) : 1,
        note: (i.note || "").trim()
      };
    });
    safeSave(STORAGE_KEYS.CART, clean);
    global.dispatchEvent(new CustomEvent("parsa:cart-updated", { detail: getCartSummary() }));
  }

  function findRawCartIndex(cart, keyOrId, plateOption = "") {
    if (!keyOrId) return -1;
    let idx = cart.findIndex((item) => (item.key || item.id) === keyOrId);
    if (idx === -1 && plateOption) {
      const fullKey = getCartKey(keyOrId, plateOption);
      idx = cart.findIndex((item) => (item.key || item.id) === fullKey);
    }
    if (idx === -1) {
      idx = cart.findIndex((item) => item.id === keyOrId);
    }
    return idx;
  }

  function addToCart(productId, qty, note = "", plateOption = "") {
    const product = getProductById(productId);
    if (!product || product.inStock === false) return null;

    const isPlate = String(product.unitType || "").toLowerCase() === "plate";
    const resolvedPlate = isPlate
      ? plateOption === "double"
        ? "double"
        : "single"
      : "";
    const cfg = getUnitConfig(product, resolvedPlate);
    const key = getCartKey(productId, resolvedPlate);
    const addQty =
      qty === undefined || qty === null
        ? cfg.minQty
        : normalizeCartQty(product, qty);

    const cart = safeParse(STORAGE_KEYS.CART, []);
    const existingIdx = findRawCartIndex(cart, key, resolvedPlate);

    if (existingIdx > -1) {
      const nextRaw = Number(cart[existingIdx].qty || 0) + addQty;
      cart[existingIdx].qty = normalizeCartQty(product, nextRaw);
      cart[existingIdx].key = key;
      cart[existingIdx].plateOption = resolvedPlate;
      if (note && note.trim()) {
        cart[existingIdx].note = note.trim();
      }
    } else {
      cart.push({
        key,
        id: productId,
        plateOption: resolvedPlate,
        qty: addQty,
        note: (note || "").trim()
      });
    }
    saveCart(cart);
    return getCart().find((i) => i.key === key);
  }

  function stepCartQty(keyOrId, direction, plateOption = "") {
    const cart = safeParse(STORAGE_KEYS.CART, []);
    const idx = findRawCartIndex(cart, keyOrId, plateOption);
    if (idx === -1) {
      if (direction > 0) return addToCart(keyOrId, undefined, "", plateOption);
      return null;
    }

    const product = getProductById(cart[idx].id);
    if (!product) {
      cart.splice(idx, 1);
      saveCart(cart);
      return null;
    }

    const cfg = getUnitConfig(product, cart[idx].plateOption || plateOption);
    const delta = direction > 0 ? cfg.step : -cfg.step;
    const nextQty = Number((Number(cart[idx].qty || cfg.minQty) + delta).toFixed(4));

    if (nextQty < cfg.minQty - 0.0001) {
      cart.splice(idx, 1);
    } else {
      cart[idx].qty = normalizeCartQty(product, nextQty);
    }
    saveCart(cart);
    return getCart().find((i) => i.key === (cart[idx]?.key || keyOrId)) || null;
  }

  function updateCartQty(keyOrId, delta, plateOption = "") {
    const cart = safeParse(STORAGE_KEYS.CART, []);
    const idx = findRawCartIndex(cart, keyOrId, plateOption);
    if (idx === -1) {
      if (delta > 0) return addToCart(keyOrId, delta, "", plateOption);
      return null;
    }
    const product = getProductById(cart[idx].id);
    const cfg = product ? getUnitConfig(product, cart[idx].plateOption || "") : { minQty: 1 };
    const nextQty = Number((Number(cart[idx].qty || cfg.minQty) + delta).toFixed(4));
    if (nextQty < cfg.minQty - 0.0001) {
      cart.splice(idx, 1);
    } else if (product) {
      cart[idx].qty = normalizeCartQty(product, nextQty);
    } else {
      cart[idx].qty = nextQty;
    }
    saveCart(cart);
    return cart[idx] || null;
  }

  function updateCartNote(keyOrId, note) {
    const cart = safeParse(STORAGE_KEYS.CART, []);
    const idx = findRawCartIndex(cart, keyOrId);
    if (idx > -1) {
      cart[idx].note = (note || "").trim();
      saveCart(cart);
    }
  }

  function removeFromCart(keyOrId) {
    const cart = safeParse(STORAGE_KEYS.CART, []).filter(
      (i) => (i.key || i.id) !== keyOrId && i.id !== keyOrId
    );
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartSummary() {
    const items = getCart();
    const totalCount = items.reduce(
      (sum, i) => sum + (i.isKg ? 1 : Math.round(i.qty)),
      0
    );
    const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
    return { items, totalCount, subtotal };
  }

  function calculateCheckoutTotals(fulfillmentType = "delivery", areaId = "jinnah-garden") {
    const { items, totalCount, subtotal } = getCartSummary();
    const settings = getSettings();
    let deliveryFee = 0;

    if (fulfillmentType === "delivery" && totalCount > 0) {
      const area = settings.deliveryAreas.find((a) => a.id === areaId) || settings.deliveryAreas[0];
      const baseFee = area ? Number(area.fee) : 150;
      deliveryFee = subtotal >= settings.freeDeliveryAbove ? 0 : baseFee;
    }

    const total = subtotal + deliveryFee;
    const meetsMinimum = subtotal >= settings.minimumOrder;

    return {
      items,
      totalCount,
      subtotal,
      deliveryFee,
      total,
      minimumOrder: settings.minimumOrder,
      meetsMinimum,
      amountForFreeDelivery: Math.max(0, settings.freeDeliveryAbove - subtotal)
    };
  }

  function getFavorites() {
    return safeParse(STORAGE_KEYS.FAVORITES, []);
  }

  function toggleFavorite(productId) {
    const favs = getFavorites();
    const idx = favs.indexOf(productId);
    if (idx > -1) {
      favs.splice(idx, 1);
    } else {
      favs.push(productId);
    }
    safeSave(STORAGE_KEYS.FAVORITES, favs);
    return idx === -1;
  }

  function isFavorite(productId) {
    return getFavorites().includes(productId);
  }

  function readFileAsCompressedDataUrl(file, maxWidth = 900, quality = 0.78) {
    return new Promise((resolve, reject) => {
      if (!file) return resolve(null);
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = () => resolve(e.target.result);
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function dataUrlToBlob(dataUrl) {
    const [meta, base64] = dataUrl.split(",");
    const mime = meta.match(/:(.*?);/)?.[1] || "image/jpeg";
    const bin = atob(base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return new Blob([bytes], { type: mime });
  }

  async function uploadImageToImgBB(dataUrl, imageName = "parsa-image") {
    const imgbbCfg = global.PARSA_CONFIG?.imgbb;
    if (!imgbbCfg?.enabled || !imgbbCfg?.apiKey) {
      throw new Error("ImgBB upload is not configured.");
    }
    const blob = dataUrlToBlob(dataUrl);
    const formData = new FormData();
    formData.append("image", blob, `${imageName}.jpg`);
    formData.append("name", imageName);

    const res = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(imgbbCfg.apiKey)}`,
      {
        method: "POST",
        body: formData
      }
    );
    const json = await res.json();
    if (!res.ok || !json?.success) {
      throw new Error(json?.error?.message || "ImgBB upload failed.");
    }
    return json.data?.display_url || json.data?.url;
  }

  async function submitOrder(payload) {
    await initFirebase();

    const totals = calculateCheckoutTotals(payload.fulfillmentType, payload.areaId);
    if (totals.items.length === 0) {
      throw new Error("Your cart is empty.");
    }
    if (!totals.meetsMinimum) {
      throw new Error(`Minimum order amount is PKR ${totals.minimumOrder}.`);
    }

    const areaObj =
      getSettings().deliveryAreas.find((a) => a.id === payload.areaId) ||
      getSettings().deliveryAreas[0];

    const orderNumber = `PARSA-${Math.floor(1000 + Math.random() * 9000)}-${Date.now().toString().slice(-3)}`;
    const nowIso = new Date().toISOString();

    let paymentStatus = "pending";
    if (payload.paymentMethod === "cod") paymentStatus = "pay_on_delivery";
    if (payload.paymentMethod === "transfer") paymentStatus = "awaiting_verification";

    let screenshotUrl = payload.screenshotDataUrl || "";
    let savedToCloud = false;

    const uid = fb.active && fb.auth?.currentUser ? fb.auth.currentUser.uid : "local-guest";

    if (fb.active && payload.screenshotDataUrl) {
      try {
        screenshotUrl = await uploadImageToImgBB(
          payload.screenshotDataUrl,
          `parsa-receipt-${orderNumber}`
        );
      } catch (uploadErr) {
        console.warn("ImgBB upload error:", uploadErr);
        throw new Error(
          "Could not upload your payment screenshot right now. Please check your internet connection and try again, or choose Cash on Delivery."
        );
      }
    }

    const baseOrderFields = {
      orderId: orderNumber,
      customerUid: uid,
      status: "pending",
      statusHistory: [
        { status: "pending", label: "Order Received", time: nowIso }
      ],
      customer: {
        name: payload.name.trim(),
        phone: payload.phone.trim()
      },
      fulfillmentType: payload.fulfillmentType,
      delivery:
        payload.fulfillmentType === "delivery"
          ? {
              areaId: areaObj.id,
              areaName: areaObj.name,
              address: payload.address.trim(),
              landmark: (payload.landmark || "").trim(),
              gpsLink: payload.gpsLink || ""
            }
          : {
              areaId: "pickup",
              areaName: "Self-Pickup",
              address: getSettings().pickupAddress,
              landmark: "",
              gpsLink: ""
            },
      notes: (payload.notes || "").trim(),
      payment: {
        method: payload.paymentMethod,
        channel: payload.transferChannel || "",
        status: paymentStatus,
        screenshotUrl: screenshotUrl
      },
      items: totals.items.map((item) => ({
        id: item.id,
        name: item.displayName || item.name,
        urduName: item.urduName || "",
        price: item.price,
        qty: item.qty,
        unitText: item.unitText,
        lineTotal: item.lineTotal,
        note: item.note || ""
      })),
      pricing: {
        subtotal: totals.subtotal,
        deliveryFee: totals.deliveryFee,
        total: totals.total,
        currency: "PKR"
      },
      source: fb.active ? "firebase" : "local_demo"
    };

    if (fb.active && fb.db && fb.sdk) {
      const { fsMod } = fb.sdk;
      const cloudOrder = {
        ...baseOrderFields,
        createdAt: fsMod.serverTimestamp(),
        updatedAt: fsMod.serverTimestamp()
      };
      await fsMod.setDoc(fsMod.doc(fb.db, "orders", orderNumber), cloudOrder);
      savedToCloud = true;
    }

    const localOrderRecord = {
      ...baseOrderFields,
      createdAt: nowIso,
      updatedAt: nowIso,
      source: savedToCloud ? "firebase" : "local_demo"
    };

    const orders = safeParse(STORAGE_KEYS.ORDERS, []);
    orders.unshift(localOrderRecord);
    safeSave(STORAGE_KEYS.ORDERS, orders.slice(0, 25));

    clearCart();
    return localOrderRecord;
  }

  function getOrders() {
    return safeParse(STORAGE_KEYS.ORDERS, []);
  }

  function getOrderById(orderId) {
    if (!orderId) return null;
    const clean = orderId.trim().toUpperCase();
    return getOrders().find((o) => o.orderId.toUpperCase() === clean) || null;
  }

  function normalizeOrderTimestamp(ts) {
    if (!ts) return new Date().toISOString();
    if (typeof ts.toDate === "function") return ts.toDate().toISOString();
    return ts;
  }

  async function watchOrder(orderId, onUpdate) {
    await initFirebase();
    const cleanId = (orderId || "").trim().toUpperCase();
    if (!cleanId) return () => {};

    const localCopy = getOrderById(cleanId);
    if (localCopy) onUpdate(localCopy);

    if (fb.active && fb.db && fb.sdk) {
      const { fsMod } = fb.sdk;
      return fsMod.onSnapshot(
        fsMod.doc(fb.db, "orders", cleanId),
        (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data();
            const normalized = {
              ...data,
              createdAt: normalizeOrderTimestamp(data.createdAt),
              updatedAt: normalizeOrderTimestamp(data.updatedAt)
            };
            onUpdate(normalized);
          }
        },
        (err) => console.warn("Order watch warning:", err.message)
      );
    }

    return () => {};
  }

  function advanceDemoOrderStatus(orderId) {
    const flow = ["pending", "accepted", "preparing", "out_for_delivery", "delivered"];
    const labels = {
      pending: "Order Received",
      accepted: "Accepted by Kitchen",
      preparing: "Preparing Fresh in Dalda",
      out_for_delivery: "Out for Delivery",
      delivered: "Delivered"
    };
    const orders = getOrders();
    const idx = orders.findIndex((o) => o.orderId === orderId);
    if (idx === -1) return null;

    const currentOrder = orders[idx];
    const currentStep = flow.indexOf(currentOrder.status);
    if (currentStep === -1 || currentStep >= flow.length - 1) return currentOrder;

    let nextStatus = flow[currentStep + 1];
    let nextLabel = labels[nextStatus];
    if (nextStatus === "out_for_delivery" && currentOrder.fulfillmentType === "pickup") {
      nextLabel = "Ready for Pickup";
    }

    const nowIso = new Date().toISOString();
    currentOrder.status = nextStatus;
    currentOrder.updatedAt = nowIso;
    currentOrder.statusHistory = currentOrder.statusHistory || [];
    currentOrder.statusHistory.push({ status: nextStatus, label: nextLabel, time: nowIso });
    if (nextStatus === "delivered") {
      currentOrder.payment.status = "paid";
    }

    orders[idx] = currentOrder;
    safeSave(STORAGE_KEYS.ORDERS, orders);
    return currentOrder;
  }

  function formatPKR(amount) {
    return `PKR ${Number(amount || 0).toLocaleString("en-PK")}`;
  }

  if (typeof document !== "undefined") {
    initFirebase();
  }

  global.ParsaStore = {
    DEFAULT_PRODUCTS,
    DEFAULT_SETTINGS,
    initFirebase,
    getProducts,
    getProductById,
    getSettings,
    isShopOpenNow,
    formatTime12h,
    getDoublePlatePrice,
    getUnitConfig,
    formatQuantityDisplay,
    getCartKey,
    getCart,
    addToCart,
    stepCartQty,
    updateCartQty,
    updateCartNote,
    removeFromCart,
    clearCart,
    getCartSummary,
    calculateCheckoutTotals,
    getFavorites,
    toggleFavorite,
    isFavorite,
    readFileAsCompressedDataUrl,
    uploadImageToImgBB,
    resolveImageUrl,
    cacheImageUrls,
    submitOrder,
    getOrders,
    getOrderById,
    watchOrder,
    advanceDemoOrderStatus,
    formatPKR
  };
})(window);
