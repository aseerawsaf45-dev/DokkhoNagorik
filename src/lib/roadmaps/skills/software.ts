// Software skills: one program (or one way of working) learned well enough to take paid work.
// Written compactly with t() and r(). Every link was opened and checked on 2026-12-23.
import type { PublicRoadmap, RoadmapResource, RoadmapTopic, TopicLevel } from "../types";

const r = (title: string, url: string, kind: RoadmapResource["kind"] = "Docs"): RoadmapResource => ({ title, url, kind });
const t = (id: string, title: string, hours: number, summary: string, concepts: string[], checks: string[], resources: RoadmapResource[], level: TopicLevel = "core"): RoadmapTopic => ({ id, title, summary, duration: `${hours} hours`, level, concepts, checks, resources });

const AE = "https://helpx.adobe.com/after-effects/desktop";
const PR = "https://helpx.adobe.com/premiere/desktop";
const PS = "https://helpx.adobe.com/photoshop/desktop";
const AI = "https://helpx.adobe.com/illustrator/desktop";
const BMD = "https://documents.blackmagicdesign.com/UserManuals";

const CC = r("Creative Commons: About CC licences", "https://creativecommons.org/cc-licenses/");
const EXPORT = r("YouTube Help: Recommended upload encoding settings", "https://support.google.com/youtube/answer/1722171");
const RESOLVE = r("DaVinci Resolve training (free official guides)", "https://www.blackmagicdesign.com/products/davinciresolve/training", "Course");
const TT_AI = r("TikTok Help: AI-generated content", "https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content");
const FTC = r("FTC: Disclosures 101 for social media influencers", "https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers", "Article");
const PRO_PC = "A computer that meets Adobe's requirements and a paid Adobe plan or trial. Check both before you start.";

export const afterEffectsRoadmap: PublicRoadmap = {
  slug: "after-effects", kind: "skill", group: "Video and animation", interests: ["Motion Graphics", "Video Editing"],
  title: "Adobe After Effects", bangla: "অ্যাডোবি আফটার ইফেক্টস",
  audience: "For editors and designers who want to animate titles, logos and explainers in the program most studios ask for.",
  summary: "Compositions, layers and keyframes, then text and shape animation, masks, green screen, tracking and simple expressions, ending with templates and files a client can use.",
  prerequisites: PRO_PC,
  outcomes: ["Animate a logo and a title with smooth, planned movement", "Place text and graphics into real footage with tracking", "Remove a green screen cleanly", "Deliver transparent and ready-to-post versions"],
  tools: ["Adobe After Effects", "A computer with enough memory", "Headphones"],
  software: [
    { name: "Adobe After Effects", stage: "start", use: "Motion graphics, titles, compositing and effects" },
    { name: "Adobe Illustrator", stage: "grow", use: "Clean logo and icon layers to animate" },
    { name: "Adobe Premiere Pro", stage: "grow", use: "Put finished animations into an edited video" },
    { name: "Blender", stage: "pro", free: true, use: "3D objects and scenes to combine with your motion work" },
  ],
  sections: [
    { id: "ae-start", title: "Layers and movement", summary: "Understand the workspace and make things move with purpose.",
      topics: [
        t("ae-comp", "Compositions and layers", 6, "Everything in After Effects is a stack of layers inside a composition. Setting size, frame rate and length correctly saves you from redoing work.", ["Composition settings", "Layer order", "Precomposing", "Solo, lock and shy"], ["Set up a composition for a vertical and a wide video", "Import a layered design and keep its layers", "Group layers into a precomposition and explain why"], [r("Adobe Learn: After Effects", "https://www.adobe.com/learn/after-effects", "Course"), r("Adobe Help: Composition basics", `${AE}/work-with-compositions/composition-settings/composition-basics.html`), r("Adobe Help: Creating layers", `${AE}/work-with-layers/create-layers/creating-layers.html`)]),
        t("ae-keys", "Keyframes and easing", 8, "Keyframes record a change over time, and easing makes it feel natural. This is the part clients notice first.", ["Position, scale, rotation, opacity", "Easy ease", "Graph editor", "Anchor point"], ["Animate a shape that speeds up and slows down smoothly", "Fix a move that feels robotic using the graph editor", "Move an anchor point so rotation looks right"], [r("Adobe Help: Animation basics", `${AE}/animate-in-after-effects/animation-basics/animation-basics.html`), r("Adobe Help: Keyframe interpolation", `${AE}/animate-in-after-effects/animation-keyframes/keyframe-interpolation.html`)]),
        t("ae-text", "Text and shape animation", 6, "Animated titles, lower thirds and shape reveals make up much of everyday motion work.", ["Text animators", "Trim paths", "Shape layers", "Bangla font testing"], ["Reveal a title word by word", "Make a lower third that comes in and leaves", "Check that Bangla joined letters stay correct when animated"], [r("Adobe Help: Animating text", `${AE}/animating-text/text-animation/animating-text.html`), r("Noto Sans Bengali on Google Fonts", "https://fonts.google.com/noto/specimen/Noto+Sans+Bengali")]),
      ],
      project: { title: "Title pack for a local news page", brief: "Design an opening title, a lower third and an end card in one style, in Bangla and English.", deliverables: ["Opening title of 5 seconds or less", "Lower third with a clean in and out", "End card in the same colours and fonts"], duration: "1 week" } },
    { id: "ae-composite", title: "Working with footage", summary: "Combine graphics with real video so they look like they belong.",
      topics: [
        t("ae-mask", "Masks and mattes", 6, "Masks hide or reveal parts of a layer, and mattes let one layer control another.", ["Mask path and feather", "Track mattes", "Alpha channels", "Reveals"], ["Reveal a logo through a moving shape", "Place text behind a person in a still shot", "Explain the difference between a mask and a matte"], [r("Adobe Help: Alpha channels, masks and mattes", `${AE}/work-with-transparency-and-compositing/work-with-alpha-channels-and-masks/alpha-channels-masks-mattes.html`)]),
        t("ae-key", "Green screen", 5, "Keying removes a coloured background so you can replace it. Good lighting matters more than settings.", ["Even lighting", "Keylight", "Spill", "Edge clean-up"], ["Remove a green cloth background without cutting off hair", "Match the subject's colour to the new background", "List two filming mistakes that ruin a key"], [r("Adobe Help: Keying", `${AE}/animate-in-after-effects/keying/keying.html`)]),
        t("ae-track", "Tracking and stabilising", 6, "Tracking makes graphics follow something in the video, such as a phone screen or a sign.", ["Point tracking", "Null objects", "Stabilising", "Screen replacement"], ["Attach a label to a moving object", "Replace a phone screen in a short clip", "Steady a shaky shot without cropping too much"], [r("Adobe Help: Tracking and stabilising motion", `${AE}/animate-in-after-effects/track-motion/tracking-stabilizing-motion-cs5.html`)]),
      ],
      project: { title: "Phone app promo shot", brief: "Film a hand holding a phone, replace the screen with an app design and add two labels that follow the phone.", deliverables: ["10 to 15 second clip with a replaced screen", "Two labels that stay attached", "Short note on what was hard to track"], duration: "1 week" } },
    { id: "ae-deliver", title: "Speed and delivery", summary: "Work faster, reuse your work and hand over files that open.",
      topics: [
        t("ae-expr", "Simple expressions", 5, "Short expressions such as loops and wiggle save hours of keyframes. You don't need to be a programmer.", ["Pick whip", "loopOut", "wiggle", "Slider controls"], ["Loop an animation without copying keyframes", "Link two layers so one drives the other", "Read a short expression and say what it does"], [r("Adobe Help: Expression basics", `${AE}/work-with-expressions/expression-basics/expression-basics.html`)], "recommended"),
        t("ae-render", "Rendering and export", 4, "Clients need the right format: a video ready to post, or a transparent version for their editor.", ["Render queue", "Media Encoder", "Transparent video", "File size"], ["Export a version for posting and a transparent version", "Check the file on a phone before sending", "Name and organise files so anyone can follow them"], [r("Adobe Help: Rendering and exporting basics", `${AE}/render-and-export/basics-of-rendering-and-exporting/basics-rendering-exporting.html`), EXPORT]),
        t("ae-client", "Briefs, rights and revisions", 4, "Agree on length, style, music and rounds of changes before you animate. Use only fonts, music and templates you may use.", ["Storyboard first", "Revision limit", "Template licences", "Music licences"], ["Get a storyboard approved before animating", "Say where every font, sound and template came from", "Write a one-page brief for a logo animation"], [CC]),
      ],
      project: { title: "Logo animation for a small business", brief: "Animate the logo of a shop you know, with permission, and deliver it as a client would need it.", deliverables: ["Storyboard with 3 to 5 frames", "Logo animation of 3 to 6 seconds", "Transparent version and a list of licences"], duration: "1 week" } },
  ],
};

