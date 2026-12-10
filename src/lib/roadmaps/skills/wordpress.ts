import type { PublicRoadmap } from "../types";

export const wordpressRoadmap: PublicRoadmap = {
  slug: "wordpress",
  kind: "skill",
  group: "Web and software",
  interests: ["WordPress"],
  title: "WordPress websites",
  bangla: "ওয়ার্ডপ্রেস ওয়েবসাইট",
  audience:
    "For people who want to build and look after websites and small online shops for local businesses, without heavy coding.",
  summary:
    "How domains and hosting work, installing WordPress, designing pages with themes and the block editor, adding forms, Elementor and a WooCommerce shop, then keeping sites fast, secure and backed up, ending with a clean handover to a client.",
  prerequisites:
    "Comfort using a computer and a web browser. A laptop or desktop is needed for building sites; no coding experience is needed.",
  outcomes: [
    "Explain domains and hosting to a client and set up a new WordPress site",
    "Build clear, mobile-friendly pages with a theme, the block editor or Elementor",
    "Add contact forms and a small WooCommerce shop with products and orders",
    "Keep a site updated, secure, fast and backed up",
    "Hand a finished site over with the right logins, guide and ownership",
  ],
  tools: [
    "A free WordPress.com site or Local for practice",
    "A web browser with a phone-size preview",
    "Elementor (free version) and WooCommerce plugins",
    "Free image tools for resizing photos",
  ],
  software: [
    { name: "WordPress", stage: "start", free: true, phone: true, use: "The open-source system that runs the website." },
    { name: "Block editor", stage: "start", free: true, use: "Build pages from blocks, built into WordPress." },
    { name: "Contact Form 7", stage: "start", free: true, use: "Simple contact and enquiry forms." },
    { name: "Elementor (free version)", stage: "grow", free: true, use: "Drag-and-drop page builder many clients already use." },
    { name: "WooCommerce", stage: "grow", free: true, phone: true, use: "Add products, a cart and orders to a WordPress site." },
    { name: "UpdraftPlus", stage: "grow", free: true, use: "Scheduled backups and restores." },
    { name: "PageSpeed Insights", stage: "grow", free: true, use: "Test how fast a page loads on phones and desktops." },
    { name: "Local", stage: "pro", free: true, use: "Run WordPress on your own computer to build and test safely." },
  ],
  sections: [
    {
      id: "wp-start",
      title: "Your first WordPress site",
      summary: "Understand how a website goes online and build clear pages with WordPress.",
      topics: [
        {
          id: "wp-web",
          title: "Domains, hosting and how a site goes live",
          summary:
            "What a domain name, DNS and web hosting are, and how they connect to a WordPress site. Clients will ask you which to buy, so you need to explain it simply and keep accounts in their name.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Domain names and registrars",
            "DNS records, used simply",
            "Shared hosting and what WordPress needs",
            "WordPress.com versus self-hosted WordPress",
            "SSL and https",
          ],
          checks: [
            "Explain domain, DNS and hosting to a shop owner in plain words",
            "List what a host must offer to run WordPress well",
            "Say why the domain should be registered in the client's name",
          ],
          resources: [
            {
              title: "MDN: What is a domain name?",
              url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name",
              kind: "Article",
            },
            { title: "WordPress.org: Hosting requirements", url: "https://wordpress.org/about/requirements/", kind: "Docs" },
          ],
        },
        {
          id: "wp-install",
          title: "Installing WordPress and the dashboard",
          summary:
            "Setting up WordPress on a host or on your own computer, then finding your way around the dashboard and settings. A clean start saves problems later, such as wrong site titles, time zones or link formats.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "One-click installs and manual installs",
            "The dashboard and admin menu",
            "General, reading and permalink settings",
            "Users and roles",
            "Site language, including Bangla",
          ],
          checks: [
            "Install WordPress on a practice host or with Local",
            "Set the site title, time zone, language and clean permalinks",
            "Create a second user with a lower role than administrator",
          ],
          resources: [
            {
              title: "WordPress Developer: How to install WordPress",
              url: "https://developer.wordpress.org/advanced-administration/before-install/howto-install/",
              kind: "Docs",
            },
            { title: "Learn WordPress: Beginner WordPress user course", url: "https://learn.wordpress.org/course/beginner-wordpress-user/", kind: "Course" },
            { title: "WordPress in Bangla (bn.wordpress.org)", url: "https://bn.wordpress.org/", kind: "Docs", bangla: true },
          ],
        },
        {
          id: "wp-blocks",
          title: "Pages, posts and the block editor",
          summary:
            "Writing pages and posts with blocks for text, images, buttons and columns, and planning a simple menu. Good structure and readable text are what make a small business site useful, not effects.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Pages versus posts",
            "Blocks, patterns and reusable blocks",
            "Headings and readable text",
            "Images with alt text",
            "Menus and site structure",
          ],
          checks: [
            "Build a home, about, services and contact page with the block editor",
            "Use headings in order and write alt text for every image",
            "Check each page on a phone-size screen and fix anything that breaks",
          ],
          resources: [
            { title: "WordPress.org: Block editor", url: "https://wordpress.org/documentation/article/wordpress-block-editor/", kind: "Docs" },
            { title: "WordPress.org: Create pages", url: "https://wordpress.org/documentation/article/create-pages/", kind: "Docs" },
            { title: "Learn WordPress: Tutorials", url: "https://learn.wordpress.org/tutorials/", kind: "Video" },
          ],
        },
        {
          id: "wp-themes",
          title: "Themes and site design",
          summary:
            "Choosing a well-made theme and setting colours, fonts and layouts across the site, including Bangla-friendly fonts. A consistent, simple design builds trust with the client's customers.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Block themes and the Site Editor",
            "Choosing a theme that is updated and well rated",
            "Global colours and fonts",
            "Headers, footers and templates",
            "Fonts that show Bangla correctly",
          ],
          checks: [
            "Pick a theme and explain why you trust it",
            "Set site-wide colours and fonts instead of styling each block",
            "Edit the header and footer once and see it change on every page",
          ],
          resources: [
            { title: "WordPress.org: Work with themes", url: "https://wordpress.org/documentation/article/work-with-themes/", kind: "Docs" },
            {
              title: "Learn WordPress: Simple site design with full site editing",
              url: "https://learn.wordpress.org/course/simple-site-design-with-full-site-editing/",
              kind: "Course",
            },
          ],
        },
      ],
      project: {
        title: "Four-page site for a tailoring shop",
        brief:
          "A tailoring shop wants a simple site that shows its services, opening hours, location and how to get in touch. Build it on a free WordPress.com site or with Local. Use a made-up shop name, your own photos or free-licensed images, and label any prices as examples.",
        deliverables: [
          "Home, services, about and contact pages built with the block editor",
          "A theme with site-wide colours and fonts set once",
          "A menu that works on a phone",
          "Alt text on every image and a list of image sources and licences",
        ],
        duration: "1 week",
      },
    },
    {
      id: "wp-business",
      title: "Building for a business",
      summary: "Add the features clients pay for: forms, page builders and a small shop.",
      topics: [
        {
          id: "wp-plugins",
          title: "Choosing plugins safely",
          summary:
            "Finding, installing and judging plugins, and keeping the number small. Every plugin adds features but also risk, so careful choices keep client sites stable and secure.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "The WordPress.org plugin directory",
            "Checking updates, reviews and support",
            "Never using pirated paid plugins",
            "Deactivating and deleting cleanly",
          ],
          checks: [
            "Compare two plugins for the same job and choose one with reasons",
            "Explain why nulled plugins are dangerous and illegal",
            "Remove a plugin and check nothing on the site broke",
          ],
          resources: [
            { title: "WordPress.org: Manage plugins", url: "https://wordpress.org/documentation/article/manage-plugins/", kind: "Docs" },
          ],
        },
        {
          id: "wp-forms",
          title: "Contact forms and enquiries",
          summary:
            "Adding forms for enquiries and bookings, sending them to the right email and stopping spam. Forms are how a website turns visitors into customers, so they must work every time.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Form fields and required fields",
            "Where form emails go",
            "Spam protection",
            "Asking only for the data you need",
            "Privacy policy page",
          ],
          checks: [
            "Add a contact form and test that messages arrive",
            "Turn on spam protection and test it again",
            "Write a short privacy note saying what the form collects and why",
          ],
          resources: [
            { title: "Contact Form 7 documentation", url: "https://contactform7.com/docs/", kind: "Docs" },
            { title: "WordPress.org: Privacy settings screen", url: "https://wordpress.org/documentation/article/settings-privacy-screen/", kind: "Docs" },
          ],
        },
        {
          id: "wp-elementor",
          title: "Page building with Elementor",
          summary:
            "Designing pages visually with the free version of Elementor, using sections, containers and widgets. Many clients already have Elementor sites and want someone who can edit them.",
          duration: "5 hours",
          level: "recommended",
          concepts: [
            "Containers and layout",
            "Widgets for text, images and buttons",
            "Mobile and tablet views",
            "Global colours and fonts",
            "Keeping pages light",
          ],
          checks: [
            "Build a landing page in Elementor that looks good on a phone",
            "Change a layout for mobile without breaking desktop",
            "Explain when the block editor is enough and when Elementor helps",
          ],
          resources: [
            { title: "Elementor Academy", url: "https://elementor.com/academy/", kind: "Course" },
            { title: "Elementor Help Center", url: "https://elementor.com/help/", kind: "Docs" },
          ],
        },
        {
          id: "wp-woo",
          title: "WooCommerce shop basics",
          summary:
            "Setting up a small shop with products, prices, stock, delivery areas and payment options such as cash on delivery. Many local sellers want to take orders from their own site instead of only through social media.",
          duration: "8 hours",
          level: "recommended",
          concepts: [
            "Setup wizard and store settings",
            "Simple and variable products",
            "Shipping zones and delivery charges",
            "Payment methods, including cash on delivery",
            "Orders, emails and stock",
          ],
          checks: [
            "Add ten products, some with sizes or colours",
            "Set delivery charges for inside and outside a city",
            "Place a test order and follow it from new to completed",
          ],
          resources: [
            { title: "WooCommerce: Setup wizard", url: "https://woocommerce.com/document/woocommerce-setup-wizard/", kind: "Docs" },
            { title: "WooCommerce: Managing products", url: "https://woocommerce.com/document/managing-products/", kind: "Docs" },
            { title: "WooCommerce: Payments documentation", url: "https://woocommerce.com/document/payments/", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Small online shop for a handicraft seller",
        brief:
          "A seller of handmade jute bags takes orders by phone and wants customers to order from a website. Build a small shop with sample products. Use a made-up business name, your own or free-licensed photos and prices clearly labelled as examples. Use test orders only.",
        deliverables: [
          "A WooCommerce shop with at least ten products, some with variations",
          "Delivery zones and cash on delivery set up, with one test order completed",
          "An enquiry form that delivers to an email address and blocks spam",
          "One landing page built in Elementor or the block editor for a seasonal offer",
          "A list of every plugin used and why",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "wp-care",
      title: "Fast, safe and handed over",
      summary: "Keep sites healthy after launch and hand them over so clients stay in control.",
      topics: [
        {
          id: "wp-speed",
          title: "Site speed",
          summary:
            "Measuring speed, shrinking images, using caching and removing what is not needed. Many visitors use mobile data, and slow pages lose them before they see anything.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "PageSpeed Insights scores, read sensibly",
            "Image size and modern formats",
            "Caching",
            "Fewer plugins and lighter pages",
          ],
          checks: [
            "Test a page, fix the biggest issue and test again",
            "Resize and compress images before uploading",
            "Explain to a client what slowed their site down",
          ],
          resources: [
            { title: "PageSpeed Insights", url: "https://pagespeed.web.dev/", kind: "Practice" },
            { title: "web.dev: Learn performance", url: "https://web.dev/learn/performance", kind: "Course" },
            {
              title: "WordPress Developer: Optimization",
              url: "https://developer.wordpress.org/advanced-administration/performance/optimization/",
              kind: "Docs",
            },
          ],
        },
        {
          id: "wp-security",
          title: "Security and updates",
          summary:
            "Keeping WordPress, themes and plugins updated, using strong logins and giving each person only the access they need. Hacked sites hurt the client's name and can take days to clean.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Core, theme and plugin updates",
            "Strong passwords and two-factor login",
            "User roles and least access",
            "Site Health screen",
            "Signs a site has been hacked",
          ],
          checks: [
            "Update a site safely after taking a backup",
            "Review users and remove or lower access that is not needed",
            "Read the Site Health screen and fix the main warnings",
          ],
          resources: [
            {
              title: "WordPress Developer: Hardening WordPress",
              url: "https://developer.wordpress.org/advanced-administration/security/hardening/",
              kind: "Docs",
            },
            { title: "WordPress.org: Updating WordPress", url: "https://wordpress.org/documentation/article/updating-wordpress/", kind: "Docs" },
            { title: "WordPress.org: Site Health screen", url: "https://wordpress.org/documentation/article/site-health-screen/", kind: "Docs" },
          ],
        },
        {
          id: "wp-backups",
          title: "Backups and restoring",
          summary:
            "Scheduling backups of files and the database, storing them away from the server and practising a restore. A backup only counts if you have tested that it brings the site back.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Files and database",
            "Backup schedules",
            "Off-site storage",
            "Test restores",
          ],
          checks: [
            "Set up automatic backups to an off-site location",
            "Restore a practice site from a backup",
            "Write down where backups are kept and how often they run",
          ],
          resources: [
            {
              title: "WordPress Developer: WordPress backups",
              url: "https://developer.wordpress.org/advanced-administration/security/backup/",
              kind: "Docs",
            },
            { title: "UpdraftPlus plugin page", url: "https://wordpress.org/plugins/updraftplus/", kind: "Docs" },
          ],
        },
        {
          id: "wp-handover",
          title: "Handing a site over to a client",
          summary:
            "Giving the client admin ownership, a simple guide for daily edits and a clear list of accounts and renewal dates. A good handover means the client stays in control and comes back to you for more work.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Client owns domain, hosting and admin account",
            "Editor accounts for staff",
            "A short how-to guide with screenshots",
            "Renewal dates and costs list",
            "Care plans for ongoing updates",
          ],
          checks: [
            "Transfer admin ownership and keep only the access you agreed",
            "Write a guide that lets a shop owner add a product or change opening hours",
            "List every account, login owner and renewal date for the client",
          ],
          resources: [
            {
              title: "WordPress.org: Roles and capabilities",
              url: "https://wordpress.org/documentation/article/roles-and-capabilities/",
              kind: "Docs",
            },
            { title: "Muktopaath (government e-learning, Bangla)", url: "https://muktopaath.gov.bd/", kind: "Course", bangla: true },
          ],
        },
        {
          id: "wp-local",
          title: "Building locally and moving sites",
          summary:
            "Running WordPress on your own computer with Local, then moving the finished site to a live host. Working locally lets you test changes without risking a client's live site.",
          duration: "3 hours",
          level: "optional",
          concepts: [
            "Local sites",
            "Staging and live copies",
            "Moving a site with a migration or backup plugin",
            "Checking links after a move",
          ],
          checks: [
            "Build a practice site in Local",
            "Move a site from Local to a live or staging host",
            "Check every page and form after the move",
          ],
          resources: [
            { title: "Local", url: "https://localwp.com/", kind: "Docs" },
            { title: "Local help docs", url: "https://localwp.com/help-docs/", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Launch and handover for a dental clinic site",
        brief:
          "A small dental clinic wants a site with services, doctor schedule and an appointment request form, and wants to manage simple edits on its own after launch. Build it with sample content, then prepare it for handover. Use a made-up clinic name and no real patient data.",
        deliverables: [
          "A finished site with an appointment request form and a privacy page",
          "A speed test before and after your fixes",
          "Automatic backups set up and one test restore recorded",
          "A user list with roles, and a handover guide with screenshots for daily edits",
          "A one-page list of accounts, owners and renewal dates for the client",
        ],
        duration: "2 weeks",
      },
    },
  ],
};
