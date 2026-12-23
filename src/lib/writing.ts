// Professional English writing practice: short lessons with a real situation to write for, in the
// order client work happens: email, winning the job, working with the client, then formal letters.
// The AI (/api/writing) checks what the learner wrote against each task's own points.

import { COACH_EVENT } from "@/lib/coach";

export type WritingTask = {
  id: string;
  title: string;
  bn: string;
  /** Roadmap topics (any roadmap) this task practises. */
  topics: string[];
  /** What happened, and what the learner has to write. */
  situation: string;
  /** A message to reply to, when there is one. */
  incoming?: { from: string; text: string };
  /** The order the message should follow. */
  shape: string[];
  /** What the finished message must do. The AI checks each one. */
  points: string[];
  phrases: string[];
  example: string;
  /** Rough length in words. */
  words: [number, number];
};

export type WritingStage = { id: string; title: string; bn: string; line: string; tasks: WritingTask[] };

export const WRITING_STAGES: WritingStage[] = [
  {
    id: "email",
    title: "Emails",
    bn: "ইমেইল",
    line: "The base for everything else: a clear subject, one purpose and a polite close.",
    tasks: [
      {
        id: "first-email",
        title: "Introduce yourself by email",
        bn: "নিজের পরিচয় দিয়ে ইমেইল",
        topics: ["ew-email"],
        situation: "A small shop has an Instagram page but no website. Email the owner, say who you are and what you could help with, and ask for a short reply. Use your own skill if it isn't websites.",
        shape: ["Subject: what it's about", "Greeting with a name", "Who you are, in one line", "What you noticed and how you can help", "One easy question", "Thanks and your name"],
        points: ["Has a clear subject line", "Greets the reader politely", "Says who you are and what you do", "Mentions something about their business, not only about you", "Asks one clear question or suggests one next step", "Closes politely with a name"],
        phrases: ["I'm a web designer based in Khulna.", "I came across your page and noticed that…", "I could help you with…", "Would you be open to a short chat this week?", "Thank you for your time."],
        example: "Subject: A simple website for Rupsha Crafts\n\nDear Ms Akter,\n\nI'm a web designer based in Khulna. I came across your Instagram page and noticed that customers ask for prices in the comments.\n\nI could make you a one-page website that shows your products, prices and how to order. It would save you answering the same questions each day.\n\nWould you like to see a rough sketch? There is no cost for that.\n\nThank you for your time.\n\nKind regards,\nTania Islam",
        words: [60, 130],
      },
      {
        id: "request-email",
        title: "Ask for something, with a deadline",
        bn: "সময় দিয়ে কিছু চাওয়া",
        topics: ["ew-email"],
        situation: "You're making a brochure for a client called Mr Harris. You need his logo file and three product photos by Thursday to finish on time. Email him.",
        shape: ["Subject: what you need and by when", "Greeting", "What you need, as a list", "Why the date matters", "Thanks and your name"],
        points: ["The subject says what is needed", "Says exactly what is needed: the logo and three photos", "Gives the deadline, Thursday", "Explains why the date matters", "Sounds polite, not like an order", "Closes with a name"],
        phrases: ["Could you please send me…", "I need the following to finish the brochure:", "If I have these by Thursday, I can…", "Please let me know if that's difficult."],
        example: "Subject: Logo and photos needed by Thursday\n\nHi Mr Harris,\n\nThe brochure is going well. To finish it, could you please send me:\n\n- your logo file (PNG or SVG)\n- three product photos\n\nIf I have these by Thursday, I can send you the full draft on Friday as planned. Please let me know if that date is difficult.\n\nThank you,\nTania",
        words: [45, 110],
      },
      {
        id: "follow-up",
        title: "Follow up when nobody replies",
        bn: "উত্তর না পেলে আবার লেখা",
        topics: ["ew-email", "fl-proposals"],
        situation: "Five days ago you sent Ms Laura Chen a price for a logo. She hasn't replied. Write a short, friendly follow-up.",
        shape: ["Greeting", "Remind her what you sent and when", "Offer help or an easy choice", "Close without pressure"],
        points: ["Reminds her of the logo quote", "Doesn't blame her for not replying", "Makes it easy to answer", "Is short", "Closes politely with a name"],
        phrases: ["I'm following up on the quote I sent on…", "Do you have any questions about it?", "I'm happy to adjust it if needed.", "No problem if now isn't the right time."],
        example: "Subject: Your logo quote\n\nHi Laura,\n\nI'm following up on the logo quote I sent last week. Do you have any questions about it, or would you like me to change anything?\n\nIf now isn't the right time, that's no problem. Just let me know and I'll check back later.\n\nBest wishes,\nTania",
        words: [35, 90],
      },
    ],
  },
  {
    id: "win",
    title: "Proposals",
    bn: "কাজের প্রস্তাব",
    line: "Show you understood the job, how you'd do it and what it costs.",
    tasks: [
      {
        id: "short-proposal",
        title: "Reply to a job post",
        bn: "জব পোস্টের উত্তর",
        topics: ["ew-proposals", "fl-proposals"],
        situation: "Write a short proposal for this job. Be honest about your experience. If you have no paid work yet, mention a practice project.",
        incoming: { from: "Job post", text: "I run a small bakery and need 12 Instagram posts for next month. I have photos on my phone but they look dull. Looking for someone who can edit them and write short captions. Please tell me how you would work." },
        shape: ["Start with their problem, not your life story", "How you'd do the work, in 2 or 3 steps", "One relevant sample", "One good question", "Next step"],
        points: ["Opens with the bakery's need", "Covers both photo editing and captions", "Explains how you would work", "Mentions one relevant sample or practice project honestly", "Asks one useful question", "Doesn't beg or make promises you can't prove"],
        phrases: ["You need 12 posts that make your food look as good as it tastes.", "Here is how I would work:", "I made a similar set for a practice project: [link]", "One question before we start:"],
        example: "Hello,\n\nYou need 12 posts next month, and your phone photos don't yet show how good the food is. I can fix the light and colour and write a short caption for each one.\n\nHere is how I would work:\n1. You send me your photos.\n2. I edit two and write their captions, so you can check the style.\n3. After your approval, I finish the other ten.\n\nI'm new to paid work, but I made a similar set for a practice project: [link]\n\nOne question: do you take orders by message or by phone? I'd like each caption to tell people how to order.\n\nBest regards,\nTania",
        words: [80, 170],
      },
      {
        id: "proposal-letter",
        title: "Write a full proposal letter",
        bn: "পূর্ণ প্রস্তাবপত্র",
        topics: ["ew-proposals", "ew-docs"],
        situation: "A coaching centre liked your first message and asked for a written proposal. They want a five-page website. Write a one-page proposal letter with the work, time, price and next step. Choose your own price.",
        shape: ["Greeting and thanks", "What they need", "What you'll deliver, as a list", "Time", "Price and when it's paid", "What isn't included", "Next step"],
        points: ["Shows you understood what they need", "Lists what you will deliver", "Gives a time", "Gives a price and when it is paid", "Says what is not included", "Ends with a clear next step", "Sounds formal and polite"],
        phrases: ["Thank you for considering me for this project.", "I will deliver the following:", "The work will take three weeks from the start date.", "The total price is…, paid in two parts.", "This price does not include…", "If you are happy with this proposal, please reply to confirm."],
        example: "Subject: Proposal for the Agrani Coaching website\n\nDear Mr Rahman,\n\nThank you for considering me for this project. You need a website where parents can see your courses, fees and class times, and contact you easily.\n\nI will deliver the following:\n- five pages: Home, Courses, Teachers, Results and Contact\n- a design that works on phones\n- a contact form that sends to your email\n- a one-hour session to show your team how to update it\n\nTime: three weeks from the day I receive your text and photos.\n\nPrice: ৳25,000. Half is paid before I start and half when the website is ready.\n\nThis price does not include the domain, hosting or writing your text.\n\nIf you are happy with this proposal, please reply to confirm and I will send a list of what I need from you.\n\nYours sincerely,\nTania Islam",
        words: [120, 260],
      },
      {
        id: "price-talk",
        title: "Answer \"Can you do it cheaper?\"",
        bn: "দাম কমাতে বললে",
        topics: ["ew-proposals", "ew-clients"],
        situation: "Reply politely. Keep your price, or lower it by doing less work. Don't just say yes.",
        incoming: { from: "Client", text: "Thanks for the proposal. ৳25,000 is more than I expected. Another person said ৳12,000. Can you match that?" },
        shape: ["Thank them", "Explain what the price covers", "Offer a smaller version at a lower price", "Let them choose"],
        points: ["Stays polite and calm", "Explains what the price includes", "Doesn't attack the other person", "Offers a real choice, such as less work for less money", "Ends with a question or next step"],
        phrases: ["Thank you for being open about your budget.", "The price covers…", "If your budget is lower, I could…", "Which option suits you better?"],
        example: "Hi Mr Rahman,\n\nThank you for being open about your budget.\n\nThe ৳25,000 covers five pages, the contact form and training for your team. I can't do all of that well for ৳12,000.\n\nIf your budget is lower, I could make a two-page website, Home and Contact, for ৳12,000. You could add the other pages later.\n\nWhich option suits you better?\n\nBest regards,\nTania",
        words: [50, 120],
      },
    ],
  },
  {
    id: "client",
    title: "Talking to clients",
    bn: "ক্লায়েন্টের সঙ্গে কথা",
    line: "The messages that keep a client's trust while you work.",
    tasks: [
      {
        id: "ask-details",
        title: "Ask questions before you start",
        bn: "শুরুর আগে প্রশ্ন করা",
        topics: ["ew-clients", "ew-chat"],
        situation: "The request below isn't clear enough to start. Ask for what you need to know.",
        incoming: { from: "Client", text: "Hi, I need a video for my product. Something nice. How soon can you do it?" },
        shape: ["Thank them and show interest", "Three or four numbered questions", "Say what happens after they answer"],
        points: ["Is friendly and shows interest", "Asks about the purpose or where the video will be used", "Asks about length, footage or style", "Asks about the deadline or budget", "Questions are easy to answer one by one", "Says what you will do next"],
        phrases: ["Thanks for getting in touch.", "To give you an exact time and price, I have a few questions:", "Where will you use the video?", "Once I have your answers, I'll…"],
        example: "Hi, thanks for getting in touch. I'd be glad to help.\n\nTo give you an exact time and price, I have a few questions:\n\n1. Where will you use the video: Facebook, YouTube or your website?\n2. How long should it be?\n3. Do you already have footage, or should I film the product?\n4. When do you need it?\n\nOnce I have your answers, I'll send you a price and a date today.",
        words: [45, 110],
      },
      {
        id: "progress-update",
        title: "Send a progress update",
        bn: "কাজের অগ্রগতি জানানো",
        topics: ["ew-clients", "ew-chat"],
        situation: "You're halfway through a website. The home and course pages are done, and the contact form is next. You still need the teachers' photos from the client. Send an update.",
        shape: ["Done", "Next", "What you need from them", "When you'll write again"],
        points: ["Says what is finished", "Says what comes next", "Asks for the teachers' photos", "Says whether the work is on time or gives the next date", "Is easy to read quickly"],
        phrases: ["Here's a quick update.", "Done so far:", "Next, I'm working on…", "To stay on time, I need…"],
        example: "Hi Mr Rahman, here's a quick update.\n\nDone: the Home and Courses pages.\nNext: the contact form, which I'll finish on Wednesday.\nWhat I need from you: photos of your teachers, by Tuesday if possible.\n\nWe're on time for the 20th. I'll write again on Wednesday.",
        words: [35, 90],
      },
      {
        id: "delay",
        title: "Say the work will be late",
        bn: "দেরি হবে জানানো",
        topics: ["ew-clients", "ew-email"],
        situation: "You promised the final files for Monday, but you'll need until Wednesday. Tell the client before the deadline.",
        shape: ["Say it straight away", "Apologise once", "Short reason", "New date", "What you can send now"],
        points: ["Says clearly that the work will be late", "Apologises once, without begging", "Gives a short, honest reason", "Gives a new exact date", "Offers something helpful, such as the finished part now"],
        phrases: ["I need two more days to finish the final files.", "I'm sorry for the change.", "You will have everything by Wednesday evening.", "In the meantime, here is…"],
        example: "Subject: New date for the final files: Wednesday\n\nHi Sarah,\n\nI need two more days to finish the final files. I'm sorry for the change. The animation took longer than I planned, and I want to check it properly before you see it.\n\nYou will have everything by Wednesday evening. In the meantime, the first five videos are ready and attached, so you can start using them.\n\nPlease tell me if Wednesday causes a problem on your side.\n\nBest regards,\nTania",
        words: [50, 120],
      },
      {
        id: "extra-work",
        title: "Say no to free extra work",
        bn: "বাড়তি ফ্রি কাজে না বলা",
        topics: ["ew-clients"],
        situation: "You agreed on one logo with two rounds of changes. Reply politely without working for free.",
        incoming: { from: "Client", text: "Looks great! Can you also make a business card and a Facebook cover? Should be quick for you." },
        shape: ["Thank them", "Say what was agreed", "Offer the extra work with a price and time", "Ask if they want it"],
        points: ["Stays warm and polite", "Makes clear the extra items weren't in the agreement", "Offers to do them for a price", "Gives a time", "Asks for a clear yes or no"],
        phrases: ["I'm glad you like it.", "Our agreement covers the logo and two rounds of changes.", "I can add these for…", "Shall I go ahead?"],
        example: "Thank you, I'm glad you like it.\n\nOur agreement covers the logo and two rounds of changes. I can add the business card and Facebook cover for ৳3,000, and they would be ready in three days.\n\nShall I go ahead?",
        words: [30, 90],
      },
      {
        id: "unhappy-client",
        title: "Reply to an unhappy client",
        bn: "অসন্তুষ্ট ক্লায়েন্টকে উত্তর",
        topics: ["ew-clients"],
        situation: "Reply calmly. Find out what's wrong and say what you'll do.",
        incoming: { from: "Client", text: "This is not what I asked for. The colours are wrong and it looks cheap. I'm very disappointed." },
        shape: ["Show you understand", "Take responsibility for your part", "Ask one or two exact questions", "Say what you'll do and when"],
        points: ["Stays calm and doesn't argue", "Shows you understand the problem", "Mentions the colours", "Asks a specific question to fix it", "Says what you will do and by when"],
        phrases: ["Thank you for telling me straight away.", "I'm sorry this isn't what you expected.", "Could you show me an example of…", "I'll send you a new version by…"],
        example: "Hi David,\n\nThank you for telling me straight away. I'm sorry this isn't what you expected.\n\nI'd like to get it right. Could you send me your brand colours, and one or two designs that have the look you want?\n\nOnce I have those, I'll send you a new version by tomorrow evening. Then we can check it together before I finish the rest.\n\nBest regards,\nTania",
        words: [45, 110],
      },
    ],
  },
  {
    id: "formal",
    title: "Formal letters and finishing well",
    bn: "আনুষ্ঠানিক চিঠি ও কাজ শেষ করা",
    line: "Get paid, ask for a review and apply for a job.",
    tasks: [
      {
        id: "deliver-invoice",
        title: "Deliver the work and send the invoice",
        bn: "কাজ জমা ও ইনভয়েস",
        topics: ["ew-email", "ew-clients"],
        situation: "The website is finished. Send the link and login details separately, and ask for the second half of the payment, ৳12,500, within seven days.",
        shape: ["Subject: finished work and invoice", "What you're delivering", "Amount, date and how to pay", "Offer help", "Thanks"],
        points: ["Says the work is finished", "Says what is being delivered", "States the amount, ৳12,500", "States when it should be paid", "Doesn't put a password in the email", "Thanks the client"],
        phrases: ["Your website is ready.", "Please find the invoice attached.", "The remaining payment is ৳12,500, due within seven days.", "I'll send the login details separately."],
        example: "Subject: Your website is ready, with the final invoice\n\nDear Mr Rahman,\n\nYour website is ready: [link]\n\nAll five pages and the contact form are working. I'll send the login details separately by phone.\n\nPlease find the final invoice attached. The remaining payment is ৳12,500, due within seven days. The payment details are on the invoice.\n\nIf anything needs fixing in the next two weeks, please tell me and I'll sort it out.\n\nThank you for working with me.\n\nKind regards,\nTania Islam",
        words: [60, 140],
      },
      {
        id: "late-payment",
        title: "Remind a client to pay",
        bn: "পেমেন্টের কথা মনে করানো",
        topics: ["ew-email", "ew-clients"],
        situation: "The invoice for ৳12,500 was due a week ago. Write a polite but firm reminder.",
        shape: ["Subject: the invoice", "Amount and due date", "Ask for a payment date", "Close politely"],
        points: ["Says which payment it is about", "States the amount, ৳12,500", "Says it was due a week ago", "Asks when it will be paid", "Is firm but not rude"],
        phrases: ["This is a reminder about invoice…", "The payment of ৳12,500 was due on…", "Could you let me know when it will be paid?", "If you have already paid, please ignore this message."],
        example: "Subject: Reminder: website invoice, ৳12,500\n\nDear Mr Rahman,\n\nI hope the new website is helping. This is a reminder about the final invoice of ৳12,500, which was due last Tuesday.\n\nCould you let me know by tomorrow when it will be paid? If you have already sent it, please ignore this message.\n\nThank you,\nTania Islam",
        words: [40, 100],
      },
      {
        id: "ask-review",
        title: "Ask for a review",
        bn: "রিভিউ চাওয়া",
        topics: ["ew-clients"],
        situation: "The client is happy and has paid. Ask for a short review and permission to show the work in your portfolio.",
        shape: ["Thank them", "Ask for the review and say how long it takes", "Ask permission to show the work", "Close"],
        points: ["Thanks the client", "Asks for a review politely", "Makes it easy, for example by suggesting what to write about", "Asks permission to use the work in a portfolio", "Doesn't ask for a fake or five-star review"],
        phrases: ["It was a pleasure working with you.", "Would you write two or three sentences about…", "May I show this work in my portfolio?"],
        example: "Hi Mr Rahman,\n\nThank you for the payment. It was a pleasure working with you.\n\nWould you write two or three sentences about how the project went? You could mention what you needed and how the website helps now. It would help other clients decide.\n\nMay I also show the website in my portfolio?\n\nKind regards,\nTania",
        words: [40, 100],
      },
      {
        id: "cover-letter",
        title: "Write a cover letter",
        bn: "চাকরির কভার লেটার",
        topics: ["ew-letters"],
        situation: "Apply for a junior job in your own field at a company in Dhaka. The post asks for basic skills, good communication and one example of your work.",
        shape: ["The job you're applying for", "Why you fit, with one piece of proof", "Why this company or work", "When you can talk", "Yours sincerely"],
        points: ["Names the job", "Shows a relevant skill with an example", "Explains why you want this work", "Is honest about experience", "Asks for an interview or a next step", "Uses a formal greeting and close"],
        phrases: ["I am applying for the post of…", "In a recent project, I…", "I would welcome the chance to discuss…", "I have attached my CV and a link to my work."],
        example: "Dear Hiring Manager,\n\nI am applying for the post of Junior Graphic Designer.\n\nOver the past six months I have learned Figma and Illustrator. In a recent practice project, I designed a logo, menu and ten social media posts for a tea shop. I planned the work, asked the owner for feedback and changed the menu so prices were easier to read.\n\nI would like to join your team because you design for local food brands, which is the work I enjoy most.\n\nI have attached my CV and a link to my work. I would welcome the chance to discuss the job, and I can start next month.\n\nYours sincerely,\nTania Islam",
        words: [110, 220],
      },
    ],
  },
];

