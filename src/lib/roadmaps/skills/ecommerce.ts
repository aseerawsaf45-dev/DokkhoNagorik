import type { PublicRoadmap } from "../types";

export const ecommerceRoadmap: PublicRoadmap = {
  slug: "ecommerce",
  kind: "skill",
  group: "Marketing and sales",
  interests: ["E-commerce"],
  title: "Online store and F-commerce",
  bangla: "অনলাইন শপ ও এফ-কমার্স",
  audience:
    "For people who want to sell products online in Bangladesh, from a Facebook page to their own web store, or to run online selling for a small business.",
  summary:
    "Choosing and pricing products, selling through a Facebook page, product photos and listings, taking orders, payments by bKash, Nagad and cash on delivery, courier delivery and returns, customer service, consumer rights and simple order bookkeeping, ending with a small working web store.",
  prerequisites:
    "A smartphone with a good camera, everyday use of Facebook, and basic adding and percentages; no business or website experience is needed.",
  outcomes: [
    "Price a product so that delivery, payment charges and returns still leave a profit",
    "Run a Facebook selling page with clear product photos, listings and replies",
    "Take, confirm and send orders with mobile payments or cash on delivery through a courier",
    "Set up a simple store on Shopify or WooCommerce",
    "Sell honestly, respect customers' rights and keep a clear record of every order",
  ],
  tools: ["Meta Business Suite", "WhatsApp Business", "Snapseed", "Canva (free plan)", "Google Sheets"],
  software: [
    { name: "Meta Business Suite", stage: "start", free: true, phone: true, use: "Post products, reply to messages and see insights for Facebook and Instagram." },
    { name: "WhatsApp Business", stage: "start", free: true, phone: true, use: "Share a catalogue, quick replies and order updates with customers." },
    { name: "Snapseed", stage: "start", free: true, phone: true, use: "Edit product photos: crop, straighten, brighten and fix colour." },
    { name: "Canva", stage: "start", free: true, phone: true, use: "Make offer posts, price cards and simple banners." },
    { name: "Google Sheets", stage: "start", free: true, phone: true, use: "Keep the order book, stock list and monthly totals." },
    { name: "WooCommerce", stage: "grow", free: true, phone: true, use: "Add a shop to a WordPress website and manage orders." },
    { name: "Shopify", stage: "pro", phone: true, use: "Run a hosted online store with products, payments and orders in one place." },
  ],
  sections: [
    {
      id: "ec-fcom",
      title: "Selling on Facebook (F-commerce)",
      summary: "Choose what to sell, price it properly and present it well on a page.",
      topics: [
        {
          id: "ec-model",
          title: "What to sell and how to price it",
          summary:
            "Choosing products, finding reliable suppliers and working out the real cost of each sale. Many small online shops lose money because they forget delivery, payment charges and returns in their price.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Product and customer fit",
            "Supplier cost and minimum order",
            "Delivery, payment and packaging costs",
            "Returns in the price",
            "Profit margin",
          ],
          checks: [
            "Work out the full cost of one order, from buying the product to delivery",
            "Set a price that still leaves a profit after a return rate you choose",
            "Explain why a product with a low price but a high return risk can be a bad choice",
          ],
          resources: [
            { title: "GCFGlobal LearnFree: Google Sheets", url: "https://www.learnfree.org/series/google-sheets", kind: "Course" },
            { title: "HubSpot Academy (free courses)", url: "https://academy.hubspot.com/", kind: "Course" },
          ],
        },
        {
          id: "ec-page",
          title: "Setting up a selling page",
          summary:
            "A Facebook page and WhatsApp Business account that clearly show what you sell, how to order, delivery areas and contact details. A clear, complete page makes strangers trust you enough to pay.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Page name, profile and cover",
            "About section with delivery and return policy",
            "Pinned post on how to order",
            "WhatsApp Business catalogue and quick replies",
            "Business contact separate from personal",
          ],
          checks: [
            "Set up a page with a clear how-to-order post pinned at the top",
            "Write a short delivery and return policy in Bangla and English",
            "Add five products to a WhatsApp Business catalogue",
          ],
          resources: [
            { title: "Meta Blueprint (free courses)", url: "https://www.facebookblueprint.com/", kind: "Course" },
          ],
        },
        {
          id: "ec-photos",
          title: "Product photos on a phone",
          summary:
            "Light, background, angles and honest editing for product photos. Online buyers cannot touch the product, so the photo has to show exactly what they will get.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Window light and simple reflectors",
            "Plain backgrounds",
            "Front, side, detail and in-use shots",
            "Showing true colour and size",
            "Editing without misleading",
          ],
          checks: [
            "Shoot a set of four photos of one product with even light and a clean background",
            "Edit photos in Snapseed so colours match the real product",
            "Show the size of a product clearly in at least one photo",
          ],
          resources: [
            { title: "Shopify: Product photography guide", url: "https://www.shopify.com/blog/product-photography", kind: "Article" },
            { title: "Snapseed Help", url: "https://support.google.com/snapseed/", kind: "Docs" },
          ],
        },
        {
          id: "ec-listings",
          title: "Product listings and descriptions",
          summary:
            "Names, prices, sizes, materials and care details written so buyers do not need to ask. Clear listings cut down repeated questions and returns.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Product name and price shown clearly",
            "Size charts and measurements",
            "Materials, care and warranty",
            "Benefits in plain words",
            "Stock and delivery time",
          ],
          checks: [
            "Write a listing that answers the five questions customers ask most",
            "Make a size chart in centimetres and inches",
            "Show the price openly instead of asking customers to message for it",
          ],
          resources: [
            { title: "Shopify: How to write product descriptions", url: "https://www.shopify.com/blog/product-descriptions", kind: "Article" },
            { title: "Canva Learn", url: "https://www.canva.com/learn/", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Open a practice shop",
        brief: "Prepare a small Facebook shop for one product you could really make or buy. Don't take orders yet.",
        deliverables: ["Cost and price sheet", "Five honest product photos", "Three complete product listings"],
        duration: "1 week",
      },
    },
    {
      id: "ec-orders",
      title: "Orders, payments and delivery",
      summary: "Take orders without mistakes, get paid safely and deliver on time.",
      topics: [
        {
          id: "ec-order-flow",
          title: "Taking and confirming orders",
          summary:
            "Collecting the name, phone, address, product, size and payment choice, and confirming before sending. Confirming every order reduces fake orders and refused parcels.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "An order form or message template",
            "Order confirmation by call or message",
            "Order numbers",
            "Spotting fake or risky orders",
            "Keeping customer details private",
          ],
          checks: [
            "Use one template to collect every order detail you need",
            "Confirm an order and send the customer a summary with the total",
            "Explain how you store customer phone numbers and addresses safely",
          ],
          resources: [
            { title: "Shopify Help Center: Order management and fulfillment", url: "https://help.shopify.com/en/manual/orders", kind: "Docs" },
            { title: "GCFGlobal LearnFree: Google Sheets", url: "https://www.learnfree.org/series/google-sheets", kind: "Course" },
          ],
        },
        {
          id: "ec-payments",
          title: "Payments: bKash, Nagad and cash on delivery",
          summary:
            "Taking payment by mobile financial services, by cash on delivery through a courier, or with an advance to cover delivery. Choosing the right mix protects you from losses and keeps buying easy for customers.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Merchant and business accounts versus personal accounts",
            "Cash on delivery and advance delivery charges",
            "Matching each payment to an order",
            "Never sharing a PIN or one-time code",
            "Reading each provider's official terms and charges",
          ],
          checks: [
            "Compare the business account options on the bKash and Nagad official sites and note what each requires",
            "Match a week of payments to orders in a spreadsheet",
            "Explain to a new seller why no real provider will ever ask for their PIN",
          ],
          resources: [
            { title: "bKash: Online business", url: "https://www.bkash.com/en/business/online-business", kind: "Docs" },
            { title: "Nagad (official site)", url: "https://www.nagad.com.bd/", kind: "Docs" },
          ],
        },
        {
          id: "ec-delivery",
          title: "Courier delivery and returns",
          summary:
            "Packing, booking a courier, tracking parcels and handling returns and refused deliveries. Reliable delivery is what turns a first order into a repeat customer.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Packing to avoid damage",
            "Courier merchant accounts and booking",
            "Delivery charges inside and outside a city",
            "Tracking and updating customers",
            "Returns, exchanges and refused parcels",
          ],
          checks: [
            "Compare two couriers' services and terms from their official sites",
            "Pack a fragile product so it survives a drop test",
            "Write a clear return and exchange policy and follow it for a sample return",
          ],
          resources: [
            { title: "Pathao Courier (official site)", url: "https://pathao.com/courier/", kind: "Docs" },
            { title: "Steadfast Courier (official site)", url: "https://steadfast.com.bd/", kind: "Docs" },
          ],
        },
        {
          id: "ec-service",
          title: "Customer service",
          summary:
            "Fast, polite replies before and after a sale, and calm handling of complaints. In online selling, good service is the main reason people buy again and recommend you.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Quick replies for common questions",
            "Response time",
            "Handling late or wrong orders",
            "Apologising and fixing",
            "Asking for honest reviews",
          ],
          checks: [
            "Write quick replies for price, size, delivery time and payment questions",
            "Handle a complaint about a wrong size from first message to solution",
            "Follow up after delivery and ask for feedback without pressure",
          ],
          resources: [
            { title: "HubSpot Academy: Customer service courses", url: "https://academy.hubspot.com/courses/customer-service", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "Order system for a handmade jewellery page",
        brief:
          "A student sells handmade jewellery through a Facebook page and loses track of orders in her messages. Set up a simple system for taking, confirming, paying for and sending orders. Use a made-up page name and mock orders, labelled as mock.",
        deliverables: [
          "A how-to-order post and a delivery and return policy",
          "An order message template and confirmation script",
          "An order book in Google Sheets with ten mock orders from message to delivery",
          "A one-page comparison of payment and courier options, with sources from official sites",
          "A set of quick replies for common questions and complaints",
        ],
        duration: "1 week",
      },
    },
    {
      id: "ec-store",
      title: "Your own store, the rules and the books",
      summary: "Move beyond one page, sell within the law and know if you are making money.",
      topics: [
        {
          id: "ec-webstore",
          title: "Setting up a store on Shopify or WooCommerce",
          summary:
            "Products, categories, shipping zones, payment methods and checkout on a web store. A store of your own does not depend on one social platform and looks more established to buyers.",
          duration: "8 hours",
          level: "recommended",
          concepts: [
            "Hosted store versus WordPress plugin",
            "Products, variants and stock",
            "Shipping zones and rates",
            "Manual payment methods such as cash on delivery",
            "Store policies pages",
          ],
          checks: [
            "Set up a practice store with ten products and variants",
            "Add a cash on delivery option and test a full order",
            "Explain the cost and effort difference between Shopify and WooCommerce for a small seller",
          ],
          resources: [
            { title: "Shopify Help Center: Intro to Shopify", url: "https://help.shopify.com/en/manual/intro-to-shopify", kind: "Docs" },
            { title: "Shopify Help Center: Manual payment methods", url: "https://help.shopify.com/en/manual/payments/manual-payments", kind: "Docs" },
            { title: "WooCommerce: Setup wizard", url: "https://woocommerce.com/document/woocommerce-setup-wizard/", kind: "Docs" },
          ],
        },
        {
          id: "ec-rights",
          title: "Consumer rights and honest advertising",
          summary:
            "Showing true prices, real photos and honest claims, delivering what was promised and handling complaints fairly. Bangladesh has a consumer rights law and a government directorate that takes complaints, so misleading sellers can face action.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "True prices and no hidden charges",
            "Honest product photos and claims",
            "Delivering on time or telling the customer",
            "Fair refunds and returns",
            "Fake reviews and fake discounts",
          ],
          checks: [
            "Rewrite an exaggerated product claim into one you can prove",
            "Find the official body that handles consumer complaints in Bangladesh and how to reach it",
            "Explain why a fake 'was' price or bought reviews hurts a shop",
          ],
          resources: [
            { title: "জাতীয় ভোক্তা-অধিকার সংরক্ষণ অধিদপ্তর", url: "https://dncrp.gov.bd/", kind: "Docs", bangla: true },
            { title: "Meta Blueprint (free courses)", url: "https://www.facebookblueprint.com/", kind: "Course" },
          ],
        },
        {
          id: "ec-books",
          title: "Bookkeeping of orders",
          summary:
            "Recording every sale, cost, payment, delivery charge and return, and totalling them each month. Without simple books a busy shop can feel successful while losing money.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Order book and expense sheet",
            "Cash received versus sales made",
            "Courier cash collections",
            "Stock count",
            "Monthly profit and loss",
          ],
          checks: [
            "Keep a month of orders and costs in one spreadsheet",
            "Check that money received matches orders delivered",
            "Work out a month's profit and the best and worst selling products",
          ],
          resources: [
            { title: "GCFGlobal: Google Sheets", url: "https://edu.gcfglobal.org/en/googlespreadsheets/", kind: "Course" },
            { title: "Google Sheets Help: Add and edit a chart", url: "https://support.google.com/docs/answer/63824", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "A small web store for a local tea and spice seller",
        brief:
          "A family business sells tea and spices through a Facebook page and wants a simple web store as well. Build a practice store on a Shopify trial or a WooCommerce test site, set it up to take cash on delivery and keep honest books for it. Use a made-up business name and mock orders, labelled as mock.",
        deliverables: [
          "A store with at least ten products, real-looking photos you took and clear listings",
          "Shipping rates and a cash on delivery option, tested with one full order",
          "Delivery, return and privacy policy pages in plain language",
          "A month of mock orders and costs in a spreadsheet with a profit summary",
          "A one-page note checking every product claim and price for honesty",
        ],
        duration: "2 weeks",
      },
    },
  ],
};
