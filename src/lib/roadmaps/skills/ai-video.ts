import type { PublicRoadmap } from "../types";

export const aiVideoRoadmap: PublicRoadmap = {
  slug: "ai-video",
  kind: "skill",
  group: "Video and animation",
  interests: ["AI Video and Images"],
  title: "AI video and image creation",
  bangla: "এআই দিয়ে ভিডিও ও ছবি তৈরি",
  audience:
    "For people who want to make promo clips, product shots and social visuals with generative AI for small businesses and creators, and finish them to a professional standard.",
  summary:
    "Writing prompts for images and video, keeping a character or product consistent, and finishing AI output in a normal editor. You also learn voice and music rights, platform rules on labelling AI content, and when not to use AI at all. These tools change fast: names, features, free limits and prices shift every few months, so check each tool's own pages before you rely on them.",
  prerequisites:
    "Basic phone or computer skills and a Google or other account to sign in to AI tools. Some video editing or design helps; our Video editing roadmap is a good companion.",
  outcomes: [
    "Write clear prompts that get usable images and short video clips",
    "Keep the same character, product or style across a set of visuals",
    "Finish AI clips in a normal editor with real text, captions, sound and colour",
    "Use voices and music you have the rights to, and label AI content as platforms require",
    "Explain to a client when AI is the wrong choice and offer an honest alternative",
  ],
  tools: [
    "Google Flow or the Gemini app",
    "Canva or CapCut for quick finishing",
    "DaVinci Resolve (free version) for editing",
    "A phone for photographing real products",
  ],
  software: [
    { name: "Canva", stage: "start", free: true, phone: true, use: "Generate and edit images and add real text on top." },
    { name: "Gemini app", stage: "start", free: true, phone: true, use: "Quick image generation and edits from a prompt." },
    { name: "CapCut", stage: "start", free: true, phone: true, use: "Cut AI clips into reels with captions and music." },
    { name: "Google Flow", stage: "grow", free: true, phone: true, use: "Google's AI video studio using Veo for clips and scenes." },
    { name: "Dreamina (Seedance)", stage: "grow", free: true, use: "ByteDance's image and video generator with Seedance video models." },
    { name: "Adobe Firefly", stage: "grow", free: true, phone: true, use: "Image and video generation inside Adobe's tools." },
    { name: "ElevenLabs", stage: "grow", free: true, use: "AI voice-over and sound, used with consent and within its rules." },
    { name: "Runway", stage: "pro", use: "Video generation and AI editing tools for longer projects." },
    { name: "DaVinci Resolve", stage: "pro", free: true, use: "Professional edit, colour and sound finishing of AI footage." },
  ],
  sections: [
    {
      id: "ai-start",
      title: "Prompting basics",
      summary: "Understand what image and video models can do, and learn to ask for what you want.",
      topics: [
        {
          id: "ai-basics",
          title: "What AI image and video tools can and cannot do",
          summary:
            "How generative models turn text and reference images into pictures and clips, and where they still fail, such as hands, text, small details and long scenes. Knowing the limits helps you promise clients only what you can deliver.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Text-to-image and image-to-video",
            "Credits, queues and generation limits",
            "Common failures: hands, text, physics",
            "Short clips joined in an editor",
            "Tools change fast",
          ],
          checks: [
            "Explain to a client in plain words what AI can and cannot make for them",
            "Spot common errors in a generated image before anyone else does",
            "Estimate how many tries a short clip might need",
          ],
          resources: [
            { title: "Google DeepMind: Veo", url: "https://deepmind.google/models/veo/", kind: "Article" },
            { title: "Google Flow Help: Get started", url: "https://support.google.com/flow/answer/16353333?hl=en", kind: "Docs" },
          ],
        },
        {
          id: "ai-image-prompt",
          title: "Prompting for images",
          summary:
            "Describing subject, setting, light, lens, composition and style in a clear order, then improving the prompt step by step. Clear prompts save credits and time, which matters when you are paying per generation.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Subject, context and style",
            "Light, lens and composition words",
            "Aspect ratio for each platform",
            "Changing one thing at a time",
            "Editing a generated image with follow-up prompts",
          ],
          checks: [
            "Write a prompt that gets a usable product background in a few tries",
            "Change only the lighting of an image without losing the rest",
            "Keep a prompt log so you can repeat a good result",
          ],
          resources: [
            {
              title: "Google Cloud: Image generation prompt guide",
              url: "https://cloud.google.com/vertex-ai/generative-ai/docs/image/img-gen-prompt-guide",
              kind: "Docs",
            },
            {
              title: "Google AI for Developers: Imagen prompt guide",
              url: "https://ai.google.dev/gemini-api/docs/imagen-prompt-guide",
              kind: "Docs",
            },
          ],
        },
        {
          id: "ai-video-prompt",
          title: "Prompting for video",
          summary:
            "Writing video prompts like a shot list: subject, action, camera movement, shot size, mood and sound. Thinking like a film-maker gives you clips that cut together instead of random pretty shots.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Shot size and camera movement",
            "One action per clip",
            "Starting from a still image",
            "First and last frames",
            "Generated sound and dialogue",
          ],
          checks: [
            "Write prompts for a wide shot, a close-up and a slow push-in of the same scene",
            "Turn an approved still image into a short moving clip",
            "Plan a 15-second promo as a list of four to six shots",
          ],
          resources: [
            {
              title: "Google Cloud: Video generation prompt guide",
              url: "https://cloud.google.com/vertex-ai/generative-ai/docs/video/video-gen-prompt-guide",
              kind: "Docs",
            },
            { title: "Runway Academy", url: "https://academy.runwayml.com/", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "One idea, three prompts",
        brief: "Pick one simple scene, such as a rickshaw in the rain, and write three prompts that improve step by step.",
        deliverables: ["Three prompts with their results", "Notes on what each change did", "List of mistakes you saw in the AI images"],
        duration: "1 week",
      },
    },
    {
      id: "ai-craft",
      title: "Consistent, honest visuals",
      summary: "Keep characters and products the same from shot to shot, and choose the right tool for the job.",
      topics: [
        {
          id: "ai-consistency",
          title: "Keeping a character or product consistent",
          summary:
            "Using reference images, saved descriptions and a simple style guide so the same person, mascot or product looks the same in every shot. Clients will not accept a campaign where their mascot changes face in each clip.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Reference images",
            "A written character or product sheet",
            "Reusing approved frames",
            "Style guides for a campaign",
            "Checking every shot side by side",
          ],
          checks: [
            "Generate five shots of one made-up mascot that clearly look like the same character",
            "Write a one-page character sheet another person could follow",
            "Reject and redo shots that drift from the approved look",
          ],
          resources: [
            { title: "Google Flow Help: Get started", url: "https://support.google.com/flow/answer/16353333?hl=en", kind: "Docs" },
            { title: "Dreamina: Seedance 2.5 launch notes", url: "https://dreamina.capcut.com/resource/seedance-2-5-launch", kind: "Article" },
          ],
        },
        {
          id: "ai-product",
          title: "Product shots from real photos",
          summary:
            "Starting from a real photo of the product and using AI only for backgrounds, scenes and lighting. Changing how a product looks misleads buyers, so the product itself must stay true to life.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Clean source photos on a phone",
            "Background replacement",
            "Matching light and shadow",
            "Keeping size, colour and labels accurate",
          ],
          checks: [
            "Place a real product photo in three new scenes without changing the product",
            "Spot and fix a wrong shadow or reflection",
            "Explain why you will not change a product's colour or size",
          ],
          resources: [
            {
              title: "Google Cloud: Image generation prompt guide",
              url: "https://cloud.google.com/vertex-ai/generative-ai/docs/image/img-gen-prompt-guide",
              kind: "Docs",
            },
            { title: "Canva Design School", url: "https://www.canva.com/designschool/", kind: "Course" },
          ],
        },
        {
          id: "ai-tools",
          title: "Choosing tools: Flow, Seedance and others",
          summary:
            "Comparing tools by output quality, free limits, cost per clip, phone access, region and terms of use. Google Flow uses Google's Veo models, and Seedance is ByteDance's video model offered through Dreamina and CapCut; both change often, so learn to compare rather than memorise.",
          duration: "3 hours",
          level: "recommended",
          concepts: [
            "Free daily credits versus paid plans",
            "Region and age limits",
            "Commercial use in the terms",
            "Watermarks and content credentials",
            "Testing a tool with one small job first",
          ],
          checks: [
            "Compare two tools on the same prompt and pick one with reasons",
            "Find whether a tool's terms allow commercial use of what you make",
            "Work out the credit cost of a client job before you quote",
          ],
          resources: [
            { title: "Google Flow Help Center", url: "https://support.google.com/flow/", kind: "Docs" },
            { title: "CapCut Newsroom: Dreamina Seedance 2.0", url: "https://www.capcut.com/newsroom/dreamina-seedance-2", kind: "Article" },
            { title: "ByteDance Seed: Seedance", url: "https://seed.bytedance.com/en/seedance", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Product visuals for a handmade jewellery seller",
        brief:
          "A home-based seller of handmade jewellery wants new visuals for Facebook and Instagram but cannot afford a photo studio. Photograph a few real items (or your own objects) on a phone, then use AI for scenes and backgrounds while keeping each item true to life. Use a made-up shop name.",
        deliverables: [
          "Six product images in square and vertical formats, built from real photos",
          "One short AI clip of 5 to 8 seconds showing an item in a scene",
          "A prompt log for every final image",
          "A note confirming the products were not altered in shape, size or colour",
        ],
        duration: "1 week",
      },
    },
    {
      id: "ai-finish",
      title: "Finishing in a normal editor",
      summary: "Turn raw AI clips into a finished promo with real text, sound and rights you can prove.",
      topics: [
        {
          id: "ai-edit",
          title: "Editing AI clips",
          summary:
            "Choosing the best takes, cutting around glitches, matching colour between clips and adding pacing. Raw AI clips rarely work alone; editing is where they become an advert.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Selecting takes",
            "Cutting around glitches",
            "Colour matching between tools",
            "Mixing AI shots with real footage",
            "Upscaling with care",
          ],
          checks: [
            "Cut six AI clips into a 20-second promo that feels like one piece",
            "Hide a glitch with a cut instead of hoping no one notices",
            "Match the colour of clips made in two different tools",
          ],
          resources: [
            {
              title: "DaVinci Resolve training (free official guides)",
              url: "https://www.blackmagicdesign.com/products/davinciresolve/training",
              kind: "Course",
            },
            { title: "CapCut Help Center", url: "https://www.capcut.com/help/", kind: "Docs" },
          ],
        },
        {
          id: "ai-text",
          title: "Real text, Bangla and branding",
          summary:
            "Adding prices, offers, logos and Bangla text in an editor instead of trusting the AI to spell them. AI often garbles letters, especially Bangla, and a wrong price or spelling in an ad is a real problem for a client.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Removing or covering AI text",
            "Bangla fonts that render correctly",
            "Brand colours and logos",
            "Captions for sound-off viewing",
          ],
          checks: [
            "Replace garbled AI text with clean Bangla and English text",
            "Add the client's real logo instead of an AI version",
            "Proofread every word and number on screen before delivery",
          ],
          resources: [
            { title: "Noto Sans Bengali on Google Fonts", url: "https://fonts.google.com/noto/specimen/Noto+Sans+Bengali", kind: "Docs" },
            { title: "Canva Design School", url: "https://www.canva.com/designschool/", kind: "Course" },
          ],
        },
        {
          id: "ai-voice-music",
          title: "Voice and music rights",
          summary:
            "Using AI voices, voice actors and music legally: no cloning a voice without written consent, and only music with a licence for commercial use. A cloned voice or unlicensed track can get a video removed and harm real people.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Consent before cloning any voice",
            "Tool terms for commercial use",
            "Licensed and royalty-free music",
            "Keeping licence records",
          ],
          checks: [
            "Explain why you will not clone a celebrity's or client's voice without written consent",
            "Find a music track licensed for a client ad and save the proof",
            "Check that a voice tool's plan allows commercial use",
          ],
          resources: [
            { title: "ElevenLabs: Prohibited use policy", url: "https://elevenlabs.io/use-policy", kind: "Docs" },
            { title: "YouTube Help: Audio Library", url: "https://support.google.com/youtube/answer/3376882", kind: "Docs" },
            { title: "Creative Commons: About CC licences", url: "https://creativecommons.org/cc-licenses/", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "A 20-second promo for a café's new drink",
        brief:
          "A small café wants a short promo for a new seasonal drink to post as a reel. Combine a real phone photo or clip of a drink with AI-generated scenes, then finish it in an editor with real text and licensed music. Use a made-up café name.",
        deliverables: [
          "A 15 to 20 second vertical promo with Bangla or English captions",
          "All prices, names and logos added in the editor, not generated",
          "A licence note for music and any voice used",
          "A short list of which shots are AI-generated and which are real",
        ],
        duration: "1 week",
      },
    },
    {
      id: "ai-ethics",
      title: "Labels, ethics and judgement",
      summary: "Follow platform rules, protect people and know when to say no to AI.",
      topics: [
        {
          id: "ai-label",
          title: "Platform rules on labelling AI content",
          summary:
            "What YouTube, Facebook, Instagram and TikTok ask you to disclose, and how invisible watermarks and content credentials work. Hiding realistic AI content can lead to removed posts or penalties for a client's page.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Disclosing realistic altered or synthetic content",
            "AI labels on Meta platforms and TikTok",
            "Invisible watermarks such as SynthID",
            "Content Credentials (C2PA)",
          ],
          checks: [
            "Turn on the right AI disclosure when uploading to YouTube",
            "Explain to a client why a realistic AI clip needs a label",
            "Tell which platforms may add a label automatically",
          ],
          resources: [
            { title: "YouTube Help: Disclosing altered or synthetic content", url: "https://support.google.com/youtube/answer/14328491", kind: "Docs" },
            {
              title: "Meta: Approach to labelling AI-generated content",
              url: "https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/",
              kind: "Article",
            },
            { title: "TikTok Help: AI-generated content", url: "https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content", kind: "Docs" },
          ],
        },
        {
          id: "ai-when-not",
          title: "When not to use AI",
          summary:
            "Knowing when AI is the wrong tool: fake customer reviews, real people who did not agree, news-like scenes, medical or financial claims, and products that must be shown exactly. Saying no protects the client, the viewers and your own name.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Consent of real people",
            "Fake testimonials and misleading ads",
            "Copyrighted characters and brands",
            "Client data in AI tools",
            "Offering an honest alternative",
          ],
          checks: [
            "Turn down a request for a fake customer testimonial and suggest a real one",
            "Explain why you will not upload a client's private files to a free AI tool",
            "Decide whether a brief needs real photography instead of AI",
          ],
          resources: [
            {
              title: "Google: Generative AI prohibited use policy",
              url: "https://policies.google.com/terms/generative-ai/use-policy",
              kind: "Docs",
            },
            { title: "U.S. Copyright Office: Copyright and AI", url: "https://www.copyright.gov/ai/", kind: "Article" },
            { title: "Content Credentials", url: "https://contentcredentials.org/", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Campaign and AI-use note for a coaching centre",
        brief:
          "A local coaching centre wants three social visuals and one short clip for admission season. Decide which parts suit AI and which need real photos of real students with consent, then deliver the campaign with a clear AI-use note. Use a made-up centre name and no real students' faces unless you have their permission.",
        deliverables: [
          "Three visuals and one 10 to 15 second clip, labelled as platforms require",
          "A one-page AI-use note listing tools, what was generated and what was real",
          "A short list of requests you advised against, with reasons",
          "A licence and consent folder for all music, voices and people",
        ],
        duration: "1 week",
      },
    },
  ],
};