export const WRITING_TASKS = WRITING_STAGES.flatMap((s) => s.tasks);
export const getWritingTask = (id: string) => WRITING_TASKS.find((t) => t.id === id);
export const writingTasksFor = (topicId: string) => WRITING_TASKS.filter((t) => t.topics.includes(topicId));

/** The learner's own message, checked for clear and polite English instead of a task's points. */
export const OWN = "own";
export const OWN_POINTS = ["The purpose is clear", "It is polite and professional", "The reader knows what to do next"];
export const MAX_TEXT = 3000;
export const MIN_TEXT = 15;

export type Verdict = "ready" | "close" | "rework";
export const VERDICT_TEXT: Record<Verdict, { title: string; bn: string }> = {
  ready: { title: "Ready to send", bn: "পাঠানোর মতো হয়েছে" },
  close: { title: "Nearly there", bn: "আর একটু ঠিক করলেই হবে" },
  rework: { title: "Write it once more", bn: "আরেকবার লিখুন" },
};
export type WritingFeedback = {
  verdict: Verdict;
  good: string;
  points: { text: string; met: boolean; note: string }[];
  fixes: { wrong: string; better: string; why: string }[];
  /** Arrives after the corrections, from its own request. */
  improved?: string;
  next: string;
  lang: "en" | "bn";
};

// ---- Saved work (private: goes with the learner's account, never on the public profile) ----
export type SavedWriting = { text: string; checked?: string; feedback?: WritingFeedback; tries: number; ready?: boolean; about?: string };
export type WritingState = Record<string, SavedWriting>;
export const writingKey = (userId: string) => `dn-writing-${userId}`;

export function readWriting(userId: string): WritingState {
  try {
    const v = JSON.parse(localStorage.getItem(writingKey(userId)) ?? "{}");
    return v && typeof v === "object" && !Array.isArray(v) ? v : {};
  } catch {
    return {};
  }
}
export function writeWriting(userId: string, s: WritingState) {
  try {
    localStorage.setItem(writingKey(userId), JSON.stringify(s));
  } catch {} // storage full or blocked: the page still works until it closes
  window.dispatchEvent(new Event(COACH_EVENT)); // the private save listens to this
}
