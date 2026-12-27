/**
 * EDIT THIS FILE to personalize the portfolio.
 * Keep claims factual. Replace placeholder values only when you have verified details.
 */
export const profile = {
  name: "Sadat Shafin",
  location: "Bangladesh",
  title: "Full-Stack Developer",
  positioning: "Core Engineering × GTM Engineering",
  mindset: "Forward Deployed Engineering mindset",
  tagline: "Building software. Engineering systems. Delivering useful solutions.",
  introduction:
    "I'm a full-stack developer interested in practical software, product thinking, and the systems that help people and businesses get value from technology. I enjoy moving between understanding a problem, shaping a solution, building across the stack, and improving the result.",
  photo: "", // Add a path such as "/assets/profile.jpg" when your photo is ready.
  email: "helloworld.sadat@gmail.com", // Public contact address; opens the visitor's email app.
  github: "https://github.com/sadats-Loop", // DEMO destination: replace with your profile URL before publishing.
  instagram: "https://www.instagram.com/_iamsadatshafin_", // DEMO destination: replace with your profile URL before publishing.
  facebook: "https://www.facebook.com/ahamed.shafin.98", // DEMO destination: replace with your profile URL before publishing.
  linkedin: "https://www.linkedin.com/in/sadat-shafin/", // DEMO destination: replace with your profile URL before publishing.
  resume: "" // Add a PDF path such as "/documents/sadat-shafin-resume.pdf".
};

export const applications = [
  { id: "about", label: "About Me", short: "About", icon: "user", description: "A little about the person behind the projects." },
  { id: "engineering", label: "Engineering Lab", short: "Engineering", icon: "code", description: "Core software engineering and technical interests." },
  { id: "gtm", label: "GTM Systems", short: "GTM Systems", icon: "workflow", description: "Technical systems that support go-to-market operations." },
  { id: "projects", label: "Project Explorer", short: "Projects", icon: "folder", description: "Selected projects and engineering case studies." },
  { id: "terminal", label: "Developer Terminal", short: "Terminal", icon: "terminal", description: "Explore this portfolio through commands." },
  { id: "notes", label: "Field Notes", short: "Field Notes", icon: "notebook", description: "How I think through engineering problems." },
  { id: "resume", label: "Resume", short: "Resume", icon: "file", description: "Professional background and résumé." },
  { id: "contact", label: "Contact", short: "Contact", icon: "mail", description: "Professional links and ways to connect." }
];

// These are project candidates to review, not claims that every project is complete or deployed.
export const projects = [
  {
    id: "swe-strangers",
    name: "SWE STRANGERS",
    category: "Realtime web application",
    status: "Case study to complete",
    summary: "An anonymous chat experience for a university software engineering community.",
    stack: ["Next.js", "React", "Cloudflare Workers", "Durable Objects", "WebSockets"],
    evidence: "Add the current repository, deployed demo, screenshots, and verified feature status.",
    github: "",
    demo: ""
  },
  {
    id: "examforge",
    name: "EXAMFORGE AI",
    category: "Education technology",
    status: "Case study to complete",
    summary: "An exam-preparation concept focused on helping students understand what to study next.",
    stack: ["Next.js", "JavaScript", "Supabase"],
    evidence: "Confirm the implemented scope, current repository, and working demonstration before publishing claims.",
    github: "",
    demo: ""
  },
  {
    id: "careerpilot",
    name: "CareerPilot AI",
    category: "Career intelligence prototype",
    status: "Case study to complete",
    summary: "A career-oriented prototype for analyzing skills and role alignment.",
    stack: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    evidence: "Add the final prototype, architecture, screenshots, and verified implementation details.",
    github: "",
    demo: ""
  },
  {
    id: "pennywise",
    name: "PennyWise",
    category: "Personal finance application",
    status: "Case study to complete",
    summary: "A student-focused personal finance experience with a simple local-first approach.",
    stack: ["JavaScript", "PWA", "localStorage"],
    evidence: "Add screenshots, repository and the exact features that are currently working.",
    github: "",
    demo: ""
  }
];

export const skillGroups = [
  {
    title: "Frontend engineering",
    description: "Building interfaces and user-facing product experiences.",
    skills: ["JavaScript", "React", "Next.js", "HTML", "CSS", "Tailwind CSS"]
  },
  {
    title: "Backend & realtime",
    description: "Application logic, APIs, and realtime communication.",
    skills: ["Node.js", "Cloudflare Workers", "WebSockets", "REST API"]
  },
  {
    title: "Data & persistence",
    description: "Working with application data and persistence choices.",
    skills: ["SQLite", "MongoDB", "Supabase", "localStorage"]
  },
  {
    title: "Tools & delivery",
    description: "Development workflow and deployment technologies used in project work.",
    skills: ["Git", "GitHub", "VS Code", "Cloudflare", "Vercel"]
  }
];

export const gtmPillars = [
  {
    title: "Data foundations",
    detail: "Lead and account data models, enrichment sources, validation, deduplication, and reliable hand-offs."
  },
  {
    title: "Workflow engineering",
    detail: "Event-driven automation, routing rules, API connections, and operational workflows."
  },
  {
    title: "GTM intelligence",
    detail: "Instrumentation, funnel visibility, segmentation, and feedback loops that help teams make better decisions."
  }
];

export const fieldNotes = [
  {
    title: "Start with the problem, not the framework",
    tag: "Problem discovery",
    text: "Before choosing a stack, make the user, constraint, desired outcome, and definition of done explicit."
  },
  {
    title: "Build the smallest useful slice",
    tag: "Prototyping",
    text: "A small working path is often more informative than a large set of unfinished features. Validate the riskiest assumption early."
  },
  {
    title: "Treat integration as product work",
    tag: "Systems thinking",
    text: "A feature is only useful when data, people, and connected systems can move through it reliably."
  }
];
