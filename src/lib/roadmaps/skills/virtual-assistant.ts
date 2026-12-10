import type { PublicRoadmap } from "../types";

export const virtualAssistantRoadmap: PublicRoadmap = {
  slug: "virtual-assistant",
  kind: "skill",
  group: "Office and admin",
  interests: ["Virtual Assistant and Data Entry"],
  title: "Virtual assistant and data entry",
  bangla: "ভার্চুয়াল অ্যাসিস্ট্যান্ট ও ডেটা এন্ট্রি",
  audience:
    "For people who want to do admin, data entry and customer support work for small businesses, online shops and busy professionals, in Bangladesh or abroad.",
  summary:
    "Fast and accurate typing, clean documents and spreadsheets, email and calendar management, online research, simple records, customer support and CRM basics, with a strong focus on keeping client data safe and avoiding scams.",
  prerequisites:
    "Basic computer use and reading and writing simple English. A laptop or desktop is best for data entry; a phone is enough for many support and calendar tasks.",
  outcomes: [
    "Type quickly and enter data with very few mistakes, then check your own work",
    "Manage a client's inbox and calendar so nothing important is missed",
    "Keep tidy spreadsheets for orders, contacts and simple income and expense records",
    "Answer customer questions by chat and email in a clear, polite and consistent way",
    "Handle client logins and data safely and recognise fake data-entry jobs",
  ],
  tools: [
    "A free Google account (Gmail, Docs, Sheets, Calendar, Drive)",
    "A free Microsoft account for Word, Excel and Outlook on the web",
    "Trello or Notion (free plans)",
    "HubSpot CRM or Zoho CRM (free plans)",
  ],
  software: [
    { name: "TypingClub", stage: "start", free: true, use: "Daily typing practice for speed and accuracy." },
    { name: "Google Docs, Sheets and Gmail", stage: "start", free: true, phone: true, use: "Documents, data sheets and email for most small clients." },
    { name: "Microsoft 365 (Word, Excel, Outlook)", stage: "start", free: true, phone: true, use: "The same work for clients who use Microsoft files." },
    { name: "Google Forms", stage: "grow", free: true, use: "Collect orders, bookings and survey answers straight into a sheet." },
    { name: "Trello", stage: "grow", free: true, phone: true, use: "Boards that show each task and who is doing it." },
    { name: "Notion", stage: "grow", free: true, phone: true, use: "Notes, checklists and step-by-step guides shared with a client." },
    { name: "HubSpot CRM", stage: "pro", free: true, phone: true, use: "Track customers, conversations and deals in one place." },
    { name: "Zoho CRM", stage: "pro", free: true, phone: true, use: "A widely used CRM for leads, contacts and follow-ups." },
  ],
  sections: [
    {
      id: "va-basics",
      title: "Core office skills",
      summary: "Build the everyday skills every admin and data entry job depends on.",
      topics: [
        {
          id: "va-typing",
          title: "Fast, accurate typing and data entry",
          summary:
            "Touch typing, number entry and copying information from forms, photos and PDFs into a sheet without errors. Clients pay for accuracy first, so one wrong phone number can cost them a sale.",
          duration: "10 hours",
          level: "core",
          concepts: [
            "Touch typing with all fingers",
            "Words per minute and accuracy rate",
            "Number pad entry",
            "Double-checking against the source",
            "Consistent formats for dates, names and phone numbers",
          ],
          checks: [
            "Type at a steady speed with very few mistakes for ten minutes",
            "Enter 50 rows from a scanned form into a sheet and find your own errors",
            "Explain the format rules you used for dates and phone numbers",
          ],
          resources: [
            { title: "TypingClub: free typing lessons", url: "https://www.typingclub.com/", kind: "Practice" },
            { title: "Typing.com: free typing practice", url: "https://www.typing.com/", kind: "Practice" },
          ],
        },
        {
          id: "va-docs",
          title: "Professional documents",
          summary:
            "Letters, reports, price lists and forms that look clean and are easy to read, in Google Docs or Word. A tidy document makes your client look professional to their own customers.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Headings and styles",
            "Tables and lists",
            "Templates",
            "Comments and suggested edits",
            "Exporting to PDF",
          ],
          checks: [
            "Turn a messy page of notes into a clear one-page document with headings",
            "Make a reusable letter template with the client's details",
            "Share a document for comments and then accept or reject changes",
          ],
          resources: [
            { title: "Google Docs Help: How to use Google Docs", url: "https://support.google.com/docs/answer/7068618", kind: "Docs" },
            { title: "GCFGlobal: Google Docs tutorial", url: "https://edu.gcfglobal.org/en/googledocuments/", kind: "Course" },
            { title: "Microsoft Support: Office help and training", url: "https://support.microsoft.com/en-us/office", kind: "Docs" },
          ],
        },
        {
          id: "va-sheets",
          title: "Spreadsheets for lists and records",
          summary:
            "Building clean tables, sorting, filtering, removing duplicates and using simple formulas in Google Sheets or Excel. Most data entry work ends up in a spreadsheet, and clean data is what makes it useful.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "One row per record, one column per field",
            "Sort, filter and remove duplicates",
            "Dropdown lists and data validation",
            "SUM, COUNTIF and simple lookups",
            "Freezing headers and protecting ranges",
          ],
          checks: [
            "Clean a customer list with duplicates, extra spaces and mixed date formats",
            "Add dropdowns so other people can only enter allowed values",
            "Count orders by area or status with a formula",
          ],
          resources: [
            { title: "Google Workspace: Google Sheets training and help", url: "https://support.google.com/a/users/answer/9282959", kind: "Docs" },
            { title: "Google Sheets Help: Create an in-cell dropdown list", url: "https://support.google.com/docs/answer/186103", kind: "Docs" },
            { title: "GCFGlobal: Excel tutorial", url: "https://edu.gcfglobal.org/en/excel/", kind: "Course" },
          ],
        },
        {
          id: "va-email",
          title: "Email writing and inbox management",
          summary:
            "Writing short, polite emails and keeping a busy inbox under control with labels, filters and saved replies. Many clients hire an assistant mainly so that no customer or supplier email gets lost.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Clear subject lines",
            "Short, polite replies",
            "Labels, folders and filters",
            "Inbox zero routine",
            "When to reply and when to ask the client",
          ],
          checks: [
            "Sort an inbox into labels such as orders, suppliers and urgent",
            "Set up a filter that labels emails from one sender automatically",
            "Write a polite reply in English that answers a question in under five lines",
          ],
          resources: [
            { title: "Gmail Help: Create and manage labels", url: "https://support.google.com/mail/answer/118708", kind: "Docs" },
            { title: "Gmail Help: Create rules to filter your emails", url: "https://support.google.com/mail/answer/6579", kind: "Docs" },
            { title: "GCFGlobal: Outlook tutorial", url: "https://edu.gcfglobal.org/en/outlook/", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "Clean up a shop's customer list",
        brief:
          "A small cosmetics shop in a district town has customer details written in a notebook and scattered across phone messages. Make up 60 sample records (no real people), type them into a sheet and turn it into a clean, useful list. Use a made-up shop name.",
        deliverables: [
          "A Google Sheet or Excel file with one clean row per customer",
          "Dropdowns for area and customer type, and consistent phone and date formats",
          "A short summary tab that counts customers by area",
          "A one-page document explaining the format rules so the shop can keep the list tidy",
        ],
        duration: "1 week",
      },
    },
    {
      id: "va-organise",
      title: "Running a client's day",
      summary: "Manage time, tasks, research and simple records so your client can focus on their work.",
      topics: [
        {
          id: "va-calendar",
          title: "Calendar and scheduling",
          summary:
            "Booking meetings, sending invites, setting reminders and working across time zones. Clients abroad expect you to get times right every time, and a missed meeting is a lost client.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Events, invites and reminders",
            "Shared calendars and permissions",
            "Time zones and daylight saving",
            "Buffer time between meetings",
          ],
          checks: [
            "Book a meeting between Dhaka and London and check both local times",
            "Share a calendar with view-only access",
            "Plan a week for a client with clear blocks for focused work",
          ],
          resources: [
            { title: "Google Calendar Help: Create an event", url: "https://support.google.com/calendar/answer/72143", kind: "Docs" },
            { title: "Google Calendar Help: Share your calendar", url: "https://support.google.com/calendar/answer/37082", kind: "Docs" },
          ],
        },
        {
          id: "va-research",
          title: "Online research and summaries",
          summary:
            "Finding reliable information fast, checking sources and writing a short summary the client can act on. Research tasks such as finding suppliers or comparing products are common and pay better than plain data entry.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Search operators",
            "Judging if a source is trustworthy",
            "Comparison tables",
            "Citing where each fact came from",
            "Summaries in bullet points",
          ],
          checks: [
            "Use search operators to find results from one site or file type",
            "Compare five suppliers in a table with a source link for each fact",
            "Write a half-page summary that ends with a clear recommendation",
          ],
          resources: [
            { title: "Google Search Help: Refine Google searches", url: "https://support.google.com/websearch/answer/2466433", kind: "Docs" },
            { title: "GCFGlobal: Google Sheets tutorial", url: "https://edu.gcfglobal.org/en/googlespreadsheets/", kind: "Course" },
          ],
        },
        {
          id: "va-tasks",
          title: "Task boards and how-to guides",
          summary:
            "Tracking work on a Trello or Notion board and writing simple step-by-step guides for repeated jobs. Clear boards and written steps show the client what is done without them having to ask.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "To do, doing and done columns",
            "Due dates and checklists",
            "Writing standard operating procedures",
            "Weekly status updates",
          ],
          checks: [
            "Set up a board for a client's weekly tasks and keep it current",
            "Write a step-by-step guide that someone else can follow without help",
            "Send a short end-of-week update listing done, in progress and blocked",
          ],
          resources: [
            { title: "Trello guide", url: "https://trello.com/guide", kind: "Docs" },
            { title: "Notion Help Center", url: "https://www.notion.com/help", kind: "Docs" },
          ],
        },
        {
          id: "va-records",
          title: "Simple bookkeeping records",
          summary:
            "Recording sales, expenses and invoices in a sheet and keeping receipts organised. You are not an accountant, but neat records save the client and their accountant a lot of time.",
          duration: "5 hours",
          level: "recommended",
          concepts: [
            "Income and expense log",
            "Invoice numbers and dates",
            "Matching receipts to entries",
            "Monthly totals with formulas",
            "Knowing when to pass a question to an accountant",
          ],
          checks: [
            "Keep a month of sample income and expenses with correct totals",
            "Name and file receipt photos so each one matches a row",
            "Make a simple invoice template with a running invoice number",
          ],
          resources: [
            { title: "Google Sheets function list", url: "https://support.google.com/docs/table/25273", kind: "Docs" },
            {
              title: "Microsoft Support: Excel video training",
              url: "https://support.microsoft.com/en-us/office/excel-video-training-9bc05390-e94c-46af-a5b3-d7c22f6990bb",
              kind: "Video",
            },
          ],
        },
      ],
      project: {
        title: "A week of admin for a tutoring centre",
        brief:
          "A small coaching centre runs classes for school students and is losing track of bookings, fees and parent messages. Set up a simple admin system using sample data only. Use a made-up centre name.",
        deliverables: [
          "A Google Form for class bookings that feeds into a sheet",
          "A shared calendar with one week of classes and reminders",
          "A sheet that logs fees received and expenses with monthly totals",
          "A Trello or Notion board for weekly tasks and one written how-to guide",
          "A short supplier research table comparing three options for printing notes",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "va-service",
      title: "Client service and trust",
      summary: "Talk to customers for your client, use a CRM and protect everyone's data.",
      topics: [
        {
          id: "va-support",
          title: "Customer support by chat and email",
          summary:
            "Answering questions, handling complaints and following up, using saved replies without sounding robotic. Good support keeps customers coming back, and it is one of the most common remote tasks.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Friendly, clear tone in Bangla and English",
            "Saved replies and when to change them",
            "Handling angry customers calmly",
            "Escalating to the client",
            "Response time targets",
          ],
          checks: [
            "Write saved replies for the ten most common questions a shop gets",
            "Reply to a complaint in a way that is calm, honest and offers a next step",
            "Know which issues you should pass to the client instead of answering",
          ],
          resources: [
            { title: "HubSpot Academy: Customer service course", url: "https://academy.hubspot.com/courses/customer-service", kind: "Course" },
            { title: "10 Minute School: Skills courses", url: "https://10minuteschool.com/skills/", kind: "Course", bangla: true },
          ],
        },
        {
          id: "va-crm",
          title: "CRM basics",
          summary:
            "Keeping contacts, conversations and deals in a CRM such as HubSpot or Zoho instead of scattered chats. Clients who grow need a CRM, and an assistant who can run one is worth more.",
          duration: "5 hours",
          level: "recommended",
          concepts: [
            "Contacts, companies and deals",
            "Pipeline stages",
            "Importing a contact list",
            "Logging calls and emails",
            "Follow-up tasks",
          ],
          checks: [
            "Import a clean contact sheet into a free CRM",
            "Move sample deals through a pipeline and log each conversation",
            "Set follow-up tasks so no lead is forgotten",
          ],
          resources: [
            { title: "HubSpot Knowledge Base", url: "https://knowledge.hubspot.com/", kind: "Docs" },
            { title: "Zoho CRM help", url: "https://help.zoho.com/portal/en/kb/crm", kind: "Docs" },
          ],
        },
        {
          id: "va-data-safety",
          title: "Handling client data safely",
          summary:
            "Using strong passwords and two-step verification, sharing files with the right access and never copying client data to personal places. Clients trust you with customer details and logins, and losing that trust ends the work.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Strong passwords and a password manager",
            "Two-step verification",
            "View, comment and edit access",
            "Keeping personal and client data apart",
            "Deleting or returning data when a job ends",
          ],
          checks: [
            "Turn on two-step verification on your own work accounts",
            "Share a folder so a person can view but not edit or download",
            "Explain to a client how you will store and return their data",
          ],
          resources: [
            { title: "Google Account Help: Turn on 2-Step Verification", url: "https://support.google.com/accounts/answer/185839", kind: "Docs" },
            {
              title: "Google Drive Help: Share and manage access to files",
              url: "https://support.google.com/drive/answer/2494822",
              kind: "Docs",
            },
            {
              title: "NCSC: Top tips for staying secure online",
              url: "https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online",
              kind: "Article",
            },
          ],
        },
        {
          id: "va-scams",
          title: "Avoiding data entry and job scams",
          summary:
            "Spotting fake jobs that ask for a registration fee, promise easy money for typing or try to steal your account. Data entry is a favourite area for scammers, so knowing the warning signs protects your money and your name.",
          duration: "2 hours",
          level: "core",
          concepts: [
            "Never pay to get work",
            "Phishing emails and fake login pages",
            "Too-good-to-be-true pay",
            "Checking a client before you start",
            "Keeping payment on the platform",
          ],
          checks: [
            "List the warning signs of a fake data entry offer",
            "Spot a phishing email and report it",
            "Check a new client's details before you share any personal information",
          ],
          resources: [
            { title: "Gmail Help: Avoid and report phishing emails", url: "https://support.google.com/mail/answer/8253", kind: "Docs" },
            { title: "Muktopaath (government e-learning, Bangla)", url: "https://muktopaath.gov.bd/", kind: "Course", bangla: true },
          ],
        },
      ],
      project: {
        title: "Support inbox and CRM for an online clothing page",
        brief:
          "A young entrepreneur sells clothes through a Facebook page and gets the same questions about sizes, delivery and returns every day. Build a support kit and a simple CRM setup using sample customers only. Use a made-up page name.",
        deliverables: [
          "Saved replies in Bangla and English for at least ten common questions",
          "Two example replies to complaints, with a note on when to escalate",
          "A free CRM with 30 sample contacts, a sales pipeline and follow-up tasks",
          "A one-page data safety note covering passwords, sharing and what happens to data at the end of the job",
        ],
        duration: "2 weeks",
      },
    },
  ],
};
