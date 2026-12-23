import type { PublicRoadmap } from "../types";

export const webBasicsRoadmap: PublicRoadmap = {
  slug: "web-basics",
  kind: "skill",
  group: "Web and software",
  interests: ["Programming"],
  title: "HTML, CSS and JavaScript basics",
  bangla: "HTML, CSS ও জাভাস্ক্রিপ্টের শুরু",
  audience:
    "For people who want to build and edit simple web pages, or try coding before choosing a longer path.",
  summary:
    "How the web works and how to write HTML, then styling and layout with CSS, then adding behaviour with JavaScript, ending with a one-page site for a local business published on GitHub Pages.",
  prerequisites: "Comfort using a computer, installing software and managing files and folders.",
  outcomes: [
    "Write a well-structured HTML page with links, images and a form",
    "Style and lay out pages with CSS that work on phones and laptops",
    "Add simple interactivity with JavaScript and the DOM",
    "Publish a site online for free",
  ],
  tools: ["VS Code", "A web browser with DevTools", "GitHub account (for publishing)"],
  software: [
    { name: "Visual Studio Code", stage: "start", free: true, use: "Writing HTML, CSS and JavaScript" },
    { name: "Chrome DevTools", stage: "start", free: true, use: "Inspecting and fixing pages" },
    { name: "CodePen", stage: "start", free: true, use: "Practising in the browser" },
    { name: "GitHub Pages", stage: "grow", free: true, use: "Putting a site online for free" },
    { name: "Figma", stage: "grow", free: true, use: "Reading a designer's layout" },
    { name: "Netlify or Vercel", stage: "pro", free: true, use: "Fast hosting with automatic deploys" },
  ],
  sections: [
    {
      id: "wb-html-section",
      title: "HTML and how the web works",
      summary: "Understand what a web page is and write its structure.",
      topics: [
        {
          id: "wb-web",
          title: "How the web works",
          summary:
            "Browsers, servers, URLs and files. Knowing what happens when a page loads helps you understand every later topic.",
          duration: "2 hours",
          level: "core",
          concepts: [
            "Clients and servers",
            "URLs and domain names",
            "HTML, CSS and JavaScript files",
            "Opening local files in a browser",
          ],
          checks: [
            "Explain in plain words what happens when you type a web address",
            "Name which file controls structure, which controls style and which controls behaviour",
            "Open an HTML file from your computer in a browser",
          ],
          resources: [
            {
              title: "MDN: How the web works",
              url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works",
              kind: "Article",
            },
            {
              title: "MDN: Your first website",
              url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website",
              kind: "Course",
            },
          ],
        },
        {
          id: "wb-html",
          title: "HTML structure",
          summary:
            "Elements, headings, paragraphs, lists, links and images, and the meaning behind each tag. Correct HTML is easier to style, search engines read it better and screen readers can use it.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Elements, tags and attributes",
            "Headings and paragraphs",
            "Lists, links and images",
            "Semantic elements: header, nav, main, footer",
            "Alt text",
          ],
          checks: [
            "Write a page from scratch with a header, navigation, main content and footer",
            "Use headings in a logical order",
            "Write useful alt text for every image",
          ],
          resources: [
            {
              title: "MDN: Structuring content with HTML",
              url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content",
              kind: "Course",
            },
            {
              title: "The Odin Project: Introduction to HTML and CSS",
              url: "https://www.theodinproject.com/lessons/foundations-introduction-to-html-and-css",
              kind: "Course",
            },
            { title: "GCFGlobal LearnFree: Basic HTML", url: "https://www.learnfree.org/series/basic-html", kind: "Course" },
          ],
        },
        {
          id: "wb-forms",
          title: "Forms",
          summary:
            "Inputs, labels, buttons and built-in validation. Contact and order forms are among the most requested features on small business sites.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Input types: text, email, tel",
            "Labels linked to inputs",
            "Required fields and validation",
            "Buttons",
          ],
          checks: [
            "Build a contact form where every field has a label",
            "Use the right input type so phones show the right keyboard",
            "Stop a form from sending when a required field is empty",
          ],
          resources: [
            {
              title: "MDN: Forms and buttons in HTML",
              url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_forms",
              kind: "Docs",
            },
          ],
        },
      ],
      project: {
        title: "Your page in plain HTML",
        brief: "Build a one-page profile with only HTML: headings, a list, links, a picture and a contact form.",
        deliverables: ["HTML file that opens in a browser", "Form with a label for every field", "Note on what each main tag is for"],
        duration: "1 week",
      },
    },
    {
      id: "wb-css-section",
      title: "CSS styling and layout",
      summary: "Make pages look good and work on every screen size.",
      topics: [
        {
          id: "wb-css",
          title: "CSS basics and the box model",
          summary:
            "Selectors, colours, fonts, spacing and the box model. Most layout problems beginners hit come from not understanding margin, padding and borders.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Selectors and specificity",
            "Colours and fonts",
            "Box model: margin, border, padding",
            "Linking a stylesheet",
          ],
          checks: [
            "Style a page from a separate CSS file",
            "Fix spacing problems by inspecting the box model in DevTools",
            "Explain why one rule overrides another",
          ],
          resources: [
            {
              title: "MDN: CSS styling basics",
              url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics",
              kind: "Course",
            },
            {
              title: "MDN: The box model",
              url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model",
              kind: "Docs",
            },
            { title: "GCFGlobal LearnFree: Basic CSS", url: "https://www.learnfree.org/series/basic-css", kind: "Course" },
          ],
        },
        {
          id: "wb-layout",
          title: "Flexbox and grid",
          summary:
            "Placing items in rows, columns and grids. Flexbox and grid replace older layout tricks and make most designs straightforward.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Flex container and items",
            "justify-content and align-items",
            "CSS grid columns and gaps",
            "When to use flexbox or grid",
          ],
          checks: [
            "Build a navigation bar with flexbox",
            "Build a product card grid that wraps neatly",
            "Centre an element both ways",
          ],
          resources: [
            {
              title: "MDN: CSS layout",
              url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout",
              kind: "Course",
            },
            {
              title: "MDN: Basic concepts of flexbox",
              url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox",
              kind: "Docs",
            },
          ],
        },
        {
          id: "wb-responsive",
          title: "Responsive design",
          summary:
            "Viewport settings, flexible sizes and media queries so pages work from small phones to laptops. Most visitors to small business sites arrive on phones.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Viewport meta tag",
            "Mobile-first CSS",
            "Media queries",
            "Flexible images",
          ],
          checks: [
            "Make a page with no sideways scrolling at 360 pixels wide",
            "Change a one-column layout to two columns on wider screens",
            "Test a page in DevTools device mode",
          ],
          resources: [
            {
              title: "MDN: Responsive web design",
              url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
              kind: "Article",
            },
            { title: "web.dev: Learn CSS", url: "https://web.dev/learn/css", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "Style it for a phone",
        brief: "Turn your plain page into a clean layout that works on a phone first, then on a computer.",
        deliverables: ["Page at phone and computer sizes", "One flexbox and one grid layout", "Text that is easy to read against its background"],
        duration: "1 week",
      },
    },
    {
      id: "wb-js-section",
      title: "JavaScript and publishing",
      summary: "Add behaviour to pages and put your site online.",
      topics: [
        {
          id: "wb-js",
          title: "JavaScript basics",
          summary:
            "Variables, data types, conditions, loops, functions and arrays. These are the same ideas as in any programming language, so they carry over.",
          duration: "10 hours",
          level: "core",
          concepts: [
            "let and const",
            "Strings, numbers and booleans",
            "if and loops",
            "Functions",
            "Arrays and objects",
          ],
          checks: [
            "Write a function that totals the prices in an array",
            "Use a condition to show different messages for different values",
            "Use the browser console to test and debug small pieces of code",
          ],
          resources: [
            { title: "javascript.info: JavaScript fundamentals", url: "https://javascript.info/first-steps", kind: "Book" },
            {
              title: "MDN: Dynamic scripting with JavaScript",
              url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting",
              kind: "Course",
            },
          ],
        },
        {
          id: "wb-dom",
          title: "The DOM and events",
          summary:
            "Selecting elements, changing text and classes, and reacting to clicks and form input. This is how a page becomes interactive.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "querySelector",
            "Changing text, attributes and classes",
            "addEventListener",
            "Form events",
          ],
          checks: [
            "Build a menu button that opens and closes navigation on small screens",
            "Show a live total as a user changes a quantity field",
            "Show a friendly message after a form is submitted",
          ],
          resources: [
            {
              title: "MDN: DOM scripting introduction",
              url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting",
              kind: "Docs",
            },
            {
              title: "The Odin Project: DOM manipulation and events",
              url: "https://www.theodinproject.com/lessons/foundations-dom-manipulation-and-events",
              kind: "Course",
            },
            { title: "javascript.info: Introduction to browser events", url: "https://javascript.info/introduction-browser-events", kind: "Article" },
          ],
        },
        {
          id: "wb-publish",
          title: "Publishing with GitHub Pages",
          summary:
            "Putting a static site online for free from a GitHub repository. A live link is what you send to clients and employers.",
          duration: "2 hours",
          level: "recommended",
          concepts: [
            "Repositories",
            "Uploading files",
            "GitHub Pages settings",
            "Updating a live site",
          ],
          checks: [
            "Publish a page and open it on your phone",
            "Update the site and see the change go live",
            "Share a working link in your portfolio",
          ],
          resources: [
            {
              title: "GitHub Docs: Creating a GitHub Pages site",
              url: "https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site",
              kind: "Docs",
            },
          ],
        },
      ],
      project: {
        title: "One-page site for a local mobile repair shop",
        brief:
          "A mobile phone repair shop wants a simple page that lists services, opening hours and location, with a form to request a repair quote. Build it with plain HTML, CSS and JavaScript and publish it. Use a made-up shop name and placeholder prices labelled as examples.",
        deliverables: [
          "A semantic, responsive page with services, hours, location and contact details",
          "A quote request form with labels and validation",
          "One JavaScript feature, such as a mobile menu or a price estimate",
          "The site published on GitHub Pages with a working link",
          "Screenshots at phone and laptop widths",
        ],
        duration: "1 week",
      },
    },
  ],
};
