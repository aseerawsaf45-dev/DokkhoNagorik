import type { PublicRoadmap } from "../types";

export const videoEditingRoadmap: PublicRoadmap = {
  slug: "video-editing",
  kind: "skill",
  group: "Video and animation",
  interests: ["Video Editing"],
  title: "Video editing",
  bangla: "ভিডিও এডিটিং",
  audience:
    "For people who want to edit reels, product videos and YouTube uploads for small businesses and creators.",
  summary:
    "Cutting a story on a timeline, cleaning up sound, adding captions and exporting for each platform, using free editors, ending with a short video set for a local business.",
  prerequisites:
    "A computer with at least 8 GB of RAM is best; a phone is enough for filming practice clips. No editing experience is needed.",
  outcomes: [
    "Cut raw clips into a short video with a clear start, middle and end",
    "Clean up voice audio and balance it with music",
    "Add titles and Bangla or English captions that are easy to read on a phone",
    "Export the right size and format for Facebook, Instagram and YouTube",
    "Use only music and footage you have the rights to",
  ],
  tools: ["DaVinci Resolve (free version) or Kdenlive or Shotcut", "Audacity", "A phone for filming practice clips"],
  software: [
    { name: "CapCut", stage: "start", free: true, phone: true, use: "Quick edits, captions and reels" },
    { name: "DaVinci Resolve", stage: "start", free: true, use: "Full editing, colour and sound on a computer" },
    { name: "Adobe Premiere Rush", stage: "start", free: true, phone: true, use: "Simple edits that sync between phone and computer" },
    { name: "Adobe Premiere Pro", stage: "grow", use: "The editor most agencies and clients expect" },
    { name: "Audacity", stage: "grow", free: true, use: "Cleaning up voice recordings" },
    { name: "Adobe After Effects", stage: "pro", use: "Titles, motion graphics and effects" },
    { name: "DaVinci Resolve Studio", stage: "pro", use: "Paid version with advanced noise reduction and effects" },
  ],
  sections: [
    {
      id: "ve-start",
      title: "Editing basics",
      summary: "Learn one editor well and use it to tell a short, clear story.",
      topics: [
        {
          id: "ve-story",
          title: "Shots, cuts and pacing",
          summary:
            "Why editors cut where they do, how to open with a hook and how long each shot should stay on screen. Viewers scroll away in seconds, so pacing decides whether a client's video gets watched.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Wide, medium and close-up shots",
            "B-roll",
            "Cutting on action",
            "Hook in the first seconds",
            "Jump cuts",
          ],
          checks: [
            "Plan a 30-second video as a short list of shots before you film",
            "Cut a talking clip so pauses and mistakes are gone but the speech still sounds natural",
            "Explain why you chose your first shot",
          ],
          resources: [
            {
              title: "DaVinci Resolve training (free official guides)",
              url: "https://www.blackmagicdesign.com/products/davinciresolve/training",
              kind: "Course",
            },
          ],
        },
        {
          id: "ve-editor",
          title: "The timeline in a free editor",
          summary:
            "Importing media, cutting, trimming, moving clips across tracks and saving projects. Pick DaVinci Resolve, Kdenlive or Shotcut and learn its shortcuts; speed on the timeline is what lets you take more work.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Project and media bin",
            "Timeline tracks",
            "Blade, trim and ripple delete",
            "Keyboard shortcuts",
            "Saving and backing up projects",
          ],
          checks: [
            "Import clips, build a rough cut and save the project without help",
            "Do common edits with keyboard shortcuts rather than menus",
            "Reopen a project on another day with no missing media",
          ],
          resources: [
            {
              title: "DaVinci Resolve training (free official guides)",
              url: "https://www.blackmagicdesign.com/products/davinciresolve/training",
              kind: "Course",
            },
            { title: "Kdenlive manual: Getting started", url: "https://docs.kdenlive.org/en/getting_started.html", kind: "Docs" },
            { title: "Shotcut tutorial videos", url: "https://shotcut.org/tutorials/", kind: "Video" },
          ],
        },
        {
          id: "ve-audio",
          title: "Sound: voice, music and noise",
          summary:
            "Setting voice levels, reducing background noise and placing music under speech. People forgive average pictures but stop watching when the sound is bad.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Audio levels and peaks",
            "Noise reduction",
            "Music ducking under voice",
            "Room tone and fades",
          ],
          checks: [
            "Remove fan or traffic noise from a voice clip without making it sound robotic",
            "Keep voice clearly above music for a full video",
            "Add fades so no clip starts or ends with a click",
          ],
          resources: [
            { title: "Audacity manual", url: "https://manual.audacityteam.org/", kind: "Docs" },
            {
              title: "DaVinci Resolve training (free official guides)",
              url: "https://www.blackmagicdesign.com/products/davinciresolve/training",
              kind: "Course",
            },
          ],
        },
      ],
      project: {
        title: "Tea stall morning, 45 seconds",
        brief: "Film ten short clips of an everyday place, such as a tea stall or your kitchen, with permission. Cut them into a 45-second video that makes sense without words.",
        deliverables: ["45-second video with at least eight cuts", "Clean background sound or music you may use", "Notes on two cuts you changed and why"],
        duration: "1 week",
      },
    },
    {
      id: "ve-polish",
      title: "Polish and export",
      summary: "Make videos look finished and play correctly on every platform.",
      topics: [
        {
          id: "ve-color",
          title: "Basic colour correction",
          summary:
            "Fixing exposure and white balance and matching shots so they look like one video. Phone footage shot under shop lights often needs this.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "Exposure and contrast",
            "White balance",
            "Matching shots",
            "Scopes, used simply",
          ],
          checks: [
            "Fix a clip that looks too yellow under indoor lights",
            "Make two clips from different phones look like they belong together",
            "Explain the difference between correcting colour and adding a look",
          ],
          resources: [
            {
              title: "DaVinci Resolve training (free official guides)",
              url: "https://www.blackmagicdesign.com/products/davinciresolve/training",
              kind: "Course",
            },
          ],
        },
        {
          id: "ve-text",
          title: "Titles and captions",
          summary:
            "On-screen text, lower thirds and subtitle files in Bangla and English. Many people watch with the sound off, so captions often decide if the message lands.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Safe areas for text",
            "Readable caption size and contrast",
            "Subtitle files such as SRT",
            "Bangla font rendering",
          ],
          checks: [
            "Add burned-in captions that stay readable on a small phone screen",
            "Create an SRT subtitle file and upload it with a video",
            "Keep text away from the parts of a vertical video that app buttons cover",
          ],
          resources: [
            { title: "YouTube Help: Add subtitles and captions", url: "https://support.google.com/youtube/answer/2734796", kind: "Docs" },
            {
              title: "YouTube Help: Supported subtitle and caption files",
              url: "https://support.google.com/youtube/answer/2734698",
              kind: "Docs",
            },
          ],
        },
        {
          id: "ve-export",
          title: "Export settings and formats",
          summary:
            "Resolution, frame rate, aspect ratio and codec for each platform. The right settings keep quality high and file sizes small enough to upload on mobile data.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Vertical, square and wide formats",
            "Resolution and frame rate",
            "H.264 and bitrate",
            "File size versus quality",
          ],
          checks: [
            "Export one edit as a 9:16 reel and a 16:9 YouTube video",
            "Choose a bitrate that keeps quality but keeps the file small",
            "Upload a test video and check it plays correctly on a phone",
          ],
          resources: [
            {
              title: "YouTube Help: Recommended upload encoding settings",
              url: "https://support.google.com/youtube/answer/1722171",
              kind: "Docs",
            },
            { title: "Kdenlive manual: Exporting", url: "https://docs.kdenlive.org/en/exporting.html", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Finish a rough cut",
        brief: "Take your first video and make it ready to publish: even colour, readable Bangla captions and the right export settings.",
        deliverables: ["Before and after of the same three shots", "Captioned video, checked on a phone", "Vertical and horizontal exports"],
        duration: "1 week",
      },
    },
    {
      id: "ve-client",
      title: "Client work",
      summary: "Work legally, stay organised and deliver short-form videos that clients reuse.",
      topics: [
        {
          id: "ve-rights",
          title: "Music, footage and copyright",
          summary:
            "Which music and clips you may use, how licences work and what happens when you break them. A copyright claim can mute or remove a client's video.",
          duration: "2 hours",
          level: "core",
          concepts: [
            "Copyright and fair use limits",
            "Creative Commons and royalty-free music",
            "Content ID claims",
            "Keeping licence records",
          ],
          checks: [
            "Find music that is licensed for commercial use and save proof of the licence",
            "Explain to a client why a popular song cannot go in their ad",
            "Know what to do if a video gets a copyright claim",
          ],
          resources: [
            { title: "YouTube Help: Copyright on YouTube", url: "https://support.google.com/youtube/answer/2797466", kind: "Docs" },
            { title: "YouTube Help: License types on YouTube", url: "https://support.google.com/youtube/answer/2797468", kind: "Docs" },
            { title: "Creative Commons: About CC licences", url: "https://creativecommons.org/cc-licenses/", kind: "Docs" },
          ],
        },
        {
          id: "ve-workflow",
          title: "Files, backups and review rounds",
          summary:
            "Folder structure, naming, backups and sharing drafts for feedback. Organised projects let you fix a client's change request in minutes instead of hours.",
          duration: "3 hours",
          level: "recommended",
          concepts: [
            "Project folder structure",
            "Version naming",
            "Backups",
            "Sharing review links",
            "Timestamped feedback",
          ],
          checks: [
            "Set up one folder structure and use it for every project",
            "Share a draft and collect feedback with timestamps",
            "Restore a project from a backup copy",
          ],
          resources: [
            { title: "Kdenlive manual: Quick start", url: "https://docs.kdenlive.org/en/getting_started/quickstart.html", kind: "Docs" },
          ],
        },
        {
          id: "ve-shortform",
          title: "Short videos and thumbnails",
          summary:
            "Reels and shorts for businesses: one message per video, text hooks, and thumbnails for longer uploads. Short product videos are a common, repeatable job for small clients.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "One message per video",
            "Text hooks",
            "Calls to action",
            "Thumbnails",
            "Series formats",
          ],
          checks: [
            "Turn one long clip into three short videos with different hooks",
            "Design a thumbnail that is readable at small size",
            "End each short video with one clear action for the viewer",
          ],
          resources: [
            { title: "YouTube Help: Add custom thumbnails", url: "https://support.google.com/youtube/answer/72431", kind: "Docs" },
            { title: "YouTube for Creators", url: "https://www.youtube.com/creators/", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Three short videos for a home food business",
        brief:
          "A home cook sells lunch boxes through a Facebook page and wants short videos that show the food and how to order. Film practice clips with a phone (or use footage you have rights to) and edit a small set for Facebook and Instagram. Use a made-up business name.",
        deliverables: [
          "Three vertical videos of 20 to 45 seconds, each with one clear message",
          "Burned-in Bangla or English captions on each video, plus one SRT file",
          "One 16:9 version of the best video for YouTube with a thumbnail",
          "A licence note for every music track and clip you did not film yourself",
          "A one-page handover note with file names and export settings",
        ],
        duration: "1 week",
      },
    },
  ],
};
