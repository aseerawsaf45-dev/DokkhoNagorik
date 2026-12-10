// Roadmaps on roadmap.sh, a free community project. We only link to them: their content is
// copyrighted, so it is never copied here. Every slug below was checked to return HTTP 200 on
// 2026-12-10 (a made-up slug returns 404). Links open with rel="noopener noreferrer", so
// roadmap.sh gets no referrer and no access to our window.

export const ROADMAP_SH = "https://roadmap.sh";

export type ExternalRoadmap = { slug: string; title: string };

export const externalRoadmapGroups: { group: string; items: ExternalRoadmap[] }[] = [
  {
    group: "Web and app development",
    items: [
      { slug: "frontend", title: "Frontend" },
      { slug: "backend", title: "Backend" },
      { slug: "full-stack", title: "Full stack" },
      { slug: "html", title: "HTML" },
      { slug: "css", title: "CSS" },
      { slug: "javascript", title: "JavaScript" },
      { slug: "typescript", title: "TypeScript" },
      { slug: "react", title: "React" },
      { slug: "nextjs", title: "Next.js" },
      { slug: "vue", title: "Vue" },
      { slug: "angular", title: "Angular" },
      { slug: "nodejs", title: "Node.js" },
      { slug: "php", title: "PHP" },
      { slug: "laravel", title: "Laravel" },
      { slug: "django", title: "Django" },
      { slug: "api-design", title: "API design" },
      { slug: "graphql", title: "GraphQL" },
    ],
  },
  {
    group: "Mobile",
    items: [
      { slug: "android", title: "Android" },
      { slug: "ios", title: "iOS" },
      { slug: "flutter", title: "Flutter" },
      { slug: "react-native", title: "React Native" },
      { slug: "kotlin", title: "Kotlin" },
    ],
  },
  {
    group: "Data and AI",
    items: [
      { slug: "data-analyst", title: "Data analyst" },
      { slug: "bi-analyst", title: "BI analyst" },
      { slug: "data-engineer", title: "Data engineer" },
      { slug: "ai-data-scientist", title: "AI and data scientist" },
      { slug: "ai-engineer", title: "AI engineer" },
      { slug: "ai-agents", title: "AI agents" },
      { slug: "machine-learning", title: "Machine learning" },
      { slug: "mlops", title: "MLOps" },
      { slug: "prompt-engineering", title: "Prompt engineering" },
      { slug: "sql", title: "SQL" },
      { slug: "postgresql-dba", title: "PostgreSQL" },
      { slug: "mongodb", title: "MongoDB" },
      { slug: "redis", title: "Redis" },
    ],
  },
  {
    group: "Programming languages",
    items: [
      { slug: "python", title: "Python" },
      { slug: "java", title: "Java" },
      { slug: "cpp", title: "C++" },
      { slug: "golang", title: "Go" },
      { slug: "rust", title: "Rust" },
      { slug: "spring-boot", title: "Spring Boot" },
      { slug: "shell-bash", title: "Shell and Bash" },
    ],
  },
  {
    group: "Cloud, DevOps and security",
    items: [
      { slug: "devops", title: "DevOps" },
      { slug: "docker", title: "Docker" },
      { slug: "kubernetes", title: "Kubernetes" },
      { slug: "aws", title: "AWS" },
      { slug: "cloudflare", title: "Cloudflare" },
      { slug: "terraform", title: "Terraform" },
      { slug: "linux", title: "Linux" },
      { slug: "cyber-security", title: "Cyber security" },
      { slug: "ai-red-teaming", title: "AI red teaming" },
    ],
  },
  {
    group: "Foundations",
    items: [
      { slug: "computer-science", title: "Computer science" },
      { slug: "datastructures-and-algorithms", title: "Data structures and algorithms" },
      { slug: "system-design", title: "System design" },
      { slug: "software-architect", title: "Software architect" },
      { slug: "git-github", title: "Git and GitHub" },
      { slug: "code-review", title: "Code review" },
      { slug: "qa", title: "QA" },
      { slug: "blockchain", title: "Blockchain" },
      { slug: "game-developer", title: "Game developer" },
    ],
  },
  {
    group: "Design, product and people",
    items: [
      { slug: "ux-design", title: "UX design" },
      { slug: "design-system", title: "Design system" },
      { slug: "product-manager", title: "Product manager" },
      { slug: "engineering-manager", title: "Engineering manager" },
      { slug: "technical-writer", title: "Technical writer" },
      { slug: "devrel", title: "Developer relations" },
    ],
  },
];

export const externalRoadmapCount = externalRoadmapGroups.reduce((n, g) => n + g.items.length, 0);

/** Our roadmap slug -> the closest roadmap.sh roadmap, for a "go deeper" link. */
export const deeperOnRoadmapSh: Record<string, ExternalRoadmap[]> = {
  frontend: [{ slug: "frontend", title: "Frontend" }, { slug: "react", title: "React" }],
  "ui-ux": [{ slug: "ux-design", title: "UX design" }, { slug: "design-system", title: "Design system" }],
  backend: [{ slug: "backend", title: "Backend" }, { slug: "nodejs", title: "Node.js" }],
  "data-ai": [{ slug: "data-analyst", title: "Data analyst" }, { slug: "ai-data-scientist", title: "AI and data scientist" }],
  "python-basics": [{ slug: "python", title: "Python" }],
  "git-github": [{ slug: "git-github", title: "Git and GitHub" }],
  "web-basics": [{ slug: "html", title: "HTML" }, { slug: "css", title: "CSS" }],
  "ai-at-work": [{ slug: "prompt-engineering", title: "Prompt engineering" }],
};