export const premiereProRoadmap: PublicRoadmap = {
  slug: "premiere-pro", kind: "skill", group: "Video and animation", interests: ["Video Editing"],
  title: "Adobe Premiere Pro", bangla: "অ্যাডোবি প্রিমিয়ার প্রো",
  audience: "For people who want to edit for agencies, YouTubers and companies that already work in Premiere.",
  summary: "Organised projects, fast cutting, clean sound, colour and captions, then proxies, exports and hand-over the way teams expect.",
  prerequisites: PRO_PC,
  outcomes: ["Cut an interview or vlog quickly with shortcuts", "Mix clear voice with music", "Correct colour so shots match", "Add accurate captions and export for each platform"],
  tools: ["Adobe Premiere Pro", "Headphones", "An external drive for backups"],
  software: [
    { name: "Adobe Premiere Pro", stage: "start", use: "Editing, sound, colour and captions" },
    { name: "Adobe After Effects", stage: "grow", use: "Titles and effects that Premiere can't do alone" },
    { name: "Adobe Media Encoder", stage: "grow", use: "Export several versions while you keep working" },
    { name: "DaVinci Resolve", stage: "pro", free: true, use: "Deeper colour grading when a project needs it" },
  ],
  sections: [
    { id: "pp-start", title: "Edit with speed", summary: "Set up a project properly and cut without searching for buttons.",
      topics: [
        t("pp-project", "Projects, bins and sequences", 5, "Most lost files come from messy folders. Set up your project so it opens on any computer.", ["Folder structure", "Bins", "Sequence settings", "Offline media"], ["Set up folders before importing anything", "Create sequences for wide and vertical video", "Reconnect media that has gone offline"], [r("Adobe Learn: Premiere", "https://www.adobe.com/learn/premiere-pro", "Course"), r("Adobe Help: Premiere desktop help", "https://helpx.adobe.com/premiere/desktop.html")]),
        t("pp-cut", "Cutting and trimming", 8, "Rough cut first, then tighten. Shortcuts are what let you finish a job on time.", ["Ripple and roll", "J and L cuts", "Insert and overwrite", "Keyboard shortcuts"], ["Build a rough cut from an interview", "Use a J or L cut so speech flows between shots", "Do your ten most common actions from the keyboard"], [r("Adobe Help: Premiere keyboard shortcuts", `${PR}/get-started/keyboard-shortcuts/default-keyboard-shortcuts.html`)]),
        t("pp-sound", "Clear voice and music", 5, "Viewers forgive an average picture but not bad sound. Set the voice first, then bring music under it.", ["Voice level", "Noise reduction", "Ducking music", "Audio fades"], ["Keep a voice at an even level through the whole video", "Lower music automatically under speech", "Remove steady fan noise without a robotic voice"], [r("Audacity manual", "https://manual.audacityteam.org/")]),
      ],
      project: { title: "Two-minute interview", brief: "Interview someone about their work, with permission, and cut it into a two-minute video with extra shots over the cuts.", deliverables: ["Two-minute edit", "At least five supporting shots", "Screenshot of your organised project"], duration: "1 week" } },
    { id: "pp-finish", title: "Colour, captions and export", summary: "Make the video look finished and work on every platform.",
      topics: [
        t("pp-color", "Colour correction", 6, "Fix exposure and white balance first, then match shots, then add a look.", ["Lumetri Color", "Scopes", "Shot matching", "Looks"], ["Correct a shot that is too yellow or too dark", "Match two cameras in the same scene", "Use scopes instead of trusting your screen"], [r("Adobe Help: Basic colour correction", `${PR}/correct-color/adjust-and-grade-color/basic-color-correction-options.html`)]),
        t("pp-caption", "Captions", 4, "Many people watch without sound. Create captions, then correct every line yourself, above all for Bangla.", ["Transcription", "Caption timing", "Styles", "SRT files"], ["Caption a one-minute clip and correct every mistake", "Keep each caption short enough to read", "Export captions as a separate file"], [r("Adobe Help: Create captions", `${PR}/add-text-images/insert-captions/create-captions.html`), r("Adobe Help: Export caption tracks", `${PR}/render-and-export/export-files/export-caption-tracks.html`)]),
        t("pp-export", "Export and proxies", 4, "Proxies let a normal computer handle heavy footage. The right export settings keep quality without huge files.", ["Proxy files", "H.264", "Bitrate", "Vertical versions"], ["Edit 4K footage smoothly using proxies", "Export a wide and a vertical version", "Watch the full export before sending it"], [r("Adobe Help: Ingest and proxy workflows", `${PR}/organize-media/ingest-proxy-workflow/ingest-and-proxy-workflow.html`), r("Adobe Help: Export video", `${PR}/render-and-export/export-files/export-video.html`), EXPORT]),
      ],
      project: { title: "One shoot, three versions", brief: "Turn one short shoot into a YouTube video, a vertical clip and a captioned version for Facebook.", deliverables: ["Wide video", "Vertical video under 60 seconds", "Caption file or captioned version"], duration: "1 week" } },
    { id: "pp-client", title: "Working with clients", summary: "Take a brief, handle changes and hand over a clean project.",
      topics: [
        t("pp-review", "Review rounds", 3, "Send numbered versions, collect all comments at once and agree on how many rounds are included.", ["Version names", "Time-coded notes", "Revision limit"], ["Name three versions so nobody opens the wrong one", "Turn unclear feedback into a clear question", "Write down what counts as an extra round"], [r("YouTube for Creators", "https://www.youtube.com/creators/", "Article")]),
        t("pp-rights", "Music, footage and archive", 3, "Use media you may use, keep the proof and back up finished work.", ["Licences", "Copyright claims", "Project archive"], ["List the licence of every track and clip", "Answer a client who asks for a famous song", "Archive a project so it reopens in six months"], [r("YouTube Help: Copyright on YouTube", "https://support.google.com/youtube/answer/2797466"), CC]),
      ],
      project: { title: "Edit for a real page", brief: "Offer one free or low-cost edit to a creator or shop you know, and work through a written brief and one round of changes.", deliverables: ["Written brief", "First and final version", "List of changes and licences"], duration: "2 weeks" } },
  ],
};

