import type { PublicRoadmap } from "../types";

export const translationSubtitlingRoadmap: PublicRoadmap = {
  slug: "translation-subtitling",
  kind: "skill",
  group: "Writing and language",
  interests: ["Translation and Subtitles"],
  title: "Translation and subtitling",
  bangla: "অনুবাদ ও সাবটাইটেল",
  audience:
    "For people who read and write Bangla and English well and want to translate documents, transcribe audio and write subtitles for videos.",
  summary:
    "Bangla typing in Unicode, translating meaning and tone between Bangla and English, proofreading and transcription, then subtitle files with correct timing and line length, and finally glossaries, machine translation and CAT tools used the way professionals do.",
  prerequisites:
    "Good reading and writing in both Bangla and English. A computer is needed for subtitle tools; a phone is enough for typing and translation practice.",
  outcomes: [
    "Translate between Bangla and English so the meaning and tone are right, not just the words",
    "Type clean Unicode Bangla and fix text written in older non-Unicode fonts",
    "Transcribe audio accurately and turn it into well-timed subtitle files",
    "Keep a terminology list and use machine translation and CAT tools responsibly",
    "Handle client documents and videos confidentially",
  ],
  tools: [
    "Google Docs with Bangla input (Avro Keyboard, Google Input Tools or Gboard)",
    "Subtitle Edit or Aegisub",
    "Headphones for transcription",
    "A CAT tool such as Smartcat or memoQ, at the professional stage",
  ],
  software: [
    { name: "Google Docs", stage: "start", free: true, phone: true, use: "Write, share and comment on translations, with voice typing." },
    { name: "Avro Keyboard", stage: "start", free: true, use: "Phonetic Bangla typing in Unicode on Windows." },
    { name: "Gboard", stage: "start", free: true, phone: true, use: "Bangla and English typing on a phone." },
    { name: "Google Input Tools", stage: "start", free: true, use: "Type Bangla by sound in the browser and Google services." },
    { name: "oTranscribe", stage: "start", free: true, use: "Play audio and type a transcript in the same browser window." },
    { name: "Subtitle Edit", stage: "grow", free: true, use: "Create, time, check and convert subtitle files." },
    { name: "Aegisub", stage: "grow", free: true, use: "Precise subtitle timing against the audio waveform, plus styled subtitles." },
    { name: "Smartcat", stage: "pro", use: "Browser-based CAT tool with translation memory and glossaries." },
    { name: "memoQ", stage: "pro", use: "Desktop CAT tool used by many translation agencies." },
  ],
  sections: [
    {
      id: "ts-language",
      title: "Bangla and English on the page",
      summary: "Type both languages cleanly and learn to translate meaning, tone and style.",
      topics: [
        {
          id: "ts-typing",
          title: "Bangla typing and Unicode",
          summary:
            "Typing Bangla in Unicode with a phonetic or fixed layout, and recognising older non-Unicode text that breaks when copied. Clients need text that displays correctly on websites, phones and subtitles, and that only works with Unicode.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "What Unicode is and why it matters",
            "Phonetic and fixed keyboard layouts",
            "Conjuncts (যুক্তাক্ষর) and vowel signs",
            "Older non-Unicode fonts and converting text",
            "Unicode Bangla fonts such as Noto Sans Bengali",
          ],
          checks: [
            "Type a page of Bangla with correct conjuncts at a steady speed",
            "Tell whether a piece of Bangla text is Unicode or an older encoding",
            "Convert old-font text to Unicode and check that nothing changed",
          ],
          resources: [
            { title: "OmicronLab: Avro Keyboard", url: "https://www.omicronlab.com/avro-keyboard.html", kind: "Docs" },
            { title: "Google Input Tools", url: "https://www.google.com/inputtools/", kind: "Docs" },
            { title: "Unicode: Bengali code chart (PDF)", url: "https://www.unicode.org/charts/PDF/U0980.pdf", kind: "Docs" },
          ],
        },
        {
          id: "ts-meaning",
          title: "Translating meaning, not words",
          summary:
            "Reading the whole sentence, understanding what it means and rewriting it naturally in the other language. Word-for-word translation sounds strange, and clients notice straight away.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Source text and target text",
            "Idioms and sayings",
            "Sentence order in Bangla and English",
            "Names, numbers, dates and units",
            "Cultural references that need adapting",
          ],
          checks: [
            "Translate a paragraph both ways so a native reader finds it natural",
            "Explain three places where you changed the structure to keep the meaning",
            "Handle names, dates and money amounts consistently",
          ],
          resources: [
            {
              title: "Microsoft: Localization style guides (includes Bangla)",
              url: "https://learn.microsoft.com/en-us/globalization/reference/microsoft-style-guides",
              kind: "Docs",
            },
            { title: "Bangla Academy", url: "https://banglaacademy.gov.bd/", kind: "Article", bangla: true },
          ],
        },
        {
          id: "ts-tone",
          title: "Tone, register and audience",
          summary:
            "Choosing formal or friendly language, আপনি or তুমি, plain or technical words, to suit the reader. A government notice, a product ad and a YouTube vlog each need a different voice.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Formal and informal register",
            "Choosing আপনি, তুমি or তুই",
            "Marketing copy versus instructions",
            "Plain language for wide audiences",
          ],
          checks: [
            "Translate the same message for a bank letter and for a social media post",
            "Justify your choice of register for a given client brief",
            "Keep one register through a whole document",
          ],
          resources: [
            {
              title: "Microsoft: Localization style guides (includes Bangla)",
              url: "https://learn.microsoft.com/en-us/globalization/reference/microsoft-style-guides",
              kind: "Docs",
            },
            { title: "10 Minute School: Skills courses", url: "https://10minuteschool.com/skills/", kind: "Course", bangla: true },
          ],
        },
        {
          id: "ts-proof",
          title: "Proofreading and self-checking",
          summary:
            "Checking your own work for missed lines, spelling, numbers and consistency before delivery. A translation with small errors loses trust, even when the meaning is good.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Reading against the source line by line",
            "Spelling and punctuation in both languages",
            "Checking numbers, names and links",
            "Reading aloud for flow",
            "A personal checklist",
          ],
          checks: [
            "Find planted errors in a two-page translation",
            "Use a written checklist before every delivery",
            "Spot when a sentence from the source was skipped",
          ],
          resources: [
            {
              title: "Purdue OWL: Proofreading",
              url: "https://owl.purdue.edu/owl/general_writing/the_writing_process/proofreading/index.html",
              kind: "Article",
            },
          ],
        },
      ],
      project: {
        title: "Two-way leaflet for a pharmacy",
        brief:
          "A neighbourhood pharmacy wants a leaflet about safe medicine storage in both Bangla and English. Write a short English text yourself (or use one you have rights to) and translate it into natural Bangla, then translate a short Bangla notice into English. Use a made-up pharmacy name and no medical claims you cannot check.",
        deliverables: [
          "A one-page Bangla translation in Unicode, laid out in Google Docs",
          "A one-page English translation of a Bangla notice",
          "A short note explaining your register and any phrases you adapted",
          "Your proofreading checklist, ticked",
        ],
        duration: "1 week",
      },
    },
    {
      id: "ts-subtitles",
      title: "Transcription and subtitles",
      summary: "Turn speech into accurate text and then into subtitles that are easy to read.",
      topics: [
        {
          id: "ts-transcribe",
          title: "Transcription",
          summary:
            "Typing exactly what people say, marking speakers and unclear parts, in clean or full style as the client asks. Transcripts are the base for subtitles and translation, and are a paid job on their own.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Clean verbatim and full verbatim",
            "Speaker labels and timestamps",
            "Marking unclear audio",
            "Mixed Bangla and English speech",
            "Checking auto transcripts by ear",
          ],
          checks: [
            "Transcribe five minutes of interview audio with speaker labels",
            "Correct an automatic transcript by listening to the whole clip",
            "Mark unclear words honestly instead of guessing",
          ],
          resources: [
            { title: "oTranscribe", url: "https://otranscribe.com/", kind: "Practice" },
            { title: "Google Docs Help: Type and edit with your voice", url: "https://support.google.com/docs/answer/4492226", kind: "Docs" },
          ],
        },
        {
          id: "ts-subtitle-rules",
          title: "Subtitle timing, line length and reading speed",
          summary:
            "How long a subtitle stays on screen, how many characters fit on a line and where to break lines. Viewers must read without missing the picture, so platforms and clients give strict rules.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "In and out times",
            "Characters per line and per second",
            "Line breaks at natural phrases",
            "Shot changes",
            "Subtitles versus captions for deaf viewers",
          ],
          checks: [
            "Follow a given style guide for line length and reading speed",
            "Split long speech into subtitles that break at natural points",
            "Explain what captions add for deaf and hard-of-hearing viewers",
          ],
          resources: [
            { title: "BBC Subtitle Guidelines", url: "https://www.bbc.co.uk/accessibility/forproducts/guides/subtitles/", kind: "Docs" },
            {
              title: "Netflix: Timed Text Style Guide, general requirements",
              url: "https://partnerhelp.netflixstudios.com/hc/en-us/articles/215758617-Timed-Text-Style-Guide-General-Requirements",
              kind: "Docs",
            },
            { title: "W3C WAI: Captions and subtitles", url: "https://www.w3.org/WAI/media/av/captions/", kind: "Article" },
          ],
        },
        {
          id: "ts-subtitle-tools",
          title: "Subtitle Edit and Aegisub",
          summary:
            "Creating subtitle files, timing them against the audio waveform and checking for errors before export. Good tools make timing faster and catch overlaps and long lines you would miss by eye.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "SRT and other subtitle formats",
            "Waveform timing",
            "Error checks for overlaps and long lines",
            "Bangla fonts in styled subtitles",
            "Uploading subtitles to YouTube",
          ],
          checks: [
            "Time a three-minute clip from a transcript in Subtitle Edit or Aegisub",
            "Fix every warning the tool shows before export",
            "Upload an SRT to YouTube and check it on a phone",
          ],
          resources: [
            { title: "Subtitle Edit help", url: "https://www.nikse.dk/subtitleedit/help", kind: "Docs" },
            { title: "Aegisub manual", url: "https://aegisub.org/docs/latest/", kind: "Docs" },
            { title: "YouTube Help: Add subtitles and captions", url: "https://support.google.com/youtube/answer/2734796", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Bangla and English subtitles for a creator video",
        brief:
          "A small education creator wants a three to five minute explainer video subtitled in both languages. Use a video you recorded yourself or one you have permission to use, and make a made-up channel name for the brief.",
        deliverables: [
          "A clean transcript with speaker labels",
          "A Bangla SRT and an English SRT that follow one written style guide",
          "A report from your subtitle tool showing no timing or length errors",
          "A short note on any lines you shortened or adapted, and why",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "ts-pro",
      title: "Working like a professional",
      summary: "Stay consistent on big jobs, use machines carefully and protect your clients.",
      topics: [
        {
          id: "ts-terms",
          title: "Terminology lists and style guides",
          summary:
            "Keeping a glossary of agreed terms and following the client's style rules on every file. Consistent terms are what agencies check first on long or repeat jobs.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "Building a two-column glossary",
            "Do-not-translate terms such as brand names",
            "Client style guides",
            "Asking good questions before you start",
          ],
          checks: [
            "Build a glossary of 40 terms for one subject such as banking or health",
            "Apply a style guide to a document and list where you followed it",
            "Write a short list of questions for a client before a big job",
          ],
          resources: [
            {
              title: "Microsoft Terminology resources",
              url: "https://learn.microsoft.com/en-us/globalization/reference/microsoft-terminology",
              kind: "Docs",
            },
            {
              title: "Microsoft: Localization style guides (includes Bangla)",
              url: "https://learn.microsoft.com/en-us/globalization/reference/microsoft-style-guides",
              kind: "Docs",
            },
          ],
        },
        {
          id: "ts-mt",
          title: "Using machine translation responsibly",
          summary:
            "Using tools such as Google Translate as a draft, then editing every line, and telling the client when you did. Machine output often gets Bangla grammar, tone and names wrong, and some clients do not allow it at all.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Post-editing a machine draft",
            "Common machine errors in Bangla",
            "When not to use machine translation",
            "Telling the client how you work",
            "Never pasting confidential text into public tools",
          ],
          checks: [
            "Post-edit a machine translation and list the error types you fixed",
            "Explain to a client when machine translation is and is not suitable",
            "Check a client's rules on AI and machine tools before you start",
          ],
          resources: [
            { title: "Google Translate Help", url: "https://support.google.com/translate", kind: "Docs" },
          ],
        },
        {
          id: "ts-cat",
          title: "CAT tools and translation memory",
          summary:
            "Working in tools such as Smartcat or memoQ that split text into segments, remember past translations and check terms. Agencies often send work inside these tools, so knowing one opens more jobs.",
          duration: "6 hours",
          level: "recommended",
          concepts: [
            "Segments and source and target panes",
            "Translation memory",
            "Glossaries inside the tool",
            "Quality checks",
            "Exporting the finished file",
          ],
          checks: [
            "Translate a document in Smartcat and export it in the original format",
            "Reuse a translation memory on a second, similar document",
            "Run the tool's quality check and fix what it finds",
          ],
          resources: [
            { title: "Smartcat Help Center", url: "https://help.smartcat.com/", kind: "Docs" },
            { title: "memoQ documentation", url: "https://docs.memoq.com/", kind: "Docs" },
          ],
        },
        {
          id: "ts-confidential",
          title: "Confidentiality, rights and honest quoting",
          summary:
            "Keeping client documents private, deleting files when a job ends and only translating or subtitling content the client has rights to. Certificates, legal papers and unreleased videos are sensitive, and a leak can end your career.",
          duration: "2 hours",
          level: "core",
          concepts: [
            "Non-disclosure agreements",
            "Safe storage and deleting files",
            "Who owns the content and the translation",
            "Not taking work you cannot do well",
          ],
          checks: [
            "Explain how you store, share and delete client files",
            "Read a simple NDA and list what it asks you to do",
            "Decline or refer a job outside your skill level politely",
          ],
          resources: [
            {
              title: "Google Drive Help: Share and manage access to files",
              url: "https://support.google.com/drive/answer/2494822",
              kind: "Docs",
            },
          ],
        },
        {
          id: "ts-fields",
          title: "Common document types",
          summary:
            "Getting to know frequent jobs such as certificates, forms, product listings, research summaries and app text. Each type has its own layout and wording rules, and specialising helps you win repeat clients.",
          duration: "4 hours",
          level: "optional",
          concepts: [
            "Keeping layout in forms and certificates",
            "Short text for apps and websites",
            "Product listings",
            "Choosing one subject to specialise in",
          ],
          checks: [
            "Translate a sample form and keep its layout",
            "Translate app button text within a character limit",
            "Pick one subject area and build a starter glossary for it",
          ],
          resources: [
            {
              title: "Microsoft Terminology resources",
              url: "https://learn.microsoft.com/en-us/globalization/reference/microsoft-terminology",
              kind: "Docs",
            },
          ],
        },
      ],
      project: {
        title: "Translation kit for an online craft shop",
        brief:
          "A small shop selling handmade nakshi kantha wants its product pages and customer messages in English for buyers abroad. Write sample Bangla product text yourself and work through it the way an agency would. Use a made-up shop name.",
        deliverables: [
          "A glossary of at least 30 terms, including words you chose not to translate",
          "Ten product descriptions translated in a CAT tool, with the translation memory saved",
          "One machine-translated description with your post-edits tracked, and a note telling the client how you used the tool",
          "A short confidentiality note explaining how you handled and deleted the files",
        ],
        duration: "2 weeks",
      },
    },
  ],
};
