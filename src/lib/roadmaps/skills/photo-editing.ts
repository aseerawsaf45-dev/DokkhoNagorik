import type { PublicRoadmap } from "../types";

export const photoEditingRoadmap: PublicRoadmap = {
  slug: "photo-editing",
  kind: "skill",
  group: "Photo and audio",
  interests: ["Photo Editing"],
  title: "Photo editing and retouching",
  bangla: "ফটো এডিটিং ও রিটাচিং",
  audience:
    "For people who want to edit product photos for online shops, retouch portraits and prepare images for websites and social media.",
  summary:
    "Fixing light and colour, cutting out backgrounds, cleaning up product photos, retouching portraits with care and exporting batches for the web, starting with free tools and moving up to Photoshop and Lightroom Classic.",
  prerequisites:
    "A computer is best for detailed work, but you can start with a phone and free web or phone apps. No editing experience is needed.",
  outcomes: [
    "Correct exposure and colour so products look the way they do in real life",
    "Remove and replace backgrounds with clean edges and natural shadows",
    "Retouch portraits so people look like themselves on a good day",
    "Edit and export a batch of photos in one consistent style",
    "Prepare light, sharp images that load fast on websites and shops",
  ],
  tools: [
    "A computer with a mouse, or a phone for starting out",
    "Photopea or GIMP (free)",
    "Snapseed or Lightroom mobile on a phone",
    "Photoshop and Lightroom Classic later, if work needs them",
  ],
  software: [
    {
      name: "Snapseed",
      stage: "start",
      free: true,
      phone: true,
      use: "Quick light, colour and healing fixes on a phone.",
    },
    {
      name: "Photopea",
      stage: "start",
      free: true,
      use: "Layers, masks and selections in a web browser, with no install.",
    },
    {
      name: "GIMP",
      stage: "start",
      free: true,
      use: "A free desktop editor for selections, retouching and colour work.",
    },
    {
      name: "Adobe Lightroom (mobile)",
      stage: "grow",
      free: true,
      phone: true,
      use: "Colour correction and copying one look across many photos.",
    },
    {
      name: "Squoosh",
      stage: "grow",
      free: true,
      use: "Compare formats and compress images for the web in a browser.",
    },
    {
      name: "Adobe Photoshop",
      stage: "pro",
      use: "Detailed selections, retouching, batch actions and compositing.",
    },
    {
      name: "Adobe Lightroom Classic",
      stage: "pro",
      use: "Organising, colour-correcting and exporting large shoots.",
    },
  ],
  sections: [
    {
      id: "pe-start",
      title: "Editing foundations",
      summary: "Understand image files, light and colour before you touch a retouching tool.",
      topics: [
        {
          id: "pe-files",
          title: "Pixels, files and safe editing",
          summary:
            "Resolution, file formats, RAW and JPEG, and working without damaging the original. Clients often send one precious photo, so you must never lose or overwrite it.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Pixels and resolution",
            "JPEG, PNG, WebP and RAW",
            "Layers",
            "Non-destructive editing",
            "Keeping the original file",
          ],
          checks: [
            "Explain why an image looks fine on a phone but blurry when printed",
            "Choose JPEG or PNG for a given job and say why",
            "Edit on a copy or a new layer so the original stays untouched",
          ],
          resources: [
            { title: "Photopea Learn: Introduction", url: "https://www.photopea.com/learn/", kind: "Docs" },
            { title: "GIMP documentation", url: "https://docs.gimp.org/en/", kind: "Docs" },
            {
              title: "MDN: Image file type and format guide",
              url: "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types",
              kind: "Docs",
            },
          ],
        },
        {
          id: "pe-tone",
          title: "Light: exposure, levels and curves",
          summary:
            "Reading a histogram and using levels and curves to fix dark, flat or washed-out photos. Most photos clients send are badly lit, and this is the first fix almost every job needs.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Histogram",
            "Black point and white point",
            "Levels",
            "Curves and contrast",
            "Clipped highlights",
          ],
          checks: [
            "Read a histogram and say if a photo is too dark, too bright or flat",
            "Fix a dull product photo with levels so whites are clean but not blown out",
            "Add contrast with a curve without losing detail in shadows",
          ],
          resources: [
            { title: "Cambridge in Colour: Using levels", url: "https://www.cambridgeincolour.com/tutorials/levels.htm", kind: "Article" },
            { title: "Cambridge in Colour: Camera histograms", url: "https://www.cambridgeincolour.com/tutorials/histograms1.htm", kind: "Article" },
            { title: "GIMP Help: Curves", url: "https://docs.gimp.org/en/gimp-tool-curves.html", kind: "Docs" },
          ],
        },
        {
          id: "pe-colour",
          title: "Colour correction",
          summary:
            "White balance, colour casts, matching colours to the real product and colour spaces for screens. A customer who gets a different colour from the one in the photo will ask for a refund.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "White balance and colour casts",
            "Hue, saturation and luminance",
            "Matching the real product",
            "sRGB for screens",
            "Correction versus a creative look",
          ],
          checks: [
            "Remove a yellow or green cast so white areas look neutral",
            "Match a garment's colour in the photo to the real garment beside your screen",
            "Export in sRGB and explain why colours can shift without it",
          ],
          resources: [
            { title: "Cambridge in Colour: White balance", url: "https://www.cambridgeincolour.com/tutorials/white-balance.htm", kind: "Article" },
            {
              title: "Cambridge in Colour: sRGB versus Adobe RGB",
              url: "https://www.cambridgeincolour.com/tutorials/sRGB-AdobeRGB1998.htm",
              kind: "Article",
            },
            { title: "Photopea Learn: Adjustments and filters", url: "https://www.photopea.com/learn/adjustments-filters", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Rescue five dull photos",
        brief: "Take five of your own photos that are too dark, too bright or the wrong colour, and correct them without losing the originals.",
        deliverables: ["Five before and after pairs", "Editable files with separate layers", "List of the changes for each photo"],
        duration: "1 week",
      },
    },
    {
      id: "pe-shop",
      title: "Product photos for online shops",
      summary: "Cut out, clean and present products so a shop's listings look professional and honest.",
      topics: [
        {
          id: "pe-select",
          title: "Selections and masks",
          summary:
            "Making accurate selections and using masks to hide and show parts of an image. Almost every background change and local fix depends on a clean selection.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Selection tools",
            "Refining hair and soft edges",
            "Layer masks",
            "Feathering",
            "Checking edges at full zoom",
          ],
          checks: [
            "Select a product with straight and curved edges with no halo",
            "Use a mask instead of deleting pixels so you can fix mistakes later",
            "Refine a selection around hair or fur so it looks natural",
          ],
          resources: [
            { title: "Photopea Learn: Selections", url: "https://www.photopea.com/learn/selections", kind: "Docs" },
            { title: "Photopea Learn: Masks", url: "https://www.photopea.com/learn/masks", kind: "Docs" },
            { title: "GIMP tutorial: Layer masks", url: "https://www.gimp.org/tutorials/Layer_Masks/", kind: "Article" },
          ],
        },
        {
          id: "pe-background",
          title: "Background removal and replacement",
          summary:
            "Removing a messy background, placing the product on white or a simple colour and adding a believable shadow. Many marketplaces and shop themes look best with plain, consistent backgrounds.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Automatic removal and when it fails",
            "Clean white backgrounds",
            "Natural shadows and reflections",
            "Consistent framing and margins",
            "Transparent PNG files",
          ],
          checks: [
            "Remove a background and fix the edges the automatic tool got wrong",
            "Place five products on white with the same size and margin",
            "Add a soft shadow so a product does not look like it is floating",
          ],
          resources: [
            {
              title: "Adobe Help: Remove image backgrounds in Photoshop",
              url: "https://helpx.adobe.com/photoshop/desktop/repair-retouch/remove-objects-fill-space/remove-background-in-your-images.html",
              kind: "Docs",
            },
            { title: "Photopea Learn: Refine edge", url: "https://www.photopea.com/learn/refine-edge", kind: "Docs" },
          ],
        },
        {
          id: "pe-cleanup",
          title: "Product clean-up, done honestly",
          summary:
            "Removing dust, lint, fingerprints and stray threads, straightening and cropping. Buyers trust clean photos, but hiding a real fault or changing the product breaks that trust.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Healing and clone tools",
            "Dust and lint removal",
            "Straightening and perspective",
            "Consistent crop ratio",
            "What you must not remove",
          ],
          checks: [
            "Clean a dark garment of lint without making the fabric look plastic",
            "Straighten a box or bottle that was shot at an angle",
            "Explain to a client which marks you removed and which are real product details",
          ],
          resources: [
            { title: "GIMP Help: Clone tool", url: "https://docs.gimp.org/en/gimp-tool-clone.html", kind: "Docs" },
            { title: "GIMP Help: Heal tool", url: "https://docs.gimp.org/en/gimp-tool-heal.html", kind: "Docs" },
            { title: "Shopify: Ecommerce photography guide", url: "https://www.shopify.com/blog/product-photography", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Clean listings for a clothing page",
        brief:
          "A small boutique sells kameez and shirts through Facebook and an online marketplace. The owner shot her stock on a bed under a tube light. Turn her photos into clean, matching listings. Shoot your own practice clothes if you have no client, and use a made-up shop name.",
        deliverables: [
          "Ten product images on a plain background with the same size, margin and shadow",
          "Colour checked against the real items, with one before and after pair",
          "Transparent PNG versions of three items",
          "A short note listing what you cleaned and confirming no product faults were hidden",
        ],
        duration: "1 week",
      },
    },
    {
      id: "pe-portrait",
      title: "Portrait retouching, done ethically",
      summary: "Retouch people with skill and restraint, and be open about edits.",
      topics: [
        {
          id: "pe-retouch",
          title: "Natural portrait retouching",
          summary:
            "Removing temporary marks, evening out light and keeping real skin texture. Studios and families want people to look fresh and real, not like plastic or like someone else.",
          duration: "6 hours",
          level: "recommended",
          concepts: [
            "Temporary marks versus permanent features",
            "Spot healing and healing",
            "Keeping skin texture",
            "Dodging and burning lightly",
            "Eyes, teeth and flyaway hair",
          ],
          checks: [
            "Remove a pimple and stray hairs while keeping pores visible at full zoom",
            "Even out a shadow on a face without changing its shape",
            "Leave moles, scars and skin tone as they are unless the person asks otherwise",
          ],
          resources: [
            {
              title: "Adobe Help: Healing Brush in Photoshop",
              url: "https://helpx.adobe.com/photoshop/desktop/repair-retouch/clean-restore-images/healing-brush-tool.html",
              kind: "Docs",
            },
            { title: "Cambridge in Colour: Portrait lighting", url: "https://www.cambridgeincolour.com/tutorials/portrait-lighting.htm", kind: "Article" },
          ],
        },
        {
          id: "pe-ethics",
          title: "Consent, honesty and skin tone",
          summary:
            "Asking before you reshape bodies or lighten skin, keeping client photos private and being open about heavy edits. Careless retouching can hurt the person in the photo and the client's reputation.",
          duration: "2 hours",
          level: "core",
          concepts: [
            "Consent from the person pictured",
            "No skin lightening by default",
            "Body reshaping limits",
            "Private handling of personal photos",
            "Telling viewers about heavy or AI edits",
          ],
          checks: [
            "Agree in writing with a client which edits are allowed before you start",
            "Explain why you will not lighten skin unless the person asks for it",
            "Delete or return private photos when a job ends, as agreed",
          ],
          resources: [
            { title: "Content Authenticity Initiative", url: "https://contentauthenticity.org/", kind: "Article" },
            {
              title: "Meta: Labelling AI-generated images on Facebook, Instagram and Threads",
              url: "https://about.fb.com/news/2024/02/labeling-ai-generated-images-on-facebook-instagram-and-threads/",
              kind: "Article",
            },
          ],
        },
        {
          id: "pe-ai",
          title: "AI fill and generative tools",
          summary:
            "Using AI tools to extend backgrounds or remove objects, and knowing where they go wrong. They save time, but they can invent details that are not real, so you must check and disclose them.",
          duration: "3 hours",
          level: "optional",
          concepts: [
            "Generative fill and expand",
            "Object removal",
            "Checking for invented details",
            "Content credentials",
            "Disclosure to clients and viewers",
          ],
          checks: [
            "Extend a background so a photo fits a wide banner, then check every edge",
            "Spot extra fingers, warped text or fake textures in an AI edit",
            "Write a one-line note telling a client which parts were generated",
          ],
          resources: [
            { title: "Content Credentials", url: "https://contentcredentials.org/", kind: "Article" },
            { title: "Photopea Learn: Brush tools", url: "https://www.photopea.com/learn/brush-tools", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Graduation portraits for a small studio",
        brief:
          "A small photo studio near a university needs graduation portraits retouched before printing. Retouch a set of portraits of friends or family who agree to it, following the studio's rule: fresh and natural, no reshaping, no skin lightening. Use a made-up studio name.",
        deliverables: [
          "Six retouched portraits with the originals kept unchanged",
          "Before and after pairs for two portraits at full zoom",
          "A signed or messaged consent note from each person pictured",
          "A one-page retouching guide the studio can give its customers",
        ],
        duration: "1 week",
      },
    },
    {
      id: "pe-deliver",
      title: "Speed and delivery",
      summary: "Edit many photos quickly and deliver files that are the right size for each use.",
      topics: [
        {
          id: "pe-batch",
          title: "Presets, actions and batch editing",
          summary:
            "Saving your edits as presets or actions and running them on whole folders. Shops send dozens of photos at a time, and batch work is how you meet deadlines without rushing quality.",
          duration: "5 hours",
          level: "recommended",
          concepts: [
            "Presets and synced settings",
            "Recorded actions",
            "Batch processing a folder",
            "Checking every image after a batch",
          ],
          checks: [
            "Record an action that resizes, sharpens and saves a photo, and run it on a folder",
            "Apply one preset to thirty photos and fix the few that need extra work",
            "Explain why you still look at every image after a batch",
          ],
          resources: [
            {
              title: "Adobe Help: Batch-process files in Photoshop",
              url: "https://helpx.adobe.com/photoshop/desktop/automate-tasks/process-a-batch-of-files/batch-process-files.html",
              kind: "Docs",
            },
            { title: "Photopea Learn: Automate", url: "https://www.photopea.com/learn/automate", kind: "Docs" },
            { title: "GIMP tutorial: Automate editing", url: "https://www.gimp.org/tutorials/Automate_Editing_in_GIMP/", kind: "Article" },
          ],
        },
        {
          id: "pe-web",
          title: "Exporting for web and social media",
          summary:
            "Picking size, format and compression so images look sharp but load fast. Heavy images slow down shop pages and use up customers' mobile data.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Pixel dimensions for each use",
            "JPEG quality and WebP",
            "File size targets",
            "sRGB on export",
            "Clear file names",
          ],
          checks: [
            "Export one photo for a website, a Facebook post and print, each at the right size",
            "Cut a large file down to a small one with no visible loss",
            "Name exported files so a client can find any product quickly",
          ],
          resources: [
            { title: "web.dev: Learn images", url: "https://web.dev/learn/images/", kind: "Course" },
            { title: "Squoosh (free image compressor)", url: "https://squoosh.app/", kind: "Practice" },
            {
              title: "Adobe Help: Export photos from Lightroom Classic",
              url: "https://helpx.adobe.com/lightroom-classic/desktop/export-photos/exporting-photos-basic-workflow.html",
              kind: "Docs",
            },
          ],
        },
        {
          id: "pe-client",
          title: "Briefs, revisions and client files",
          summary:
            "Agreeing what the client wants, handling revisions and keeping their files safe and private. Clear rules up front stop endless changes and protect the people in the photos.",
          duration: "3 hours",
          level: "recommended",
          concepts: [
            "A written brief with examples",
            "Number of revision rounds",
            "Sample edit before the full batch",
            "Folder structure and backups",
            "Client data and privacy",
          ],
          checks: [
            "Write a brief that covers style, sizes, deadline and number of revisions",
            "Send one sample edit for approval before editing the whole batch",
            "Keep client photos in a private folder and remove access when the job ends",
          ],
          resources: [
            {
              title: "Google Drive Help: Share and manage access to files and folders",
              url: "https://support.google.com/drive/answer/2494822",
              kind: "Docs",
            },
            { title: "Muktopaath (government e-learning, Bangla)", url: "https://muktopaath.gov.bd/", kind: "Course", bangla: true },
          ],
        },
      ],
      project: {
        title: "A week of listings for a home décor seller",
        brief:
          "A home décor seller adds about forty new items to her online shop each month and wants a repeatable editing service. Build a workflow that handles a full batch quickly and consistently. Use your own photos of household items and a made-up shop name.",
        deliverables: [
          "A written brief and one approved sample edit",
          "Forty edited images exported for the website, each under an agreed file size",
          "Square versions of ten images for social media",
          "Your saved preset or action file and a short guide to rerun it",
          "A delivery note with file naming rules and how long you keep the originals",
        ],
        duration: "2 weeks",
      },
    },
  ],
};