export const capcutRoadmap: PublicRoadmap = {
  slug: "capcut", kind: "skill", group: "Video and animation", interests: ["Video Editing", "Social Media Management"],
  title: "CapCut", bangla: "ক্যাপকাট",
  audience: "For beginners who want to make and sell short videos from a phone or an ordinary computer.",
  summary: "Clean cuts, captions, sound and movement in CapCut, then a repeatable way to make Reels, Shorts and TikToks for local pages.",
  prerequisites: "A phone with free storage, or a computer. No editing experience is needed. Some CapCut features need a paid plan.",
  outcomes: ["Edit a finished short video on a phone", "Add captions and correct them in Bangla", "Use movement and sound without copying trends blindly", "Produce a weekly set of videos for a small page"],
  tools: ["CapCut on a phone or computer", "Earphones", "A cheap tripod"],
  software: [
    { name: "CapCut", stage: "start", free: true, phone: true, use: "Cutting, captions, effects and export" },
    { name: "Canva", stage: "start", free: true, phone: true, use: "Covers and simple brand graphics" },
    { name: "DaVinci Resolve", stage: "grow", free: true, use: "Longer videos and serious colour on a computer" },
    { name: "Adobe Premiere Pro", stage: "pro", use: "Team and agency projects" },
  ],
  sections: [
    { id: "cc-start", title: "Your first clean edit", summary: "Learn the few tools you will use in every video.",
      topics: [
        t("cc-cut", "Cut, order and pace", 4, "Remove everything that doesn't help. A strong first two seconds decides whether people stay.", ["Split and trim", "Hook", "Aspect ratio", "Speed"], ["Cut a 60-second clip down to 25 seconds", "Open with the most interesting moment", "Set the right shape before you start"], [r("CapCut Help Center", "https://www.capcut.com/help"), r("CapCut Help: Editing and exporting", "https://www.capcut.com/help/editing-and-exporting")]),
        t("cc-caption", "Captions that are correct", 3, "Auto captions save time, but they make mistakes, above all with names and Bangla. Reading every line is your job.", ["Auto captions", "Line length", "Safe areas", "Contrast"], ["Caption a clip and correct every word", "Keep text away from the app's buttons", "Choose a style that is readable on a small phone"], [r("CapCut: Auto captions guide", "https://www.capcut.com/resource/auto-captions-ai-video-editor", "Article"), r("CapCut: How to add subtitles", "https://www.capcut.com/resource/how-to-add-subtitle-in-capcut", "Article")]),
        t("cc-sound", "Voice, music and sound effects", 3, "Balance voice and music, and check whether a track may be used in paid work. Trending sounds are often not cleared for business.", ["Voice level", "Beat cuts", "Commercial use", "Sound effects"], ["Keep the voice clear above the music", "Cut to the beat without losing the message", "Pick music that a business may use"], [r("YouTube Help: Audio Library", "https://support.google.com/youtube/answer/3376882"), CC]),
      ],
      project: { title: "Three videos from one shoot", brief: "Film one everyday process, such as making tea or packing an order, and cut three different short videos from it.", deliverables: ["Three vertical videos of 15 to 30 seconds", "A different opening for each", "Corrected captions on all three"], duration: "1 week" } },
    { id: "cc-style", title: "Movement and style", summary: "Use effects because they help, not because they are there.",
      topics: [
        t("cc-key", "Keyframes, zooms and overlays", 5, "Small planned movements keep attention. Too many make a video tiring.", ["Keyframes", "Overlay tracks", "Masks", "Transitions"], ["Zoom slowly into a detail with keyframes", "Place a product photo over a talking clip", "Remove an effect and explain why the video is better"], [r("CapCut Help Center", "https://www.capcut.com/help")]),
        t("cc-color", "Light and colour fixes", 3, "Correct brightness and warmth first. A filter should not change what a product really looks like.", ["Exposure", "Temperature", "Matching clips", "Honest product colour"], ["Fix a dark indoor clip", "Match three clips filmed at different times", "Keep a product's colour true to life"], [r("CapCut Help: Editing and exporting", "https://www.capcut.com/help/editing-and-exporting")], "recommended"),
        t("cc-ai", "AI tools, used honestly", 3, "AI can remove backgrounds, suggest scripts or make clips. Label realistic AI content and check the platform's rules.", ["Background removal", "AI voices", "AI labels", "Consent"], ["Say which parts of your video AI made", "Turn on the AI label when the platform asks for it", "Refuse to copy a real person's face or voice without consent"], [TT_AI, r("YouTube Help: Disclosing altered or synthetic content", "https://support.google.com/youtube/answer/14328491")]),
      ],
      project: { title: "Before and after", brief: "Take a plain clip you already have and improve it with movement, colour and sound, then explain each choice.", deliverables: ["Original clip", "Improved version", "Five short notes on what you changed and why"], duration: "4 days" } },
    { id: "cc-work", title: "Videos for clients", summary: "Turn single videos into a service a shop can buy every week.",
      topics: [
        t("cc-batch", "A weekly routine", 3, "Plan, film and edit in batches so you can serve more than one page.", ["Content plan", "Batch filming", "Templates", "Covers"], ["Plan a week of videos for one shop", "Reuse a template without every video looking the same", "Finish and schedule three videos in one sitting"], [r("YouTube for Creators", "https://www.youtube.com/creators/", "Article")]),
        t("cc-sell", "Offer, delivery and rights", 3, "Agree on the number of videos, who films, rounds of changes and which music is allowed.", ["Package", "Revision limit", "Export quality", "Permission to film"], ["Describe your package in three sentences", "Export without lost quality", "Get permission from everyone who appears"], [EXPORT, CC]),
      ],
      project: { title: "One week for a local shop", brief: "Make a week of short videos for a real or imagined shop, and label it as practice if it's imagined.", deliverables: ["Plan for the week", "Three finished videos with covers", "Short offer message you could send to the shop"], duration: "2 weeks" } },
  ],
};

