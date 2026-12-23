import type { PublicRoadmap } from "../types";

export const englishForWorkRoadmap: PublicRoadmap = {
  slug: "english-for-work",
  kind: "skill",
  group: "Writing and language",
  interests: ["Content Writing", "Business and Entrepreneurship", "Research"],
  title: "English for work",
  bangla: "কাজের ইংরেজি",
  audience:
    "For people who can read basic English but feel unsure writing emails, joining calls or talking to clients and employers in English.",
  summary:
    "Writing first: work grammar and vocabulary, then emails, proposals and client messages. After that come listening, calls, meetings and interviews, ending with a client communication pack you can reuse.",
  prerequisites:
    "Able to read simple English sentences; this roadmap starts from lower-intermediate level.",
  outcomes: [
    "Write clear, polite work emails and chat messages without long delays",
    "Write a proposal letter with the work, time and price",
    "Understand spoken English on calls well enough to confirm details and ask questions",
    "Take part in a video meeting and give a short update",
    "Introduce yourself and your work confidently in an interview or client call",
  ],
  tools: ["Email", "A grammar checker", "A phone or computer for recording yourself", "A notebook or document for vocabulary"],
  software: [
    { name: "Grammarly", stage: "start", free: true, phone: true, use: "Checking emails and messages" },
    { name: "Google Docs voice typing", stage: "start", free: true, phone: true, use: "Practising speaking into text" },
    { name: "Duolingo", stage: "start", free: true, phone: true, use: "Daily vocabulary practice" },
    { name: "BBC Learning English", stage: "grow", free: true, phone: true, use: "Listening and speaking lessons" },
    { name: "Zoom or Google Meet", stage: "grow", free: true, phone: true, use: "Practising client calls" },
    { name: "LinkedIn", stage: "pro", free: true, phone: true, use: "Writing a professional profile and posts" },
  ],
  sections: [
    {
      id: "ew-start",
      title: "Foundations",
      summary: "Build the grammar and words that work English depends on.",
      topics: [
        {
          id: "ew-grammar",
          title: "Grammar you use every day at work",
          summary:
            "Present, past and future forms, articles, prepositions and polite question forms. These cover most work messages and are where most errors happen.",
          duration: "10 hours",
          level: "core",
          concepts: [
            "Simple and continuous tenses",
            "Present perfect for updates",
            "Articles and prepositions",
            "Polite questions: could, would, may",
          ],
          checks: [
            "Write a short update using present perfect: what you have done and what is next",
            "Turn direct requests into polite questions",
            "Find and fix article mistakes in your own writing",
          ],
          resources: [
            { title: "BBC Learning English: Improve your grammar", url: "https://www.bbc.co.uk/learningenglish/english/grammar", kind: "Course" },
            { title: "GCFGlobal LearnFree: Basic English grammar", url: "https://www.learnfree.org/series/basic-english-grammar", kind: "Course" },
          ],
        },
        {
          id: "ew-vocab",
          title: "Vocabulary for your field",
          summary:
            "Collecting and practising the words used in your kind of work, such as design, sales or accounts. Knowing the right terms makes you sound capable and saves explaining.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Personal word list",
            "Collocations: words that go together",
            "Formal and informal versions",
            "Learning words from real job posts and documents",
          ],
          checks: [
            "Keep a list of 50 words and phrases from your field with example sentences",
            "Use five new phrases correctly in a message this week",
            "Choose between a formal and informal phrase for a given situation",
          ],
          resources: [
            { title: "BBC Learning English: English at Work", url: "https://www.bbc.co.uk/learningenglish/english/features/english-at-work", kind: "Video" },
            { title: "BBC Learning English: The English We Speak", url: "https://www.bbc.co.uk/learningenglish/english/features/the-english-we-speak", kind: "Video" },
          ],
        },
      ],
      project: {
        title: "My work in 200 words",
        brief: "Write and record a short description of your work or studies using words from your field.",
        deliverables: ["200-word text, corrected", "List of 20 field words with meanings", "Two-minute recording"],
        duration: "1 week",
      },
    },
    {
      id: "ew-writing",
      title: "Writing to clients and employers",
      summary: "Learn formal writing before you speak: emails, proposals, client messages and letters.",
      topics: [
        {
          id: "ew-email",
          title: "Work emails",
          summary:
            "Subject lines, greetings, a clear request and a polite close. Clear emails get faster answers and make a good first impression with clients and employers.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Subject lines that say what the email is about",
            "Greetings and sign-offs",
            "Main point first",
            "Polite tone without being vague",
            "Follow-up emails",
          ],
          checks: [
            "Write an email that asks for one thing and gives a deadline",
            "Write a polite follow-up when someone has not replied",
            "Decline a request politely and offer an alternative",
          ],
          resources: [
            {
              title: "Purdue OWL: Email etiquette",
              url: "https://owl.purdue.edu/owl/general_writing/academic_writing/email_etiquette.html",
              kind: "Article",
            },
            {
              title: "Purdue OWL: Tone in business writing",
              url: "https://owl.purdue.edu/owl/subject_specific_writing/professional_technical_writing/tone_in_business_writing.html",
              kind: "Article",
            },
            {
              title: "GCFGlobal LearnFree: Business communication",
              url: "https://www.learnfree.org/series/business-communication",
              kind: "Course",
            },
          ],
        },
        {
          id: "ew-chat",
          title: "Chat messages and quick updates",
          summary:
            "Short, clear messages on work chat apps: status updates, questions and confirmations. Remote teams and clients judge reliability by these small messages.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "One message, one topic",
            "Status updates: done, next, blocked",
            "Confirming details in writing",
            "Tone in short messages",
          ],
          checks: [
            "Write a three-line daily update",
            "Ask a question with enough context that it can be answered in one reply",
            "Confirm a call time and timezone in writing",
          ],
          resources: [
            {
              title: "GCFGlobal LearnFree: Communication skills",
              url: "https://www.learnfree.org/series/communication-skills",
              kind: "Course",
            },
          ],
        },
        {
          id: "ew-proposals",
          title: "Proposals and proposal letters",
          summary:
            "A proposal shows that you understood the client's need, how you will do the work, how long it takes and what it costs. A short one answers a job post; a full letter comes when the client is seriously interested.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Start with the client's need",
            "What you will deliver, as a list",
            "Time, price and payment",
            "What isn't included",
            "A clear next step",
          ],
          checks: [
            "Answer a job post in under 170 words",
            "Write a one-page proposal letter with work, time and price",
            "Reply to a client who asks for a lower price",
          ],
          resources: [
            { title: "UNC Writing Center: Business letters", url: "https://writingcenter.unc.edu/tips-and-tools/business-letters/", kind: "Article" },
            { title: "GCFGlobal LearnFree: Business communication", url: "https://www.learnfree.org/series/business-communication", kind: "Course" },
          ],
        },
        {
          id: "ew-clients",
          title: "Talking to clients in writing",
          summary:
            "The messages between yes and paid: asking for details, sending updates, admitting a delay, saying no to free extra work and calming an unhappy client. These messages keep a client's trust.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Questions before you start",
            "Updates: done, next, needed",
            "Bad news early, with a new date",
            "Polite but firm limits",
            "Asking for payment and a review",
          ],
          checks: [
            "Turn an unclear request into numbered questions",
            "Tell a client about a delay before the deadline",
            "Decline unpaid extra work and offer a price",
          ],
          resources: [
            { title: "Purdue OWL: Effective workplace writing", url: "https://owl.purdue.edu/owl/subject_specific_writing/professional_technical_writing/effective_workplace_writing/index.html", kind: "Article" },
            { title: "GCFGlobal LearnFree: Communication skills", url: "https://www.learnfree.org/series/communication-skills", kind: "Course" },
          ],
        },
        {
          id: "ew-docs",
          title: "Short documents in plain English",
          summary:
            "Writing short reports, summaries and proposals with short sentences and clear headings. Plain English is easier to write correctly and easier for clients to read.",
          duration: "5 hours",
          level: "recommended",
          concepts: [
            "Short sentences",
            "Active voice",
            "Headings and lists",
            "Summaries at the top",
          ],
          checks: [
            "Write a one-page summary of a meeting or project",
            "Rewrite long sentences into short ones",
            "Put the key decision or request in the first two lines",
          ],
          resources: [
            { title: "Google Technical Writing One", url: "https://developers.google.com/tech-writing/one", kind: "Course" },
            {
              title: "Purdue OWL: The basic business letter",
              url: "https://owl.purdue.edu/owl/subject_specific_writing/professional_technical_writing/basic_business_letters/index.html",
              kind: "Article",
            },
          ],
        },
        {
          id: "ew-letters",
          title: "Cover letters",
          summary:
            "A one-page formal letter for a job: which post, why you fit, one piece of proof and when you can talk. It shows an employer your writing before they meet you.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Formal greeting and close",
            "One skill with proof",
            "Honest about experience",
            "Matching the letter to the post",
          ],
          checks: [
            "Write a cover letter for a real job post",
            "Support one skill with an example from your own work",
            "Change one letter to fit a second job",
          ],
          resources: [
            { title: "Purdue OWL: Job search letters", url: "https://owl.purdue.edu/owl/job_search_writing/job_search_letters/index.html", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "One day of work messages",
        brief: "Write the messages for one practice workday: a request, a late-delivery apology, a quick chat update and a short report.",
        deliverables: ["Two emails and two chat messages", "One-page report", "Second drafts with your corrections"],
        duration: "1 week",
      },
    },
    {
      id: "ew-speaking",
      title: "Speaking at work",
      summary: "Once your writing is steady, join calls and meetings and speak clearly about your work.",
      topics: [
        {
          id: "ew-listening",
          title: "Listening practice",
          summary:
            "Regular listening to different accents and speeds. Most problems on client calls come from not catching details, not from speaking.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Listening for the main idea",
            "Listening for details: numbers, dates, names",
            "Different English accents",
            "Shadowing",
          ],
          checks: [
            "Listen to a six-minute programme and write down the main points",
            "Catch numbers, dates and names correctly from a recording",
            "Repeat a short recording at the same speed (shadowing)",
          ],
          resources: [
            { title: "BBC Learning English: 6 Minute English", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", kind: "Video" },
            { title: "BBC Learning English: Intermediate course", url: "https://www.bbc.co.uk/learningenglish/english/course/intermediate", kind: "Course" },
          ],
        },
        {
          id: "ew-calls",
          title: "Calls and video meetings",
          summary:
            "Opening a call, asking someone to repeat, checking understanding and giving a short update. These phrases let you take part even before your English feels fluent.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Opening and closing phrases",
            "Asking for repetition or clarification",
            "Summarising to confirm",
            "Giving a short spoken update",
          ],
          checks: [
            "Ask someone to repeat or slow down politely",
            "Summarise what was agreed at the end of a call",
            "Give a one-minute spoken update without reading every word",
          ],
          resources: [
            { title: "BBC Learning English: English at Work", url: "https://www.bbc.co.uk/learningenglish/english/features/english-at-work", kind: "Video" },
            {
              title: "GCFGlobal LearnFree: Communication skills",
              url: "https://www.learnfree.org/series/communication-skills",
              kind: "Course",
            },
          ],
        },
        {
          id: "ew-pronunciation",
          title: "Clear pronunciation",
          summary:
            "Word stress, sentence stress and sounds that are often confused. The goal is to be understood easily, not to copy a particular accent.",
          duration: "6 hours",
          level: "recommended",
          concepts: [
            "Word stress",
            "Sentence stress and pausing",
            "Commonly confused sounds",
            "Recording and listening back",
          ],
          checks: [
            "Record yourself reading a short paragraph and mark words to improve",
            "Stress the right syllable in common work words",
            "Speak at a steady pace with pauses between ideas",
          ],
          resources: [
            { title: "BBC Learning English: Pronunciation", url: "https://www.bbc.co.uk/learningenglish/english/features/pronunciation", kind: "Video" },
          ],
        },
        {
          id: "ew-interview",
          title: "Introducing yourself and interviews",
          summary:
            "A short self-introduction, describing past work with examples and answering common interview questions. This is the first conversation with almost every employer or client.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "A 60-second introduction",
            "Describing work with examples",
            "Common interview questions",
            "Asking good questions back",
          ],
          checks: [
            "Give a 60-second introduction of yourself and your skills",
            "Describe one project: the task, what you did and the result",
            "Answer five common interview questions out loud and record them",
          ],
          resources: [
            {
              title: "GCFGlobal LearnFree: Interviewing skills",
              url: "https://www.learnfree.org/series/interviewing-skills",
              kind: "Course",
            },
            { title: "10 Minute School: Skills courses", url: "https://10minuteschool.com/skills/", kind: "Course", bangla: true },
          ],
        },
      ],
      project: {
        title: "Client communication pack",
        brief:
          "Imagine you are a freelancer starting work with a new client, such as a small clothing brand that sells online. Prepare the written and spoken pieces you would use in the first two weeks of the project. Use made-up names.",
        deliverables: [
          "Five email templates: first contact, project confirmation, update, follow-up and polite decline",
          "Three chat message templates for daily updates and questions",
          "A one-page project summary in plain English",
          "A recorded 60-second self-introduction and a recorded one-minute project update",
          "A personal list of 50 work phrases with example sentences",
        ],
        duration: "1 week",
      },
    },
  ],
};
