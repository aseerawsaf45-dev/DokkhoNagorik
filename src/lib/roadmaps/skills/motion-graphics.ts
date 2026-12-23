import type { PublicRoadmap } from "../types";

export const motionGraphicsRoadmap: PublicRoadmap = {
  slug: "motion-graphics",
  kind: "skill",
  group: "Video and animation",
  interests: ["Motion Graphics"],
  title: "Motion graphics",
  bangla: "মোশন গ্রাফিক্স",
  audience:
    "For people who want to make animated text, logo animations, explainer graphics and ad animations for small businesses, creators and NGOs.",
  summary:
    "Making text, shapes and logos move with good timing and clear design. You start with free phone tools such as CapCut and Canva, move to Blender and DaVinci Resolve Fusion, and finish with Adobe After Effects and a short explainer for a local client.",
  prerequisites:
    "Basic comfort with a phone or computer. Some video editing or graphic design helps but is not required; a computer with 8 GB of RAM or more is needed for the later stages.",
  outcomes: [
    "Animate text and shapes with natural timing and easing",
    "Turn a client's logo into a short, clean animated sting",
    "Plan and build a short explainer from script to storyboard to finished animation",
    "Export animations in the right size and format for reels, ads and websites",
    "Use only fonts, music and assets you have the rights to, and keep motion safe for viewers",
  ],
  tools: [
    "CapCut or Canva on a phone or computer",
    "Alight Motion on a phone",
    "Blender and DaVinci Resolve (free versions)",
    "Adobe After Effects (paid, for the pro stage)",
  ],
  software: [
    { name: "CapCut", stage: "start", free: true, phone: true, use: "Keyframe text and stickers in short reels." },
    { name: "Canva", stage: "start", free: true, phone: true, use: "Quick animated posts and simple page animations." },
    { name: "Alight Motion", stage: "start", free: true, phone: true, use: "Layered keyframe animation on a phone." },
    { name: "Blender", stage: "grow", free: true, use: "2D Grease Pencil animation and 3D text and product shots." },
    { name: "DaVinci Resolve (Fusion page)", stage: "grow", free: true, use: "Node-based titles, compositing and logo animation." },
    { name: "Cavalry", stage: "grow", free: true, use: "Procedural 2D motion design and data-driven graphics." },
    { name: "Adobe After Effects", stage: "pro", use: "Industry-standard motion graphics, expressions and templates." },
  ],
  sections: [
    {
      id: "mg-start",
      title: "Movement basics",
      summary: "Learn why some motion feels natural, then animate text and shapes with free phone tools.",
      topics: [
        {
          id: "mg-principles",
          title: "Timing, spacing and easing",
          summary:
            "The basic rules that make movement feel alive instead of robotic: how long a move takes, how it speeds up and slows down, and how things overlap. Clients cannot always name these rules, but they notice when motion feels cheap.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Timing and spacing",
            "Ease in and ease out",
            "Anticipation and follow-through",
            "Overlapping action",
            "Holding still so viewers can read",
          ],
          checks: [
            "Animate a ball or shape so it clearly speeds up and slows down",
            "Explain why a linear move looks mechanical",
            "Hold text on screen long enough to read it twice",
          ],
          resources: [
            {
              title: "Khan Academy: Pixar in a Box, animation",
              url: "https://www.khanacademy.org/computing/pixar/animate",
              kind: "Course",
            },
            {
              title: "Material Design: Easing and duration",
              url: "https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration",
              kind: "Docs",
            },
          ],
        },
        {
          id: "mg-keyframes",
          title: "Keyframes on a phone",
          summary:
            "Setting start and end points for position, scale, rotation and opacity, then letting the app fill in the movement. Most quick jobs, such as animated price tags and reel titles, are built from these few properties.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Keyframes and properties",
            "Position, scale, rotation and opacity",
            "Layers and their order",
            "Anchor point",
            "Copying motion between layers",
          ],
          checks: [
            "Make a title slide in, hold and slide out with smooth easing",
            "Animate three layers so they arrive one after another",
            "Move an anchor point so a shape spins around the right spot",
          ],
          resources: [
            { title: "CapCut Help Center", url: "https://www.capcut.com/help/", kind: "Docs" },
            { title: "Alight Motion", url: "https://alightmotion.com/", kind: "Docs" },
            { title: "Canva Design School", url: "https://www.canva.com/designschool/", kind: "Course" },
          ],
        },
        {
          id: "mg-type",
          title: "Animated text in Bangla and English",
          summary:
            "Choosing fonts, sizing text for small screens and animating words and lines so they are easy to follow. Text animation is the most common motion graphics job, and Bangla script needs fonts that render conjuncts correctly.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Readable size and contrast",
            "Animating by word or line",
            "Bangla conjuncts and font support",
            "Font licences",
            "Safe areas on vertical video",
          ],
          checks: [
            "Animate a short Bangla sentence with no broken letters",
            "Keep text readable on a phone held at arm's length",
            "Check that a font's licence allows commercial use",
          ],
          resources: [
            { title: "Google Fonts Knowledge: Introducing type", url: "https://fonts.google.com/knowledge/introducing_type", kind: "Article" },
            { title: "Noto Sans Bengali on Google Fonts", url: "https://fonts.google.com/noto/specimen/Noto+Sans+Bengali", kind: "Docs" },
            { title: "Google Fonts FAQ (licensing)", url: "https://developers.google.com/fonts/faq", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Animated Bangla greeting",
        brief: "Make a 10-second animated text greeting for Pohela Boishakh or another occasion, using easing rather than straight movement.",
        deliverables: ["10-second animation", "A second version with different timing", "Short note on which timing works better"],
        duration: "1 week",
      },
    },
    {
      id: "mg-design",
      title: "Design in motion",
      summary: "Combine layout, logos, smooth curves and sound into short pieces a business can use.",
      topics: [
        {
          id: "mg-layout",
          title: "Layout, colour and hierarchy",
          summary:
            "Placing elements so the eye knows where to look first, and using colour and contrast with purpose. Good motion cannot rescue a crowded, unclear frame.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Visual hierarchy",
            "Grids and margins",
            "Brand colours and contrast",
            "One idea per frame",
          ],
          checks: [
            "Design a frame where the main message is seen first",
            "Use a client's brand colours without hurting readability",
            "Cut a crowded frame down to one clear idea",
          ],
          resources: [
            { title: "Canva Design School", url: "https://www.canva.com/designschool/", kind: "Course" },
            { title: "Google Fonts Knowledge", url: "https://fonts.google.com/knowledge", kind: "Article" },
          ],
        },
        {
          id: "mg-logo",
          title: "Logo animation and shapes",
          summary:
            "Breaking a logo into parts and animating them with masks, shape reveals and simple strokes. A short logo sting is a small, repeatable job that clients reuse on every video.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Separating a logo into layers",
            "Masks and reveals",
            "Stroke and trim path effects",
            "Respecting brand guidelines",
            "Short and long versions",
          ],
          checks: [
            "Animate a logo in under five seconds without distorting it",
            "Prepare a vector logo so each part can move separately",
            "Make a short version and a longer version of the same sting",
          ],
          resources: [
            {
              title: "DaVinci Resolve training (free official guides)",
              url: "https://www.blackmagicdesign.com/products/davinciresolve/training",
              kind: "Course",
            },
            { title: "Cavalry documentation", url: "https://docs.cavalry.scenegroup.co/", kind: "Docs" },
          ],
        },
        {
          id: "mg-graph",
          title: "Curves and the graph editor",
          summary:
            "Shaping speed and value curves so motion feels smooth and intentional. Learning the graph editor is what separates basic preset animation from work clients pay more for.",
          duration: "5 hours",
          level: "recommended",
          concepts: [
            "Value and speed graphs",
            "Bezier handles",
            "Custom easing",
            "Overshoot and settle",
          ],
          checks: [
            "Read a speed graph and say where an object is fastest",
            "Add a small overshoot so a shape lands with a bounce",
            "Fix a jerky move by adjusting curve handles",
          ],
          resources: [
            {
              title: "Blender manual: Graph Editor",
              url: "https://docs.blender.org/manual/en/latest/editors/graph_editor/introduction.html",
              kind: "Docs",
            },
            {
              title: "Adobe Help: Keyframe interpolation in After Effects",
              url: "https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/animation-keyframes/keyframe-interpolation.html",
              kind: "Docs",
            },
          ],
        },
        {
          id: "mg-sound",
          title: "Timing motion to sound",
          summary:
            "Matching movement to beats, sound effects and voice-over so picture and sound feel like one piece. Well-timed sound makes simple animation feel polished, and the wrong music can get a client's ad muted.",
          duration: "3 hours",
          level: "recommended",
          concepts: [
            "Beats and markers",
            "Sound effects for motion",
            "Leaving room for voice-over",
            "Licensed music only",
          ],
          checks: [
            "Place markers on music beats and land key moves on them",
            "Add sound effects that support movement without being loud",
            "Show proof of licence for every track you use",
          ],
          resources: [
            { title: "YouTube Help: Use music and sound effects from the Audio Library", url: "https://support.google.com/youtube/answer/3376882", kind: "Docs" },
            { title: "Creative Commons: About CC licences", url: "https://creativecommons.org/cc-licenses/", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Animated launch pack for a clothing shop",
        brief:
          "A small clothing shop in a district town is launching an Eid collection on Facebook and Instagram. They want their logo animated and a few short text animations announcing the launch. Use a made-up shop name and logo, and only fonts and music licensed for commercial use.",
        deliverables: [
          "A logo sting in a 3-second and a 6-second version",
          "Three vertical text animations of 10 to 15 seconds in Bangla or English",
          "One square version of the best animation for a feed post",
          "A licence note listing every font and music track used",
        ],
        duration: "1 week",
      },
    },
    {
      id: "mg-pro",
      title: "Professional tools",
      summary: "Move to node-based and layer-based pro software, and add simple 3D.",
      topics: [
        {
          id: "mg-fusion",
          title: "DaVinci Resolve Fusion",
          summary:
            "Building titles and effects with nodes inside a free, professional editor. Nodes take time to learn but keep complex animations tidy and easy to change.",
          duration: "6 hours",
          level: "recommended",
          concepts: [
            "Nodes and connections",
            "Text+ and shape tools",
            "Merging layers",
            "Saving reusable templates",
          ],
          checks: [
            "Build an animated lower third with nodes",
            "Change a template's text and colour without breaking it",
            "Explain what each node in your graph does",
          ],
          resources: [
            { title: "Blackmagic Design: Fusion page overview", url: "https://www.blackmagicdesign.com/products/davinciresolve/fusion", kind: "Docs" },
            {
              title: "DaVinci Resolve training (free official guides)",
              url: "https://www.blackmagicdesign.com/products/davinciresolve/training",
              kind: "Course",
            },
          ],
        },
        {
          id: "mg-ae",
          title: "Adobe After Effects",
          summary:
            "Compositions, precomps, shape layers, text animators and simple expressions in the tool most studios use. Many agency jobs and templates assume After Effects, so knowing it opens more paid work.",
          duration: "10 hours",
          level: "recommended",
          concepts: [
            "Compositions and precomps",
            "Shape layers and text animators",
            "Parenting and null objects",
            "Simple expressions such as wiggle and loop",
            "Organised project panels",
          ],
          checks: [
            "Rebuild a logo sting from earlier in After Effects",
            "Use a null object to move a group of layers together",
            "Hand over a project file another animator can open and understand",
          ],
          resources: [
            {
              title: "Adobe Help: Keyframe interpolation in After Effects",
              url: "https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/animation-keyframes/keyframe-interpolation.html",
              kind: "Docs",
            },
            { title: "Adobe Video & Motion on YouTube", url: "https://www.youtube.com/@AdobeVideo", kind: "Video" },
          ],
        },
        {
          id: "mg-3d",
          title: "Simple 3D in Blender",
          summary:
            "Extruded 3D text, simple product turntables and basic lighting in free software. A little 3D makes ads stand out and is often requested for product launches.",
          duration: "8 hours",
          level: "optional",
          concepts: [
            "3D text and extrusion",
            "Camera moves",
            "Three-point lighting",
            "Materials, used simply",
            "Render settings and time",
          ],
          checks: [
            "Make a short 3D text animation with a moving camera",
            "Light a simple object so it reads clearly",
            "Render a short clip in a time you can predict",
          ],
          resources: [
            { title: "Blender manual: Text objects", url: "https://docs.blender.org/manual/en/latest/modeling/texts/introduction.html", kind: "Docs" },
            { title: "Blender Studio: Training", url: "https://studio.blender.org/training/", kind: "Course" },
            { title: "Blender on YouTube", url: "https://www.youtube.com/@BlenderOfficial", kind: "Video" },
          ],
        },
      ],
      project: {
        title: "Product reveal for a phone accessories seller",
        brief:
          "An online seller of phone cases and chargers wants a short, premium-looking reveal for a new product to run as a Facebook ad. Build it in Fusion, After Effects or Blender. Use a made-up brand and a simple product you model or photograph yourself.",
        deliverables: [
          "A 10 to 15 second product reveal in vertical and square formats",
          "An editable project file with clearly named layers or nodes",
          "A version with no text, so the client can add offers later",
          "A short note on render settings and how to change the text",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "mg-client",
      title: "Explainers and client work",
      summary: "Plan explainers properly, export the right files and work responsibly.",
      topics: [
        {
          id: "mg-explainer",
          title: "Explainers: script, storyboard, animatic",
          summary:
            "Turning a message into a short script, a set of sketches and a rough timed version before any polished animation. Planning first saves days of rework when a client changes their mind.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "One clear message",
            "Script and voice-over timing",
            "Storyboard frames",
            "Animatic for approval",
            "Style frames",
          ],
          checks: [
            "Write a 60-second script with one main message",
            "Sketch a storyboard the client can approve",
            "Build a rough animatic timed to a scratch voice-over",
          ],
          resources: [
            { title: "Khan Academy: Pixar in a Box, the art of storytelling", url: "https://www.khanacademy.org/computing/pixar/storytelling", kind: "Course" },
          ],
        },
        {
          id: "mg-export",
          title: "Export formats and delivery",
          summary:
            "Exporting the right sizes, frame rates and formats, including transparent files and lightweight animations for websites and apps. Wrong exports are the most common reason a client sends work back.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Aspect ratios for reels, feeds and YouTube",
            "H.264 for upload",
            "Transparent video for overlays",
            "Lottie for web and apps",
            "Naming and version files",
          ],
          checks: [
            "Export one animation as 9:16, 1:1 and 16:9",
            "Export a lower third with a transparent background",
            "Explain when a Lottie file is better than a video file",
          ],
          resources: [
            {
              title: "YouTube Help: Recommended upload encoding settings",
              url: "https://support.google.com/youtube/answer/1722171",
              kind: "Docs",
            },
            { title: "LottieFiles: What is Lottie", url: "https://lottiefiles.com/what-is-lottie", kind: "Article" },
            { title: "Blender manual: Render output", url: "https://docs.blender.org/manual/en/latest/render/output/index.html", kind: "Docs" },
          ],
        },
        {
          id: "mg-ethics",
          title: "Rights, safety and client files",
          summary:
            "Using licensed fonts, music and templates, avoiding flashing that can harm viewers, and keeping client files private. These habits protect your clients and your reputation.",
          duration: "2 hours",
          level: "core",
          concepts: [
            "Font, music and template licences",
            "Flashing and photosensitive viewers",
            "Client logos and unreleased products",
            "Backups and handover",
          ],
          checks: [
            "List the licence for every asset in a project",
            "Spot and fix rapid flashing in an animation",
            "Store client files so they are backed up and not shared publicly",
          ],
          resources: [
            {
              title: "W3C: Three flashes or below threshold",
              url: "https://www.w3.org/WAI/WCAG21/Understanding/three-flashes-or-below-threshold.html",
              kind: "Docs",
            },
            { title: "Google Fonts FAQ (licensing)", url: "https://developers.google.com/fonts/faq", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Explainer for a local diagnostic centre",
        brief:
          "A small diagnostic centre wants a 45 to 60 second animated explainer showing patients how to book a test online and collect reports. It will run on their Facebook page and on a screen in the waiting room. Use a made-up centre name and no real patient details.",
        deliverables: [
          "A one-page script and a storyboard approved before animation",
          "A 45 to 60 second explainer in 16:9 with Bangla captions",
          "A vertical cut-down of 15 to 20 seconds for reels",
          "A handover folder with project files, fonts list and licence notes",
        ],
        duration: "2 weeks",
      },
    },
  ],
};