export const davinciResolveRoadmap: PublicRoadmap = {
  slug: "davinci-resolve", kind: "skill", group: "Video and animation", interests: ["Video Editing"],
  title: "DaVinci Resolve and colour grading", bangla: "ডাভিঞ্চি রিজলভ ও কালার গ্রেডিং",
  audience: "For editors who want professional colour skills with free software and a serious craft to offer.",
  summary: "Edit in Resolve, then correct, match and grade with scopes and nodes, protect skin tones, and deliver a consistent look from start to end.",
  prerequisites: "Basic editing in any program, and a computer that can run Resolve. The free version is enough for this whole skill.",
  outcomes: ["Correct exposure and white balance using scopes", "Match shots from different cameras", "Build a look with nodes and keep skin natural", "Deliver graded files and explain your choices"],
  tools: ["DaVinci Resolve (free version)", "A computer with a good graphics card", "A screen you have checked against other screens"],
  software: [
    { name: "DaVinci Resolve", stage: "start", free: true, use: "Editing, colour, sound and effects in one program" },
    { name: "DaVinci Resolve Studio", stage: "pro", use: "Paid version with stronger noise reduction and extra effects" },
    { name: "A colour control panel", stage: "pro", use: "Faster grading once you do it every day" },
  ],
  sections: [
    { id: "dr-start", title: "Resolve and correct colour", summary: "Find your way around and fix pictures before styling them.",
      topics: [
        t("dr-edit", "The pages and a first edit", 6, "Resolve has separate pages for media, editing, colour, sound and delivery. Learn the path once and each project follows it.", ["Media pool", "Edit and Cut pages", "Colour page", "Deliver page"], ["Import, cut and export a one-minute video", "Say what each page is for", "Back up and restore a project"], [r("DaVinci Resolve 20 Beginner's Guide (PDF)", `${BMD}/DaVinci-Resolve-20-Beginners-Guide.pdf`, "Book"), RESOLVE]),
        t("dr-scopes", "Scopes and balance", 6, "Your eyes adjust and your screen may be wrong. Scopes show the real brightness and colour of a shot.", ["Waveform", "Parade", "Vectorscope", "Lift, gamma, gain"], ["Balance a shot using the parade", "Spot a colour cast on a scope", "Fix exposure without losing bright or dark detail"], [r("DaVinci Resolve 20 Colorist Guide (PDF)", `${BMD}/DaVinci-Resolve-20-Colorist-Guide.pdf`, "Book"), r("Blackmagic Design: Colour page overview", "https://www.blackmagicdesign.com/products/davinciresolve/color")]),
        t("dr-match", "Matching shots", 5, "A scene should feel like one moment, even when it was filmed over several hours.", ["Reference stills", "Hero shot", "Shot order", "Group grading"], ["Choose a main shot and match four others to it", "Compare shots side by side with stills", "Match a phone clip to a camera clip"], [r("DaVinci Resolve 20 Colorist Guide (PDF)", `${BMD}/DaVinci-Resolve-20-Colorist-Guide.pdf`, "Book")]),
      ],
      project: { title: "Fix a mixed-light scene", brief: "Film six shots of one place in changing light and make them look like one scene.", deliverables: ["Before and after of all six shots", "Scope screenshot for two shots", "30-second finished scene"], duration: "1 week" } },
    { id: "dr-grade", title: "Creative grading", summary: "Build looks that support the story and hold up on every screen.",
      topics: [
        t("dr-nodes", "Nodes", 6, "Nodes split a grade into clear steps, so you can change one thing without breaking the rest.", ["Serial nodes", "Parallel nodes", "Node labels", "Turning steps on and off"], ["Build a node tree with one job per node", "Label it so another colourist can follow it", "Copy a grade to another shot and adjust it"], [r("DaVinci Resolve 20 Colorist Guide (PDF)", `${BMD}/DaVinci-Resolve-20-Colorist-Guide.pdf`, "Book"), RESOLVE]),
        t("dr-skin", "Skin tones and selections", 6, "Viewers notice strange skin at once. Isolate and protect it, and respect each person's real skin tone.", ["Qualifiers", "Power windows", "Tracking", "Natural skin"], ["Change a background without changing the skin", "Track a window on a moving face", "Keep different skin tones natural in one shot"], [r("DaVinci Resolve 20 Colorist Guide (PDF)", `${BMD}/DaVinci-Resolve-20-Colorist-Guide.pdf`, "Book")]),
        t("dr-look", "Looks, log footage and LUTs", 6, "A LUT is a starting point, not a grade. Convert log footage correctly, then shape the look for the story.", ["Log footage", "Colour management", "LUT strength", "Contrast and mood"], ["Convert log footage to a normal picture", "Make three moods from one clip", "Explain why a LUT looks wrong on some shots"], [RESOLVE]),
      ],
      project: { title: "One scene, three moods", brief: "Grade the same 20-second scene as warm and hopeful, cold and tense, and clean and commercial.", deliverables: ["Three graded versions", "Node tree screenshot for each", "One sentence on the purpose of each look"], duration: "1 week" } },
    { id: "dr-work", title: "Colour as a service", summary: "Receive edits, agree on a look and deliver safely.",
      topics: [
        t("dr-handoff", "Receiving and delivering projects", 4, "Colour work often starts with someone else's edit. Check the timeline before grading and deliver what was agreed.", ["Timeline import", "Checking cuts", "Delivery formats", "Versions"], ["Rebuild an edit from another program or a finished file", "Export for web and for an editor", "Check the export on a phone and a TV or laptop"], [r("DaVinci Resolve 20 Editor's Guide (PDF)", `${BMD}/DaVinci-Resolve-20-Editors-Guide.pdf`, "Book"), EXPORT]),
        t("dr-sell", "References, price and portfolio", 3, "Ask for reference images, grade a few frames for approval, and show before and after work you have permission to share.", ["References", "Sample frames", "Price per minute or project", "Permission"], ["Agree on a look from three references", "Make a before and after reel", "Write what is included in your price"], [r("Blackmagic Design: DaVinci Resolve", "https://www.blackmagicdesign.com/products/davinciresolve")]),
      ],
      project: { title: "Colour reel", brief: "Grade three very different short scenes, your own or shared with permission, into a one-minute reel.", deliverables: ["One-minute before and after reel", "Permission or source for each clip", "Short description of your service"], duration: "2 weeks" } },
  ],
};

