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
    TRACKED_PURCHASES: "parsa_tracked_purchases_v1",
    CLOUD_PRODUCTS: "parsa_cloud_products_v1",
    CLOUD_SETTINGS: "parsa_cloud_settings_v1",
    CLOUD_REVIEWS: "parsa_cloud_reviews_v1",
    CLOUD_BLOGS: "parsa_cloud_blogs_v1",
    CLOUD_BANNERS: "parsa_cloud_banners_v1",
    USER_PROFILE: "parsa_user_profile_v1"
  };

  const DEFAULT_BANNERS = [
    {
      id: "banner-family-combos",
      badge: "BEST VALUE COMBOS",
      title: "Evening Chai & Family Snack Boxes",
      subtitle: "Evening Chai Box Rs 490 & PARSA Family Mega Box Rs 1,250 — hot Dalda crunch.",
      ctaLabel: "Order Combos",
      imageUrl: "assets/images/products/chicken-roll.webp",
      overlayStyle: "crimson-sale",
      accentColor: "#D62828",
      targetUrl: "menu.html?category=combos",
      active: true,
      sortOrder: 1
    },
    {
      id: "banner-makhan-jalebi",
      badge: "SIGNATURE SWEET",
      title: "Hot Crispy Makhan Jalebi — Rs 880/kg",
      subtitle: "Order from 250g upward. Pure maida, besan & dal mash fried fresh in Dalda Banaspati.",
      ctaLabel: "Order Jalebi Now",
      imageUrl: "assets/images/products/jalebi.webp",
      overlayStyle: "saffron-warm",
      accentColor: "#D97706",
      targetUrl: "product.html?id=makhan-jalebi",
      active: true,
      sortOrder: 2
    },
    {
      id: "banner-freezer-packs",
      badge: "FREEZER SPECIAL",
      title: "Stock Your Freezer — Fry Hot in 5 Mins",
      subtitle: "12 Frozen Samosas Rs 240 • 6 Chicken Rolls Rs 420 • Fresh Samosa Patti Rs 400/kg.",
      ctaLabel: "Shop Frozen Packs",
      imageUrl: "assets/images/products/frozen-samosa.webp",
      overlayStyle: "emerald-fresh",
      accentColor: "#15803D",
      targetUrl: "menu.html?category=frozen",
      active: true,
      sortOrder: 3
    },
    {
      id: "banner-catering-boxes",
      badge: "PARTIES & OFFICE HI-TEA",
      title: "Fresh Snack Trays for 15 to 100+ Guests",
      subtitle: "Birthdays, office hi-teas & family dawats across 5 Islamabad sectors.",
      ctaLabel: "Get Catering Quote",
      imageUrl: "assets/images/products/samosa-big.webp",
      overlayStyle: "gradient-dark",
      accentColor: "#1F2421",
      targetUrl: "catering.html",
      active: true,
      sortOrder: 4
    }
  ];

  const DEFAULT_BLOGS = [
    {
      id: "blog-makhan-jalebi",
      title: "Makhan Jalebi vs Regular Jalebi – The Sweet Truth Behind the Difference",
      subtitle: "Why one melts gently like butter on your tongue while ordinary street jalebi feels heavy and chewy.",
      topic: "sweets",
      tagLabel: "Heritage & Sweets",
      authorName: "Team PARSA",
      readTime: "3 min read",
      coverImg: "assets/images/blog/makhan-jalebi-hero.jpg",
      featuredProductId: "makhan-jalebi",
      featured: true,
      published: true,
      fontFamily: "playfair",
      themeStyle: "saffron-warm",
      accentColor: "#B71C1C",
      titleColor: "#1F2421",
      bodyColor: "#2F3632",
      bgColor: "#FFFFFF",
      fontSizeScale: "standard",
      sortOrder: 1,
      blocks: [
        { type: "heading", text: "The Aroma of Morning Tradition" },
        { type: "paragraph", text: "Early mornings and late evenings in Jinnah Garden carry a familiar golden sweetness — the unmistakable aroma of PARSA's Makhan Jalebi spinning fresh into hot syrup. Every crisp swirl carries generations of patience, real ingredients, and honest hands." },
        { type: "heading", text: "The Ingredients Tell the Whole Tale" },
        { type: "paragraph", text: "Ordinary street jalebi uses only refined white flour with harsh chemical brighteners and thick syrup. Makhan Jalebi follows a richer, slower craft: fine maida, pure chana besan, and creamy dal mash naturally fermented until light and airy." },
        { type: "callout", title: "Why Is It Called \"Makhan\" Jalebi?", text: "The name doesn't come from adding butter — it comes from the texture. Once dipped briefly in pure cane-sugar sheera, the outside snaps delicately while the inside melts like fresh butter." },
        { type: "heading", text: "The PARSA Promise: Pure Dalda Banaspati Only" },
        { type: "paragraph", text: "At PARSA Refreshments, every batch of Makhan Jalebi is fried exclusively in pure Dalda Banaspati rotated strictly every day. Zero artificial taste and clean packaging ready for your family table." }
      ]
    },
    {
      id: "blog-crispy-samosas",
      title: "Inside the Fold: What Makes a Samosa Crisp Without Being Greasy",
      subtitle: "Why a truly great samosa snaps cleanly on the outside without dripping oil onto your hands.",
      topic: "craft",
      tagLabel: "Crispy Craft",
      authorName: "Team PARSA",
      readTime: "3 min read",
      coverImg: "assets/images/products/samosa-big.webp",
      featuredProductId: "bade-samose",
      featured: false,
      published: true,
      fontFamily: "poppins",
      themeStyle: "classic-cream",
      accentColor: "#B71C1C",
      titleColor: "#1F2421",
      bodyColor: "#2F3632",
      bgColor: "#FFFFFF",
      fontSizeScale: "standard",
      sortOrder: 2,
      blocks: [
        { type: "heading", text: "It Starts With Fresh Patti & Honest Spices" },
        { type: "paragraph", text: "Everyone in Islamabad knows the disappointment of a soggy, limp samosa. At PARSA Refreshments, our samosa patti is rolled fresh daily with crisp flour layering and whole-roasted cumin, coriander, and fresh green chillies." },
        { type: "heading", text: "Why Temperature & Dalda Matter Together" },
        { type: "paragraph", text: "By frying strictly in fresh Dalda Banaspati heated cleanly to optimal temperature, the pastry crust seals in seconds — keeping steam inside the spiced filling while blocking heavy oil from soaking in." },
        { type: "callout", title: "Want PARSA Crunch in Your Own Freezer?", text: "Try our Frozen Samosas and Frozen Chicken Rolls — handcrafted in the same clean kitchen so you can fry piping hot snacks for unexpected guests in under 8 minutes." }
      ]
    },
    {
      id: "blog-rainy-day-pakoray",
      title: "Islamabad Rain, Garam Chai & Fresh Zero-Reuse-Oil Pakoray",
      subtitle: "Why enjoying rainy evening snacks in Islamabad should feel light on your family, never heavy.",
      topic: "hygiene",
      tagLabel: "Kitchen Hygiene",
      authorName: "Team PARSA",
      readTime: "4 min read",
      coverImg: "assets/images/products/pakoray.webp",
      featuredProductId: "mixed-pakoray",
      featured: false,
      published: true,
      fontFamily: "lora",
      themeStyle: "emerald-fresh",
      accentColor: "#2E7D32",
      titleColor: "#143326",
      bodyColor: "#2F3632",
      bgColor: "#FFFFFF",
      fontSizeScale: "standard",
      sortOrder: 3,
      blocks: [
        { type: "heading", text: "When the First Raindrops Hit Jinnah Garden" },
        { type: "paragraph", text: "As soon as dark clouds roll over the Margallas and cool breeze sweeps across Jinnah Garden, Soan Garden, and PWD, almost every kitchen table asks the same question: who is bringing the pakoray and samosas?" },
        { type: "heading", text: "Why We Never Reuse Black Frying Oil" },
        { type: "paragraph", text: "Under founder Muhammad Shafiq's Hygiene Promise, our frying medium — pure Dalda Banaspati — is strictly rotated every day. Freshly washed spinach, potatoes, onions, whole pomegranate seeds, and pure chana besan go into clean batter made throughout the day." },
        { type: "quote", text: "Clean counters, fresh Dalda every single day, and honest spices your family can trust." }
      ]
    }
  ];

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
    },
    promoCodes: [],
    analytics: {
      metaPixelId: "",
      ga4Id: "",
      googleAdsId: "",
      googleAdsPurchaseLabel: ""
    },
    nashtaSchedule: {
      enabled: true,
      categoryId: "breakfast",
      liveStartTime: "06:00",
      liveEndTime: "12:00",
      slotStartTime: "07:30",
      normalGapMinutes: 10,
      busyGapMinutes: 5,
      busyThreshold: 10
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
      id: "gol-gappe",
      name: "Gol Gappe",
      urduName: "گول گپے",
      categories: ["snacks"],
      price: 250,
      halfPrice: 150,
      offerHalfDozen: true,
      baseUnit: 1,
      unitType: "dozen",
      unitLabel: "/ dozen",
      variant: "card--leaf",
      img: "https://i.ibb.co/LDDL30Nj/parsa-gol-gappe-6-pcs-1797526850937.webp",
      alt: "Fresh Gol Gappe from PARSA Refreshments",
      shortDesc: "Crispy puris with spiced chana-aloo filling & chilled khatta + meetha pani.",
      description: "Crispy hygienic gol gappe packed neatly with spiced potato-chickpea mix, sweet chutney, and fresh chilled khatta pani. Choose Half Dozen (6 pcs) or Full Dozen (12 pcs).",
      details: ["Choose Full Dozen (12 pcs) or Half Dozen (6 pcs)", "Packed with separate khatta & meetha pani"],
      bestSeller: true,
      inStock: true,
      visible: true,
      sortOrder: 16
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
    },

    // ==================== COMBOS & FAMILY BOXES ====================
    {
      id: "evening-chai-combo",
      name: "Evening Chai & Samosa Box",
      urduName: "شام کی چائے باکس",
      categories: ["combos", "snacks"],
      price: 490,
      baseUnit: 1,
      unitType: "box",
      unitLabel: "/ box",
      variant: "card--golden",
      img: "assets/images/products/samosa-big.webp",
      alt: "Evening Chai & Samosa Combo Box from PARSA Refreshments",
      shortDesc: "4 Mini Aloo Samosas + 2 Chicken Veg Rolls + 250g Hot Makhan Jalebi + Chutney.",
      description: "Our best-value evening snack box for 2-3 people: crispy mini aloo samosas, chicken veg rolls, fresh mint chutney, and warm Makhan Jalebi fried in pure Dalda Banaspati.",
      details: ["Serves 2-3 people", "Includes 4 Mini Samosas, 2 Chicken Rolls & 250g Jalebi", "Saves compared to single items"],
      bestSeller: true,
      inStock: true,
      visible: true,
      sortOrder: 38
    },
    {
      id: "family-snacker-box",
      name: "PARSA Family Mega Box",
      urduName: "فیملی سنیک باکس",
      categories: ["combos", "snacks"],
      price: 1250,
      baseUnit: 1,
      unitType: "box",
      unitLabel: "/ box",
      variant: "card--orange",
      img: "assets/images/products/chicken-roll.webp",
      alt: "PARSA Family Mega Snack Box from PARSA Refreshments",
      shortDesc: "6 Chicken Samosas + 6 Chicken Rolls + 4 Chicken Shami + 500g Makhan Jalebi.",
      description: "Built for family gatherings and guests — 6 Chicken Samosas, 6 Chicken Veg Rolls, 4 Chicken Shami Kababs, and half kilo hot Makhan Jalebi packed neatly with fresh chutneys.",
      details: ["Ideal for 5-6 guests", "Packed hot in sealed family boxes", "Fried fresh in Dalda Banaspati"],
      bestSeller: true,
      inStock: true,
      visible: true,
      sortOrder: 39
    },
    {
      id: "nashta-family-deal",
      name: "Sunday Family Nashta Pack",
      urduName: "فیملی ناشتہ پیک",
      categories: ["combos", "breakfast"],
      price: 850,
      baseUnit: 1,
      unitType: "box",
      unitLabel: "/ box",
      variant: "card--sunset",
      img: "assets/images/brand/parsa-logo.png",
      alt: "Sunday Family Halwa Puri Nashta Pack from PARSA Refreshments",
      shortDesc: "8 Hot Puris + Family Lahori Chane + 500g Fresh Sooji Halwa.",
      description: "A complete family breakfast box: 8 light, puffy golden puris served with rich Lahori chane and half kilo aromatic suji halwa.",
      details: ["Feeds 4 people generously", "Morning specialty (7 AM onwards)", "Hot & hygienic sealed packing"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 40
    },
    {
      id: "freezer-starter-bundle",
      name: "Home Freezer Combo Pack",
      urduName: "ہوم فریزر کومبو",
      categories: ["combos", "frozen"],
      price: 990,
      baseUnit: 1,
      unitType: "box",
      unitLabel: "/ box",
      variant: "card--mint",
      img: "assets/images/products/frozen-samosa.webp",
      alt: "Home Freezer Combo Pack from PARSA Refreshments",
      shortDesc: "12 Frozen Samosas + 6 Frozen Chicken Rolls + 1 kg Fresh Samosa Patti.",
      description: "Stock your home freezer for unexpected guests and tea time: includes 12 ready-to-fry samosas, 6 chicken rolls, and 1 kg easy-to-peel samosa patti.",
      details: ["Hygienically packed for freezer storage", "Fry crispy in 5 minutes", "Bundle savings included"],
      bestSeller: false,
      inStock: true,
      visible: true,
      sortOrder: 41
    }
  ];

  function loadInitialCatalogState() {
    const cachedProducts = safeParse(STORAGE_KEYS.CLOUD_PRODUCTS, null);
    const cachedSettings = safeParse(STORAGE_KEYS.CLOUD_SETTINGS, null);
    const cachedReviews = safeParse(STORAGE_KEYS.CLOUD_REVIEWS, []);
    const cachedBlogs = safeParse(STORAGE_KEYS.CLOUD_BLOGS, null);
    const cachedBanners = safeParse(STORAGE_KEYS.CLOUD_BANNERS, null);
    return {
      products:
        Array.isArray(cachedProducts) && cachedProducts.length > 0
          ? cachedProducts
          : [...DEFAULT_PRODUCTS],
      settings:
        cachedSettings && typeof cachedSettings === "object"
          ? { ...DEFAULT_SETTINGS, ...cachedSettings }
          : { ...DEFAULT_SETTINGS },
      reviews: Array.isArray(cachedReviews) ? cachedReviews : [],
      blogs:
        Array.isArray(cachedBlogs)
          ? cachedBlogs
          : [...DEFAULT_BLOGS],
      banners:
        Array.isArray(cachedBanners) && cachedBanners.length > 0
          ? cachedBanners
          : [...DEFAULT_BANNERS],
      blogsFromCloud: Array.isArray(cachedBlogs),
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
    sdk: null,
    currentUser: null,
    userProfile: null,
    authUnsub: null,
    lastAuthError: ""
  };

  function isInAppBrowser() {
    if (typeof navigator === "undefined") return false;
    const ua = navigator.userAgent || "";
    return /FBAN|FBAV|Instagram|WhatsApp|BytedanceWebview|musical_ly|TikTok|Snapchat|Line\/|Twitter|MicroMessenger/i.test(ua);
  }

  function getLastAuthError() {
    return fb.lastAuthError || "";
  }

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

  function getVideoEmbedInfo(rawUrl) {
    const url = String(rawUrl || "").trim();
    if (!url) return { kind: "mp4", src: "" };

    // YouTube watch / share / shorts / embed URLs
    const ytMatch = url.match(
      /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,20})/i
    );
    if (ytMatch && ytMatch[1]) {
      return {
        kind: "iframe",
        platform: "YouTube",
        src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0&modestbranding=1`
      };
    }

    // Google Drive file share URLs
    const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
    if (driveMatch && driveMatch[1]) {
      return {
        kind: "iframe",
        platform: "Drive",
        src: `https://drive.google.com/file/d/${driveMatch[1]}/preview`
      };
    }

    return { kind: "mp4", platform: "Video", src: url };
  }

  function getProductMedia(product, prefix = "") {
    if (!product || typeof product !== "object") {
      return [{ type: "image", url: resolveImageUrl("", prefix) }];
    }

    const out = [];
    const seen = new Set();

    if (Array.isArray(product.media)) {
      for (const raw of product.media) {
        if (!raw || typeof raw !== "object") continue;
        const type = String(raw.type || "image").toLowerCase() === "video" ? "video" : "image";
        const rawUrl = String(raw.url || "").trim();
        if (!rawUrl) continue;
        const finalUrl = type === "image" ? resolveImageUrl(rawUrl, prefix) : rawUrl;
        const key = `${type}:${finalUrl}`;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({ type, url: finalUrl });
      }
    }

    const fallbackImg = resolveImageUrl(product.img, prefix);
    if (out.length === 0) {
      out.push({ type: "image", url: fallbackImg });
    } else if (!out.some((m) => m.type === "image")) {
      out.unshift({ type: "image", url: fallbackImg });
    }

    return out.slice(0, 12);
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
            const res = await fetch(url, { mode: "no-cors" });
            if (res) {
              await cache.put(url, res);
            }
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

        try {
          await authMod.getRedirectResult(fb.auth);
        } catch (redirectErr) {
          console.warn("Google redirect check:", redirectErr?.message || redirectErr);
          const rCode = redirectErr?.code || "";
          if (rCode === "auth/unauthorized-domain") {
            fb.lastAuthError = "This website domain is not yet authorized for Google Sign-In in Firebase Auth.";
          } else if (isInAppBrowser() || /disallowed_useragent|web-storage-unsupported|operation-not-supported/i.test(`${rCode} ${redirectErr?.message || ""}`)) {
            fb.lastAuthError =
              "Google Sign-In is blocked inside WhatsApp/Instagram/Facebook's built-in browser. Tap the 3 dots (⋮) or Share icon and choose 'Open in Chrome' or 'Open in Safari'.";
          } else if (rCode && rCode !== "auth/no-current-user") {
            fb.lastAuthError = redirectErr?.message || "Google Sign-In could not complete. Please try again.";
          }
        }

        await new Promise((resolve) => {
          let resolvedOnce = false;
          let guestInFlight = false;
          if (typeof fb.authUnsub === "function") fb.authUnsub();

          fb.authUnsub = authMod.onAuthStateChanged(fb.auth, async (user) => {
            if (!user) {
              fb.currentUser = null;
              fb.userProfile = null;
              dispatchAuthChanged();
              if (!guestInFlight) {
                guestInFlight = true;
                try {
                  await authMod.signInAnonymously(fb.auth);
                } catch (authErr) {
                  console.warn("Firebase guest sign-in skipped:", authErr.message);
                  if (!resolvedOnce) {
                    resolvedOnce = true;
                    resolve(null);
                  }
                } finally {
                  guestInFlight = false;
                }
              }
              return;
            }

            if (user.isAnonymous) {
              fb.currentUser = null;
              fb.userProfile = null;
              dispatchAuthChanged();
            } else {
              fb.currentUser = normalizeFirebaseUser(user);
              fb.userProfile = loadCachedProfileForUid(user.uid);
              dispatchAuthChanged();
              syncUserProfileFromCloud(user).catch(() => {});
            }

            if (!resolvedOnce) {
              resolvedOnce = true;
              resolve(user);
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
    const isCheckoutPage =
      typeof window !== "undefined" &&
      /\/cart\.html(?:$|\?|#)/i.test(window.location?.pathname || "");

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
            if (!isCheckoutPage) {
              const allMediaUrls = [];
              catalogState.products.forEach((p) => {
                if (p.img) allMediaUrls.push(p.img);
                if (Array.isArray(p.media)) {
                  p.media.forEach((m) => {
                    if (m && m.type !== "video" && m.url) allMediaUrls.push(m.url);
                  });
                }
              });
              cacheImageUrls(allMediaUrls.slice(0, 20));
            }
            pruneUnavailableCartEntries();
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
            captureAdAttribution();
            initAnalyticsFromSettings();
            dispatchCatalogUpdate();
          }
        },
        (err) => console.warn("Live settings listener warning:", err.message)
      );

      if (isCheckoutPage) return;

      const reviewsQ = fsMod.query(
        fsMod.collection(fb.db, "reviews"),
        fsMod.where("visible", "==", true)
      );

      fsMod.onSnapshot(
        reviewsQ,
        (snap) => {
          const list = [];
          snap.forEach((docSnap) => {
            const data = docSnap.data();
            list.push({
              ...data,
              createdAt: normalizeOrderTimestamp(data.createdAt)
            });
          });
          list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          catalogState.reviews = list;
          safeSave(STORAGE_KEYS.CLOUD_REVIEWS, list.slice(0, 20));
          global.dispatchEvent(new CustomEvent("parsa:reviews-updated"));
        },
        (err) => console.warn("Live reviews listener warning:", err.message)
      );

      const blogsQ = fsMod.query(
        fsMod.collection(fb.db, "blogs"),
        fsMod.where("published", "==", true)
      );

      fsMod.onSnapshot(
        blogsQ,
        (snap) => {
          const list = [];
          snap.forEach((docSnap) => {
            const data = docSnap.data();
            list.push({
              id: docSnap.id,
              ...data,
              updatedAt: normalizeOrderTimestamp(data.updatedAt)
            });
          });
          if (list.length > 0) {
            list.sort((a, b) => (Number(a.sortOrder) || 999) - (Number(b.sortOrder) || 999));
            catalogState.blogs = list;
            catalogState.blogsFromCloud = true;
            safeSave(STORAGE_KEYS.CLOUD_BLOGS, list);
            cacheImageUrls(list.map((b) => b.coverImg).filter(Boolean));
            global.dispatchEvent(new CustomEvent("parsa:blogs-updated"));
          }
        },
        (err) => console.warn("Live blogs listener warning:", err.message)
      );

      const bannersQ = fsMod.query(
        fsMod.collection(fb.db, "banners"),
        fsMod.where("active", "==", true)
      );

      fsMod.onSnapshot(
        bannersQ,
        (snap) => {
          const list = [];
          snap.forEach((docSnap) => {
            list.push({
              id: docSnap.id,
              ...docSnap.data()
            });
          });
          if (list.length > 0) {
            list.sort((a, b) => (Number(a.sortOrder) || 999) - (Number(b.sortOrder) || 999));
            catalogState.banners = list;
            safeSave(STORAGE_KEYS.CLOUD_BANNERS, list);
            cacheImageUrls(list.map((b) => b.imageUrl).filter(Boolean));
            global.dispatchEvent(new CustomEvent("parsa:banners-updated"));
          }
        },
        (err) => console.warn("Live banners listener warning:", err.message)
      );
    } catch (err) {
      console.warn("Could not start catalog listeners:", err);
    }
  }

  function dispatchCatalogUpdate() {
    global.dispatchEvent(new CustomEvent("parsa:catalog-updated"));
    global.dispatchEvent(new CustomEvent("parsa:cart-updated", { detail: getCartSummary() }));
  }

  function dispatchAuthChanged() {
    global.dispatchEvent(
      new CustomEvent("parsa:auth-changed", {
        detail: {
          user: fb.currentUser,
          profile: fb.userProfile
        }
      })
    );
  }

  function normalizeFirebaseUser(user) {
    if (!user || user.isAnonymous) return null;
    return {
      uid: user.uid,
      isAnonymous: false,
      displayName: user.displayName || "",
      email: user.email || "",
      photoUrl: user.photoURL || "",
      provider: user.providerData?.[0]?.providerId || "google.com"
    };
  }

  function loadCachedProfileForUid(uid) {
    if (!uid) return null;
    const saved = safeParse(STORAGE_KEYS.USER_PROFILE, null);
    if (saved && saved.uid === uid) return saved;
    return null;
  }

  async function syncUserProfileFromCloud(user) {
    if (!user || user.isAnonymous || !fb.db || !fb.sdk) return null;
    const { fsMod } = fb.sdk;
    const userRef = fsMod.doc(fb.db, "users", user.uid);
    const baseMeta = {
      uid: user.uid,
      displayName: user.displayName || "",
      email: user.email || "",
      photoUrl: user.photoURL || ""
    };

    try {
      const snap = await fsMod.getDoc(userRef);
      if (snap.exists()) {
        const merged = {
          ...baseMeta,
          ...snap.data(),
          displayName: snap.data().displayName || baseMeta.displayName,
          email: baseMeta.email || snap.data().email || "",
          photoUrl: baseMeta.photoUrl || snap.data().photoUrl || ""
        };
        fb.userProfile = merged;
        safeSave(STORAGE_KEYS.USER_PROFILE, merged);
        dispatchAuthChanged();
        return merged;
      }

      const initialProfile = {
        ...baseMeta,
        phone: "",
        areaId: "",
        block: "",
        street: "",
        houseNumber: "",
        landmark: "",
        updatedAt: fsMod.serverTimestamp()
      };
      await fsMod.setDoc(userRef, initialProfile, { merge: true });
      const localCopy = { ...initialProfile, updatedAt: new Date().toISOString() };
      fb.userProfile = localCopy;
      safeSave(STORAGE_KEYS.USER_PROFILE, localCopy);
      dispatchAuthChanged();
      return localCopy;
    } catch (err) {
      console.warn("Profile sync skipped:", err?.message || err);
      return fb.userProfile;
    }
  }

  function sanitizeSavedAddresses(rawList) {
    if (!Array.isArray(rawList)) return [];
    const cleaned = [];
    const seenIds = new Set();
    for (const item of rawList.slice(0, 8)) {
      if (!item || typeof item !== "object") continue;
      const block = String(item.block || "").trim().slice(0, 60);
      const street = String(item.street || "").trim().slice(0, 60);
      const houseNumber = String(item.houseNumber || "").trim().slice(0, 60);
      if (!block && !street && !houseNumber) continue;
      const id = String(item.id || `addr_${cleaned.length + 1}`).trim().slice(0, 40) || `addr_${cleaned.length + 1}`;
      if (seenIds.has(id)) continue;
      seenIds.add(id);
      cleaned.push({
        id,
        label: String(item.label || "Home").trim().slice(0, 30) || "Home",
        areaId: String(item.areaId || "jinnah-garden").trim().slice(0, 50),
        block,
        street,
        houseNumber,
        landmark: String(item.landmark || "").trim().slice(0, 150),
        phone: String(item.phone || "").trim().slice(0, 25)
      });
    }
    return cleaned;
  }

  async function saveUserProfile(fields = {}) {
    const account = getCurrentUser();
    if (!account || !account.uid) return null;

    const current = getUserProfile() || {};
    const nextAddresses =
      fields.savedAddresses !== undefined
        ? sanitizeSavedAddresses(fields.savedAddresses)
        : sanitizeSavedAddresses(current.savedAddresses);

    let defaultAddressId = String(
      fields.defaultAddressId !== undefined ? fields.defaultAddressId : current.defaultAddressId || ""
    ).trim().slice(0, 50);
    if (nextAddresses.length > 0 && !nextAddresses.some((a) => a.id === defaultAddressId)) {
      defaultAddressId = nextAddresses[0].id;
    }

    const defaultAddr = nextAddresses.find((a) => a.id === defaultAddressId) || null;
    const merged = {
      uid: account.uid,
      displayName: (fields.displayName ?? current.displayName ?? account.displayName ?? "").trim(),
      email: (account.email || current.email || "").trim(),
      photoUrl: (account.photoUrl || current.photoUrl || "").trim(),
      phone: (fields.phone ?? current.phone ?? defaultAddr?.phone ?? "").trim(),
      areaId: (fields.areaId ?? defaultAddr?.areaId ?? current.areaId ?? "").trim(),
      block: (fields.block ?? defaultAddr?.block ?? current.block ?? "").trim(),
      street: (fields.street ?? defaultAddr?.street ?? current.street ?? "").trim(),
      houseNumber: (fields.houseNumber ?? defaultAddr?.houseNumber ?? current.houseNumber ?? "").trim(),
      landmark: (fields.landmark ?? defaultAddr?.landmark ?? current.landmark ?? "").trim(),
      savedAddresses: nextAddresses,
      defaultAddressId
    };

    const preservedAdminFields = {};
    if (current.accountStatus) preservedAdminFields.accountStatus = current.accountStatus;
    if (current.isVip === true) preservedAdminFields.isVip = true;
    if (current.adminNotes) preservedAdminFields.adminNotes = current.adminNotes;

    fb.userProfile = { ...merged, ...preservedAdminFields, updatedAt: new Date().toISOString() };
    safeSave(STORAGE_KEYS.USER_PROFILE, fb.userProfile);

    if (fb.active && fb.db && fb.sdk) {
      try {
        const { fsMod } = fb.sdk;
        await fsMod.setDoc(
          fsMod.doc(fb.db, "users", account.uid),
          {
            ...merged,
            updatedAt: fsMod.serverTimestamp()
          },
          { merge: true }
        );
      } catch (err) {
        console.warn("Could not save cloud profile:", err?.message || err);
      }
    }

    dispatchAuthChanged();
    return fb.userProfile;
  }

  function getSavedAddresses() {
    const profile = getUserProfile();
    if (!profile) return [];
    const list = sanitizeSavedAddresses(profile.savedAddresses);
    if (list.length > 0) {
      const defId = profile.defaultAddressId || list[0].id;
      return list.map((addr) => ({ ...addr, isDefault: addr.id === defId }));
    }
    if (profile.block || profile.street || profile.houseNumber) {
      return [
        {
          id: "default",
          label: "Home",
          areaId: profile.areaId || "jinnah-garden",
          block: profile.block || "",
          street: profile.street || "",
          houseNumber: profile.houseNumber || "",
          landmark: profile.landmark || "",
          phone: profile.phone || "",
          isDefault: true
        }
      ];
    }
    return [];
  }

  async function upsertSavedAddress(entry) {
    const existing = getSavedAddresses();
    const id = String(entry?.id || `addr_${Date.now().toString(36)}`).trim().slice(0, 40);
    const clean = {
      id,
      label: String(entry?.label || "Home").trim().slice(0, 30) || "Home",
      areaId: String(entry?.areaId || "jinnah-garden").trim().slice(0, 50),
      block: String(entry?.block || "").trim().slice(0, 60),
      street: String(entry?.street || "").trim().slice(0, 60),
      houseNumber: String(entry?.houseNumber || "").trim().slice(0, 60),
      landmark: String(entry?.landmark || "").trim().slice(0, 150),
      phone: String(entry?.phone || "").trim().slice(0, 25)
    };
    const idx = existing.findIndex((a) => a.id === id);
    const nextList = existing.map(({ isDefault, ...rest }) => rest);
    if (idx > -1) {
      nextList[idx] = clean;
    } else {
      nextList.unshift(clean);
    }
    const makeDefault = Boolean(entry?.makeDefault) || existing.length === 0;
    const currentDef = getUserProfile()?.defaultAddressId;
    const defaultAddressId = makeDefault ? clean.id : (currentDef || clean.id);
    const defObj = nextList.find((a) => a.id === defaultAddressId) || clean;
    return saveUserProfile({
      savedAddresses: nextList,
      defaultAddressId,
      areaId: defObj.areaId,
      block: defObj.block,
      street: defObj.street,
      houseNumber: defObj.houseNumber,
      landmark: defObj.landmark,
      ...(clean.phone ? { phone: clean.phone } : {})
    });
  }

  async function deleteSavedAddress(addressId) {
    const remaining = getSavedAddresses()
      .filter((a) => a.id !== addressId)
      .map(({ isDefault, ...rest }) => rest);
    const nextDef = remaining[0] || null;
    return saveUserProfile({
      savedAddresses: remaining,
      defaultAddressId: nextDef ? nextDef.id : "",
      areaId: nextDef ? nextDef.areaId : "",
      block: nextDef ? nextDef.block : "",
      street: nextDef ? nextDef.street : "",
      houseNumber: nextDef ? nextDef.houseNumber : "",
      landmark: nextDef ? nextDef.landmark : ""
    });
  }

  async function setDefaultSavedAddress(addressId) {
    const list = getSavedAddresses().map(({ isDefault, ...rest }) => rest);
    const target = list.find((a) => a.id === addressId);
    if (!target) return getUserProfile();
    return saveUserProfile({
      savedAddresses: list,
      defaultAddressId: target.id,
      areaId: target.areaId,
      block: target.block,
      street: target.street,
      houseNumber: target.houseNumber,
      landmark: target.landmark,
      ...(target.phone ? { phone: target.phone } : {})
    });
  }

  function getCurrentUser() {
    if (fb.currentUser && !fb.currentUser.isAnonymous) {
      return fb.currentUser;
    }
    if (fb.auth?.currentUser && !fb.auth.currentUser.isAnonymous) {
      fb.currentUser = normalizeFirebaseUser(fb.auth.currentUser);
      return fb.currentUser;
    }
    return null;
  }

  function isSignedIn() {
    return Boolean(getCurrentUser());
  }

  function getUserProfile() {
    const account = getCurrentUser();
    if (!account) return null;
    if (fb.userProfile && fb.userProfile.uid === account.uid) {
      return fb.userProfile;
    }
    const cached = loadCachedProfileForUid(account.uid);
    if (cached) {
      fb.userProfile = cached;
      return cached;
    }
    return {
      uid: account.uid,
      displayName: account.displayName || "",
      email: account.email || "",
      photoUrl: account.photoUrl || ""
    };
  }

  async function signInWithGoogle() {
    fb.lastAuthError = "";
    if (isInAppBrowser()) {
      throw new Error(
        "Google Sign-In is blocked inside WhatsApp/Instagram/Facebook's built-in browser. Please tap the 3 dots (⋮) or Share button and open this link in Chrome or Safari."
      );
    }

    const ready = await initFirebase();
    if (!ready || !fb.auth || !fb.sdk?.authMod) {
      throw new Error(
        "Google Sign-In requires opening the website on https:// or http://localhost."
      );
    }

    const { authMod } = fb.sdk;
    const provider = new authMod.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });

    try {
      const result = await authMod.signInWithPopup(fb.auth, provider);
      await result.user.getIdToken(true);
      fb.currentUser = normalizeFirebaseUser(result.user);
      await syncUserProfileFromCloud(result.user);
      dispatchAuthChanged();
      return fb.currentUser;
    } catch (err) {
      const code = err?.code || "";
      if (code === "auth/popup-blocked") {
        await authMod.signInWithRedirect(fb.auth, provider);
        return null;
      }
      if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
        throw new Error("Google sign-in was cancelled. Please try again.");
      }
      if (code === "auth/unauthorized-domain") {
        throw new Error(
          "This website domain is not yet authorized for Google Sign-In in Firebase Auth."
        );
      }
      if (/disallowed_useragent|web-storage-unsupported|operation-not-supported/i.test(`${code} ${err?.message || ""}`)) {
        throw new Error(
          "Google Sign-In cannot run in this browser window. Please open PARSA in Chrome or Safari and try again."
        );
      }
      throw new Error(err?.message || "Could not sign in with Google. Please try again.");
    }
  }

  async function signOutAccount() {
    await initFirebase();
    fb.currentUser = null;
    fb.userProfile = null;
    try {
      localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
    } catch {}
    if (fb.auth && fb.sdk?.authMod) {
      await fb.sdk.authMod.signOut(fb.auth);
    }
    dispatchAuthChanged();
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

  function getHalfDozenPrice(product) {
    const full = Number(product?.price || 0);
    const custom = Number(product?.halfPrice);
    return custom > 0 ? custom : Math.round(full / 2);
  }

  function getProductDiscount(product, activePrice = null) {
    const sale = Number(activePrice !== null ? activePrice : product?.price) || 0;
    const orig = Number(product?.originalPrice) || 0;
    if (orig > sale && sale > 0) {
      const savings = Math.round(orig - sale);
      const percent = Math.round((savings / orig) * 100);
      return { hasDiscount: true, originalPrice: orig, salePrice: sale, savings, percent };
    }
    return { hasDiscount: false, originalPrice: 0, salePrice: sale, savings: 0, percent: 0 };
  }

  function getUnitConfig(product, sizeOption = "") {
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
        hasChoices: false,
        choices: [],
        activeOption: "",
        step: 0.25,
        minQty: 0.25,
        unitPrice: perKgPrice,
        minPrice: Math.round(perKgPrice * 0.25)
      };
    }

    if (unitType === "plate") {
      const allowDouble = product?.offerDoublePlate !== false;
      const chosen = allowDouble && sizeOption === "double" ? "double" : "single";
      const dblPrice = getDoublePlatePrice(product);
      return {
        unitType,
        isKg: false,
        isPlate: true,
        isDozen: false,
        hasChoices: allowDouble,
        choices: allowDouble
          ? [
              { key: "single", shortLabel: "Single", fullLabel: "Single Plate", unitSuffix: "/ single plate", price: basePrice },
              { key: "double", shortLabel: "Double", fullLabel: "Double Plate", unitSuffix: "/ double plate", price: dblPrice }
            ]
          : [],
        activeOption: chosen,
        step: 1,
        minQty: 1,
        unitPrice: chosen === "double" ? dblPrice : basePrice,
        minPrice: chosen === "double" ? dblPrice : basePrice
      };
    }

    if (unitType === "dozen") {
      const allowHalf = product?.offerHalfDozen !== false;
      const chosen = allowHalf && sizeOption === "half" ? "half" : "full";
      const halfPrice = getHalfDozenPrice(product);
      return {
        unitType,
        isKg: false,
        isPlate: false,
        isDozen: true,
        hasChoices: allowHalf,
        choices: allowHalf
          ? [
              { key: "half", shortLabel: "Half (6 pcs)", fullLabel: "Half Dozen (6 pcs)", unitSuffix: "/ half dozen", price: halfPrice },
              { key: "full", shortLabel: "Full (12 pcs)", fullLabel: "Full Dozen (12 pcs)", unitSuffix: "/ dozen", price: basePrice }
            ]
          : [],
        activeOption: chosen,
        step: 1,
        minQty: 1,
        unitPrice: chosen === "half" ? halfPrice : basePrice,
        minPrice: chosen === "half" ? halfPrice : basePrice
      };
    }

    return {
      unitType,
      isKg: false,
      isPlate: false,
      isDozen: false,
      hasChoices: false,
      choices: [],
      activeOption: "",
      step: 1,
      minQty: 1,
      unitPrice: basePrice,
      minPrice: basePrice
    };
  }

  function formatQuantityDisplay(product, qty, sizeOption = "") {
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
      const cfg = getUnitConfig(product, sizeOption);
      const sizeLabel = cfg.activeOption === "double" ? "Double" : "Single";
      return `${count} ${sizeLabel} ${count === 1 ? "Plate" : "Plates"}`;
    }

    if (unitType === "dozen") {
      const count = Math.max(1, Math.round(n));
      const cfg = getUnitConfig(product, sizeOption);
      if (cfg.activeOption === "half") {
        return `${count} Half Dozen (${count * 6} pcs)`;
      }
      return `${count} ${count === 1 ? "Full Dozen" : "Dozens"} (${count * 12} pcs)`;
    }

    const totalUnits = (Number(product?.baseUnit) || 1) * Math.max(1, Math.round(n));
    return `${totalUnits} ${product?.unitType || "pc"}`;
  }

  function getCartKey(productId, sizeOption = "") {
    return sizeOption ? `${productId}::${sizeOption}` : productId;
  }

  function normalizeCartQty(product, rawQty) {
    const cfg = getUnitConfig(product);
    if (cfg.isKg) {
      const snapped = Math.round((Number(rawQty) || cfg.minQty) * 4) / 4;
      return Math.max(cfg.minQty, snapped);
    }
    return Math.max(1, Math.round(Number(rawQty) || 1));
  }

  const pendingRemovedNames = new Set();

  function consumeRemovedCartNames() {
    const names = Array.from(pendingRemovedNames);
    pendingRemovedNames.clear();
    return names;
  }

  function pruneUnavailableCartEntries() {
    const rawCart = migrateLegacyCart();
    if (!Array.isArray(rawCart) || rawCart.length === 0) return;
    const kept = [];
    const removedNames = [];
    for (const entry of rawCart) {
      const product = getProductById(entry?.id);
      if (!product || product.visible === false || product.inStock === false) {
        const label = product?.name || entry?.name || entry?.id;
        if (label) removedNames.push(label);
      } else {
        kept.push(entry);
      }
    }
    if (removedNames.length > 0) {
      removedNames.forEach((n) => pendingRemovedNames.add(n));
      saveCart(kept);
      if (typeof CustomEvent !== "undefined" && typeof global.dispatchEvent === "function") {
        global.dispatchEvent(
          new CustomEvent("parsa:cart-items-unavailable", { detail: { names: removedNames } })
        );
      }
    }
  }

  function getCart() {
    const rawCart = migrateLegacyCart();
    return rawCart
      .map((entry) => {
        const product = getProductById(entry.id);
        if (!product || product.visible === false || product.inStock === false) return null;

        const cfg = getUnitConfig(product, entry.plateOption || "");
        const sizeOption = cfg.activeOption;
        const qty = normalizeCartQty(product, entry.qty);
        const lineTotal = Math.round(cfg.unitPrice * qty);
        const key = getCartKey(product.id, sizeOption);

        let displayName = product.name;
        let subUnitSuffix = "each";
        if (cfg.isPlate) {
          displayName = `${product.name} (${sizeOption === "double" ? "Double" : "Single"} Plate)`;
          subUnitSuffix = `/ ${sizeOption} plate`;
        } else if (cfg.isDozen) {
          displayName = `${product.name} (${sizeOption === "half" ? "Half Dozen" : "Full Dozen"})`;
          subUnitSuffix = sizeOption === "half" ? "/ half dozen" : "/ dozen";
        } else if (cfg.isKg) {
          subUnitSuffix = "/ kg";
        }

        return {
          key,
          id: product.id,
          name: product.name,
          displayName,
          subUnitSuffix,
          urduName: product.urduName || "",
          price: cfg.unitPrice,
          baseUnit: product.baseUnit,
          unitType: product.unitType,
          unitLabel: product.unitLabel,
          isKg: cfg.isKg,
          isPlate: cfg.isPlate,
          isDozen: cfg.isDozen,
          plateOption: sizeOption,
          step: cfg.step,
          minQty: cfg.minQty,
          qty,
          unitText: formatQuantityDisplay(product, qty, sizeOption),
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

  function findRawCartIndex(cart, keyOrId, sizeOption = "") {
    if (!keyOrId) return -1;
    let idx = cart.findIndex((item) => (item.key || item.id) === keyOrId);
    if (idx === -1 && sizeOption) {
      const fullKey = getCartKey(keyOrId, sizeOption);
      idx = cart.findIndex((item) => (item.key || item.id) === fullKey);
    }
    if (idx === -1) {
      idx = cart.findIndex((item) => item.id === keyOrId);
    }
    return idx;
  }

  function addToCart(productId, qty, note = "", sizeOption = "") {
    const product = getProductById(productId);
    if (!product || product.inStock === false) return null;

    const cfg = getUnitConfig(product, sizeOption);
    const resolvedOption = cfg.activeOption;
    const key = getCartKey(productId, resolvedOption);
    const addQty =
      qty === undefined || qty === null
        ? cfg.minQty
        : normalizeCartQty(product, qty);

    const cart = safeParse(STORAGE_KEYS.CART, []);
    const existingIdx = findRawCartIndex(cart, key, resolvedOption);

    if (existingIdx > -1) {
      const nextRaw = Number(cart[existingIdx].qty || 0) + addQty;
      cart[existingIdx].qty = normalizeCartQty(product, nextRaw);
      cart[existingIdx].key = key;
      cart[existingIdx].plateOption = resolvedOption;
      if (note && note.trim()) {
        cart[existingIdx].note = note.trim();
      }
    } else {
      cart.push({
        key,
        id: productId,
        plateOption: resolvedOption,
        qty: addQty,
        note: (note || "").trim()
      });
    }
    saveCart(cart);
    const addedItem = getCart().find((i) => i.key === key);
    if (addedItem) {
      trackEvent("AddToCart", {
        content_ids: [productId],
        content_name: product.name,
        content_type: "product",
        value: addedItem.lineTotal,
        currency: "PKR"
      });
    }
    return addedItem;
  }

  function stepCartQty(keyOrId, direction, sizeOption = "") {
    const cart = safeParse(STORAGE_KEYS.CART, []);
    const idx = findRawCartIndex(cart, keyOrId, sizeOption);
    if (idx === -1) {
      if (direction > 0) return addToCart(keyOrId, undefined, "", sizeOption);
      return null;
    }

    const product = getProductById(cart[idx].id);
    if (!product) {
      cart.splice(idx, 1);
      saveCart(cart);
      return null;
    }

    const cfg = getUnitConfig(product, cart[idx].plateOption || sizeOption);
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

  function evaluatePromoCode(rawCode, subtotal, fulfillmentType = "delivery", baseDeliveryFee = 0) {
    const clean = String(rawCode || "").trim().toUpperCase();
    if (!clean) {
      return { valid: false, code: "", discount: 0, freeDelivery: false, message: "" };
    }

    const list = Array.isArray(getSettings().promoCodes) ? getSettings().promoCodes : [];
    const match = list.find(
      (p) => p && p.active !== false && String(p.code || "").trim().toUpperCase() === clean
    );

    if (!match) {
      return {
        valid: false,
        code: clean,
        discount: 0,
        freeDelivery: false,
        message: `Promo code "${clean}" is invalid or expired.`
      };
    }

    const minReq = Number(match.minOrder) || 0;
    if (subtotal < minReq) {
      return {
        valid: false,
        code: clean,
        discount: 0,
        freeDelivery: false,
        message: `Add ${formatPKR(minReq - subtotal)} more to use code ${clean} (Min ${formatPKR(minReq)}).`
      };
    }

    const type = String(match.type || "flat").toLowerCase();
    const val = Math.max(0, Number(match.value) || 0);
    let discount = 0;
    let freeDelivery = false;

    if (type === "free_delivery") {
      if (fulfillmentType === "pickup") {
        return {
          valid: false,
          code: clean,
          discount: 0,
          freeDelivery: false,
          message: "Self-Pickup already has FREE delivery!"
        };
      }
      freeDelivery = true;
      return {
        valid: true,
        code: clean,
        discount: 0,
        freeDelivery: true,
        label: match.label || "Free Delivery",
        message: `${clean} applied — FREE Delivery unlocked!`
      };
    }

    if (type === "percent") {
      discount = Math.round((subtotal * Math.min(90, val)) / 100);
    } else {
      discount = Math.round(val);
    }

    // Never allow total after discount + deliveryFee to drop below PKR 1
    const maxSafeDiscount = Math.max(0, subtotal + baseDeliveryFee - 1);
    discount = Math.min(discount, subtotal, maxSafeDiscount);

    return {
      valid: discount > 0,
      code: clean,
      discount,
      freeDelivery: false,
      label: match.label || `${formatPKR(discount)} Off`,
      message: `${clean} applied! You saved ${formatPKR(discount)}.`
    };
  }

  function calculateCheckoutTotals(fulfillmentType = "delivery", areaId = "jinnah-garden", rawPromoCode = "") {
    const { items, totalCount, subtotal } = getCartSummary();
    const settings = getSettings();
    const area = settings.deliveryAreas.find((a) => a.id === areaId) || settings.deliveryAreas[0];
    const standardDeliveryFee = area ? Number(area.fee) : 150;
    const freeThreshold = Math.max(1, Number(settings.freeDeliveryAbove) || 2500);
    const remainingForFree = Math.max(0, freeThreshold - subtotal);
    const freeProgressPercent = Math.min(100, Math.round((subtotal / freeThreshold) * 100));

    let deliveryFee = 0;
    if (fulfillmentType === "delivery" && totalCount > 0) {
      deliveryFee = subtotal >= freeThreshold ? 0 : standardDeliveryFee;
    }

    const promoResult = evaluatePromoCode(rawPromoCode, subtotal, fulfillmentType, deliveryFee);
    if (promoResult.valid && promoResult.freeDelivery) {
      deliveryFee = 0;
    }

    const discount = promoResult.valid ? promoResult.discount : 0;
    const total = Math.max(0, subtotal - discount + deliveryFee);
    const meetsMinimum = subtotal >= settings.minimumOrder;

    return {
      items,
      totalCount,
      subtotal,
      discount,
      promoCode: promoResult.valid ? promoResult.code : "",
      promoResult,
      deliveryFee,
      standardDeliveryFee,
      total,
      minimumOrder: settings.minimumOrder,
      meetsMinimum,
      freeDeliveryAbove: freeThreshold,
      amountForFreeDelivery: remainingForFree,
      freeProgressPercent,
      unlockedFreeDelivery: fulfillmentType === "delivery" && totalCount > 0 && remainingForFree === 0
    };
  }

  function getOrderBumpCandidates(maxCount = 2, activeBumpKeys = []) {
    const cart = getCart();
    const inCartIds = new Set(cart.map((c) => c.id));
    const bumpSet = new Set(activeBumpKeys || []);
    const available = getProducts().filter((p) => p.inStock !== false);

    // Preferred pairing add-ons (high satisfaction + boosts order toward Free Delivery)
    const pairingSpecs = [
      {
        id: "makhan-jalebi",
        plateOption: "",
        tag: "Sweet Pairing",
        pitch: "Add 250g hot crispy Makhan Jalebi to end your snack on a sweet note!"
      },
      {
        id: "gol-gappe",
        plateOption: "half",
        tag: "Customer Favorite",
        pitch: "Add 6 crispy Gol Gappe with chilled khatta & meetha pani."
      },
      {
        id: "frozen-samosa",
        plateOption: "",
        tag: "Stock Freezer",
        pitch: "Keep 12 ready-to-fry Frozen Samosas in your freezer for guests!"
      },
      {
        id: "chicken-roll",
        plateOption: "",
        tag: "Crispy Add-On",
        pitch: "Toss in a hot Chicken Veg Roll fried fresh in Dalda."
      },
      {
        id: "shakar-paray",
        plateOption: "",
        tag: "Tea-Time Crunch",
        pitch: "Add 250g crunchy Shakarpare for evening chai."
      }
    ];

    const results = [];
    for (const spec of pairingSpecs) {
      if (results.length >= maxCount) break;
      const product = available.find((p) => p.id === spec.id);
      if (!product) continue;

      const cfg = getUnitConfig(product, spec.plateOption);
      const bumpKey = getCartKey(product.id, cfg.activeOption);
      const matchingCart = cart.find((c) => c.key === bumpKey);
      // Skip items already in cart unless added/toggled through the Order Bump
      if (inCartIds.has(product.id) && !bumpSet.has(bumpKey)) continue;

      const bumpQty = cfg.minQty;
      const bumpPrice = Math.round(cfg.unitPrice * bumpQty);
      const unitText = formatQuantityDisplay(product, bumpQty, cfg.activeOption);

      results.push({
        id: product.id,
        key: bumpKey,
        plateOption: cfg.activeOption,
        name: product.name,
        img: product.img,
        qty: bumpQty,
        bumpPrice,
        unitText,
        tag: spec.tag,
        pitch: spec.pitch,
        added: Boolean(matchingCart)
      });
    }

    return results;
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
    if (typeof CustomEvent !== "undefined" && typeof global.dispatchEvent === "function") {
      global.dispatchEvent(new CustomEvent("parsa:favorites-updated", { detail: { count: favs.length } }));
    }
    return idx === -1;
  }

  function isFavorite(productId) {
    return getFavorites().includes(productId);
  }

  function readFileAsCompressedDataUrl(file, maxWidth = 900, quality = 0.78) {
    return new Promise((resolve, reject) => {
      if (!file) return resolve(null);
      const mime = String(file.type || "").toLowerCase();
      if (mime && !mime.startsWith("image/")) {
        return reject(new Error("Please upload an image file (JPG or PNG screenshot)."));
      }
      if (/heic|heif/i.test(mime) || /\.(heic|heif|pdf)$/i.test(file.name || "")) {
        return reject(
          new Error("This file format (HEIC/PDF) is not supported. Please take or pick a JPG/PNG screenshot.")
        );
      }
      if (file.size > 12 * 1024 * 1024) {
        return reject(new Error("Screenshot file is too large (max 12 MB). Please upload a smaller image."));
      }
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
        img.onerror = () => {
          reject(new Error("Could not read this image. Please choose a JPG or PNG screenshot."));
        };
        img.src = e.target.result;
      };
      reader.onerror = () => reject(new Error("Failed to read file. Please pick another screenshot."));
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

  function formatAddressSegment(prefix, rawVal) {
    const v = String(rawVal || "").trim();
    if (!v) return "";
    const lower = v.toLowerCase();
    const pLower = prefix.toLowerCase();
    if (
      lower.startsWith(pLower) ||
      (pLower === "house" && /^(flat|apt|apartment|plot|home|h\.?|#)/i.test(lower)) ||
      (pLower === "street" && /^(st\.?|lane|road|rd\.?|gali)/i.test(lower)) ||
      (pLower === "block" && /^(blk|phase|sector)/i.test(lower))
    ) {
      return v;
    }
    return `${prefix} ${v}`;
  }

  function buildFormattedAddress({ houseNumber, street, block, address } = {}) {
    const h = formatAddressSegment("House", houseNumber);
    const s = formatAddressSegment("Street", street);
    const b = formatAddressSegment("Block", block);
    const parts = [h, s, b].filter(Boolean);
    if (parts.length > 0) return parts.join(", ");
    return String(address || "").trim();
  }

  function getActiveUid() {
    const account = getCurrentUser();
    if (account?.uid) return account.uid;
    if (fb.auth?.currentUser?.uid) return fb.auth.currentUser.uid;
    const localOrders = safeParse(STORAGE_KEYS.ORDERS, []);
    const firstWithUid = localOrders.find((o) => o && o.customerUid);
    return firstWithUid?.customerUid || "";
  }

  function getSessionInfo() {
    const account = getCurrentUser();
    if (account) {
      return {
        uid: account.uid,
        isGoogle: true,
        isGuest: false,
        displayName: account.displayName || "",
        email: account.email || "",
        photoUrl: account.photoUrl || ""
      };
    }
    const uid = getActiveUid();
    return {
      uid,
      isGoogle: false,
      isGuest: Boolean(uid),
      displayName: "Express Guest",
      email: "",
      photoUrl: ""
    };
  }

  async function submitOrder(payload) {
    await initFirebase();

    // Ensure Firebase has either a Google user OR an anonymous Firebase uid
    if (fb.active && fb.auth && !fb.auth.currentUser && fb.sdk?.authMod) {
      try {
        await fb.sdk.authMod.signInAnonymously(fb.auth);
      } catch (anonErr) {
        console.warn("Guest auth fallback warning:", anonErr?.message || anonErr);
      }
    }

    const account = getCurrentUser();
    const isGuestSession = !account || !fb.auth?.currentUser || fb.auth.currentUser.isAnonymous;
    const activeUid = account?.uid || fb.auth?.currentUser?.uid || `guest-${Date.now()}`;

    if (fb.userProfile?.accountStatus === "blocked") {
      throw new Error(
        `Your account has been restricted by PARSA Refreshments. Please call ${getSettings().phoneDisplay || "0321-5038600"} for help.`
      );
    }

    const totals = calculateCheckoutTotals(payload.fulfillmentType, payload.areaId, payload.promoCode || "");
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

    const uid = activeUid;
    const formattedAddress = buildFormattedAddress(payload);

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
        phone: payload.phone.trim(),
        email: account?.email || "",
        photoUrl: account?.photoUrl || ""
      },
      fulfillmentType: payload.fulfillmentType,
      delivery:
        payload.fulfillmentType === "delivery"
          ? {
              areaId: areaObj.id,
              areaName: areaObj.name,
              address: formattedAddress,
              block: (payload.block || "").trim(),
              street: (payload.street || "").trim(),
              houseNumber: (payload.houseNumber || "").trim(),
              landmark: (payload.landmark || "").trim(),
              gpsLink: payload.gpsLink || ""
            }
          : {
              areaId: "pickup",
              areaName: "Self-Pickup",
              address: getSettings().pickupAddress,
              block: "",
              street: "",
              houseNumber: "",
              landmark: "",
              gpsLink: ""
            },
      notes: (payload.notes || "").trim(),
      ...(payload.scheduledSlot ? { scheduledSlot: String(payload.scheduledSlot).trim().slice(0, 80) } : {}),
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
        ...(totals.discount > 0 ? { discount: totals.discount } : {}),
        ...(totals.promoCode ? { promoCode: totals.promoCode } : {}),
        total: totals.total,
        currency: "PKR"
      },
      source: fb.active ? "firebase" : "local_demo"
    };

    const adAttr = getAdAttribution();
    if (adAttr) {
      baseOrderFields.attribution = adAttr;
    }

    // Smart Nashta / Breakfast FCFS morning pre-order queue (shared with WhatsApp AI Bot!)
    let reservedNashtaSlot = null;
    if (cartContainsNashta()) {
      const nWin = evaluateNashtaWindow();
      if (nWin.enabled && !nWin.isLiveNow) {
        reservedNashtaSlot = await reserveNashtaSlot();
        if (reservedNashtaSlot?.slotLabel) {
          baseOrderFields.scheduledSlot = reservedNashtaSlot.slotLabel.slice(0, 80);
          const prefix = `[NASHTA PRE-ORDER #${reservedNashtaSlot.queueNumber} — ${reservedNashtaSlot.slotLabel}]`;
          baseOrderFields.notes = `${prefix} ${baseOrderFields.notes || ""}`.trim().slice(0, 500);
          baseOrderFields.statusHistory = [
            { status: "pending", label: `Nashta Pre-Order (#${reservedNashtaSlot.queueNumber} — ${reservedNashtaSlot.slotLabel})`.slice(0, 120), time: nowIso }
          ];
        }
      }
    }

    if (fb.active && fb.db && fb.sdk) {
      const { fsMod } = fb.sdk;
      // Ensure Firestore receives the signed-in Google ID token (never a stale anonymous token)
      try {
        await fb.auth.currentUser.getIdToken(true);
      } catch (tokErr) {
        console.warn("Token refresh warning before order submit:", tokErr?.message || tokErr);
      }
      const cleanSubtotal = Math.round(Number(totals.subtotal) || 0);
      const cleanDeliveryFee = Math.round(Number(totals.deliveryFee) || 0);
      const cleanDiscount = Math.round(Number(totals.discount) || 0);
      const cleanTotal = Math.max(1, cleanSubtotal - cleanDiscount + cleanDeliveryFee);

      baseOrderFields.pricing = {
        subtotal: cleanSubtotal,
        deliveryFee: cleanDeliveryFee,
        ...(cleanDiscount > 0 ? { discount: cleanDiscount } : {}),
        ...(totals.promoCode ? { promoCode: totals.promoCode } : {}),
        total: cleanTotal,
        currency: "PKR"
      };

      const cloudOrder = {
        ...baseOrderFields,
        createdAt: fsMod.serverTimestamp(),
        updatedAt: fsMod.serverTimestamp()
      };
      try {
        await fsMod.setDoc(fsMod.doc(fb.db, "orders", orderNumber), cloudOrder);
        savedToCloud = true;
      } catch (writeErr) {
        let signInProv = "unknown";
        try {
          const tokRes = await fb.auth?.currentUser?.getIdTokenResult();
          signInProv = tokRes?.signInProvider || "none";
        } catch {}
        const diag = {
          code: writeErr?.code,
          message: writeErr?.message,
          uid,
          authUid: fb.auth?.currentUser?.uid,
          isAnonymous: fb.auth?.currentUser?.isAnonymous,
          signInProvider: signInProv,
          email: fb.auth?.currentUser?.email,
          customer: {
            nameLen: baseOrderFields.customer.name.length,
            phoneLen: baseOrderFields.customer.phone.length,
            emailLen: baseOrderFields.customer.email.length,
            photoLen: baseOrderFields.customer.photoUrl.length
          },
          delivery: baseOrderFields.delivery,
          payment: baseOrderFields.payment,
          pricing: baseOrderFields.pricing,
          itemsCount: baseOrderFields.items.length
        };
        console.error("Order Firestore write failed JSON:", JSON.stringify(diag));
        if (writeErr?.code === "permission-denied") {
          throw new Error(
            `Permission denied (${writeErr.message || "code: permission-denied"} | provider: ${signInProv} | anon: ${fb.auth?.currentUser?.isAnonymous}).`
          );
        }
        throw writeErr;
      }
    }

    if (!isGuestSession && payload.saveAddressToProfile !== false) {
      await saveUserProfile({
        displayName: payload.name.trim(),
        phone: payload.phone.trim(),
        ...(payload.fulfillmentType === "delivery"
          ? {
              areaId: areaObj.id,
              block: (payload.block || "").trim(),
              street: (payload.street || "").trim(),
              houseNumber: (payload.houseNumber || "").trim(),
              landmark: (payload.landmark || "").trim()
            }
          : {})
      });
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

  function reorderFromOrder(order) {
    if (!order || !Array.isArray(order.items)) {
      return { addedCount: 0, skippedNames: [] };
    }
    let addedCount = 0;
    const skippedNames = [];

    order.items.forEach((line) => {
      const product = getProductById(line.id);
      if (!product || product.visible === false || product.inStock === false) {
        skippedNames.push(line.name || line.id);
        return;
      }
      let sizeOption = "";
      const lowerName = String(line.name || "").toLowerCase();
      if (product.unitType === "plate" && lowerName.includes("double")) {
        sizeOption = "double";
      } else if (product.unitType === "dozen" && lowerName.includes("half")) {
        sizeOption = "half";
      }
      const added = addToCart(product.id, Number(line.qty) || 1, line.note || "", sizeOption);
      if (added) addedCount++;
    });

    return { addedCount, skippedNames };
  }

  async function submitCateringInquiry(payload) {
    await initFirebase();
    const inquiryId = `CAT-${Math.floor(1000 + Math.random() * 9000)}-${Date.now().toString().slice(-3)}`;
    const uid = fb.auth?.currentUser?.uid || "local-guest";
    const cleanRecord = {
      inquiryId,
      customerUid: uid,
      name: String(payload.name || "").trim().slice(0, 80),
      phone: String(payload.phone || "").trim().slice(0, 25),
      eventType: String(payload.eventType || "Office / Family Event").trim().slice(0, 60),
      guestCount: Math.max(10, Math.min(5000, Math.round(Number(payload.guestCount) || 25))),
      eventDate: String(payload.eventDate || "").trim().slice(0, 40),
      areaName: String(payload.areaName || "Islamabad").trim().slice(0, 80),
      notes: String(payload.notes || "").trim().slice(0, 600),
      status: "new"
    };

    let savedToCloud = false;
    if (fb.active && fb.db && fb.sdk && fb.auth?.currentUser) {
      const { fsMod } = fb.sdk;
      await fsMod.setDoc(fsMod.doc(fb.db, "catering_inquiries", inquiryId), {
        ...cleanRecord,
        createdAt: fsMod.serverTimestamp()
      });
      savedToCloud = true;
    }

    trackEvent("Lead", {
      content_name: cleanRecord.eventType,
      value: cleanRecord.guestCount,
      currency: "PKR"
    });
    return { ...cleanRecord, savedToCloud, createdAt: new Date().toISOString() };
  }

  const AD_ATTR_KEY = "parsa_ad_attribution_v1";
  const AD_ATTR_TTL_MS = 30 * 24 * 60 * 60 * 1000;

  function captureAdAttribution() {
    if (typeof window === "undefined") return null;
    try {
      const p = new URLSearchParams(window.location.search || "");
      const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid", "wbraid", "gbraid"];
      const found = {};
      let hasAny = false;
      keys.forEach((k) => {
        const v = (p.get(k) || "").trim();
        if (v) {
          found[k] = v.slice(0, 180);
          hasAny = true;
        }
      });
      if (hasAny) {
        const record = { ...found, landingPage: (window.location.pathname || "/").slice(0, 120), capturedAt: Date.now() };
        safeSave(AD_ATTR_KEY, record);
        return record;
      }
    } catch {}
    return null;
  }

  function getAdAttribution() {
    try {
      const saved = safeParse(AD_ATTR_KEY, null);
      if (!saved || typeof saved !== "object") return null;
      const age = Date.now() - Number(saved.capturedAt || 0);
      if (!saved.capturedAt || age < 0 || age > AD_ATTR_TTL_MS) return null;
      return saved;
    } catch {
      return null;
    }
  }

  function buildWhatsAppUrl(baseMessage = "", explicitPhone = "") {
    const s = getSettings();
    const waNum = String(explicitPhone || s.whatsappNumber || "923215038600").replace(/\D+/g, "");
    const attr = getAdAttribution();
    const refTag = attr?.utm_campaign
      ? ` [REF:${String(attr.utm_campaign).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 28)}]`
      : attr?.gclid
      ? " [REF:GADS]"
      : attr?.fbclid
      ? " [REF:META-WEB]"
      : "";
    const msg = `${String(baseMessage || "Assalam-o-Alaikum PARSA!").trim()}${refTag}`;
    return `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
  }

  const analyticsState = {
    initializedMetaId: "",
    initializedGa4Id: "",
    initializedGoogleAdsId: "",
    googleAdsPurchaseLabel: "",
    pendingEvents: []
  };

  function _dispatchAnalyticsEvent(eventName, params) {
    if (typeof global.fbq === "function") {
      global.fbq("track", eventName, params);
    }
    if (typeof global.gtag === "function") {
      const gaMap = {
        ViewContent: "view_item",
        AddToCart: "add_to_cart",
        InitiateCheckout: "begin_checkout",
        Purchase: "purchase",
        Lead: "generate_lead"
      };
      global.gtag("event", gaMap[eventName] || eventName, params);
    }
  }

  function _flushPendingEvents() {
    if (!analyticsState.pendingEvents.length) return;
    if (typeof global.fbq !== "function" && typeof global.gtag !== "function") return;
    const queue = analyticsState.pendingEvents.splice(0, 25);
    queue.forEach(({ eventName, params }) => {
      try {
        _dispatchAnalyticsEvent(eventName, params);
      } catch {}
    });
  }

  function initAnalyticsFromSettings() {
    if (typeof document === "undefined") return;
    const cfgAnalytics = global.PARSA_CONFIG?.analytics || {};
    const liveAnalytics = getSettings().analytics || {};
    const metaPixelId = String(liveAnalytics.metaPixelId || cfgAnalytics.metaPixelId || "").trim();
    const ga4Id = String(liveAnalytics.ga4Id || cfgAnalytics.ga4Id || "").trim();
    const googleAdsId = String(liveAnalytics.googleAdsId || cfgAnalytics.googleAdsId || "").trim();
    analyticsState.googleAdsPurchaseLabel = String(liveAnalytics.googleAdsPurchaseLabel || cfgAnalytics.googleAdsPurchaseLabel || "").trim();

    if (metaPixelId && analyticsState.initializedMetaId !== metaPixelId) {
      analyticsState.initializedMetaId = metaPixelId;
      if (!global.fbq) {
        !(function (f, b, e, v, n, t, s) {
          if (f.fbq) return;
          n = f.fbq = function () {
            n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
          };
          if (!f._fbq) f._fbq = n;
          n.push = n;
          n.loaded = !0;
          n.version = "2.0";
          n.queue = [];
          t = b.createElement(e);
          t.async = !0;
          t.src = v;
          s = b.getElementsByTagName(e)[0];
          s?.parentNode?.insertBefore(t, s);
        })(global, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      }
      try {
        global.fbq("init", metaPixelId);
        global.fbq("track", "PageView");
      } catch {}
    }

    const primaryGtagId = ga4Id || googleAdsId;
    if (primaryGtagId && !global.gtag) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryGtagId)}`;
      document.head?.appendChild(script);
      global.dataLayer = global.dataLayer || [];
      global.gtag = function () {
        global.dataLayer.push(arguments);
      };
      try {
        global.gtag("js", new Date());
      } catch {}
    }

    if (ga4Id && analyticsState.initializedGa4Id !== ga4Id && typeof global.gtag === "function") {
      analyticsState.initializedGa4Id = ga4Id;
      try {
        global.gtag("config", ga4Id);
      } catch {}
    }

    if (googleAdsId && analyticsState.initializedGoogleAdsId !== googleAdsId && typeof global.gtag === "function") {
      analyticsState.initializedGoogleAdsId = googleAdsId;
      try {
        global.gtag("config", googleAdsId);
      } catch {}
    }

    _flushPendingEvents();
  }

  function trackEvent(eventName, params = {}) {
    try {
      const ready = typeof global.fbq === "function" || typeof global.gtag === "function";
      if (!ready) {
        if (analyticsState.pendingEvents.length < 25) {
          analyticsState.pendingEvents.push({ eventName, params });
        }
        return;
      }
      _dispatchAnalyticsEvent(eventName, params);
    } catch {}
  }

  function hasPurchaseTracked(orderId) {
    if (!orderId) return false;
    const tracked = safeParse(STORAGE_KEYS.TRACKED_PURCHASES, []);
    return Array.isArray(tracked) && tracked.includes(String(orderId));
  }

  function trackPurchaseOnce(order) {
    if (!order || !order.orderId) return false;
    const id = String(order.orderId).trim();
    if (!id || hasPurchaseTracked(id)) return false;

    const hasFbq = typeof global.fbq === "function";
    const hasGtag = typeof global.gtag === "function";
    if (!hasFbq && !hasGtag) return false;

    const items = Array.isArray(order.items) ? order.items : [];
    const totalVal = Number(order.pricing?.total || 0);
    const shippingVal = Number(order.pricing?.deliveryFee || 0);
    const numItems = items.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
    const contentIds = items.map((i) => i.id).filter(Boolean);

    try {
      if (hasFbq) {
        global.fbq(
          "track",
          "Purchase",
          {
            value: totalVal,
            currency: "PKR",
            content_ids: contentIds,
            content_type: "product",
            num_items: numItems,
            contents: items.map((i) => ({
              id: i.id,
              quantity: Number(i.qty) || 1,
              item_price: Number(i.price) || 0
            }))
          },
          { eventID: id }
        );
      }
      if (hasGtag) {
        global.gtag("event", "purchase", {
          transaction_id: id,
          value: totalVal,
          currency: "PKR",
          shipping: shippingVal,
          coupon: order.pricing?.promoCode || undefined,
          items: items.map((i) => ({
            item_id: i.id,
            item_name: i.name,
            price: Number(i.price) || 0,
            quantity: Number(i.qty) || 1
          }))
        });
        if (analyticsState.initializedGoogleAdsId && analyticsState.googleAdsPurchaseLabel) {
          global.gtag("event", "conversion", {
            send_to: `${analyticsState.initializedGoogleAdsId}/${analyticsState.googleAdsPurchaseLabel}`,
            value: totalVal,
            currency: "PKR",
            transaction_id: id
          });
        }
      }
      const prev = safeParse(STORAGE_KEYS.TRACKED_PURCHASES, []);
      const next = [id, ...(Array.isArray(prev) ? prev.filter((x) => x !== id) : [])].slice(0, 50);
      safeSave(STORAGE_KEYS.TRACKED_PURCHASES, next);
      return true;
    } catch {
      return false;
    }
  }

  function getOrders() {
    const uid = getActiveUid();
    if (!uid) return [];
    return safeParse(STORAGE_KEYS.ORDERS, []).filter(
      (o) => o && o.customerUid === uid
    );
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

  function normalizeOrderDoc(data) {
    return {
      ...data,
      createdAt: normalizeOrderTimestamp(data.createdAt),
      updatedAt: normalizeOrderTimestamp(data.updatedAt)
    };
  }

  async function watchAccountOrders(onUpdate) {
    await initFirebase();
    const uid = getActiveUid();
    if (!uid) {
      onUpdate([]);
      return () => {};
    }

    const localOrders = getOrders();
    if (localOrders.length > 0) {
      onUpdate(localOrders);
    }

    if (fb.active && fb.db && fb.sdk && fb.auth?.currentUser) {
      const { fsMod } = fb.sdk;
      const q = fsMod.query(
        fsMod.collection(fb.db, "orders"),
        fsMod.where("customerUid", "==", uid)
      );
      return fsMod.onSnapshot(
        q,
        (snap) => {
          const cloudOrders = [];
          snap.forEach((docSnap) => {
            cloudOrders.push(normalizeOrderDoc(docSnap.data()));
          });
          cloudOrders.sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );

          const otherAccountLocal = safeParse(STORAGE_KEYS.ORDERS, []).filter(
            (o) => o && o.customerUid !== uid
          );
          safeSave(
            STORAGE_KEYS.ORDERS,
            [...cloudOrders.slice(0, 25), ...otherAccountLocal.slice(0, 15)]
          );
          onUpdate(cloudOrders);
        },
        (err) => {
          console.warn("Account orders listener warning:", err.message);
          onUpdate(getOrders());
        }
      );
    }

    return () => {};
  }

  async function watchOrder(orderId, onUpdate) {
    await initFirebase();
    const uid = getActiveUid();
    if (!uid) {
      onUpdate(null, { reason: "auth_required" });
      return () => {};
    }

    const cleanId = (orderId || "").trim().toUpperCase();
    if (!cleanId) {
      onUpdate(null, { reason: "empty" });
      return () => {};
    }

    const localCopy = getOrderById(cleanId);
    if (localCopy) onUpdate(localCopy);

    if (fb.active && fb.db && fb.sdk && fb.auth?.currentUser) {
      const { fsMod } = fb.sdk;
      return fsMod.onSnapshot(
        fsMod.doc(fb.db, "orders", cleanId),
        (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data();
            if (data.customerUid !== uid) {
              onUpdate(null, { reason: "forbidden" });
              return;
            }
            onUpdate(normalizeOrderDoc(data));
          } else if (!localCopy) {
            onUpdate(null, { reason: "not_found" });
          }
        },
        (err) => {
          console.warn("Order watch warning:", err.message);
          if (!localCopy) {
            onUpdate(null, { reason: "denied_or_missing", message: err.message });
          }
        }
      );
    }

    return () => {};
  }

  function getBlogs({ topic = "all" } = {}) {
    const base = Array.isArray(catalogState.blogs) ? catalogState.blogs : [...DEFAULT_BLOGS];
    const published = base
      .filter((b) => b && b.published !== false)
      .sort((a, b) => (Number(a.sortOrder) || 999) - (Number(b.sortOrder) || 999));
    if (!topic || topic === "all") return published;
    return published.filter((b) => String(b.topic || "").toLowerCase() === topic.toLowerCase());
  }

  function getBanners() {
    const base = Array.isArray(catalogState.banners) && catalogState.banners.length > 0
      ? catalogState.banners
      : [...DEFAULT_BANNERS];
    return base
      .filter((b) => b && b.active !== false)
      .sort((a, b) => (Number(a.sortOrder) || 999) - (Number(b.sortOrder) || 999));
  }

  function getBlogById(blogId) {
    if (!blogId) return null;
    const clean = String(blogId).trim();
    const list = getBlogs();
    return list.find((b) => b.id === clean) || DEFAULT_BLOGS.find((b) => b.id === clean) || null;
  }

  function getReviews() {
    return Array.isArray(catalogState.reviews) ? catalogState.reviews : [];
  }

  function normalizeReviewItemToken(rawName) {
    return String(rawName || "")
      .replace(/\s*\([^)]*\)\s*$/g, "")
      .trim()
      .toLowerCase();
  }

  function getReviewsForProduct(product) {
    const all = getReviews().filter((r) => r && r.visible !== false);
    if (!product || !product.name) {
      return { matching: [], fallback: all.slice(0, 3), allCount: all.length };
    }
    const cleanName = normalizeReviewItemToken(product.name);
    const matching = all.filter((r) => {
      const tokens = String(r.itemsSummary || "")
        .split(",")
        .map(normalizeReviewItemToken)
        .filter(Boolean);
      return tokens.some((tok) => tok === cleanName);
    });
    const matchedIds = new Set(matching.map((r) => r.orderId));
    const fallback = all.filter((r) => !matchedIds.has(r.orderId)).slice(0, 3);
    return {
      matching,
      fallback,
      allCount: all.length
    };
  }

  function hasReviewedOrder(orderId) {
    if (!orderId) return false;
    const clean = String(orderId).trim().toUpperCase();
    return getReviews().some((r) => String(r.orderId || "").toUpperCase() === clean);
  }

  function maskGoogleEmail(email) {
    const clean = String(email || "").trim();
    if (!clean.includes("@")) return "Verified Google Account";
    const [local, domain] = clean.split("@");
    if (local.length <= 2) return `${local[0] || "*"}***@${domain}`;
    if (local.length <= 5) return `${local.slice(0, 2)}***@${domain}`;
    return `${local.slice(0, 2)}***${local.slice(-2)}@${domain}`;
  }

  function getProductNutritionAndPortion(product, qty = 1, sizeOption = "") {
    const cfg = getUnitConfig(product, sizeOption);
    const cats = Array.isArray(product?.categories) ? product.categories : [];
    const nameLower = String(product?.name || "").toLowerCase();

    const isSweet = cats.includes("sweets") || cats.includes("juices") || /jalebi|halwa|barfi|laddu|kalakand|shake|juice|shakar/.test(nameLower);
    const isSpicy = /chaat|chana|gol gap|pakor|samosa|roll|chane|shami|kabab/.test(nameLower);

    let spiceLabel = "Balanced Savory";
    let spiceLevel = 1;
    if (isSweet) {
      spiceLabel = "Sweet & Mild";
      spiceLevel = 0;
    } else if (/chaat|gol gap|pakor|chane/.test(nameLower)) {
      spiceLabel = "Zesty Medium-Spicy";
      spiceLevel = 2;
    } else if (isSpicy) {
      spiceLabel = "Mild-Medium Spice";
      spiceLevel = 2;
    }

    let servesText = "1–2 people";
    let approxPieces = "";
    if (cfg.isKg) {
      const grams = Math.round(Number(qty || 0.25) * 1000);
      const peopleMin = Math.max(1, Math.round(grams / 220));
      const peopleMax = Math.max(peopleMin + 1, Math.round(grams / 140));
      servesText = `${peopleMin}–${peopleMax} people`;
      approxPieces = `${grams}g fresh weight`;
    } else if (cfg.isDozen) {
      const pcs = (cfg.activeOption === "half" ? 6 : 12) * Math.max(1, Math.round(qty || 1));
      const people = Math.max(1, Math.round(pcs / 6));
      servesText = `${people}–${people + 1} people`;
      approxPieces = `${pcs} crisp pieces`;
    } else if (cfg.isPlate) {
      const plates = Math.max(1, Math.round(qty || 1));
      const mult = cfg.activeOption === "double" ? 2 : 1;
      const servings = plates * mult;
      servesText = servings === 1 ? "1 person (filling)" : `${servings}–${servings + 1} people`;
      approxPieces = cfg.activeOption === "double" ? `${plates} Double Plate${plates > 1 ? "s" : ""}` : `${plates} Single Plate${plates > 1 ? "s" : ""}`;
    } else {
      const count = Math.max(1, Math.round(qty || 1));
      servesText = count <= 2 ? "1–2 people" : `${Math.ceil(count / 2)}–${count} people`;
      approxPieces = `${count} ${product?.unitType || "item"}${count > 1 ? "s" : ""}`;
    }

    const ingredients = isSweet
      ? ["Fine Flour / Besan", "Pure Cane Sugar / Milk", "Dalda Banaspati", "Fresh Cardamom"]
      : ["Fresh Daily Ingredients", "Whole Roasted Spices", "Pure Dalda Banaspati", "Zero Reused Oil"];

    return {
      spiceLabel,
      spiceLevel,
      servesText,
      approxPieces,
      cookingOil: cats.includes("juices") ? "Freshly Pressed / Blended" : "100% Pure Dalda Banaspati",
      prepTime: cats.includes("frozen") ? "Ready in 8 min fry" : "Made Fresh (~10 min)",
      ingredients
    };
  }

  async function submitOrderReview({ order, rating, comment }) {
    await initFirebase();
    const account = getCurrentUser();
    if (!account || !fb.auth?.currentUser || fb.auth.currentUser.isAnonymous) {
      throw new Error("Please sign in with Google to submit a verified review.");
    }
    if (!order || !order.orderId || order.status !== "delivered") {
      throw new Error("Only delivered orders can be reviewed.");
    }

    const stars = Math.min(5, Math.max(1, Math.round(Number(rating) || 5)));
    const cleanComment = String(comment || "").trim();
    if (cleanComment.length < 5) {
      throw new Error("Please write a short comment (at least 5 characters).");
    }

    const itemsSummary = (order.items || [])
      .map((i) => i.name)
      .filter(Boolean)
      .join(", ")
      .slice(0, 200);

    const baseReview = {
      orderId: order.orderId,
      customerUid: account.uid,
      customerName: (order.customer?.name || account.displayName || "Customer").slice(0, 60),
      customerPhotoUrl: (account.photoUrl || "").slice(0, 500),
      customerGoogleId: maskGoogleEmail(account.email).slice(0, 120),
      areaName: (order.delivery?.areaName || "Islamabad").slice(0, 80),
      rating: stars,
      comment: cleanComment.slice(0, 350),
      itemsSummary,
      verifiedOrder: true,
      visible: true
    };

    if (fb.active && fb.db && fb.sdk) {
      const { fsMod } = fb.sdk;
      await fsMod.setDoc(fsMod.doc(fb.db, "reviews", order.orderId), {
        ...baseReview,
        createdAt: fsMod.serverTimestamp()
      });
    }

    const localEntry = { ...baseReview, createdAt: new Date().toISOString() };
    catalogState.reviews = [
      localEntry,
      ...getReviews().filter((r) => r.orderId !== order.orderId)
    ];
    safeSave(STORAGE_KEYS.CLOUD_REVIEWS, catalogState.reviews.slice(0, 20));
    global.dispatchEvent(new CustomEvent("parsa:reviews-updated"));
    return localEntry;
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

  // ==================== SMART NASHTA PRE-ORDER & FCFS QUEUE ====================
  function _pktNowParts(dateObj = new Date()) {
    const pktMs = dateObj.getTime() + 5 * 60 * 60 * 1000;
    const pkt = new Date(pktMs);
    const yyyy = pkt.getUTCFullYear();
    const mm = String(pkt.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(pkt.getUTCDate()).padStart(2, "0");
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return {
      pkt,
      hour: pkt.getUTCHours(),
      minute: pkt.getUTCMinutes(),
      dateKey: `${yyyy}-${mm}-${dd}`,
      dayShort: days[pkt.getUTCDay()],
      dayNum: pkt.getUTCDate(),
      monthShort: months[pkt.getUTCMonth()]
    };
  }

  function _parseHHMM(raw, fallbackMin) {
    const m = String(raw || "").trim().match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return fallbackMin;
    const h = Number(m[1]);
    const mi = Number(m[2]);
    if (h >= 0 && h <= 23 && mi >= 0 && mi <= 59) return h * 60 + mi;
    return fallbackMin;
  }

  function _fmtMin12h(totalMin) {
    const w = ((Math.round(totalMin) % 1440) + 1440) % 1440;
    const h24 = Math.floor(w / 60);
    const mi = w % 60;
    const suffix = h24 < 12 ? "AM" : "PM";
    let h12 = h24 % 12;
    if (h12 === 0) h12 = 12;
    return `${h12}:${String(mi).padStart(2, "0")} ${suffix}`;
  }

  function getNashtaSchedule() {
    const raw = getSettings().nashtaSchedule || {};
    return {
      enabled: raw.enabled !== false,
      categoryId: String(raw.categoryId || "breakfast").trim().toLowerCase(),
      liveStartTime: String(raw.liveStartTime || "06:00").trim(),
      liveEndTime: String(raw.liveEndTime || "12:00").trim(),
      slotStartTime: String(raw.slotStartTime || "07:30").trim(),
      normalGapMinutes: Math.max(1, Math.min(60, Number(raw.normalGapMinutes) || 10)),
      busyGapMinutes: Math.max(1, Math.min(30, Number(raw.busyGapMinutes) || 5)),
      busyThreshold: Math.max(2, Math.min(100, Number(raw.busyThreshold) || 10))
    };
  }

  function isNashtaProduct(product) {
    if (!product) return false;
    const cid = getNashtaSchedule().categoryId;
    const cats = (Array.isArray(product.categories) ? product.categories : []).map((c) => String(c || "").trim().toLowerCase());
    return cats.includes(cid) || cats.includes("breakfast") || cats.includes("nashta");
  }

  function cartContainsNashta() {
    return getCart().some((item) => isNashtaProduct(getProductById(item.id)));
  }

  function evaluateNashtaWindow(dateObj = new Date()) {
    const sched = getNashtaSchedule();
    const now = _pktNowParts(dateObj);
    const curMin = now.hour * 60 + now.minute;
    const liveStartMin = _parseHHMM(sched.liveStartTime, 360);
    const liveEndMin = _parseHHMM(sched.liveEndTime, 720);
    const slotStartMin = _parseHHMM(sched.slotStartTime, 450);
    const isLiveNow = curMin >= liveStartMin && curMin < liveEndMin;

    let target = now;
    let dayPrefix = "Today";
    if (!isLiveNow && curMin >= liveEndMin) {
      target = _pktNowParts(new Date(dateObj.getTime() + 24 * 60 * 60 * 1000));
      dayPrefix = "Tomorrow";
    } else if (!isLiveNow) {
      dayPrefix = "Today Morning";
    }
    const dayLabel = `${dayPrefix} (${target.dayShort}, ${target.dayNum} ${target.monthShort})`;
    return {
      ...sched,
      isLiveNow,
      liveStartMin,
      liveEndMin,
      slotStartMin,
      liveStartLabel: _fmtMin12h(liveStartMin),
      liveEndLabel: _fmtMin12h(liveEndMin),
      slotStartLabel: _fmtMin12h(slotStartMin),
      targetDateKey: target.dateKey,
      dayLabel
    };
  }

  function computeNextNashtaSlot(prevCount, prevLastMin, win) {
    const count = Math.max(0, Number(prevCount) || 0);
    if (count === 0) return { queueNumber: 1, slotMinutes: win.slotStartMin, gapMinutes: 0 };
    const gap = count >= win.busyThreshold ? win.busyGapMinutes : win.normalGapMinutes;
    const base = Math.max(win.slotStartMin, Number(prevLastMin) || win.slotStartMin);
    return { queueNumber: count + 1, slotMinutes: base + gap, gapMinutes: gap };
  }

  async function previewNextNashtaSlot() {
    const win = evaluateNashtaWindow();
    if (!win.enabled || win.isLiveNow) {
      return { ...win, queueCount: 0, nextQueueNumber: 0, nextSlotLabel: "" };
    }
    let prevCount = 0;
    let prevLast = 0;
    if (fb.active && fb.db && fb.sdk) {
      try {
        const { fsMod } = fb.sdk;
        const snap = await fsMod.getDoc(fsMod.doc(fb.db, "nashta_queues", win.targetDateKey));
        if (snap.exists()) {
          const d = snap.data() || {};
          prevCount = Number(d.count) || 0;
          prevLast = Number(d.lastSlotMinutes) || 0;
        }
      } catch {}
    }
    const next = computeNextNashtaSlot(prevCount, prevLast, win);
    return {
      ...win,
      queueCount: prevCount,
      nextQueueNumber: next.queueNumber,
      nextSlotMinutes: next.slotMinutes,
      slotTime: _fmtMin12h(next.slotMinutes),
      nextSlotLabel: `${win.dayLabel} at ${_fmtMin12h(next.slotMinutes)}`,
      gapMinutes: next.gapMinutes
    };
  }

  async function reserveNashtaSlot() {
    const win = evaluateNashtaWindow();
    if (!win.enabled || win.isLiveNow) return null;
    if (fb.active && fb.db && fb.sdk && typeof fb.sdk.fsMod.runTransaction === "function") {
      const { fsMod } = fb.sdk;
      const ref = fsMod.doc(fb.db, "nashta_queues", win.targetDateKey);
      try {
        const res = await fsMod.runTransaction(fb.db, async (tx) => {
          const snap = await tx.get(ref);
          const data = snap.exists() ? snap.data() || {} : {};
          const prevCount = Number(data.count) || 0;
          const prevLast = Number(data.lastSlotMinutes) || 0;
          const next = computeNextNashtaSlot(prevCount, prevLast, win);
          tx.set(ref, {
            date: win.targetDateKey,
            count: next.queueNumber,
            lastSlotMinutes: next.slotMinutes,
            updatedAt: fsMod.serverTimestamp()
          });
          return next;
        });
        return {
          queueNumber: res.queueNumber,
          slotMinutes: res.slotMinutes,
          slotTime: _fmtMin12h(res.slotMinutes),
          slotLabel: `${win.dayLabel} at ${_fmtMin12h(res.slotMinutes)}`,
          dateKey: win.targetDateKey,
          dayLabel: win.dayLabel,
          gapMinutes: res.gapMinutes
        };
      } catch (err) {
        console.warn("Nashta slot reservation fallback:", err?.message || err);
      }
    }
    const fallback = computeNextNashtaSlot(0, 0, win);
    return {
      queueNumber: fallback.queueNumber,
      slotMinutes: fallback.slotMinutes,
      slotTime: _fmtMin12h(fallback.slotMinutes),
      slotLabel: `${win.dayLabel} at ${_fmtMin12h(fallback.slotMinutes)}`,
      dateKey: win.targetDateKey,
      dayLabel: win.dayLabel,
      gapMinutes: fallback.gapMinutes
    };
  }

  if (typeof document !== "undefined") {
    captureAdAttribution();
    initAnalyticsFromSettings();
    const isCheckoutBoot = /\/cart\.html(?:$|\?|#)/i.test(window.location?.pathname || "");
    if (!isCheckoutBoot) {
      initFirebase();
    }
  }

  global.ParsaStore = {
    DEFAULT_PRODUCTS,
    DEFAULT_SETTINGS,
    DEFAULT_BLOGS,
    DEFAULT_BANNERS,
    initFirebase,
    getProducts,
    getProductById,
    getSettings,
    getBanners,
    getBlogs,
    getBlogById,
    isShopOpenNow,
    formatTime12h,
    getDoublePlatePrice,
    getHalfDozenPrice,
    getProductDiscount,
    getUnitConfig,
    formatQuantityDisplay,
    getCartKey,
    getCart,
    consumeRemovedCartNames,
    addToCart,
    stepCartQty,
    updateCartQty,
    updateCartNote,
    removeFromCart,
    clearCart,
    getCartSummary,
    evaluatePromoCode,
    calculateCheckoutTotals,
    getOrderBumpCandidates,
    getFavorites,
    toggleFavorite,
    isFavorite,
    readFileAsCompressedDataUrl,
    uploadImageToImgBB,
    resolveImageUrl,
    getProductMedia,
    getVideoEmbedInfo,
    cacheImageUrls,
    getCurrentUser,
    getSessionInfo,
    isSignedIn,
    getUserProfile,
    saveUserProfile,
    getSavedAddresses,
    upsertSavedAddress,
    deleteSavedAddress,
    setDefaultSavedAddress,
    isInAppBrowser,
    getLastAuthError,
    signInWithGoogle,
    signOutAccount,
    formatAddressSegment,
    buildFormattedAddress,
    submitOrder,
    reorderFromOrder,
    submitCateringInquiry,
    captureAdAttribution,
    getAdAttribution,
    buildWhatsAppUrl,
    getNashtaSchedule,
    isNashtaProduct,
    cartContainsNashta,
    evaluateNashtaWindow,
    previewNextNashtaSlot,
    reserveNashtaSlot,
    initAnalyticsFromSettings,
    trackEvent,
    hasPurchaseTracked,
    trackPurchaseOnce,
    getOrders,
    getOrderById,
    watchAccountOrders,
    watchOrder,
    getReviews,
    getReviewsForProduct,
    maskGoogleEmail,
    getProductNutritionAndPortion,
    hasReviewedOrder,
    submitOrderReview,
    advanceDemoOrderStatus,
    formatPKR
  };
})(window);
