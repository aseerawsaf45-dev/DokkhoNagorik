import type { PublicRoadmap } from "../types";

export const graphicDesignRoadmap: PublicRoadmap = {
  slug: "graphic-design",
  kind: "skill",
  group: "Design",
  interests: ["Graphic Design"],
  title: "Graphic design",
  bangla: "গ্রাফিক ডিজাইন",
  audience:
    "For people who want to make posts, flyers, logos and brand kits that small businesses will pay for.",
  summary:
    "The basics of layout, colour and type, then the free tools to make social posts, print files and simple logos, ending with a small brand kit for a local business.",
  prerequisites:
    "Comfort using a computer or laptop and a mouse; no drawing skill or design training is needed.",
  outcomes: [
    "Lay out a post or flyer with a clear order of importance that reads well on a phone",
    "Choose colours and fonts, including Bangla fonts, that work together and stay readable",
    "Edit photos in GIMP and draw simple logos as vectors in Inkscape",
    "Export the right file type and size for Facebook, print and the web",
    "Take a client brief, handle feedback and deliver a tidy set of files",
  ],
  tools: ["Canva (free plan)", "GIMP", "Inkscape", "Google Fonts", "WebAIM Contrast Checker"],
  software: [
    { name: "Canva", stage: "start", free: true, phone: true, use: "Social posts, flyers and quick layouts" },
    { name: "GIMP", stage: "start", free: true, use: "Photo editing on a computer" },
    { name: "Inkscape", stage: "start", free: true, use: "Logos and vector shapes" },
    { name: "Figma", stage: "grow", free: true, use: "Layouts, brand kits and design systems" },
    { name: "Adobe Photoshop", stage: "pro", use: "Photo editing and composites" },
    { name: "Adobe Illustrator", stage: "pro", use: "Logos, icons and print-ready vector art" },
    { name: "Adobe InDesign", stage: "pro", use: "Brochures, menus and multi-page print" },
  ],
  sections: [
    {
      id: "gd-start",
      title: "Design basics",
      summary:
        "The rules that make a design look clear and professional, whatever tool you use.",
      topics: [
        {
          id: "gd-principles",
          title: "Layout and visual hierarchy",
          summary:
            "Alignment, spacing, contrast and size decide what people see first. Clients pay for designs that get the message across in a second, not for decoration.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Visual hierarchy",
            "Alignment and grids",
            "White space",
            "Contrast and size",
            "Proximity and grouping",
          ],
          checks: [
            "Look at any poster and say what you notice first, second and third, and why",
            "Fix a cluttered flyer by aligning everything to a grid and removing extra elements",
            "Explain why a design needs empty space around the main message",
          ],
          resources: [
            {
              title: "GCFGlobal LearnFree: Beginning graphic design",
              url: "https://www.learnfree.org/series/beginning-graphic-design",
              kind: "Course",
            },
            { title: "Canva Design School", url: "https://www.canva.com/design-school/", kind: "Course" },
          ],
        },
        {
          id: "gd-color",
          title: "Colour",
          summary:
            "How colours relate on the colour wheel, how to build a small palette and how to keep text readable. A good palette makes a brand look consistent across every post.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Colour wheel and harmonies",
            "Primary, accent and neutral colours",
            "Hex codes",
            "Text contrast",
            "Colour meaning differs by culture",
          ],
          checks: [
            "Build a palette of one main colour, one accent and two neutrals and write down the hex codes",
            "Check text and background colours in a contrast checker and fix any that fail",
            "Explain why you chose each colour for a given business",
          ],
          resources: [
            { title: "Canva: Colour wheel and colour theory", url: "https://www.canva.com/colors/color-wheel/", kind: "Article" },
            { title: "WebAIM: Contrast checker", url: "https://webaim.org/resources/contrastchecker/", kind: "Practice" },
          ],
        },
        {
          id: "gd-type",
          title: "Typography, including Bangla fonts",
          summary:
            "Picking and pairing fonts, setting sizes and line spacing, and making Bangla and English text sit well together. Bad type is the most common sign of amateur work.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Serif, sans serif and display fonts",
            "Font pairing",
            "Size, weight and line height",
            "Bangla script fonts and conjuncts",
            "Font licences",
          ],
          checks: [
            "Pair one heading font and one body font and explain why they work together",
            "Set a Bangla headline and English subline so neither looks broken or crowded",
            "Check that a font's licence allows commercial use before using it for a client",
          ],
          resources: [
            { title: "Google Fonts Knowledge: Introducing type", url: "https://fonts.google.com/knowledge/introducing_type", kind: "Article" },
            { title: "Google Fonts Knowledge: Choosing type", url: "https://fonts.google.com/knowledge/choosing_type", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Redesign a shop notice",
        brief: "Find a crowded printed notice near you and redesign it with clear order, two fonts and three colours.",
        deliverables: ["Photo of the original without personal details", "Your redesign in Bangla", "Short note on what people see first, second and third"],
        duration: "1 week",
      },
    },
    {
      id: "gd-make",
      title: "Tools and files",
      summary:
        "Make real designs in free tools and hand over files that print and upload correctly.",
      topics: [
        {
          id: "gd-canva",
          title: "Fast layouts in Canva",
          summary:
            "Templates, brand colours, resizing and teamwork in Canva. Many small businesses already use Canva, so they can edit what you hand over.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Starting from a blank page versus a template",
            "Brand colours and fonts",
            "Resizing for different platforms",
            "Sharing editable links",
          ],
          checks: [
            "Make a Facebook post and resize it into a story without the layout breaking",
            "Change a template enough that it no longer looks like the template",
            "Share an edit link that a client can open and change text in",
          ],
          resources: [
            { title: "GCFGlobal LearnFree: Canva", url: "https://www.learnfree.org/series/canva", kind: "Course" },
            { title: "Canva Help Center", url: "https://www.canva.com/help/", kind: "Docs" },
          ],
        },
        {
          id: "gd-raster",
          title: "Photo editing with GIMP",
          summary:
            "Cropping, fixing light and colour, removing backgrounds and working in layers. Product photos taken on a phone almost always need this before they go in a post.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Layers and masks",
            "Crop, resize and resolution",
            "Levels and curves",
            "Selections and background removal",
            "Non-destructive editing habits",
          ],
          checks: [
            "Take a dim phone photo of a product and make it bright, straight and sharp",
            "Cut a product out from its background and place it on a clean colour",
            "Explain the difference between image size in pixels and print resolution",
          ],
          resources: [
            { title: "GIMP user manual", url: "https://docs.gimp.org/3.0/en/", kind: "Docs" },
            { title: "GIMP community tutorials", url: "https://www.gimp.org/tutorials/", kind: "Article" },
            { title: "GCFGlobal LearnFree: Image editing 101", url: "https://www.learnfree.org/series/image-editing-101", kind: "Course" },
          ],
        },
        {
          id: "gd-vector",
          title: "Vector drawing with Inkscape",
          summary:
            "Shapes, paths, text and the pen tool for logos and icons. Vectors scale to any size, so a logo can go on a business card and a shop banner without blurring.",
          duration: "8 hours",
          level: "recommended",
          concepts: [
            "Vector versus raster",
            "Shapes and boolean operations",
            "Paths and the pen tool",
            "Converting text to paths",
            "SVG files",
          ],
          checks: [
            "Draw a simple logo mark using shapes and boolean operations",
            "Trace a rough pencil sketch into clean paths",
            "Export the same logo as SVG and as a transparent PNG",
          ],
          resources: [
            { title: "Inkscape tutorial: Basic", url: "https://inkscape.org/doc/tutorials/basic/tutorial-basic.html", kind: "Docs" },
            { title: "Inkscape Beginners' Guide", url: "https://inkscape-manuals.readthedocs.io/en/latest/", kind: "Book" },
          ],
        },
        {
          id: "gd-files",
          title: "File formats and export",
          summary:
            "PNG, JPG, SVG and PDF, sizes for social platforms, and print basics like bleed and CMYK. Wrong files cost clients money at the print shop and look blurry online.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "PNG, JPG, SVG and PDF",
            "Pixel sizes for social posts",
            "Print resolution and bleed",
            "RGB versus CMYK",
            "Naming and organising files",
          ],
          checks: [
            "Pick the right format for a logo, a photo post and a printed flyer",
            "Export a print-ready PDF with bleed for an A5 flyer",
            "Hand over a folder with clearly named final files",
          ],
          resources: [
            { title: "GIMP user manual", url: "https://docs.gimp.org/3.0/en/", kind: "Docs" },
            { title: "Canva Help Center", url: "https://www.canva.com/help/", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "One poster, three tools",
        brief: "Make a small event poster: edit the photo in GIMP, draw one icon in Inkscape and lay it out in Canva or Inkscape.",
        deliverables: ["Poster for print and for Facebook", "Vector icon file", "Note on which tool suited each step"],
        duration: "1 week",
      },
    },
    {
      id: "gd-client",
      title: "Working for clients",
      summary:
        "Turn design skill into paid work: brand kits, post series, legal images and calm handling of feedback.",
      topics: [
        {
          id: "gd-brand",
          title: "Logos and brand kits",
          summary:
            "A logo, a palette, fonts and a few rules for using them. A simple brand kit keeps a small business looking the same on its sign, page and packaging.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Logo types: wordmark, symbol, combination",
            "Logo variations for light and dark backgrounds",
            "Brand colours and fonts",
            "A one-page brand guide",
          ],
          checks: [
            "Make a logo that still reads at the size of a profile picture",
            "Produce light, dark and single-colour versions of one logo",
            "Write a one-page guide that a client could follow without you",
          ],
          resources: [
            {
              title: "GCFGlobal LearnFree: Beginning graphic design",
              url: "https://www.learnfree.org/series/beginning-graphic-design",
              kind: "Course",
            },
          ],
        },
        {
          id: "gd-social",
          title: "Social media post series",
          summary:
            "Templates that keep a page consistent, text that works on a small screen, and planning posts in batches. Many small clients want a monthly set of posts rather than one-off designs.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Reusable post templates",
            "Text size for phone screens",
            "Carousels and stories",
            "Batching a month of posts",
          ],
          checks: [
            "Design three post templates that clearly belong to the same brand",
            "Read every post on a phone at arm's length and fix any text that is too small",
            "Produce eight posts in one sitting from a list of offers",
          ],
          resources: [
            { title: "GCFGlobal LearnFree: Canva", url: "https://www.learnfree.org/series/canva", kind: "Course" },
            { title: "Canva Design School", url: "https://www.canva.com/design-school/", kind: "Course" },
          ],
        },
        {
          id: "gd-licenses",
          title: "Images, fonts and licences",
          summary:
            "Where you may legally get photos, icons and fonts, and how to give credit. Using a copied image can get a client's page reported or their post removed.",
          duration: "2 hours",
          level: "core",
          concepts: [
            "Copyright basics",
            "Creative Commons licences",
            "Attribution",
            "Commercial use",
          ],
          checks: [
            "Find a free photo and confirm its licence allows commercial use",
            "Write a correct credit line for a Creative Commons image",
            "Tell a client why you will not use a picture copied from another page",
          ],
          resources: [
            { title: "Creative Commons: About CC licences", url: "https://creativecommons.org/cc-licenses/", kind: "Docs" },
            {
              title: "Creative Commons: Recommended practices for attribution",
              url: "https://wiki.creativecommons.org/Recommended_practices_for_attribution",
              kind: "Article",
            },
          ],
        },
        {
          id: "gd-feedback",
          title: "Briefs, feedback and revisions",
          summary:
            "Asking the right questions before you start, showing options and agreeing how many changes are included. This keeps projects on time and clients happy.",
          duration: "3 hours",
          level: "recommended",
          concepts: [
            "Writing a short design brief",
            "Presenting two or three options",
            "Turning vague feedback into specific changes",
            "Agreeing a number of revision rounds",
          ],
          checks: [
            "Write a brief from a short chat with a client and get them to confirm it",
            "Turn a comment like \"make it pop\" into two concrete changes",
            "State the number of revisions in your offer before work starts",
          ],
          resources: [
            {
              title: "GCFGlobal LearnFree: Business communication",
              url: "https://www.learnfree.org/series/business-communication",
              kind: "Course",
            },
          ],
        },
      ],
      project: {
        title: "Brand kit for a neighbourhood tea stall turned café",
        brief:
          "A tea stall owner is opening a small sit-down café and wants to look professional on Facebook and on a shop sign. Design a simple brand kit and a first set of posts in Bangla and English. Use a made-up café name, and only images you made or that are licensed for commercial use.",
        deliverables: [
          "A logo in full-colour, single-colour and light-on-dark versions (SVG and PNG)",
          "A one-page brand guide with colours, hex codes, fonts and logo rules",
          "Six Facebook posts and one story built from shared templates",
          "A print-ready A5 menu flyer as a PDF with bleed",
          "A short note listing every image and font used and its licence",
        ],
        duration: "2 weeks",
      },
    },
  ],
};