export const ugcAdsRoadmap: PublicRoadmap = {
  slug: "ugc-ads", kind: "skill", group: "Marketing and sales", interests: ["Digital Marketing", "Video Editing", "AI Video and Images"],
  title: "UGC and AI marketing videos", bangla: "ইউজিসি ও এআই মার্কেটিং ভিডিও",
  audience: "For creators who want to make natural, phone-style ads for brands, with their own camera or with AI.",
  summary: "How creator-style ads work, writing hooks and scripts, filming or making scenes with AI, following disclosure rules, and testing versions for a client.",
  prerequisites: "Basic video cutting in CapCut or any editor. A phone is enough to start.",
  outcomes: ["Write a short ad script with a clear hook, proof and next step", "Film a natural product video on a phone", "Make AI scenes that show the real product honestly", "Deliver several versions a brand can test"],
  tools: ["A phone with a camera", "CapCut", "An AI video tool, if you choose the AI route"],
  software: [
    { name: "CapCut", stage: "start", free: true, phone: true, use: "Edit, caption and export the ad" },
    { name: "Google Flow", stage: "grow", use: "Make AI video scenes. Check the plan and limits first" },
    { name: "ElevenLabs", stage: "grow", use: "AI narration, with permission for any cloned voice" },
    { name: "TikTok Creative Center", stage: "grow", free: true, use: "Study ads and trends" },
  ],
  sections: [
    { id: "ug-start", title: "What makes a UGC ad work", summary: "Learn the structure before you film or prompt anything.",
      topics: [
        t("ug-study", "Study good ads", 4, "UGC means content that looks like it came from a customer. Good ones show one problem, one product and real proof.", ["Hook", "Problem and solution", "Proof", "Call to action"], ["Break five ads into hook, problem, proof and action", "Explain why one ad kept you watching", "Collect ideas without copying a creator's video"], [r("TikTok Creative Center", "https://ads.tiktok.com/business/creativecenter", "Practice"), r("TikTok Ads Help: Creative best practices", "https://ads.tiktok.com/help/article/creative-best-practices")]),
        t("ug-script", "Hooks and scripts", 5, "Write how people talk. Prepare several openings, because the first seconds matter most.", ["Hook variations", "Spoken Bangla", "One message", "Shot list"], ["Write five hooks for one product", "Read a script aloud in under 30 seconds", "Turn it into a shot list"], [r("TikTok Ads Help: Creative best practices", "https://ads.tiktok.com/help/article/creative-best-practices")]),
        t("ug-truth", "Honest claims and disclosure", 4, "Never invent a customer, a review or a result. Say when content is paid or a product was free, and follow each country's rules.", ["Paid partnership labels", "False claims", "Fake reviews", "Consent"], ["Find a claim in a script that can't be proven and rewrite it", "Add the right disclosure to a paid post", "Refuse a request for a fake customer review and offer an honest option"], [FTC, r("TikTok Ads policy: Misleading and false content", "https://ads.tiktok.com/help/article/tiktok-ads-policy-misleading-and-false-content"), r("YouTube Help: Paid content disclosure", "https://support.google.com/youtube/answer/154235")]),
      ],
      project: { title: "Script pack for one product", brief: "Choose a real product you own and write scripts for three ads with different angles.", deliverables: ["Three scripts under 30 seconds each", "Two extra hooks for each script", "List of claims and how you can prove them"], duration: "4 days" } },
    { id: "ug-make", title: "Make it, on camera or with AI", summary: "Produce ads that feel natural and show the real product.",
      topics: [
        t("ug-film", "Film UGC on a phone", 5, "Window light, a clean lens and clear sound beat expensive gear. Leave small natural moments in.", ["Window light", "Close-up demo", "Clear voice", "B-roll"], ["Film a product demo in good light", "Record a voice without echo", "Shoot enough close-ups for two versions"], [r("YouTube for Creators", "https://www.youtube.com/creators/", "Article")]),
        t("ug-ai", "AI scenes and presenters", 7, "AI can make backgrounds, scenes and presenters. Start from real product photos and check that shape, label and size stay true.", ["Reference images", "Consistent product", "AI presenters", "Checking for errors"], ["Make a scene in which the product stays accurate", "Reject clips with wrong hands, text or labels", "Never present an AI person as a real customer"], [r("Google Flow Help: Get started", "https://support.google.com/flow/answer/16353333?hl=en"), r("Google Cloud: Video generation prompt guide", "https://cloud.google.com/vertex-ai/generative-ai/docs/video/video-gen-prompt-guide"), r("Runway Academy", "https://academy.runwayml.com/", "Course")]),
        t("ug-label", "AI labels and permissions", 3, "Platforms ask you to label realistic AI content, and ads have their own rules. Using someone's face or voice needs clear permission.", ["AI label", "Ad settings", "Voice and face consent", "Product rights"], ["Say when a video needs an AI label", "Keep written consent for a face or voice", "Tell the client which parts are AI"], [r("TikTok: AI safety essentials for advertisers (PDF)", "https://ads.tiktok.com/business/library/AI_Safety_Essentials_for_Advertisers_on_TikTok.pdf"), TT_AI, r("ElevenLabs: Prohibited use policy", "https://elevenlabs.io/use-policy")]),
      ],
      project: { title: "Same script, two ways", brief: "Make one script once with your phone and once with AI, then compare them honestly.", deliverables: ["Phone-filmed version", "AI version with an AI label", "Short comparison of time, cost and trust"], duration: "1 week" } },
    { id: "ug-client", title: "Sell and improve", summary: "Deliver tests, not just videos.",
      topics: [
        t("ug-test", "Versions and results", 4, "Change one thing at a time, usually the hook, so the client learns what worked.", ["One change per test", "View-through", "Clicks and cost", "Next version"], ["Prepare three hooks for the same ad", "Read a simple ad report and suggest the next test", "Say when there isn't enough data to decide"], [r("TikTok Creative Center", "https://ads.tiktok.com/business/creativecenter", "Practice"), r("Google Skillshop", "https://skillshop.exceedlms.com/student/catalog", "Course")]),
        t("ug-offer", "Packages and usage rights", 4, "A brand pays for the video and for how it may be used. Write down where, how long and whether ads are included.", ["Package", "Usage rights", "Revisions", "Raw files"], ["Write a package of three videos", "Explain usage rights in two sentences", "Send a short, honest pitch with one sample"], [FTC]),
      ],
      project: { title: "UGC sample pack", brief: "Make a small portfolio for the kind of brand you want to work with, clearly labelled as sample work.", deliverables: ["Three finished ads", "Labels saying they are samples and which parts are AI", "One-page offer with usage rights"], duration: "2 weeks" } },
  ],
};

