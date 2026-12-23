import type { PublicRoadmap } from "../types";

export const gitGithubRoadmap: PublicRoadmap = {
  slug: "git-github",
  kind: "skill",
  group: "Web and software",
  interests: ["Programming", "Engineering and Technical Skills"],
  title: "Git and GitHub",
  bangla: "গিট ও গিটহাব",
  audience:
    "For anyone who writes code, or works with people who do, and wants to save versions, undo mistakes and work in a team.",
  summary:
    "Saving versions of your work with Git, using branches and fixing conflicts, then sharing and reviewing work on GitHub, ending with a public project repository that shows how you work.",
  prerequisites:
    "Able to create and edit files in a code editor; basic use of a terminal helps but is covered as you go.",
  outcomes: [
    "Track changes with commits and clear messages",
    "Use branches, merge them and resolve conflicts",
    "Undo mistakes safely without losing work",
    "Push to GitHub, open pull requests and review others' changes",
  ],
  tools: ["Git", "A terminal", "VS Code", "GitHub account"],
  software: [
    { name: "Git", stage: "start", free: true, use: "Saving versions of your work" },
    { name: "GitHub", stage: "start", free: true, use: "Hosting code and portfolios" },
    { name: "GitHub Desktop", stage: "start", free: true, use: "Git with buttons instead of commands" },
    { name: "VS Code source control", stage: "grow", free: true, use: "Committing from your editor" },
    { name: "GitHub Actions", stage: "pro", free: true, use: "Running tests and deploys automatically" },
  ],
  sections: [
    {
      id: "gh-local",
      title: "Git on your computer",
      summary: "Save versions of your work and see what changed.",
      topics: [
        {
          id: "gh-why",
          title: "What version control is for",
          summary:
            "Why teams keep a history of every change and how Git stores it. Every software job and most technical teams expect you to use Git.",
          duration: "1 hour",
          level: "core",
          concepts: [
            "Snapshots and history",
            "Local versus remote",
            "Git versus GitHub",
          ],
          checks: [
            "Explain the difference between Git and GitHub",
            "Describe a situation where version history would save a project",
          ],
          resources: [
            {
              title: "Pro Git book: About version control",
              url: "https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control",
              kind: "Book",
            },
            {
              title: "MDN: Version control",
              url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Version_control",
              kind: "Article",
            },
          ],
        },
        {
          id: "gh-setup",
          title: "Installing and setting up Git",
          summary:
            "Installing Git, setting your name and email, and creating your first repository. Getting this right once avoids confusing errors later.",
          duration: "1 hour",
          level: "core",
          concepts: [
            "git config user.name and user.email",
            "Default branch name",
            "git init",
            "Basic terminal navigation",
          ],
          checks: [
            "Install Git and confirm the version in a terminal",
            "Set your name and email globally",
            "Create a new repository in a project folder",
          ],
          resources: [
            { title: "GitHub Docs: Set up Git", url: "https://docs.github.com/en/get-started/git-basics/set-up-git", kind: "Docs" },
            { title: "Pro Git book: First-time Git setup", url: "https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup", kind: "Book" },
            { title: "The Odin Project: Setting up Git", url: "https://www.theodinproject.com/lessons/foundations-setting-up-git", kind: "Course" },
          ],
        },
        {
          id: "gh-commits",
          title: "Commits, status, diff and history",
          summary:
            "Staging and committing changes, writing good messages, viewing history and ignoring files you should not track. This is the daily loop of using Git.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "git status, add and commit",
            "Good commit messages",
            "git diff and git log",
            ".gitignore",
            "Never committing passwords or keys",
          ],
          checks: [
            "Make small commits with messages that say what changed and why",
            "Use git diff to check changes before committing",
            "Add a .gitignore so secrets and build files stay out of the repository",
          ],
          resources: [
            {
              title: "Pro Git book: Recording changes to the repository",
              url: "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository",
              kind: "Book",
            },
            { title: "GitHub Docs: Ignoring files", url: "https://docs.github.com/en/get-started/git-basics/ignoring-files", kind: "Docs" },
            { title: "The Odin Project: Git basics", url: "https://www.theodinproject.com/lessons/foundations-git-basics", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "Track your own notes",
        brief: "Keep a folder of study notes in Git for a week and commit every change with a clear message.",
        deliverables: ["At least eight commits", "A readable history", "Note on one change you looked up with diff"],
        duration: "1 week",
      },
    },
    {
      id: "gh-branching",
      title: "Branches and fixing mistakes",
      summary: "Work on several things at once and recover when something goes wrong.",
      topics: [
        {
          id: "gh-branches",
          title: "Branches and merging",
          summary:
            "Creating branches for each change and merging them back. Teams work this way so unfinished work never breaks the main version.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "What a branch is",
            "git switch and git branch",
            "Merging",
            "Keeping main working",
          ],
          checks: [
            "Create a branch, commit on it and merge it into main",
            "Explain what HEAD points to",
            "Delete a branch after merging",
          ],
          resources: [
            {
              title: "Pro Git book: Basic branching and merging",
              url: "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging",
              kind: "Book",
            },
            { title: "Learn Git Branching (interactive)", url: "https://learngitbranching.js.org/", kind: "Practice" },
          ],
        },
        {
          id: "gh-conflicts",
          title: "Merge conflicts",
          summary:
            "Why conflicts happen and how to resolve them calmly. Conflicts are normal in team work; knowing how to fix them keeps you from losing changes.",
          duration: "2 hours",
          level: "core",
          concepts: [
            "Conflict markers",
            "Choosing or combining changes",
            "Finishing the merge",
            "Avoiding conflicts with small, frequent merges",
          ],
          checks: [
            "Create a conflict on purpose and resolve it",
            "Resolve a conflict in VS Code or on GitHub",
            "Explain how smaller pull requests reduce conflicts",
          ],
          resources: [
            {
              title: "GitHub Docs: Resolving a merge conflict using the command line",
              url: "https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/resolving-a-merge-conflict-using-the-command-line",
              kind: "Docs",
            },
            { title: "GitHub Skills: Resolve merge conflicts", url: "https://github.com/skills/resolve-merge-conflicts", kind: "Practice" },
          ],
        },
        {
          id: "gh-undo",
          title: "Undoing things safely",
          summary:
            "Unstaging, amending, restoring files and reverting commits. Knowing the safe way to undo stops you from deleting work in a panic.",
          duration: "2 hours",
          level: "core",
          concepts: [
            "git restore",
            "git commit --amend",
            "git revert versus git reset",
            "git stash",
          ],
          checks: [
            "Discard changes to one file without touching others",
            "Revert a commit that has already been shared",
            "Stash unfinished work, switch branches and bring it back",
          ],
          resources: [
            { title: "Pro Git book: Undoing things", url: "https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things", kind: "Book" },
            { title: "Pro Git book: Stashing and cleaning", url: "https://git-scm.com/book/en/v2/Git-Tools-Stashing-and-Cleaning", kind: "Book" },
          ],
        },
      ],
      project: {
        title: "Make a conflict, then fix it",
        brief: "Change the same line on two branches on purpose, merge them and solve the conflict.",
        deliverables: ["Repository with both branches merged", "Screenshot of the conflict", "Steps you used to fix it"],
        duration: "1 week",
      },
    },
    {
      id: "gh-github",
      title: "Working on GitHub",
      summary: "Share work, review changes and present your projects.",
      topics: [
        {
          id: "gh-remote",
          title: "Remotes: push, pull and clone",
          summary:
            "Connecting a local repository to GitHub, pushing and pulling changes and cloning projects. This is how your work gets backed up and shared.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "git remote",
            "push and pull",
            "clone",
            "SSH keys or HTTPS sign-in",
          ],
          checks: [
            "Push a local project to a new GitHub repository",
            "Clone a repository on another computer or folder and pull new changes",
            "Set up SSH or a credential manager so you are not asked to sign in every time",
          ],
          resources: [
            { title: "Pro Git book: Working with remotes", url: "https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes", kind: "Book" },
            { title: "GitHub Docs: Connecting to GitHub with SSH", url: "https://docs.github.com/en/authentication/connecting-to-github-with-ssh", kind: "Docs" },
            { title: "GitHub Skills: Introduction to GitHub", url: "https://github.com/skills/introduction-to-github", kind: "Practice" },
          ],
        },
        {
          id: "gh-pr",
          title: "Pull requests and code review",
          summary:
            "Proposing changes in a pull request, describing them clearly and reviewing others' work. This is how almost every software team ships code.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Opening a pull request",
            "Writing a useful description",
            "Review comments and suggestions",
            "Merging after approval",
          ],
          checks: [
            "Open a pull request with a description of what changed and how to test it",
            "Leave a helpful, specific review comment on someone else's pull request",
            "Update a pull request after review feedback",
          ],
          resources: [
            {
              title: "GitHub Docs: About pull requests",
              url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests",
              kind: "Docs",
            },
            { title: "GitHub Skills: Review pull requests", url: "https://github.com/skills/review-pull-requests", kind: "Practice" },
          ],
        },
        {
          id: "gh-readme",
          title: "READMEs, Markdown and issues",
          summary:
            "Writing a README that explains a project, formatting with Markdown and tracking work with issues. A clear README is often the first thing an employer reads.",
          duration: "2 hours",
          level: "recommended",
          concepts: [
            "README sections: what, why, how to run",
            "Markdown basics",
            "Issues and labels",
            "Profile README",
          ],
          checks: [
            "Write a README with a description, screenshot and setup steps",
            "Create issues for planned work and close them from commits or pull requests",
            "Format headings, lists, links and code blocks in Markdown",
          ],
          resources: [
            {
              title: "GitHub Docs: About READMEs",
              url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes",
              kind: "Docs",
            },
            {
              title: "GitHub Docs: Basic writing and formatting syntax",
              url: "https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax",
              kind: "Docs",
            },
            { title: "GitHub Docs: About issues", url: "https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Team-style repository for a small practice project",
        brief:
          "Take any small project you have built, such as a web page or a Python script, and run it on GitHub the way a team would. If you can, invite a friend to act as reviewer; otherwise review your own pull requests after a day's break.",
        deliverables: [
          "A public repository with a clear README, .gitignore and licence",
          "At least five issues describing planned changes",
          "At least three branches merged through pull requests with descriptions",
          "One merge conflict resolved and noted in a pull request",
          "A clean commit history with meaningful messages",
        ],
        duration: "1 week",
      },
    },
  ],
};
