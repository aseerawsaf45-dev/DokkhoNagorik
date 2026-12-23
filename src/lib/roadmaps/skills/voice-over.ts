import type { PublicRoadmap } from "../types";

export const voiceOverRoadmap: PublicRoadmap = {
  slug: "voice-over",
  kind: "skill",
  group: "Photo and audio",
  interests: ["Voice-over and Audio"],
  title: "Voice-over and audio editing",
  bangla: "ভয়েস-ওভার ও অডিও এডিটিং",
  audience:
    "For people who want to record voice-overs for ads, explainers and training videos, or edit podcasts and audio for small businesses and creators.",
  summary:
    "Recording clean voice at home on a budget, reading scripts well in Bangla and English, and cleaning, editing and delivering audio that clients can use straight away. You start with a phone and Audacity and move up to Reaper, Adobe Audition or similar tools.",
  prerequisites:
    "A phone with a voice recorder app and wired earphones. A computer helps from the editing stage onwards; a USB microphone is useful but not required at the start.",
  outcomes: [
    "Record clear voice at home with a phone or USB microphone and a treated corner",
    "Read Bangla and English scripts with natural pace, clear pronunciation and the right tone",
    "Remove noise, mistakes and mouth sounds without making the voice sound processed",
    "Edit a podcast episode with music, balanced levels and the right loudness",
    "Deliver files in the formats, names and versions a client asks for",
  ],
  tools: [
    "A phone voice recorder app or BandLab",
    "Audacity (free)",
    "Wired earphones or closed-back headphones",
    "A USB microphone, when you are ready to upgrade",
  ],
  software: [
    { name: "BandLab", stage: "start", free: true, phone: true, use: "Record and do simple multitrack edits on a phone." },
    { name: "Audacity", stage: "start", free: true, use: "Record, cut, clean and export voice on a computer." },
    { name: "Ocenaudio", stage: "start", free: true, use: "Simple, fast editing of single voice files." },
    { name: "Adobe Podcast Enhance Speech", stage: "grow", free: true, use: "Quick AI clean-up of noisy speech recordings." },
    { name: "Descript", stage: "grow", free: true, use: "Edit podcasts and interviews by editing the transcript." },
    { name: "Reaper", stage: "pro", use: "Affordable full audio workstation for voice and podcast work." },
    { name: "Adobe Audition", stage: "pro", use: "Professional cleanup, spectral repair and loudness matching." },
    { name: "iZotope RX", stage: "pro", use: "Specialist repair for clicks, hum, noise and room echo." },
  ],
  sections: [
    {
      id: "vo-start",
      title: "Recording at home",
      summary: "Get clean, usable recordings from a phone or a cheap microphone in an ordinary room.",
      topics: [
        {
          id: "vo-space",
          title: "Choosing and treating a recording space",
          summary:
            "Finding the quietest spot at home and softening echo with blankets, cushions, clothes or a wardrobe. A quiet, dead-sounding room matters more than an expensive microphone.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Echo versus background noise",
            "Soft surfaces and corners",
            "Fans, traffic and generators",
            "Recording at quiet times of day",
          ],
          checks: [
            "Compare recordings from three spots at home and pick the best one with reasons",
            "Reduce echo in a room using only things you already own",
            "Plan recording around noisy times such as traffic or call to prayer",
          ],
          resources: [
            { title: "Audacity Manual: Your first recording", url: "https://manual.audacityteam.org/man/tutorial_your_first_recording.html", kind: "Docs" },
            { title: "Transom: Tools and techniques for audio storytelling", url: "https://transom.org/tools/", kind: "Article" },
          ],
        },
        {
          id: "vo-gear",
          title: "Phone and USB microphone technique",
          summary:
            "Mic distance, angle, gain and avoiding pops and clipping, whether you use a phone or a USB microphone. Good technique at the source saves hours of repair later.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Distance and angle to the mic",
            "Input gain and clipping",
            "Plosives and a simple pop filter",
            "Monitoring with headphones",
            "When to upgrade gear",
          ],
          checks: [
            "Set gain so loud words never clip",
            "Record a phrase with hard P and B sounds without pops",
            "Keep the same distance and tone across a ten-minute read",
          ],
          resources: [
            {
              title: "Audacity Support: Recording your voice and microphone",
              url: "https://support.audacityteam.org/basics/recording-your-voice-and-microphone",
              kind: "Docs",
            },
            { title: "Audacity Manual: Your first recording", url: "https://manual.audacityteam.org/man/tutorial_your_first_recording.html", kind: "Docs" },
          ],
        },
        {
          id: "vo-record",
          title: "First recordings and file basics",
          summary:
            "Recording in a phone app or Audacity, choosing a format and naming takes so you can find them later. Clients expect clean, clearly named files, not a phone's default names.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "WAV versus MP3",
            "Sample rate and bit depth, simply",
            "Room tone",
            "Takes, slates and file names",
          ],
          checks: [
            "Record a one-minute read as a WAV file with a clear name",
            "Record ten seconds of room tone before each session",
            "Move files from phone to computer without losing quality",
          ],
          resources: [
            { title: "Audacity Support", url: "https://support.audacityteam.org/", kind: "Docs" },
            { title: "BandLab", url: "https://www.bandlab.com/", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Find your best recording spot",
        brief: "Record the same 20-second script in three places at home and compare the sound.",
        deliverables: ["Three labelled recordings", "Your chosen spot, with reasons", "Final clean take in the right file format"],
        duration: "1 week",
      },
    },
    {
      id: "vo-voice",
      title: "Voice and script",
      summary: "Use your voice well and read Bangla and English scripts so they sound natural.",
      topics: [
        {
          id: "vo-technique",
          title: "Breath, pace and looking after your voice",
          summary:
            "Breathing from the belly, warming up, controlling pace and protecting your voice over long sessions. A steady, healthy voice lets you finish long scripts with the same quality at the end as at the start.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Breath support",
            "Warm-ups",
            "Pace and pauses",
            "Water, rest and avoiding strain",
            "Smiling and energy in the voice",
          ],
          checks: [
            "Read a 60-second script at a steady, comfortable pace",
            "Use pauses to make the key message stand out",
            "Record for 30 minutes without your voice getting rough",
          ],
          resources: [
            { title: "Transom: Tools and techniques for audio storytelling", url: "https://transom.org/tools/", kind: "Article" },
            { title: "10 Minute School: Skills courses", url: "https://10minuteschool.com/skills/", kind: "Course", bangla: true },
          ],
        },
        {
          id: "vo-script",
          title: "Reading scripts in Bangla and English",
          summary:
            "Marking a script for stress and breaths, checking pronunciation of names and numbers, and switching cleanly between Bangla and English. Mispronouncing a brand or place name is the quickest way to lose a client's trust.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Marking breaths and emphasis",
            "Standard Bangla pronunciation",
            "English names and brand names",
            "Numbers, dates and prices",
            "Asking the client before guessing",
          ],
          checks: [
            "Mark up a script and read it with the stresses you planned",
            "Read a script with mixed Bangla and English without awkward breaks",
            "Make a pronunciation list for names and confirm it with the client",
          ],
          resources: [
            { title: "10 Minute School: Skills courses", url: "https://10minuteschool.com/skills/", kind: "Course", bangla: true },
            { title: "Muktopaath (government e-learning, Bangla)", url: "https://muktopaath.gov.bd/", kind: "Course", bangla: true },
          ],
        },
        {
          id: "vo-styles",
          title: "Reading styles for different jobs",
          summary:
            "The difference between an upbeat ad, a calm explainer, a training narration and a phone menu message. Being able to change style on request lets you take more kinds of work.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "Ad reads and timing to 15 or 30 seconds",
            "Explainer and training narration",
            "Phone menu and announcement messages",
            "Taking direction",
          ],
          checks: [
            "Read the same script in two clearly different styles",
            "Fit an ad read into exactly 30 seconds",
            "Change your delivery after one note from a client",
          ],
          resources: [
            { title: "Transom: Tools and techniques for audio storytelling", url: "https://transom.org/tools/", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Voice demo for local businesses",
        brief:
          "Make a short demo you could send to small businesses in your area, such as a pharmacy, a coaching centre and an online shop. Write your own short scripts for made-up businesses and record them at home in Bangla and English.",
        deliverables: [
          "A 60 to 90 second demo with at least four short reads in different styles",
          "At least one Bangla and one English read",
          "The scripts with your breath and stress marks",
          "Clean WAV and MP3 versions with clear file names",
        ],
        duration: "1 week",
      },
    },
    {
      id: "vo-edit",
      title: "Editing and cleaning audio",
      summary: "Cut, clean and balance voice so it sounds natural and professional.",
      topics: [
        {
          id: "vo-editing",
          title: "Cutting mistakes, breaths and clicks",
          summary:
            "Removing retakes, long pauses and mouth sounds while keeping speech natural. Clean edits are invisible; bad ones make a voice sound chopped and cheap.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Choosing the best take",
            "Cutting at zero crossings",
            "Lowering rather than deleting breaths",
            "Crossfades and room tone",
            "Keyboard shortcuts",
          ],
          checks: [
            "Edit a five-minute read with retakes into one smooth file",
            "Remove mouth clicks without changing the voice",
            "Fill gaps with room tone so silence sounds natural",
          ],
          resources: [
            {
              title: "Audacity manual: Editing an existing file",
              url: "https://manual.audacityteam.org/man/tutorial_editing_an_existing_file.html",
              kind: "Docs",
            },
            { title: "Reaper user guide", url: "https://www.reaper.fm/userguide.php", kind: "Docs" },
          ],
        },
        {
          id: "vo-cleanup",
          title: "Noise reduction, EQ and compression",
          summary:
            "Reducing steady background noise, shaping tone with EQ and evening out levels with compression. Used gently, these tools make a home recording sound close to studio quality; overused, they make it sound robotic.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Noise profile and reduction amount",
            "High-pass filter and EQ",
            "Compression, simply",
            "Order of effects",
            "Listening on phone speakers and headphones",
          ],
          checks: [
            "Remove fan noise without a watery or robotic sound",
            "Use EQ to reduce boominess in a voice",
            "Even out loud and quiet words with a compressor",
          ],
          resources: [
            { title: "Audacity manual: Noise Reduction", url: "https://manual.audacityteam.org/man/noise_reduction.html", kind: "Docs" },
            { title: "Audacity manual: Compressor", url: "https://manual.audacityteam.org/man/compressor.html", kind: "Docs" },
            {
              title: "Adobe Help: Reduce noise and restore audio in Audition",
              url: "https://helpx.adobe.com/audition/desktop/effects-reference/noise-reduction-restoration-effects.html",
              kind: "Docs",
            },
          ],
        },
        {
          id: "vo-loudness",
          title: "Levels and loudness",
          summary:
            "Setting peak and loudness levels so audio sounds consistent with other content on each platform. Files that are too quiet or too loud get rejected or turned down automatically.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Peaks versus loudness",
            "LUFS, simply",
            "Normalise and loudness normalisation",
            "Platform targets",
          ],
          checks: [
            "Bring a file to a target loudness a client or platform gives you",
            "Make sure peaks stay below the limit you set",
            "Match the loudness of two voices recorded on different days",
          ],
          resources: [
            {
              title: "Audacity manual: Loudness Normalization",
              url: "https://manual.audacityteam.org/man/loudness_normalization.html",
              kind: "Docs",
            },
            { title: "Apple Podcasts: Audio requirements", url: "https://podcasters.apple.com/support/893-audio-requirements", kind: "Docs" },
          ],
        },
        {
          id: "vo-ai",
          title: "AI clean-up tools and voice cloning",
          summary:
            "Using AI speech enhancement when a recording is poor, and understanding the rules around AI and cloned voices. AI can rescue a bad file, but cloning anyone's voice without consent is wrong and often against the tool's terms.",
          duration: "2 hours",
          level: "optional",
          concepts: [
            "AI speech enhancement",
            "Artefacts and over-processing",
            "Consent for voice cloning",
            "Telling clients when AI was used",
          ],
          checks: [
            "Clean a noisy file with an AI tool and judge whether it still sounds natural",
            "Explain why you will not clone a voice without written consent",
          ],
          resources: [
            { title: "Adobe Podcast: Enhance Speech", url: "https://podcast.adobe.com/enhance", kind: "Practice" },
            { title: "ElevenLabs: Prohibited use policy", url: "https://elevenlabs.io/use-policy", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Clean-up job for a training video",
        brief:
          "A small pharmacy chain recorded staff training audio on a phone in a noisy back room. Using your own practice recording made in similar conditions, clean and edit it so it is clear and pleasant to listen to. Use a made-up business name and no real staff or customer details.",
        deliverables: [
          "A cleaned and edited voice file of 3 to 5 minutes",
          "A before and after sample of 30 seconds each",
          "A short note listing each effect used and its settings",
          "WAV and MP3 exports at the loudness the brief asks for",
        ],
        duration: "1 week",
      },
    },
    {
      id: "vo-client",
      title: "Podcasts and client delivery",
      summary: "Edit full podcast episodes and deliver work the way clients expect.",
      topics: [
        {
          id: "vo-podcast",
          title: "Podcast editing",
          summary:
            "Editing interviews and multi-speaker episodes with intro music, balanced voices and tight pacing. Podcast editing is steady, repeat work once a creator trusts you.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Multitrack editing",
            "Balancing several voices",
            "Remote recording problems",
            "Intro, outro and music beds",
            "Show notes and chapter times",
          ],
          checks: [
            "Edit a 20-minute two-person conversation into a tight episode",
            "Balance a loud and a quiet speaker so neither needs volume changes",
            "Write show notes with times for the main topics",
          ],
          resources: [
            { title: "Descript Help Center", url: "https://help.descript.com/hc/en-us", kind: "Docs" },
            { title: "Reaper video tutorials", url: "https://www.reaper.fm/videos.php", kind: "Video" },
            { title: "Apple Podcasts: Audio requirements", url: "https://podcasters.apple.com/support/893-audio-requirements", kind: "Docs" },
          ],
        },
        {
          id: "vo-delivery",
          title: "Delivering files, revisions and rights",
          summary:
            "Agreeing formats, file names, number of revisions and how the client may use your voice. Clear agreements prevent unpaid extra work and stop your voice being reused in ways you did not agree to.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Delivery formats and naming",
            "Pickups and revision rounds",
            "Usage rights for your voice",
            "Music licences",
            "Keeping client scripts private",
          ],
          checks: [
            "Deliver a job with files named exactly as the client asked",
            "Write a simple agreement covering revisions and usage",
            "Record pickups that match the original session in tone and level",
          ],
          resources: [
            { title: "YouTube Help: Audio Library", url: "https://support.google.com/youtube/answer/3376882", kind: "Docs" },
            { title: "Creative Commons: About CC licences", url: "https://creativecommons.org/cc-licenses/", kind: "Docs" },
            { title: "Freesound: Help and licences", url: "https://freesound.org/help/faq/", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Pilot episode for a neighbourhood bookshop podcast",
        brief:
          "A small bookshop wants to start a podcast where the owner talks with local readers about books. Record a short conversation with a friend (with their permission), then edit it into a pilot episode. Use a made-up shop name.",
        deliverables: [
          "A 10 to 15 minute edited episode with intro and outro music",
          "Balanced voices at a loudness suitable for podcast platforms",
          "Show notes with topic times in Bangla or English",
          "A licence note for the music and a signed consent note from your guest",
        ],
        duration: "2 weeks",
      },
    },
  ],
};
