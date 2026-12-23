import type { PublicRoadmap } from "../types";

export const autocadDraftingRoadmap: PublicRoadmap = {
  slug: "autocad-drafting",
  kind: "skill",
  group: "Engineering drawing",
  interests: ["Engineering Drawing (CAD)"],
  title: "AutoCAD and technical drawing",
  bangla: "অটোক্যাড ও টেকনিক্যাল ড্রয়িং",
  audience:
    "For students and school leavers who want to draft building plans and simple machine parts for builders, workshops, architects and engineering firms.",
  summary:
    "Reading plans, following drawing standards, drafting accurately with layers, dimensions and blocks, and printing to scale, using free CAD tools or AutoCAD, with a first look at 3D and BIM.",
  prerequisites:
    "A computer with a mouse is needed; a phone is not enough for drafting. School-level geometry and comfort with millimetres and metres will help.",
  outcomes: [
    "Read a floor plan, section and elevation and explain what each line means",
    "Draft an accurate floor plan and a simple machine part to standard conventions",
    "Organise drawings with layers, blocks and clear dimensions",
    "Set up layouts and print or export a PDF at the correct scale",
    "Hand over clean DWG or DXF files that others can open and use",
  ],
  tools: [
    "A computer with a three-button mouse",
    "LibreCAD or FreeCAD (free), or AutoCAD",
    "A scale ruler, pencil and graph paper for sketching",
    "A measuring tape for practice surveys",
  ],
  software: [
    {
      name: "LibreCAD",
      stage: "start",
      free: true,
      use: "Free 2D drafting that reads and writes DXF files.",
    },
    {
      name: "Autodesk Viewer",
      stage: "start",
      free: true,
      use: "Open, view and measure DWG files in a web browser.",
    },
    {
      name: "FreeCAD",
      stage: "grow",
      free: true,
      use: "Free parametric 3D parts, 2D drawing sheets and an intro to BIM.",
    },
    {
      name: "AutoCAD",
      stage: "grow",
      use: "The industry-standard 2D drafting tool. Eligible students and teachers can get a free education licence, for learning only.",
    },
    {
      name: "SketchUp",
      stage: "grow",
      free: true,
      use: "Quick 3D models of rooms and buildings. The free version runs in a web browser.",
    },
    {
      name: "Autodesk Revit",
      stage: "pro",
      use: "BIM software where plans, sections and schedules come from one building model.",
    },
  ],
  sections: [
    {
      id: "cad-start",
      title: "Reading drawings and standards",
      summary: "Learn how technical drawings communicate before you draw your first line in CAD.",
      topics: [
        {
          id: "cad-read",
          title: "Reading building plans",
          summary:
            "Plans, sections, elevations, symbols and scales. Builders, clients and engineers all work from drawings, so reading them correctly comes before drafting them.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Plan, section and elevation",
            "Walls, doors, windows and stairs",
            "Grid lines and levels",
            "Drawing scales such as 1:50 and 1:100",
            "Title blocks and revision notes",
          ],
          checks: [
            "Find the size of a room on a printed plan using its scale",
            "Explain what a section line on a plan shows",
            "Match a window on a plan to the same window on an elevation",
          ],
          resources: [
            { title: "NPTEL: Engineering Drawing (free course)", url: "https://nptel.ac.in/courses/112103019", kind: "Course" },
            { title: "LibreCAD manual: Common drawing scales", url: "https://docs.librecad.org/en/latest/appx/scales.html", kind: "Docs" },
          ],
        },
        {
          id: "cad-standards",
          title: "Drawing standards and projection",
          summary:
            "Line types, line weights, units, lettering and orthographic views. Standards let anyone read your drawing the same way, which prevents costly mistakes on site or in the workshop.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Orthographic projection: first and third angle",
            "Line types: visible, hidden and centre",
            "Line weights",
            "Units and precision",
            "Lettering and notes",
          ],
          checks: [
            "Sketch front, top and side views of a simple block by hand",
            "Say which line type to use for a hidden edge and a centre line",
            "Tell whether a drawing uses first or third angle projection from its symbol",
          ],
          resources: [
            { title: "NPTEL: Engineering Drawing (free course)", url: "https://nptel.ac.in/courses/112103019", kind: "Course" },
            { title: "LibreCAD manual: Fundamentals", url: "https://docs.librecad.org/en/latest/ref/fundamentals.html", kind: "Docs" },
          ],
        },
        {
          id: "cad-setup",
          title: "The CAD screen, units and precision",
          summary:
            "Setting units, using coordinates, snaps and the command line, and moving around a drawing. Accurate input from the start means your plan works on site, not just on screen.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Drawing units",
            "Absolute and relative coordinates",
            "Object snaps",
            "Command line and shortcuts",
            "Zoom and pan",
          ],
          checks: [
            "Set up a new drawing in millimetres with sensible limits",
            "Draw a rectangle of exact size by typing coordinates",
            "Snap to endpoints, midpoints and centres without guessing",
          ],
          resources: [
            { title: "LibreCAD manual: Setting up a drawing", url: "https://docs.librecad.org/en/latest/guides/dwg-setup.html", kind: "Docs" },
            { title: "LibreCAD manual: Snapping", url: "https://docs.librecad.org/en/latest/ref/snaps.html", kind: "Docs" },
            { title: "AutoCAD Quick Start Guide (Autodesk)", url: "https://www.autodesk.com/learn/ondemand/curated/autocad-quick-start-guide", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "Measure and sketch a room",
        brief: "Measure one room at home and draw its plan by hand to a clear scale, with correct symbols.",
        deliverables: ["Scaled hand drawing", "Sizes of walls, doors and windows", "List of symbols you used"],
        duration: "1 week",
      },
    },
    {
      id: "cad-2d",
      title: "2D drafting",
      summary: "Draw, organise and annotate a full floor plan.",
      topics: [
        {
          id: "cad-draw",
          title: "Drawing and editing commands",
          summary:
            "Lines, circles, arcs, offset, trim, extend, fillet, mirror and array. These few commands make up most daily drafting, and speed with them is what employers notice first.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Line, polyline, circle and arc",
            "Offset, trim and extend",
            "Fillet and chamfer",
            "Move, copy, rotate and mirror",
            "Arrays",
          ],
          checks: [
            "Draw walls of a given thickness with offset and clean the corners with trim",
            "Use mirror and array to repeat parts instead of drawing them again",
            "Redraw a simple printed plan in CAD to within a millimetre",
          ],
          resources: [
            { title: "LibreCAD manual: Creating and editing entities", url: "https://docs.librecad.org/en/latest/guides/dwg-edit.html", kind: "Docs" },
            { title: "AutoCAD Help", url: "https://help.autodesk.com/view/ACD/2026/ENU/", kind: "Docs" },
          ],
        },
        {
          id: "cad-layers",
          title: "Layers and object properties",
          summary:
            "Putting walls, doors, furniture, dimensions and text on separate layers with set colours and line types. Clean layers let you and others change, hide or print parts of a drawing quickly.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Layer naming",
            "Colour, line type and line weight by layer",
            "Freezing and locking layers",
            "Moving objects between layers",
          ],
          checks: [
            "Set up a layer list for a floor plan and use it from the start",
            "Hide furniture and dimensions to show only the walls",
            "Fix a drawing where everything was drawn on one layer",
          ],
          resources: [
            { title: "LibreCAD manual: Fundamentals", url: "https://docs.librecad.org/en/latest/ref/fundamentals.html", kind: "Docs" },
            { title: "AutoCAD Help", url: "https://help.autodesk.com/view/ACD/2026/ENU/", kind: "Docs" },
          ],
        },
        {
          id: "cad-annotate",
          title: "Dimensions, text and hatching",
          summary:
            "Adding dimensions, notes and hatch patterns that are clear at print size. A builder works from your dimensions, so a missing or wrong one can cost real money.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Linear, aligned, radius and angle dimensions",
            "Dimension styles",
            "Text styles and sizes",
            "Hatch patterns for materials",
            "Avoiding repeated or missing dimensions",
          ],
          checks: [
            "Dimension a room so every wall length and opening can be found",
            "Set a dimension style that reads well when printed at 1:100",
            "Hatch a wall section and explain what the pattern means",
          ],
          resources: [
            { title: "LibreCAD manual: Annotating a drawing", url: "https://docs.librecad.org/en/latest/guides/annotate.html", kind: "Docs" },
            { title: "AutoCAD Help", url: "https://help.autodesk.com/view/ACD/2026/ENU/", kind: "Docs" },
          ],
        },
        {
          id: "cad-blocks",
          title: "Blocks and symbol libraries",
          summary:
            "Turning doors, windows, fixtures and symbols into reusable blocks. Blocks keep drawings consistent and let you change every copy of a symbol at once.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Creating and inserting blocks",
            "Base points",
            "Editing a block everywhere",
            "A personal symbol library",
          ],
          checks: [
            "Make a door block that inserts at the right point and rotation",
            "Update one block and see every copy in the plan change",
            "Build a small library of doors, windows and bathroom fittings",
          ],
          resources: [
            { title: "LibreCAD manual: Blocks", url: "https://docs.librecad.org/en/latest/guides/blocks.html", kind: "Docs" },
            { title: "AutoCAD Help", url: "https://help.autodesk.com/view/ACD/2026/ENU/", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Floor plan of a two-room flat",
        brief:
          "A small contractor is renovating a rented two-room flat and needs an accurate floor plan to plan the work. Measure a real room or flat with permission (or use your own home), then draft it cleanly. Leave out the address and any owner details.",
        deliverables: [
          "A hand sketch with your site measurements",
          "A CAD floor plan with walls, doors, windows and fixtures on proper layers",
          "Full dimensions and room labels readable at 1:50",
          "A small block library of the symbols you used",
        ],
        duration: "1 week",
      },
    },
    {
      id: "cad-print",
      title: "Sheets, printing and parts",
      summary: "Turn your drawings into print-ready sheets and draft a simple machine part.",
      topics: [
        {
          id: "cad-layouts",
          title: "Layouts, viewports and scale",
          summary:
            "Using model space for drawing and paper space for sheets, with viewports at set scales. This is how one drawing becomes several sheets at 1:50 or 1:100 without redrawing anything.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Model space and paper space",
            "Viewports and viewport scale",
            "Title blocks and sheet sizes such as A3 and A1",
            "Annotation that stays readable at any scale",
          ],
          checks: [
            "Set up an A3 sheet with a title block and a viewport at 1:100",
            "Show the same plan at two scales on one sheet",
            "Lock a viewport so its scale cannot change by accident",
          ],
          resources: [
            { title: "AutoCAD Help", url: "https://help.autodesk.com/view/ACD/2026/ENU/", kind: "Docs" },
            { title: "LibreCAD manual: Common drawing scales", url: "https://docs.librecad.org/en/latest/appx/scales.html", kind: "Docs" },
          ],
        },
        {
          id: "cad-plot",
          title: "Printing and PDF to scale",
          summary:
            "Plot settings, line weights, paper size and checking the printed scale. A drawing that prints at the wrong scale is useless to the person holding it on site.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Plot dialog and paper size",
            "Plot styles and line weights",
            "PDF export",
            "Checking scale with a scale ruler",
          ],
          checks: [
            "Export a PDF that measures correctly with a scale ruler when printed",
            "Make thick lines for walls and thin lines for furniture appear correctly in print",
            "Print a black and white copy that is still easy to read",
          ],
          resources: [
            { title: "AutoCAD Help", url: "https://help.autodesk.com/view/ACD/2026/ENU/", kind: "Docs" },
            { title: "LibreCAD User Manual", url: "https://docs.librecad.org/en/latest/", kind: "Docs" },
          ],
        },
        {
          id: "cad-parts",
          title: "Drafting simple mechanical parts",
          summary:
            "Orthographic views, sections and basic tolerances for brackets, plates and shafts. Small workshops and fabricators need clear part drawings so pieces fit the first time.",
          duration: "6 hours",
          level: "recommended",
          concepts: [
            "Choosing the front view",
            "Section views",
            "Hole and centre-line conventions",
            "Basic tolerances and surface notes",
            "Material and quantity in the title block",
          ],
          checks: [
            "Draw three views of a bracket with all holes located from one edge",
            "Add a section view that shows a hidden feature clearly",
            "Explain what a tolerance of plus or minus 0.5 mm means for the workshop",
          ],
          resources: [
            { title: "NPTEL: Engineering Drawing (free course)", url: "https://nptel.ac.in/courses/112103019", kind: "Course" },
            { title: "FreeCAD wiki: TechDraw workbench", url: "https://wiki.freecad.org/TechDraw_Workbench", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Drawing set for a fabrication workshop",
        brief:
          "A small steel fabrication workshop makes wall brackets and base plates to order but works from rough sketches. Draft a bracket and a base plate (your own design or a simple measured object) as a print-ready drawing set. Use a made-up workshop name in the title block.",
        deliverables: [
          "Two A4 or A3 sheets with three views each and full dimensions",
          "At least one section view",
          "A title block with part name, material, scale, units and revision",
          "A PDF that prints to scale, plus the source DWG or DXF file",
        ],
        duration: "1 week",
      },
    },
    {
      id: "cad-grow",
      title: "Working with others and going 3D",
      summary: "Share files properly, handle client data with care and take your first steps into 3D and BIM.",
      topics: [
        {
          id: "cad-files",
          title: "File exchange, versions and licences",
          summary:
            "DWG and DXF files, saving for older versions, external references and keeping client drawings private. Firms judge freelancers on whether their files open cleanly and stay confidential.",
          duration: "3 hours",
          level: "recommended",
          concepts: [
            "DWG and DXF",
            "Saving to older file versions",
            "External references",
            "Revision names and dates",
            "Licensed software and client confidentiality",
          ],
          checks: [
            "Send a DXF that opens correctly in another CAD program",
            "Name revisions so nobody builds from an old drawing",
            "Explain why an education licence cannot be used for paid client work",
          ],
          resources: [
            { title: "Autodesk Viewer (free online DWG viewer)", url: "https://viewer.autodesk.com/", kind: "Practice" },
            { title: "Autodesk Education: Free software for students", url: "https://www.autodesk.com/education/students", kind: "Docs" },
          ],
        },
        {
          id: "cad-3d",
          title: "First steps in 3D",
          summary:
            "Extruding a floor plan into walls and modelling a simple part in 3D. Clients understand 3D views faster than plans, and many CAD jobs now expect some 3D skill.",
          duration: "5 hours",
          level: "optional",
          concepts: [
            "Push, pull and extrude",
            "Sketches and constraints",
            "Importing a 2D plan into 3D",
            "Simple views for presentations",
          ],
          checks: [
            "Turn your 2D floor plan into a 3D model with walls and openings",
            "Model the bracket from the earlier project as a 3D part",
            "Export a clear 3D view image for a client",
          ],
          resources: [
            { title: "SketchUp Help Center", url: "https://help.sketchup.com/en", kind: "Docs" },
            { title: "SketchUp Campus (free courses)", url: "https://learn.sketchup.com/", kind: "Course" },
            { title: "FreeCAD wiki: Getting started", url: "https://wiki.freecad.org/Getting_started", kind: "Docs" },
          ],
        },
        {
          id: "cad-bim",
          title: "An introduction to BIM",
          summary:
            "What Building Information Modelling is and how tools like Revit build plans, sections and schedules from one model. Larger firms and projects increasingly ask for BIM, so knowing the idea helps you plan your next step.",
          duration: "4 hours",
          level: "optional",
          concepts: [
            "Model-based design versus 2D drafting",
            "Walls, floors and doors as smart objects",
            "Schedules from the model",
            "Sharing models with other trades",
          ],
          checks: [
            "Explain how a BIM model differs from a set of 2D drawings",
            "Model a single room with a door and window in a BIM tool",
            "Produce a door schedule from that model",
          ],
          resources: [
            { title: "Autodesk Revit Help", url: "https://help.autodesk.com/view/RVT/2026/ENU/", kind: "Docs" },
            { title: "FreeCAD wiki: BIM workbench", url: "https://wiki.freecad.org/BIM_Workbench", kind: "Docs" },
            { title: "Muktopaath (government e-learning, Bangla)", url: "https://muktopaath.gov.bd/", kind: "Course", bangla: true },
          ],
        },
      ],
      project: {
        title: "3D view of a small shop fit-out",
        brief:
          "A tailor wants to rearrange a small rented shop with a cutting table, shelves and a fitting room, and needs to see it before paying for carpentry. Measure a small room you have access to, draw the plan, then model it in 3D. Use a made-up shop name.",
        deliverables: [
          "A dimensioned 2D plan printed to scale as a PDF",
          "A simple 3D model with walls, door, window and main furniture",
          "Two 3D view images for the client",
          "The source files in DWG or DXF and your 3D format, with clear revision names",
        ],
        duration: "2 weeks",
      },
    },
  ],
};