export const vibeCodingRoadmap: PublicRoadmap = {
  slug: "vibe-coding", kind: "skill", group: "Web and software", interests: ["AI Tools", "Programming"],
  title: "Vibe coding", bangla: "ভাইব কোডিং",
  audience: "For people with ideas, and for small businesses, who want to build working websites and apps by describing them to AI.",
  summary: "Plan an app, build it with AI step by step, understand enough to fix it, protect people's data, then test, publish and maintain it.",
  prerequisites: "Comfort with using websites and typing clear instructions. No programming is needed to start, but you will learn the basics on the way.",
  outcomes: ["Turn an idea into a short, clear plan an AI can build", "Build and publish a small working app", "Find and fix problems without guessing", "Check logins, data and secret keys before anyone uses it"],
  tools: ["A web browser", "One AI builder, such as Google AI Studio, Lovable or Replit", "A free GitHub account"],
  software: [
    { name: "Google AI Studio", stage: "start", free: true, use: "Describe an app and try it in the browser" },
    { name: "Lovable or Replit", stage: "start", use: "Build and publish web apps by chatting. Free use is limited" },
    { name: "GitHub", stage: "grow", free: true, use: "Keep every version of your code safe" },
    { name: "Supabase", stage: "grow", free: true, use: "Logins and a database for real apps" },
    { name: "Claude Code", stage: "pro", use: "Work on larger projects with an AI agent in your own files" },
  ],
  sections: [
    { id: "vc-start", title: "From idea to first app", summary: "Small and working beats big and broken.",
      topics: [
        t("vc-plan", "Plan before you prompt", 4, "AI builds what you describe. Write who it's for, the one job it does and what is left out.", ["User and problem", "One main job", "Screens", "Out of scope"], ["Describe an app in five sentences", "Sketch its screens on paper", "Cut your idea down to one weekend of work"], [r("Lovable: From idea to app", "https://docs.lovable.dev/tips-tricks/from-idea-to-app"), r("Replit: Vibe coding 101", "https://docs.replit.com/learn/foundations/vibe-coding-101")]),
        t("vc-build", "Build in small steps", 6, "Ask for one change, test it, then ask for the next. Long wish lists create bugs you can't trace.", ["One change at a time", "Clear prompts", "Going back", "Trying it yourself"], ["Build a one-page tool that works", "Go back to an earlier version after a bad change", "Rewrite a vague prompt so the result improves"], [r("Google AI Studio: Build apps", "https://ai.google.dev/gemini-api/docs/aistudio-build-mode"), r("Vibe Coding 101 with Replit", "https://www.deeplearning.ai/courses/vibe-coding-101-with-replit", "Course")]),
        t("vc-basics", "Just enough code to be in control", 8, "Know what HTML, CSS, JavaScript, a server and a database do, so you can judge the AI's answers.", ["HTML and CSS", "JavaScript", "Front and back end", "Files and folders"], ["Point to the file that controls a page's text", "Change a colour and a heading by hand", "Explain where your app's data is kept"], [r("MDN: Getting started with web development", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started", "Course")]),
      ],
      project: { title: "One useful tool", brief: "Build a small tool for someone you know, such as a price calculator for a tailor or a class routine for friends.", deliverables: ["Five-sentence plan", "Working app link or screenshots", "Three things the user said after trying it"], duration: "1 week" } },
    { id: "vc-real", title: "Make it real and safe", summary: "Most problems with AI-built apps are about data, logins and secrets.",
      topics: [
        t("vc-git", "Save every version", 4, "GitHub keeps a history, so one bad AI change never destroys your work.", ["Repository", "Commit", "Branch", "Restore"], ["Save your project to GitHub", "Compare two versions", "Return to a working version"], [r("GitHub Docs: Hello World", "https://docs.github.com/en/get-started/start-your-journey/hello-world")]),
        t("vc-data", "Logins and databases", 7, "Once people sign in, each person must see only their own data. This must be enforced in the database, not only on the page.", ["Tables", "Sign-in", "Row-level security", "Test accounts"], ["Store and show data from a database", "Prove with two accounts that one can't read the other's data", "Explain why hiding a button is not security"], [r("Supabase: Getting started", "https://supabase.com/docs/guides/getting-started"), r("Supabase: Row Level Security", "https://supabase.com/docs/guides/database/postgres/row-level-security")]),
        t("vc-secure", "A safety check before sharing", 5, "AI often writes code that works but isn't safe. Check secret keys, inputs and permissions every time.", ["Secret keys", "Input checks", "Permissions", "Personal data"], ["Find out whether a secret key is visible in the browser", "Go through a security checklist and fix what fails", "Collect only the personal data you need"], [r("Replit: Security checklist", "https://docs.replit.com/learn/security-checklist"), r("Lovable: Security overview", "https://docs.lovable.dev/features/security"), r("OWASP Top 10", "https://owasp.org/www-project-top-ten/")]),
      ],
      project: { title: "App with accounts", brief: "Build an app in which people sign in and save something private, such as notes or expenses, using invented test data only.", deliverables: ["Working sign-in and saved data", "Proof that two test accounts can't see each other's data", "Completed security checklist"], duration: "2 weeks" } },
    { id: "vc-ship", title: "Test, publish and get paid", summary: "Finish properly and be honest about what you can support.",
      topics: [
        t("vc-test", "Test and fix", 5, "Try to break your own app: empty forms, slow internet, small phones and wrong passwords.", ["Test list", "Error messages", "Phone sizes", "Speed"], ["Write ten things to test and run them", "Give the AI the exact error and the steps that cause it", "Fix one problem on a small phone"], [r("MDN: Testing", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Testing"), r("PageSpeed Insights", "https://pagespeed.web.dev/", "Practice"), r("web.dev: Learn accessibility", "https://web.dev/learn/accessibility", "Course")]),
        t("vc-publish", "Publish and maintain", 4, "Put it online, know what it costs, and plan who fixes it later.", ["Hosting", "Domain", "Costs and limits", "Backups"], ["Publish a site with a public link", "List the monthly costs and free limits", "Restore from a backup"], [r("Cloudflare Pages: Get started", "https://developers.cloudflare.com/pages/get-started/"), r("Vercel: Getting started", "https://vercel.com/docs/getting-started-with-vercel"), r("GitHub Pages quickstart", "https://docs.github.com/en/pages/quickstart")]),
        t("vc-agent", "Working with a coding agent", 5, "Agents such as Claude Code work inside your project files. Give clear goals, review changes and never approve what you don't understand.", ["Project instructions", "Reviewing changes", "Permissions", "Tests first"], ["Ask an agent for a plan before it edits", "Read a change and explain it", "Refuse a risky command and ask for a safer way"], [r("Claude Code: Quickstart", "https://code.claude.com/docs/en/quickstart"), r("Claude Code: Best practices", "https://code.claude.com/docs/en/best-practices")], "recommended"),
      ],
      project: { title: "Small site for a real business", brief: "Build and publish a simple site or tool for a shop, tutor or club, and agree in writing on what you will and won't maintain.", deliverables: ["Published link or screenshots", "Test list with results", "One-page agreement on price, support and ownership"], duration: "2 weeks" } },
  ],
};

export const photoshopRoadmap: PublicRoadmap = {
  slug: "photoshop", kind: "skill", group: "Photo and audio", interests: ["Photo Editing", "Graphic Design"],
  title: "Adobe Photoshop", bangla: "অ্যাডোবি ফটোশপ",
  audience: "For people who want paid retouching, product-photo and social design work in the program clients name first.",
  summary: "Layers, selections and masks, then retouching, colour and composites, and finally fast, organised delivery for shops and agencies.",
  prerequisites: `${PRO_PC} You can practise most of it in Photopea, which is free in a browser.`,
  outcomes: ["Edit without damaging the original photo", "Cut out products and people cleanly", "Retouch naturally", "Deliver batches with the same size and look"],
  tools: ["Adobe Photoshop or Photopea", "A mouse or drawing tablet"],
  software: [
    { name: "Photopea", stage: "start", free: true, use: "Practise layers and masks in a browser" },
    { name: "Adobe Photoshop", stage: "start", use: "Retouching, composites and design" },
    { name: "Adobe Lightroom", stage: "grow", use: "Sort and correct many photos together" },
    { name: "Adobe Illustrator", stage: "grow", use: "Logos and artwork that must scale" },
  ],
  sections: [
    { id: "ps-start", title: "Layers, selections and masks", summary: "The three ideas behind almost every Photoshop job.",
      topics: [
        t("ps-layers", "Layers and safe editing", 5, "Keep the original untouched, so any change can be undone or adjusted later.", ["Layers panel", "Adjustment layers", "Smart Objects", "Blend modes"], ["Change a photo's colour without editing the original layer", "Name and group layers", "Resize a Smart Object without losing quality"], [r("Adobe Learn: Photoshop", "https://www.adobe.com/learn/photoshop", "Course"), r("Adobe Help: Layers panel", `${PS}/create-manage-layers/get-started-layers/work-with-the-layers-panel.html`), r("Photopea: Learn", "https://www.photopea.com/learn/")]),
        t("ps-select", "Selections", 5, "Choose the right tool for the edge: straight, soft, or detailed like hair.", ["Object selection", "Pen tool", "Hair edges", "Feather"], ["Select a product with clean edges", "Select hair without a hard outline", "Say which tool suits three different photos"], [r("Adobe Help: Selection tools", `${PS}/make-selections/get-started-selections/selection-tools-overview.html`)]),
        t("ps-mask", "Layer masks", 4, "Masks hide parts of a layer without deleting them. This is how professionals cut out and blend.", ["White shows, black hides", "Soft brushes", "Combining images"], ["Replace a background with a mask", "Bring back an area you hid by mistake", "Blend two photos smoothly"], [r("Adobe Help: Layer masks", `${PS}/create-masks/layer-masks/add-layer-masks.html`)]),
      ],
      project: { title: "Ten clean product photos", brief: "Photograph or borrow, with permission, ten products and place them on a plain background with natural shadows.", deliverables: ["Ten edited photos of the same size", "One layered file with named layers", "Before and after of the hardest one"], duration: "1 week" } },
    { id: "ps-edit", title: "Retouch and combine", summary: "Improve a photo without making it false.",
      topics: [
        t("ps-retouch", "Natural retouching", 6, "Remove temporary marks and distractions, and keep real texture. Don't change someone's body or skin tone without being asked.", ["Healing and cloning", "Skin texture", "Dust and scratches", "Respectful limits"], ["Remove a distraction without a visible repeat", "Keep skin texture after retouching", "Say what you would refuse to change"], [r("Adobe Help: Clone Stamp and retouching", `${PS}/repair-retouch/heal-clone/retouch-images-with-the-clone-stamp-tool.html`)]),
        t("ps-color", "Colour and light", 5, "Correct first, then style. Products must match what the customer will receive.", ["Curves", "White balance", "Selective colour", "Matching a set"], ["Remove a yellow cast", "Match five photos to one look", "Compare a product with its photo and correct it"], [r("Adobe Help: Adjustment and fill layers", `${PS}/create-manage-layers/color-adjustment-fill-layers/work-with-adjustment-and-fill-layers.html`)]),
        t("ps-ai", "Composites and Generative Fill", 5, "Combine images with matching light and shadow. Use AI to extend or clean up a picture, and tell the client when you do.", ["Perspective", "Shadows", "Generative Fill", "Disclosure"], ["Place a product in a scene with a believable shadow", "Extend a background with AI and check every edge", "Refuse to add something a product doesn't have"], [r("Adobe Help: Generative Fill", `${PS}/create-open-import-images/create-images/edit-images-with-generative-fill.html`), r("Content Credentials", "https://contentcredentials.org/", "Article")]),
      ],
      project: { title: "Advert for a local product", brief: "Build one advert image from at least three photos you may use, with matching light and readable Bangla text.", deliverables: ["Finished advert", "Layered file or a screenshot of its layers", "List of image sources and any AI use"], duration: "1 week" } },
    { id: "ps-work", title: "Fast, tidy client work", summary: "Speed and consistency are what keep clients.",
      topics: [
        t("ps-actions", "Actions and batches", 4, "Record repeated steps once and run them on a whole folder.", ["Actions", "Batch processing", "File names", "Templates"], ["Record an action for resizing and saving", "Process twenty photos and check them all", "Keep originals in a separate folder"], [r("Adobe Help: Record actions", `${PS}/automate-tasks/create-record-actions/record-an-action.html`)]),
        t("ps-export", "Export and hand-over", 3, "Know when to send JPG, PNG or a layered file, and in what size.", ["JPG, PNG and PSD", "Web size", "Print resolution", "Colour profile"], ["Export the same picture for a website and for print", "Keep a product photo small but sharp", "Send a folder a client can understand"], [r("Adobe Help: Quick export", `${PS}/save-and-export/export-files-to-different-formats/export-your-work-using-the-quick-export-as-option.html`)]),
      ],
      project: { title: "Catalogue order", brief: "Edit twenty product photos as if a shop ordered them, following a written size and style rule.", deliverables: ["Twenty matching photos", "One-page style rule", "Time taken and a fair price for the job"], duration: "1 week" } },
  ],
};

export const illustratorRoadmap: PublicRoadmap = {
  slug: "illustrator", kind: "skill", group: "Design", interests: ["Graphic Design"],
  title: "Adobe Illustrator", bangla: "অ্যাডোবি ইলাস্ট্রেটর",
  audience: "For designers who want to make logos, icons, packaging and print work that stays sharp at any size.",
  summary: "Shapes and the pen tool, colour and type, then logos, vector tracing and print-ready files.",
  prerequisites: `${PRO_PC} Inkscape is a free program for practising the same vector ideas.`,
  outcomes: ["Draw clean shapes with few points", "Build a logo that works in one colour and at small sizes", "Set Bangla and English type together", "Send a printer a file that prints correctly"],
  tools: ["Adobe Illustrator or Inkscape", "Pencil and paper for sketches"],
  software: [
    { name: "Inkscape", stage: "start", free: true, use: "Learn vector drawing without paying" },
    { name: "Adobe Illustrator", stage: "start", use: "Logos, icons, packaging and print" },
    { name: "Adobe Photoshop", stage: "grow", use: "Photos and mock-ups for your designs" },
    { name: "Adobe After Effects", stage: "pro", use: "Animate your vector artwork" },
  ],
  sections: [
    { id: "il-start", title: "Vector drawing", summary: "Think in shapes and points instead of pixels.",
      topics: [
        t("il-shapes", "Shapes and building", 5, "Most icons and logos are simple shapes joined or cut together.", ["Vector and pixel", "Shape Builder", "Alignment", "Strokes and fills"], ["Build five icons from basic shapes", "Explain why a vector logo stays sharp", "Align objects exactly"], [r("Adobe Learn: Illustrator", "https://www.adobe.com/learn/illustrator", "Course"), r("Inkscape tutorials", "https://inkscape.org/learn/tutorials/", "Course")]),
        t("il-pen", "The pen tool", 7, "The pen tool feels hard for a week and then gives you control over any curve.", ["Anchor points", "Handles", "Few points", "Smooth curves"], ["Trace a leaf with as few points as possible", "Turn a corner into a smooth curve", "Redraw a rough sketch as clean vectors"], [r("Adobe Help: Pen tool", `${AI}/draw-shapes-and-paths/draw-shapes/draw-line-segments-with-the-pen-tool.html`), r("The Bézier Game", "https://bezier.method.ac/", "Practice")]),
        t("il-color", "Colour and type", 5, "Save colours as swatches so a brand stays the same everywhere, and test Bangla fonts before you build around them.", ["Swatches", "Print and screen colour", "Font pairing", "Text to outlines"], ["Create a palette of four saved colours", "Pair a Bangla and an English font", "Say when to turn text into outlines"], [r("Adobe Help: Swatches", `${AI}/manage-colors/use-swatches/about-swatches.html`), r("Adobe Help: Add text", `${AI}/design-with-text/add-manage-text/add-text-to-vector-artwork.html`), r("Google Fonts Knowledge", "https://fonts.google.com/knowledge", "Article")]),
      ],
      project: { title: "Icon set for a food shop", brief: "Draw eight icons in one style for a menu or app, starting on paper.", deliverables: ["Paper sketches", "Eight matching icons", "The set shown small and large"], duration: "1 week" } },
    { id: "il-brand", title: "Logos and print", summary: "Turn drawing skill into files businesses can use.",
      topics: [
        t("il-logo", "Logo construction", 7, "Start in black and white. If it doesn't work small and in one colour, colour won't save it.", ["Sketch many", "One colour first", "Small sizes", "Original work"], ["Sketch twenty ideas and choose three", "Test a logo at the size of a phone icon", "Check that your idea isn't too close to a known logo"], [r("Adobe Learn: Illustrator", "https://www.adobe.com/learn/illustrator", "Course")]),
        t("il-trace", "Tracing and clean-up", 4, "Clients often have only a blurry logo. Auto-trace is a start; clean points and curves are the paid part.", ["Image Trace", "Too many points", "Redrawing", "Permission"], ["Turn a blurry logo into clean vectors", "Reduce points without changing the shape", "Confirm the client owns the logo"], [r("Adobe Help: Image Trace", `${AI}/manage-objects/traces-mockups-symbols/image-trace-panel-options.html`)]),
        t("il-print", "Print-ready files", 4, "Bleed, colour mode and outlined fonts prevent expensive printing mistakes.", ["Bleed", "CMYK", "Outlined fonts", "PDF for print"], ["Set up a business card with bleed", "Export a PDF and check it before printing", "Ask a printer the right questions"], [r("Adobe Help: Save and export PDF files", `${AI}/save-and-export/export-files-to-different-formats/save-and-export-adobe-pdf-files.html`)]),
      ],
      project: { title: "Logo and card for a small business", brief: "Design a logo and visiting card for a real or imagined business. Label it as practice if it's imagined.", deliverables: ["Logo in colour, black and white", "Print-ready card PDF", "Short explanation of the idea"], duration: "2 weeks" } },
  ],
};

export const softwareRoadmaps: PublicRoadmap[] = [afterEffectsRoadmap, premiereProRoadmap, capcutRoadmap, davinciResolveRoadmap, ugcAdsRoadmap, vibeCodingRoadmap, photoshopRoadmap, illustratorRoadmap];
