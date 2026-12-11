import type { PublicRoadmap } from "./types";

export const backendRoadmap: PublicRoadmap = {
  slug: "backend",
  group: "Web and software",
  kind: "role",
  interests: ["Programming", "Engineering and Technical Skills"],
  title: "Backend engineer",
  bangla: "ব্যাকএন্ড",
  audience:
    "For people who want to build the APIs, databases and payment flows behind apps used by Bangladeshi shops, clinics and service businesses.",
  summary:
    "Node.js and TypeScript on the server, PostgreSQL, authentication, payments, testing and deployment. Each stage ends with a small-business project, and the track finishes with a reviewed booking API that takes payment webhooks into escrow.",
  prerequisites:
    "Comfortable writing basic JavaScript (variables, functions, arrays, objects) and using a computer for a few hours a day.",
  outcomes: [
    "Design and build a documented REST API in Node.js and TypeScript with validation, error handling and tests.",
    "Model business data in PostgreSQL, write safe migrations and query it through an ORM.",
    "Add sign-in, role-based access, rate limiting and payment webhooks that survive retries and forged requests.",
    "Ship an API in Docker with CI, logs, health checks and backups, on a small VPS or managed host.",
    "Estimate, document and hand over a backend project so a small-business client can keep running it.",
  ],
  tools: [
    "VS Code",
    "Git and GitHub",
    "Node.js (LTS) and npm",
    "PostgreSQL",
    "Redis",
    "Docker and Docker Compose",
    "An HTTP client such as curl, Bruno or Postman",
    "GitHub Actions",
  ],
  software: [
    { name: "Visual Studio Code", stage: "start", free: true, use: "Your code editor" },
    { name: "Node.js", stage: "start", free: true, use: "Running JavaScript on the server" },
    { name: "Postman", stage: "start", free: true, use: "Testing APIs" },
    { name: "PostgreSQL", stage: "grow", free: true, use: "The database" },
    { name: "Docker", stage: "grow", free: true, use: "Running apps the same way everywhere" },
    { name: "Supabase or Firebase", stage: "grow", free: true, use: "Hosted database and sign-in" },
    { name: "AWS or Google Cloud", stage: "pro", use: "Hosting at scale" },
  ],
  sections: [
    {
      id: "be-basics",
      title: "Foundations",
      summary:
        "The tools and runtime every backend engineer uses daily: the shell, version control, how the network carries a request, and Node.js with TypeScript.",
      topics: [
        {
          id: "be-terminal",
          title: "Terminal and Linux",
          summary:
            "Navigate files, inspect processes, read logs and connect to servers over SSH. Most servers you deploy to run Linux and have no graphical interface.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Paths, files and permissions",
            "Pipes and redirection",
            "grep, less and tail -f",
            "Processes, ps and kill",
            "Environment variables",
            "SSH keys and remote login",
          ],
          checks: [
            "Find the last 50 error lines in a log file using a single piped command.",
            "Create an SSH key pair and log into a remote Linux machine with it.",
            "Find and stop a process that is holding a port open.",
          ],
          resources: [
            { title: "The Missing Semester of Your CS Education (MIT)", url: "https://missing.csail.mit.edu", kind: "Course" },
          ],
        },
        {
          id: "be-git",
          title: "Git and GitHub",
          summary:
            "Track changes, work on branches and review code through pull requests. Clients and teams expect a clean history they can read and roll back.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Commits, staging and the working tree",
            "Branches and merging",
            "Resolving merge conflicts",
            "Remotes, push and pull",
            "Pull requests and code review",
            ".gitignore and keeping secrets out of history",
          ],
          checks: [
            "Create a feature branch, commit in small steps and open a pull request.",
            "Resolve a merge conflict without losing either side's work.",
            "Undo a bad commit on a shared branch without rewriting history.",
          ],
          resources: [
            { title: "Pro Git", url: "https://git-scm.com/book", kind: "Book" },
            { title: "Missing Semester: Version control", url: "https://missing.csail.mit.edu/2020/version-control/", kind: "Course" },
            { title: "GitHub Docs: Get started", url: "https://docs.github.com/en/get-started", kind: "Docs" },
          ],
        },
        {
          id: "be-network",
          title: "Networking and HTTP",
          summary:
            "How DNS, TCP, TLS and HTTP carry a request from a phone to your server and back. You need this to debug slow responses, broken domains and certificate errors.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "DNS records and domain setup",
            "IP addresses and ports",
            "TLS and HTTPS certificates",
            "HTTP requests, responses and headers",
            "Status codes",
            "Cookies and CORS",
          ],
          checks: [
            "Explain each step between typing a URL and receiving a response.",
            "Inspect a full request and response with curl -v and explain every header you see.",
            "Diagnose whether a failing request is a DNS, TLS, CORS or application problem.",
          ],
          resources: [
            { title: "MDN: HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP", kind: "Docs" },
            { title: "Cloudflare Learning: What is DNS?", url: "https://www.cloudflare.com/learning/dns/what-is-dns/", kind: "Article" },
            { title: "High Performance Browser Networking", url: "https://hpbn.co", kind: "Book" },
          ],
        },
        {
          id: "be-node",
          title: "Node.js",
          summary:
            "The runtime, modules, npm and the event loop. Understanding async code and the event loop is what stops one slow request from freezing every other user.",
          duration: "14 hours",
          level: "core",
          concepts: [
            "The event loop and non-blocking I/O",
            "Promises and async/await",
            "ES modules and package.json",
            "npm scripts and lockfiles",
            "Reading files and streams",
            "Handling uncaught errors",
          ],
          checks: [
            "Write a small HTTP server with the built-in http module.",
            "Explain why a CPU-heavy loop blocks other requests and how to avoid it.",
            "Run several async calls in parallel and handle one of them failing.",
          ],
          resources: [
            { title: "Node.js: Learn", url: "https://nodejs.org/en/learn", kind: "Docs" },
            { title: "Node.js API reference", url: "https://nodejs.org/docs/latest/api/", kind: "Docs" },
          ],
        },
        {
          id: "be-typescript",
          title: "TypeScript on the server",
          summary:
            "Add types to request bodies, database rows and function signatures. Types catch whole classes of bugs before a client sees them and make code easier to hand over.",
          duration: "12 hours",
          level: "core",
          concepts: [
            "Type annotations and inference",
            "Interfaces and type aliases",
            "Union types and narrowing",
            "Generics",
            "tsconfig and strict mode",
            "Running TypeScript in Node",
          ],
          checks: [
            "Set up a Node project with TypeScript in strict mode that builds and runs.",
            "Model an order that can be pending, paid or refunded using a union type.",
            "Read and fix a type error message without reaching for any.",
          ],
          resources: [
            { title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/", kind: "Docs" },
            { title: "Node.js: Learn (TypeScript section)", url: "https://nodejs.org/en/learn", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Price list service for a grocery shop",
        brief:
          "A neighbourhood grocery shop in Mirpur keeps its price list in a spreadsheet and wants a simple service its delivery app can read. Build a small Node.js and TypeScript HTTP server that reads the prices from a JSON file and returns them, with the code on GitHub.",
        deliverables: [
          "A public GitHub repository with a clear commit history and a README",
          "A TypeScript HTTP server with routes for all items and a single item",
          "Correct status codes for missing items and bad input",
          "Notes on how to run it from a fresh Linux terminal",
        ],
        duration: "1 week",
      },
    },
    {
      id: "be-api",
      title: "Building APIs",
      summary:
        "Design endpoints other developers can use without asking you questions, validate everything that comes in, and fail with clear errors.",
      topics: [
        {
          id: "be-http",
          title: "REST API design",
          summary:
            "Resources, methods, status codes, pagination and versioning. A predictable API saves the frontend or mobile developer hours and cuts support requests.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Resources and URL naming",
            "GET, POST, PUT, PATCH and DELETE",
            "Choosing status codes",
            "Pagination and filtering",
            "Consistent error format",
            "Versioning",
          ],
          checks: [
            "Design the endpoints for an orders resource on paper before writing code.",
            "Choose the right status code for validation errors, missing records and conflicts.",
            "Add cursor or page-based pagination to a list endpoint.",
          ],
          resources: [
            { title: "MDN: HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP", kind: "Docs" },
            { title: "OWASP REST Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html", kind: "Article" },
          ],
        },
        {
          id: "be-framework",
          title: "Express or Fastify",
          summary:
            "Use a web framework for routing, middleware and request handling. Most Node.js client projects and job listings use one of these two.",
          duration: "12 hours",
          level: "core",
          concepts: [
            "Routing and route parameters",
            "Middleware and hooks",
            "Request and response objects",
            "Project structure: routes, services, data access",
            "Serving JSON and setting headers",
          ],
          checks: [
            "Build a CRUD API for one resource with separate route, service and data layers.",
            "Write middleware that logs each request with its duration.",
            "Explain the order in which middleware runs for a request.",
          ],
          resources: [
            { title: "Express guide", url: "https://expressjs.com", kind: "Docs" },
            { title: "Fastify documentation", url: "https://fastify.dev/docs/latest/", kind: "Docs" },
          ],
        },
        {
          id: "be-validation",
          title: "Validation and error handling",
          summary:
            "Check every request body, query and header against a schema, and turn failures into clear, safe error responses. Unvalidated input is the start of most bugs and many breaches.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Schema validation with Zod",
            "Parsing versus trusting input",
            "Central error handler",
            "Operational versus programmer errors",
            "Not leaking stack traces to clients",
          ],
          checks: [
            "Validate a request body with Zod and return field-level error messages.",
            "Write one error handler that formats every error the same way.",
            "Show that a malformed request never reaches the database layer.",
          ],
          resources: [
            { title: "Zod documentation", url: "https://zod.dev", kind: "Docs" },
            { title: "Express: Error handling", url: "https://expressjs.com/en/guide/error-handling.html", kind: "Docs" },
            { title: "OWASP Input Validation Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html", kind: "Article" },
          ],
        },
        {
          id: "be-openapi",
          title: "API documentation with OpenAPI",
          summary:
            "Describe your endpoints in an OpenAPI file so others can read, test and generate clients from them. Clients and reviewers judge an API by its documentation first.",
          duration: "5 hours",
          level: "recommended",
          concepts: [
            "OpenAPI paths and operations",
            "Request and response schemas",
            "Example payloads",
            "Generating docs from code or schemas",
          ],
          checks: [
            "Write an OpenAPI description for a small API that matches its real behaviour.",
            "Publish browsable API docs that a frontend developer can test from.",
          ],
          resources: [
            { title: "OpenAPI Initiative: Learn", url: "https://learn.openapis.org/", kind: "Docs" },
            { title: "OpenAPI Specification (latest)", url: "https://spec.openapis.org/oas/latest.html", kind: "Docs" },
          ],
        },
        {
          id: "be-config",
          title: "Configuration and environments",
          summary:
            "Keep settings in environment variables and run the same code in development, staging and production. This is what makes an app safe to deploy and easy to hand over.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Twelve-factor config",
            ".env files for local development",
            "Validating config at startup",
            "Separate dev, staging and production settings",
          ],
          checks: [
            "Load and validate all config at startup and fail fast when a value is missing.",
            "Run the same build against two databases by changing only environment variables.",
          ],
          resources: [
            { title: "The Twelve-Factor App", url: "https://12factor.net", kind: "Article" },
            { title: "Twelve-Factor: Config", url: "https://12factor.net/config", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Order intake API for a home-cooked food seller",
        brief:
          "A home-based food seller in Chattogram takes orders over Facebook Messenger and loses track of them. Build an API that a simple order form can post to, with validated input, clear errors and documentation her nephew can use to build the form.",
        deliverables: [
          "Express or Fastify API with create, list, update and cancel order endpoints",
          "Zod validation on every input and one consistent error format",
          "An OpenAPI description with example requests",
          "Config read from environment variables with a sample .env file",
        ],
        duration: "1 week",
      },
    },
    {
      id: "be-data",
      title: "Data",
      summary:
        "Store business data in PostgreSQL, change it safely over time, and speed up reads with a cache.",
      topics: [
        {
          id: "be-sql",
          title: "SQL and PostgreSQL",
          summary:
            "Joins, indexes, transactions and reading a query plan. Almost every small-business system is a relational database underneath, and SQL skills transfer to every stack.",
          duration: "16 hours",
          level: "core",
          concepts: [
            "SELECT, WHERE, ORDER BY and GROUP BY",
            "Inner and left joins",
            "Indexes and when they help",
            "Transactions and isolation",
            "Constraints: primary, foreign, unique, check",
            "EXPLAIN and EXPLAIN ANALYZE",
          ],
          checks: [
            "Write a query that reports monthly sales per product using joins and GROUP BY.",
            "Wrap a stock deduction and an order insert in one transaction.",
            "Use EXPLAIN to show that an index you added is used.",
          ],
          resources: [
            { title: "PostgreSQL tutorial", url: "https://www.postgresql.org/docs/current/tutorial.html", kind: "Docs" },
            { title: "PostgreSQL: Indexes", url: "https://www.postgresql.org/docs/current/indexes.html", kind: "Docs" },
            { title: "PostgreSQL: Using EXPLAIN", url: "https://www.postgresql.org/docs/current/using-explain.html", kind: "Docs" },
          ],
        },
        {
          id: "be-modeling",
          title: "Data modelling",
          summary:
            "Design tables for orders, users and payments without painting yourself into a corner. A good model makes reports easy and prevents money and stock from going out of sync.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Entities and relationships",
            "One-to-many and many-to-many",
            "Normalisation and when to break it",
            "Storing money as integers in poisha",
            "Timestamps, soft deletes and audit columns",
            "Status fields and allowed transitions",
          ],
          checks: [
            "Draw an entity diagram for a shop with customers, products, orders and payments.",
            "Explain why money should not be stored as a floating-point number.",
            "Use constraints so an order line cannot point at a product that does not exist.",
          ],
          resources: [
            { title: "PostgreSQL: Data definition", url: "https://www.postgresql.org/docs/current/ddl.html", kind: "Docs" },
            { title: "PostgreSQL tutorial", url: "https://www.postgresql.org/docs/current/tutorial.html", kind: "Docs" },
          ],
        },
        {
          id: "be-orm",
          title: "An ORM: Prisma or Drizzle",
          summary:
            "Query the database from TypeScript with typed models instead of raw strings. Most Node.js client projects use one, and it removes a lot of repetitive code.",
          duration: "10 hours",
          level: "core",
          concepts: [
            "Schema definition in code",
            "Typed queries and relations",
            "Transactions through the ORM",
            "Avoiding N+1 queries",
            "Dropping to raw SQL when needed",
          ],
          checks: [
            "Define a schema for orders and products and query them with relations.",
            "Spot and fix an N+1 query in a list endpoint.",
            "Run a multi-step write inside a transaction through the ORM.",
          ],
          resources: [
            { title: "Prisma documentation", url: "https://www.prisma.io/docs", kind: "Docs" },
            { title: "Drizzle ORM overview", url: "https://orm.drizzle.team/docs/overview", kind: "Docs" },
          ],
        },
        {
          id: "be-migrations",
          title: "Migrations",
          summary:
            "Change the database schema with versioned, reviewable migration files. A careless schema change on a live system can lose a client's data in seconds.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Migration files in version control",
            "Applying migrations in each environment",
            "Backward-compatible changes",
            "Backfilling data",
            "Seed data for development",
          ],
          checks: [
            "Add a new required column to a table that already has rows without downtime.",
            "Generate, review and apply a migration with your ORM.",
            "Seed a development database with realistic test data.",
          ],
          resources: [
            { title: "Prisma documentation", url: "https://www.prisma.io/docs", kind: "Docs" },
            { title: "Drizzle ORM overview", url: "https://orm.drizzle.team/docs/overview", kind: "Docs" },
          ],
        },
        {
          id: "be-redis",
          title: "Caching with Redis",
          summary:
            "Cache slow reads, store short-lived data and count requests for rate limiting. A cache lets a cheap server handle a busy sale day.",
          duration: "6 hours",
          level: "recommended",
          concepts: [
            "Keys, values and expiry (TTL)",
            "Cache-aside pattern",
            "Cache invalidation",
            "Counters and sorted sets",
            "When not to cache",
          ],
          checks: [
            "Cache a slow product-list query and invalidate it when a product changes.",
            "Measure the response time before and after adding the cache.",
            "Explain what happens to your app if Redis goes down.",
          ],
          resources: [
            { title: "Redis documentation", url: "https://redis.io/docs/latest/", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Inventory database for a pharmacy",
        brief:
          "A small pharmacy in Sylhet wants to track medicine stock and batch expiry dates and stop selling items that are out of stock. Design the PostgreSQL schema, build it through migrations, and expose stock and sales endpoints that never let stock go below zero.",
        deliverables: [
          "Entity diagram and schema with constraints",
          "ORM schema and migration files in the repository",
          "Sale endpoint that updates stock inside a transaction",
          "Report endpoint for items expiring in the next 30 days, with an index that supports it",
          "Seed script with realistic sample data",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "be-security",
      title: "Security and access",
      summary:
        "Know who is calling, decide what they may do, and close the common holes clients worry about most.",
      topics: [
        {
          id: "be-auth",
          title: "Authentication",
          summary:
            "Sessions, JWTs, password hashing and OAuth sign-in. Getting sign-in wrong exposes every customer's data, so clients and reviewers check it first.",
          duration: "12 hours",
          level: "core",
          concepts: [
            "Password hashing with bcrypt or Argon2",
            "Session cookies and their flags",
            "JWTs and their trade-offs",
            "OTP and phone-number sign-in",
            "OAuth sign-in with a provider",
            "Password reset flows",
          ],
          checks: [
            "Build sign-up and sign-in with hashed passwords and secure session cookies.",
            "Explain when you would choose sessions over JWTs.",
            "Build a password reset flow with single-use, expiring tokens.",
          ],
          resources: [
            { title: "OWASP Authentication Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html", kind: "Article" },
            { title: "OWASP Password Storage Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html", kind: "Article" },
            { title: "OWASP Session Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html", kind: "Article" },
          ],
        },
        {
          id: "be-authz",
          title: "Authorisation and roles",
          summary:
            "Decide what each signed-in user may see and change. Broken access control, such as one shop reading another shop's orders, is the most common serious API flaw.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Roles and permissions",
            "Ownership checks on every record",
            "Multi-tenant data separation",
            "Deny by default",
            "Testing access rules",
          ],
          checks: [
            "Add owner, staff and customer roles with different permissions.",
            "Prove with a test that a user cannot read another user's order by changing its id.",
          ],
          resources: [
            { title: "OWASP Authorization Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html", kind: "Article" },
            { title: "OWASP API Security Project", url: "https://owasp.org/www-project-api-security/", kind: "Article" },
          ],
        },
        {
          id: "be-owasp",
          title: "OWASP Top 10",
          summary:
            "Injection, broken access control and the other common ways web apps and APIs get breached. Knowing the list lets you check your own work before a reviewer does.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Injection and parameterised queries",
            "Broken access control",
            "Security misconfiguration",
            "Vulnerable dependencies",
            "Cross-site request forgery and CORS",
            "Security headers",
          ],
          checks: [
            "Show why string-built SQL is unsafe and fix it with parameters.",
            "Run npm audit and decide which findings actually matter.",
            "Review one of your own APIs against the Top 10 and write down what you fixed.",
          ],
          resources: [
            { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", kind: "Article" },
            { title: "OWASP SQL Injection Prevention Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html", kind: "Article" },
            { title: "OWASP Node.js Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Nodejs_Security_Cheat_Sheet.html", kind: "Article" },
            { title: "Express: Security best practices", url: "https://expressjs.com/en/advanced/best-practice-security.html", kind: "Docs" },
          ],
        },
        {
          id: "be-ratelimit",
          title: "Rate limiting and abuse protection",
          summary:
            "Limit how often a user or IP can call sensitive endpoints such as sign-in and OTP. Without it, attackers can guess passwords or run up a client's SMS bill overnight.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Fixed and sliding window limits",
            "Limits per IP, per user and per route",
            "Storing counters in Redis",
            "429 responses and Retry-After",
            "Lockouts and back-off on sign-in",
          ],
          checks: [
            "Add a rate limit to the sign-in and OTP endpoints backed by Redis.",
            "Return a 429 with a sensible Retry-After header when the limit is hit.",
          ],
          resources: [
            { title: "OWASP Denial of Service Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Denial_of_Service_Cheat_Sheet.html", kind: "Article" },
            { title: "Redis documentation", url: "https://redis.io/docs/latest/", kind: "Docs" },
          ],
        },
        {
          id: "be-secrets",
          title: "Secrets management",
          summary:
            "Keep API keys, database passwords and payment credentials out of code and logs. A leaked payment key can cost a client real money.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Secrets in environment variables, never in Git",
            "Separate keys per environment",
            "Rotating a leaked key",
            "Redacting secrets from logs",
          ],
          checks: [
            "Scan a repository's history for committed secrets and explain how to rotate them.",
            "Configure separate sandbox and live keys for staging and production.",
          ],
          resources: [
            { title: "OWASP Secrets Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html", kind: "Article" },
            { title: "Twelve-Factor: Config", url: "https://12factor.net/config", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Staff and customer accounts for a tailoring shop",
        brief:
          "A tailoring shop in Dhanmondi wants customers to check their order status online, while staff update measurements and delivery dates. Add sign-in, roles and abuse protection to an orders API so customers only ever see their own orders.",
        deliverables: [
          "Sign-up, sign-in and password reset with hashed passwords",
          "Owner, staff and customer roles with ownership checks on every order route",
          "Rate limits on sign-in and reset endpoints",
          "A short security review of the API against the OWASP Top 10",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "be-payments",
      title: "Payments, jobs and files",
      summary:
        "Take money safely, process slow work in the background, and store the files businesses upload.",
      topics: [
        {
          id: "be-checkout",
          title: "Payment gateway integration",
          summary:
            "Connect a checkout to a hosted payment gateway or mobile financial service such as bKash, Nagad or an SSLCommerz-style aggregator. Every client who sells online needs this, and mistakes show up as missing money.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Hosted checkout and redirect flow",
            "Sandbox versus live credentials",
            "Payment states: initiated, paid, failed, refunded",
            "Server-side verification of the final status",
            "Reconciling payments with orders",
          ],
          checks: [
            "Explain the full flow from checkout button to confirmed order, including failure paths.",
            "Integrate one gateway's sandbox by following its official developer documentation.",
            "Confirm a payment's status from your server instead of trusting the browser redirect.",
          ],
          resources: [
            { title: "OWASP Transaction Authorization Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html", kind: "Article" },
            { title: "Stripe Docs: Webhooks (general concepts)", url: "https://docs.stripe.com/webhooks", kind: "Docs" },
          ],
        },
        {
          id: "be-webhooks",
          title: "Payment webhooks and idempotency",
          summary:
            "Verify signatures, handle retries and make handlers idempotent. Gateways send the same event more than once, and a handler that is not idempotent will credit an order twice.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Webhook signature verification",
            "Idempotency keys and unique constraints",
            "Retries and out-of-order events",
            "Returning 2xx quickly and processing later",
            "Escrow states: held, released, refunded",
          ],
          checks: [
            "Reject a webhook whose signature does not match.",
            "Show that replaying the same event three times changes the order only once.",
            "Move an escrow payment from held to released through a logged state change.",
          ],
          resources: [
            { title: "Stripe Docs: Webhooks (general concepts)", url: "https://docs.stripe.com/webhooks", kind: "Docs" },
            { title: "Stripe API: Idempotent requests", url: "https://docs.stripe.com/api/idempotent_requests", kind: "Docs" },
          ],
        },
        {
          id: "be-jobs",
          title: "Background jobs and queues",
          summary:
            "Move slow or unreliable work such as sending SMS, generating invoices and retrying webhooks out of the request. Requests stay fast and failed work is retried instead of lost.",
          duration: "8 hours",
          level: "recommended",
          concepts: [
            "Producers, queues and workers",
            "Retries with back-off",
            "Dead-letter handling",
            "Scheduled and repeating jobs",
            "Idempotent job handlers",
          ],
          checks: [
            "Send an order confirmation from a background worker instead of the request handler.",
            "Make a failing job retry with back-off and stop after a set number of attempts.",
          ],
          resources: [
            { title: "BullMQ documentation", url: "https://docs.bullmq.io", kind: "Docs" },
            { title: "Redis documentation", url: "https://redis.io/docs/latest/", kind: "Docs" },
          ],
        },
        {
          id: "be-files",
          title: "File storage and uploads",
          summary:
            "Accept images and documents safely and store them in object storage instead of on the server disk. Product photos, prescriptions and invoices all need somewhere durable to live.",
          duration: "6 hours",
          level: "recommended",
          concepts: [
            "Object storage buckets",
            "Pre-signed upload and download URLs",
            "File type and size checks",
            "Private versus public files",
            "Image resizing",
          ],
          checks: [
            "Let a client upload a product photo straight to object storage with a pre-signed URL.",
            "Reject files that are too large or of the wrong type.",
          ],
          resources: [
            { title: "OWASP File Upload Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html", kind: "Article" },
            { title: "Amazon S3 User Guide", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html", kind: "Docs" },
          ],
        },
        {
          id: "be-notify",
          title: "Email and SMS notifications",
          summary:
            "Send order updates through an email or SMS provider. In Bangladesh many customers expect an SMS, and providers charge per message, so sending must be deliberate.",
          duration: "4 hours",
          level: "optional",
          concepts: [
            "Transactional email providers",
            "SMS gateways and per-message cost",
            "Templates in Bangla and English",
            "Sending from a queue",
          ],
          checks: [
            "Send a templated order-confirmation SMS or email from a background job.",
            "Prevent duplicate messages when a job is retried.",
          ],
          resources: [
            { title: "BullMQ documentation", url: "https://docs.bullmq.io", kind: "Docs" },
            { title: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Online payments for a handicraft seller",
        brief:
          "A handicraft seller in Rajshahi sells nakshi kantha through Facebook and wants customers to pay online before shipping. Add a sandbox payment flow with verified webhooks, receipts sent from a background job, and product photo uploads.",
        deliverables: [
          "Checkout flow against a gateway sandbox with server-side status checks",
          "Webhook handler with signature checks and idempotency, plus tests that replay events",
          "Background job that sends a receipt and retries on failure",
          "Product photo upload to object storage with type and size limits",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "be-delivery",
      title: "Testing and deployment",
      summary:
        "Prove the API works, package it in a container, and ship it automatically on every merge.",
      topics: [
        {
          id: "be-unit-tests",
          title: "Unit testing",
          summary:
            "Test business rules such as pricing, discounts and state changes in isolation. Tests let you change code for a client months later without fear.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Arrange, act, assert",
            "Testing pure functions",
            "Mocks and fakes, used sparingly",
            "Coverage and what it does not tell you",
          ],
          checks: [
            "Write tests for a discount calculator including edge cases.",
            "Write a failing test that reproduces a bug, then fix the bug.",
          ],
          resources: [
            { title: "Vitest guide", url: "https://vitest.dev/guide/", kind: "Docs" },
            { title: "Node.js test runner", url: "https://nodejs.org/docs/latest/api/test.html", kind: "Docs" },
          ],
        },
        {
          id: "be-integration-tests",
          title: "Integration and API testing",
          summary:
            "Test real HTTP requests against a real test database. These tests catch the bugs that unit tests miss, such as broken queries and missing access checks.",
          duration: "10 hours",
          level: "core",
          concepts: [
            "Test database setup and teardown",
            "Calling routes in tests",
            "Testing auth and access rules",
            "Testing webhook replays",
            "Running tests in a container",
          ],
          checks: [
            "Run an API test suite against a fresh PostgreSQL database.",
            "Test that every protected route returns 401 or 403 for the wrong user.",
            "Keep the suite fast enough to run before every push.",
          ],
          resources: [
            { title: "Vitest guide", url: "https://vitest.dev/guide/", kind: "Docs" },
            { title: "Testcontainers", url: "https://testcontainers.com", kind: "Docs" },
          ],
        },
        {
          id: "be-docker",
          title: "Docker",
          summary:
            "Containerise an API and its database for local development and deployment. Docker makes the app run the same on your laptop, the CI runner and the server.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Images and containers",
            "Writing a Dockerfile",
            "Multi-stage builds",
            "Docker Compose for API, database and Redis",
            "Volumes and persistent data",
          ],
          checks: [
            "Write a small production Dockerfile for a Node.js API.",
            "Start the API, PostgreSQL and Redis with one Compose command.",
          ],
          resources: [
            { title: "Docker: Get started", url: "https://docs.docker.com/get-started/", kind: "Docs" },
            { title: "Docker Compose documentation", url: "https://docs.docker.com/compose/", kind: "Docs" },
            { title: "OWASP Docker Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html", kind: "Article" },
          ],
        },
        {
          id: "be-ci",
          title: "Continuous integration",
          summary:
            "Run type checks, lint and tests on every pull request with GitHub Actions. CI catches broken code before it reaches a client's server.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Workflows, jobs and steps",
            "Service containers for the test database",
            "Caching dependencies",
            "Required checks on pull requests",
            "Secrets in CI",
          ],
          checks: [
            "Set up a workflow that runs lint, type checks and tests on every pull request.",
            "Block merging when the checks fail.",
          ],
          resources: [
            { title: "GitHub Actions documentation", url: "https://docs.github.com/en/actions", kind: "Docs" },
          ],
        },
        {
          id: "be-deploy",
          title: "Deployment",
          summary:
            "Put the API on a VPS or managed platform behind HTTPS with a domain. Many local clients host on a small VPS, so you should be able to set one up yourself.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "VPS versus managed platforms",
            "Reverse proxy with Nginx",
            "HTTPS certificates with Let's Encrypt",
            "Running migrations on deploy",
            "Zero-downtime restarts and rollbacks",
          ],
          checks: [
            "Deploy a containerised API to a VPS behind Nginx with HTTPS.",
            "Roll back to the previous version in under five minutes.",
            "Deploy automatically when the main branch passes CI.",
          ],
          resources: [
            { title: "Nginx beginner's guide", url: "https://nginx.org/en/docs/beginners_guide.html", kind: "Docs" },
            { title: "Let's Encrypt: Getting started", url: "https://letsencrypt.org/getting-started/", kind: "Docs" },
            { title: "GitHub Actions documentation", url: "https://docs.github.com/en/actions", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Ship a clinic appointment API",
        brief:
          "A two-doctor clinic in Khulna has a booking API written by a previous freelancer, with no tests and manual uploads by FTP. Add tests, containerise it and set up CI so every change is checked and deployed to a staging server.",
        deliverables: [
          "Unit and integration tests covering booking rules and access control",
          "Dockerfile and Compose file for local development",
          "GitHub Actions workflow running lint, types and tests on each pull request",
          "Staging deployment over HTTPS with written rollback steps",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "be-ship",
      title: "Running in production and client work",
      summary:
        "Watch the system, recover from failures, and run a backend project from estimate to handoff.",
      topics: [
        {
          id: "be-observe",
          title: "Logging and monitoring",
          summary:
            "Structured logs, health checks and alerts that mean something. When a payment goes missing at night, logs are how you find out what happened.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Structured JSON logs",
            "Request ids across logs",
            "Health and readiness endpoints",
            "Uptime checks and alerts",
            "Error tracking",
          ],
          checks: [
            "Trace one failed request through the logs using its request id.",
            "Set up an uptime check that alerts you when the health endpoint fails.",
          ],
          resources: [
            { title: "Twelve-Factor: Logs", url: "https://12factor.net/logs", kind: "Article" },
            { title: "OWASP Logging Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html", kind: "Article" },
            { title: "Google SRE book: Monitoring distributed systems", url: "https://sre.google/sre-book/monitoring-distributed-systems/", kind: "Book" },
          ],
        },
        {
          id: "be-backups",
          title: "Backups and recovery",
          summary:
            "Back up the database automatically and practise restoring it. A backup nobody has restored is not a backup, and a small business may have no other copy of its data.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "pg_dump and scheduled backups",
            "Off-server backup storage",
            "Restore drills",
            "Recovery time and data-loss targets",
          ],
          checks: [
            "Schedule a nightly database backup to storage outside the server.",
            "Restore last night's backup into a fresh database and check the data.",
          ],
          resources: [
            { title: "PostgreSQL: Backup and restore", url: "https://www.postgresql.org/docs/current/backup.html", kind: "Docs" },
          ],
        },
        {
          id: "be-performance",
          title: "Performance basics",
          summary:
            "Find and fix slow endpoints with measurements instead of guesses. Cheap servers and patchy mobile connections make response time matter for local clients.",
          duration: "6 hours",
          level: "recommended",
          concepts: [
            "Measuring response times",
            "Slow query logs and EXPLAIN",
            "Indexes and pagination",
            "HTTP caching headers",
            "Simple load testing",
          ],
          checks: [
            "Find the slowest endpoint in an API and make it measurably faster.",
            "Run a basic load test and report requests per second and error rate.",
          ],
          resources: [
            { title: "PostgreSQL: Using EXPLAIN", url: "https://www.postgresql.org/docs/current/using-explain.html", kind: "Docs" },
            { title: "MDN: HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP", kind: "Docs" },
            { title: "Node.js: Learn", url: "https://nodejs.org/en/learn", kind: "Docs" },
          ],
        },
        {
          id: "be-estimate",
          title: "Scoping and estimating",
          summary:
            "Turn a vague client request into a written scope, milestones and a price. Clear scope protects both sides when payment is held in escrow and released per milestone.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Asking clarifying questions",
            "Breaking work into milestones",
            "Estimating in ranges",
            "Listing what is out of scope",
            "Handling change requests",
          ],
          checks: [
            "Write a one-page scope with milestones, an estimate range and exclusions.",
            "Respond to a mid-project change request with a revised estimate.",
          ],
          resources: [
            { title: "Shape Up (Basecamp)", url: "https://basecamp.com/shapeup", kind: "Book" },
          ],
        },
        {
          id: "be-handoff",
          title: "Documentation and handoff",
          summary:
            "Leave a README, API docs and a runbook so the client or the next developer can run the system without you. Good handoff is what turns one project into repeat work and referrals.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "README with setup and deploy steps",
            "Runbook for common incidents",
            "Changelog",
            "Handing over credentials and ownership",
          ],
          checks: [
            "Write a README that lets another developer run the project in under 30 minutes.",
            "Write a runbook covering restart, rollback and restoring a backup.",
            "Transfer hosting, domain and gateway accounts to the client's ownership.",
          ],
          resources: [
            { title: "Google: Technical writing courses", url: "https://developers.google.com/tech-writing", kind: "Course" },
            { title: "Make a README", url: "https://www.makeareadme.com", kind: "Article" },
            { title: "Keep a Changelog", url: "https://keepachangelog.com", kind: "Article" },
          ],
        },
      ],
      project: {
        title: "Practice brief: booking API with escrow payments",
        brief:
          "A salon chain with three branches in Dhaka wants customers to book and pay a deposit online, with the deposit held in escrow until the appointment is completed. Build, deploy and hand over the booking API from scope to runbook; a reviewer checks the code, security and documentation before it counts as a case study.",
        deliverables: [
          "Written scope with milestones and estimate",
          "Booking API with roles, validation, tests and OpenAPI docs",
          "Sandbox payment flow with verified, idempotent webhooks and escrow states",
          "Deployment with CI, logs, health checks and tested backups",
          "README, runbook and a short case study write-up for review",
        ],
        duration: "3 weeks",
      },
    },
  ],
};
