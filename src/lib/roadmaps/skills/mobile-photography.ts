import type { PublicRoadmap } from "../types";

export const mobilePhotographyRoadmap: PublicRoadmap = {
  slug: "mobile-photography",
  kind: "skill",
  group: "Photo and audio",
  interests: ["Photography"],
  title: "Mobile photography",
  bangla: "মোবাইল ফটোগ্রাফি",
  audience:
    "For people who want to take photos that shops, cooks, event hosts and stock sites will pay for, using only the phone they already have.",
  summary:
    "Reading light, framing a clear picture, shooting products, food and events on a small budget, editing on the phone, getting consent and delivering files properly, ending with real photo sets for small businesses.",
  prerequisites:
    "Any smartphone with a working camera and some free storage. No photography experience is needed.",
  outcomes: [
    "Use window light and cheap reflectors to make clean, bright photos indoors",
    "Shoot a matching set of product photos on a home-made backdrop",
    "Edit photos on the phone so colours are true and the set looks consistent",
    "Get written consent from people and property owners when it is needed",
    "Deliver organised, correctly sized files to clients and stock sites",
  ],
  tools: [
    "A smartphone with a camera",
    "A cheap phone tripod or a stack of books",
    "White card or chart paper for backdrops and reflectors",
    "Snapseed or Lightroom mobile",
  ],
  software: [
    {
      name: "Your phone's camera app (pro or manual mode)",
      stage: "start",
      free: true,
      phone: true,
      use: "Lock focus and exposure, set white balance and shoot in RAW if your phone allows it.",
    },
    {
      name: "Open Camera",
      stage: "start",
      free: true,
      phone: true,
      use: "A free Android camera app with manual controls for phones that lack a pro mode.",
    },
    {
      name: "Snapseed",
      stage: "start",
      free: true,
      phone: true,
      use: "Crop, straighten, fix light and colour, and heal small marks on the phone.",
    },
    {
      name: "Google Photos",
      stage: "start",
      free: true,
      phone: true,
      use: "Back up photos and make quick edits on any phone.",
    },
    {
      name: "Google Drive",
      stage: "start",
      free: true,
      phone: true,
      use: "Share organised client folders and keep a second copy of your work.",
    },
    {
      name: "Adobe Lightroom (mobile)",
      stage: "grow",
      free: true,
      phone: true,
      use: "Edit RAW files and copy one look across a whole set of photos.",
    },
    {
      name: "Adobe Lightroom Classic",
      stage: "pro",
      use: "Organise, edit and export large shoots on a computer.",
    },
  ],
  sections: [
    {
      id: "mp-start",
      title: "See and shoot",
      summary: "Learn what your phone camera can do and how light and framing make a photo work.",
      topics: [
        {
          id: "mp-camera",
          title: "Know your phone camera",
          summary:
            "Focus, exposure, lenses, the grid, HDR and pro mode on your own phone. Knowing these controls is the difference between lucky shots and photos you can repeat for a client.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Tap to focus and exposure lock",
            "Main, wide and zoom lenses",
            "Grid lines and level",
            "HDR and night modes",
            "Pro mode: ISO, shutter speed and white balance",
            "A clean lens",
          ],
          checks: [
            "Lock focus and exposure on a product so they stay fixed while you reframe",
            "Explain when to use the main lens instead of digital zoom",
            "Take the same photo in auto and in pro mode and say which is better and why",
          ],
          resources: [
            { title: "Apple iPhone User Guide: Camera basics", url: "https://support.apple.com/guide/iphone/camera-basics-iph263472f78/ios", kind: "Docs" },
            { title: "Pixel Camera Help", url: "https://support.google.com/pixelcamera/", kind: "Docs" },
            { title: "Open Camera (free Android app and guide)", url: "https://opencamera.org.uk/", kind: "Docs" },
          ],
        },
        {
          id: "mp-light",
          title: "Reading and shaping light",
          summary:
            "Where light comes from, how hard or soft it is and what colour it has. Good light does more for a photo than any phone upgrade, and window light is free.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Window light and its direction",
            "Hard and soft light",
            "Reflectors and fill",
            "Mixed light and white balance",
            "Highlights and shadows the phone cannot hold",
          ],
          checks: [
            "Light a small object with a window and a white card so no side is too dark",
            "Spot and fix a photo that looks blue or yellow because of mixed lights",
            "Pick the best time of day and spot in your home for a shoot",
          ],
          resources: [
            { title: "Cambridge in Colour: White balance", url: "https://www.cambridgeincolour.com/tutorials/white-balance.htm", kind: "Article" },
            { title: "Cambridge in Colour: Dynamic range", url: "https://www.cambridgeincolour.com/tutorials/dynamic-range.htm", kind: "Article" },
            { title: "Cambridge in Colour: Portrait lighting", url: "https://www.cambridgeincolour.com/tutorials/portrait-lighting.htm", kind: "Article" },
          ],
        },
        {
          id: "mp-compose",
          title: "Composition and framing",
          summary:
            "Placing the subject, cleaning the background and choosing the angle. A clear, uncluttered frame helps a customer understand a product or a moment at a glance.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Rule of thirds and when to break it",
            "Clean backgrounds",
            "Camera height and angle",
            "Negative space for text",
            "Vertical, square and wide frames",
          ],
          checks: [
            "Shoot one subject from five angles and explain which tells the story best",
            "Remove distracting objects from a frame before you press the shutter",
            "Leave clear space in a photo so a designer can add text later",
          ],
          resources: [
            { title: "Cambridge in Colour: Rule of thirds", url: "https://www.cambridgeincolour.com/tutorials/rule-of-thirds.htm", kind: "Article" },
            { title: "Canva Learn: Photography", url: "https://www.canva.com/learn/photography/", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "One object, ten photos",
        brief: "Photograph one object from home in ten ways, changing only light, angle and framing.",
        deliverables: ["Ten photos in one album", "Your best two, with reasons", "Note on the light in each photo"],
        duration: "1 week",
      },
    },
    {
      id: "mp-shoots",
      title: "Shooting for clients",
      summary: "Apply light and framing to the jobs small businesses ask for most.",
      topics: [
        {
          id: "mp-product",
          title: "Product photos on a budget",
          summary:
            "A paper sweep, window light, a reflector and a steady phone give clean product photos. Online shops need many photos that match, so a repeatable set-up saves hours.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Paper or cloth backdrops",
            "Tripod or a steady rest",
            "Main shot, detail shots and scale shots",
            "Shiny and transparent products",
            "Same set-up for every item",
          ],
          checks: [
            "Build a backdrop from chart paper and shoot a product with no visible edges",
            "Shoot five different items so they look like one matching set",
            "Show size and texture with a detail shot and a scale shot",
          ],
          resources: [
            { title: "Shopify: Ecommerce photography guide", url: "https://www.shopify.com/blog/product-photography", kind: "Article" },
          ],
        },
        {
          id: "mp-food",
          title: "Food photos",
          summary:
            "Angles, props, steam and timing for dishes that look fresh and real. Home cooks, cafés and caterers sell through photos, but the photo must still match what the customer gets.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "Top-down, 45 degree and eye-level angles",
            "Side and back light for texture",
            "Simple props and plates",
            "Working fast before food dries",
            "Honest portions",
          ],
          checks: [
            "Choose the right angle for a flat dish and for a tall drink",
            "Style a plate with two or three props that do not steal attention",
            "Shoot a dish so it looks fresh without faking it",
          ],
          resources: [
            { title: "Canva Learn: Food photography", url: "https://www.canva.com/learn/food-photography/", kind: "Article" },
            { title: "Cambridge in Colour: Depth of field", url: "https://www.cambridgeincolour.com/tutorials/depth-of-field.htm", kind: "Article" },
          ],
        },
        {
          id: "mp-events",
          title: "People and events",
          summary:
            "Directing people kindly, catching real moments and coping with dim halls. Small events such as shop openings, workshops and family programmes often hire someone with a good phone and a calm manner.",
          duration: "5 hours",
          level: "recommended",
          concepts: [
            "A shot list agreed with the host",
            "Simple posing directions",
            "Candid moments",
            "Low light and image noise",
            "Respecting people who do not want photos",
          ],
          checks: [
            "Write a shot list for a two-hour event and tick it off as you go",
            "Guide a nervous person into a relaxed pose with words, not by touching them",
            "Get usable photos in a dim room without heavy blur or grain",
          ],
          resources: [
            { title: "Cambridge in Colour: Image noise", url: "https://www.cambridgeincolour.com/tutorials/image-noise.htm", kind: "Article" },
            { title: "Cambridge in Colour: Portrait lighting", url: "https://www.cambridgeincolour.com/tutorials/portrait-lighting.htm", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Product photos for a handmade jewellery page",
        brief:
          "A young seller makes beaded jewellery at home and sells it through a Facebook page. Her photos are dark and every one looks different. Set up a cheap backdrop near a window and shoot her range so it looks like one shop. Use your own or borrowed items and a made-up shop name.",
        deliverables: [
          "Eight products, each with one main shot and one detail shot",
          "One photo of a piece being worn, with the model's written consent",
          "A photo of your set-up with a short note on how to repeat it",
          "A one-page shot list you used during the shoot",
        ],
        duration: "1 week",
      },
    },
    {
      id: "mp-edit",
      title: "Edit on the phone",
      summary: "Correct and match your photos on the phone, and keep your edits honest.",
      topics: [
        {
          id: "mp-snapseed",
          title: "Core edits in Snapseed",
          summary:
            "Cropping, straightening, brightness, white balance, selective fixes and small repairs. A few careful edits turn a good phone photo into one a client can post or print.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Crop and straighten",
            "Tune image: brightness, contrast and shadows",
            "White balance",
            "Selective and brush edits",
            "Healing small marks",
            "Edit stacks you can change later",
          ],
          checks: [
            "Straighten a tilted product shot and crop it to a square without cutting the product",
            "Fix a yellow indoor photo so whites look white",
            "Brighten only the product without lifting the background",
          ],
          resources: [
            { title: "Snapseed Help: Getting started with tools and filters", url: "https://support.google.com/snapseed/answer/6155517", kind: "Docs" },
            { title: "Snapseed Help: Selective", url: "https://support.google.com/snapseed/answer/6157827", kind: "Docs" },
            { title: "Snapseed Help: Stacks", url: "https://support.google.com/snapseed/answer/6155543", kind: "Docs" },
          ],
        },
        {
          id: "mp-lightroom",
          title: "A consistent look with Lightroom mobile",
          summary:
            "Editing RAW files, making presets and copying settings across a set. Clients notice when photos in one album or shop do not match, and batch edits make matching fast.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "RAW and JPEG",
            "Light and colour panels",
            "Presets",
            "Copy and paste settings",
            "Export size and quality",
          ],
          checks: [
            "Edit one photo and copy its settings to ten others, then fix the odd ones",
            "Save your own preset for a client's product photos",
            "Explain when shooting RAW is worth the larger files",
          ],
          resources: [
            {
              title: "Adobe Help: Export photos in Lightroom on mobile",
              url: "https://helpx.adobe.com/lightroom-cc/using/save-and-export-photos-android.html",
              kind: "Docs",
            },
            { title: "Google Photos Help: Edit your photos", url: "https://support.google.com/photos/answer/6128850", kind: "Docs" },
          ],
        },
        {
          id: "mp-honest",
          title: "Honest editing and AI tools",
          summary:
            "What you may fix and what you must not change, and how to handle AI edits. A product photo that misleads buyers leads to returns and bad reviews for your client.",
          duration: "2 hours",
          level: "core",
          concepts: [
            "Correcting versus changing a product",
            "True colour for clothes and food",
            "AI object removal and generated parts",
            "Telling clients and viewers about AI edits",
            "Platform labels for AI content",
          ],
          checks: [
            "Explain to a client why a dress must keep its real colour",
            "Decide which edits in a set need to be disclosed and write the note",
            "Remove a dust spot but leave a real scratch that a buyer should know about",
          ],
          resources: [
            {
              title: "Meta: Labelling AI-generated images on Facebook, Instagram and Threads",
              url: "https://about.fb.com/news/2024/02/labeling-ai-generated-images-on-facebook-instagram-and-threads/",
              kind: "Article",
            },
            { title: "Content Credentials", url: "https://contentcredentials.org/", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Menu photos for a small café",
        brief:
          "A neighbourhood café wants new photos for its Facebook page and a printed menu. Shoot six dishes or drinks (home-cooked food is fine for practice), then edit them on your phone so they match and look true to life. Use a made-up café name.",
        deliverables: [
          "Six edited photos in a matching style, exported square for social media",
          "The same six photos at full size for printing",
          "One saved preset or a written list of your edit settings",
          "Before and after pairs for two photos with a short note on what you changed",
        ],
        duration: "1 week",
      },
    },
    {
      id: "mp-deliver",
      title: "Rights and delivery",
      summary: "Work legally with people and places, deliver files clients can use and try stock sites.",
      topics: [
        {
          id: "mp-consent",
          title: "Model and property consent",
          summary:
            "When you need a signed release from a person or an owner, and how to respect people who say no. Without consent a client cannot safely use a photo in an advert, and stock sites will reject it.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Identifiable people",
            "Model releases and guardians for children",
            "Property releases and logos",
            "Commercial and editorial use",
            "Storing signed forms safely",
          ],
          checks: [
            "Say whether a given photo needs a model release, a property release or neither",
            "Explain a release form to a person in plain Bangla before they sign",
            "Keep releases and photo files linked so you can find them later",
          ],
          resources: [
            {
              title: "Shutterstock: Requirements for model releases",
              url: "https://submit.shutterstock.com/help/en/articles/12135904-what-are-the-requirements-for-model-releases",
              kind: "Docs",
            },
            {
              title: "Adobe Stock: Model releases",
              url: "https://helpx.adobe.com/stock/contributor/content-policies-guidelines/model-property-releases/model-release-overview.html",
              kind: "Docs",
            },
            {
              title: "Adobe Stock: Property releases",
              url: "https://helpx.adobe.com/stock/contributor/content-policies-guidelines/model-property-releases/property-release-overview.html",
              kind: "Docs",
            },
          ],
        },
        {
          id: "mp-delivery",
          title: "Delivering files to clients",
          summary:
            "Choosing the best shots, naming files, sizing them for each use and sharing a clean folder. A tidy, on-time delivery is what makes a client book you again.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Culling to the best shots",
            "File names and folders",
            "Web size and print size",
            "Sharing links and access",
            "Backups and how long you keep files",
          ],
          checks: [
            "Cut 200 event photos down to the best 40 and explain your choices",
            "Share a folder link that the client can open but strangers cannot",
            "Keep two copies of every delivered shoot in different places",
          ],
          resources: [
            {
              title: "Google Drive Help: Share and manage access to files and folders",
              url: "https://support.google.com/drive/answer/2494822",
              kind: "Docs",
            },
            { title: "Snapseed Help: Save, share, export", url: "https://support.google.com/snapseed/answer/6155519", kind: "Docs" },
          ],
        },
        {
          id: "mp-stock",
          title: "Selling on stock sites",
          summary:
            "How stock sites review photos, what they reject and how to title and keyword your work. Stock is slow and uncertain income, but it teaches the technical standard buyers expect.",
          duration: "4 hours",
          level: "optional",
          concepts: [
            "Contributor accounts and terms",
            "Technical quality checks",
            "Titles and keywords",
            "Releases for people and property",
            "Common rejection reasons",
          ],
          checks: [
            "Read a stock site's contributor rules and list what your photos must meet",
            "Write an accurate title and keywords for five photos",
            "Check a photo at full size for noise, blur and logos before you upload",
          ],
          resources: [
            {
              title: "Shutterstock: How do I submit content?",
              url: "https://submit.shutterstock.com/help/en/articles/12136175-how-do-i-submit-content-to-shutterstock",
              kind: "Docs",
            },
            { title: "10 Minute School: Skills courses", url: "https://10minuteschool.com/skills/", kind: "Course", bangla: true },
          ],
        },
      ],
      project: {
        title: "Photo coverage for a shop opening",
        brief:
          "A small clothing shop is opening a second branch and wants photos of the day for Facebook and for its records. Plan, shoot and deliver the event as you would for a paying client. If you cannot cover a real event, stage a small one with friends and use a made-up shop name.",
        deliverables: [
          "A shot list agreed before the event",
          "Thirty to forty edited photos in a shared folder with clear file names",
          "Signed consent forms for anyone shown in a featured or promotional photo",
          "Five photos sized and ready to post that day",
          "A short delivery note saying what is in the folder and how long you will keep the files",
        ],
        duration: "1 week",
      },
    },
  ],
};
