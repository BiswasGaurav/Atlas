/**
 * ─────────────────────────────────────────────────────────────
 *  THIS IS THE ONLY FILE YOU NEED TO EDIT FOR TEXT CONTENT.
 *  Everything on the site (name, projects, contact, etc.)
 *  is read from here. See GUIDE.md for step-by-step help.
 *
 *  Anything marked  TODO  is a placeholder you should replace.
 * ─────────────────────────────────────────────────────────────
 */

export type Link = { label: string; href: string };

export type Project = {
  /** Used in the URL: /work/<slug>. Lowercase, dashes, no spaces. */
  slug: string;
  title: string;
  /** One line, shown in the list on the home page. */
  summary: string;
  year: string;
  /** What YOU did on it, e.g. "Design & Development". */
  role: string;
  /** Tech / tools used. Keep it to 2–5 items. */
  stack: string[];
  /**
   * Cover image path inside /public, e.g. "/images/projects/my-app.jpg".
   * Leave as null to show a clean coloured placeholder instead.
   */
  cover: string | null;
  /** Optional: which part of the cover stays visible on the home page card (CSS object-position, e.g. "top", "bottom", "center 30%"). */
  coverFocus?: string;
  /** Background colour for the placeholder / image frame. */
  tint: string;
  /** Optional links. Delete any you don't have. */
  links?: { live?: string; code?: string; caseStudy?: string };
  /** Optional: the problem this project solves, shown first on its page. */
  problem?: string;
  /** Paragraphs shown on the project's own page ("What I built"). */
  description: string[];
  /** Optional: the hardest part and how you solved it. Interviewers love this. */
  challenge?: string;
  /** Optional: a simple architecture diagram, drawn as columns left to right. */
  architecture?: { label: string; items: string[] }[];
  /** Short bullet points: results, numbers, what you're proud of. */
  highlights?: string[];
  /** Extra screenshots for the project page (paths inside /public). */
  gallery?: string[];
  /** Optional interactive demo shown on the project page. "cascade" = the "Pull the plug" failure toy. */
  demo?: "cascade";
};

export type Experience = {
  period: string;
  role: string;
  company: string;
  /** Optional link to the company website. */
  href?: string;
  description: string;
};

export const site = {
  // ── Basics ────────────────────────────────────────────────
  name: "Gaurav Biswas",
  /** Short version used in the top-left corner. */
  shortName: "", // TODO
  role: "Software Engineer",
  location: "Pune, India",
  /** IANA timezone, drives the live clock in the header. */
  timezone: "Asia/Kolkata",
  /** Your final website address (used for SEO & link previews). */
  url: "https://gauravbiswas.vercel.app",

  // ── Hero ──────────────────────────────────────────────────
  /**
   * The big sentence at the top. Wrap a word in _underscores_
   * to set it in italics, e.g. "I build _calm_ software."
   */
  headline: "I turn _hard problems_ into simple, reliable software.",
  intro:
    "Engineer by degree, problem-solver by habit. I build fast, reliable software, and the occasional AI that fixes things before anyone notices they broke.",

  /**
   * The big statement that lights up word-by-word as you scroll.
   * One or two strong sentences about how you work.
   */
  statement:
    "I like software that's boring in the best way: it works, it's fast, and nobody has to think about it twice.",

  /** Words in the scrolling ticker band. */
  marquee: ["Agentic AI", "Backend Systems", "Security Automation", "Full-Stack Web", "Competitive Programming"],

  /** Small status pill in the hero. Set `show: false` to hide it. */
  availability: {
    show: true,
    text: "Open to interesting conversations",
  },

  // ── About ────────────────────────────────────────────────
  /** Path inside /public, e.g. "/images/me.jpg". null = placeholder. */
  photo: "/images/profile-photo.jpg" as string | null,
  about: [
    "I grew up in a small town in West Bengal and found my way into code the long way round, through an electrical engineering degree. Competitive programming is what really hooked me: it took me to Expert on Codeforces, Guardian on LeetCode (top 1.3%) and 4 stars on CodeChef, and it taught me that most hard problems are just easy ones in a clever disguise.",
    "Today I'm a Software Development Engineer at Neurealm, building the tools I used to wish existed: AI agents that track down vulnerable dependencies and patch them, and a generator that turns piles of manual test cases into Playwright suites that heal themselves when the UI changes. The problems I enjoy most sit right where clean algorithms meet messy real systems: concurrency, reliability, and anything that saves a human from doing the same boring thing twice.",
    "I also build things purely to find out if I can, which is how a C++ assembler and a churn-predicting neural network ended up on my GitHub. If you're working on something hard and interesting, I'd love to hear about it.",
  ],

  /** Competitive programming profiles, shown under your photo. */
  /**
   * Shown only if a platform can't be reached. Normally the total is counted live
   * from Codeforces, LeetCode and CodeChef, plus the `otherSolved` numbers below.
   */
  problemsSolved: "2,800+",
  /** Platforms the site can't read automatically. Update these counts by hand. */
  otherSolved: [
    { platform: "CSES", solved: 113, href: "https://cses.fi/user/234502" },
  ] as { platform: string; solved: number; href: string }[],
  profiles: [
    { platform: "Codeforces", rank: "Expert", rating: "1611", note: "peak", href: "https://codeforces.com/profile/OneBased" },
    { platform: "LeetCode", rank: "Guardian", rating: "2128", note: "top 1.32%", href: "https://leetcode.com/u/GauravBiswas/" },
    { platform: "CodeChef", rank: "4★", rating: "1872", note: "max", href: "https://www.codechef.com/users/onebased" },
  ],
  bestFinishes: [
    { rank: "#245", field: "of 31,500+", contest: "LeetCode Weekly 459", href: "https://leetcode.com/contest/weekly-contest-459/ranking/10/?region=global_v2" },
    { rank: "#329", field: "of 18,500+", contest: "Codeforces Round 1119 (Div. 3)", href: "https://codeforces.com/contest/2259/standings/participant/245926833#p245926833" },
  ] as { rank: string; field: string; contest: string; href?: string }[],

  experience: [
    // Newest first. Copy a { ... }, block to add more.
    {
      period: "Jul 2026 - Now",
      role: "Software Development Engineer",
      company: "Neurealm, Pune",
      description:
        "Building a multi-agent AI system that scans code with Trivy, Grype and OWASP checks, then patches the vulnerabilities on its own: 200+ CVEs fixed across 30 repositories, with agents running 10 fixes in parallel. Also built an AI test generator that turns manual test cases into self-healing Playwright suites, cutting test-writing time by about 70%.",
    },
    {
      period: "Jul 2023 - Feb 2024",
      role: "Sub-coordinator",
      company: "Anwesha, IIT Patna",
      description:
        "Helped run IIT Patna's annual cultural fest: organized 10+ online and offline events and 4 social initiatives, including education programs for local farmers.",
    },
  ] as Experience[],

  education: [
    // Newest first. Same fields as experience: role = degree, company = school.
    {
      period: "2022 - 2026",
      role: "B.Tech, Electrical & Electronics Engineering",
      company: "IIT Patna",
      description:
        "Where I traded circuits for code. Data structures, algorithms, operating systems and databases by day, competitive programming by night.",
    },
    {
      period: "2020 - 2022",
      role: "Higher Secondary",
      company: "Bongaon High School, West Bengal",
      description: "Finished school with 92.4%, and a growing suspicion that I liked solving problems more than memorising answers.",
    },
    {
      period: "2020",
      role: "Secondary (Class 10)",
      company: "Bongaon High School, West Bengal",
      description: "Scored 91.28%, the first sign that exams and I were going to get along just fine.",
    },
  ] as Experience[],

  skills: [
    { group: "Languages", items: ["C++", "Python", "TypeScript", "JavaScript", "Java", "SQL"] },
    { group: "Backend", items: ["FastAPI", "Node.js", "Express", "REST APIs", "Microservices", "MySQL"] },
    { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML & CSS"] },
    { group: "AI", items: ["Agentic AI", "MCP", "RAG", "Vector DBs", "LLM Tool Use", "TensorFlow"] },
    { group: "Tools", items: ["Docker", "Podman", "Playwright", "Git", "Linux", "CI/CD"] },
  ],

  // ── Work ─────────────────────────────────────────────────
  projects: [
    // Newest / strongest first. Copy a { ... }, block to add more.
    {
      slug: "chaos-architect",
      title: "ChaosArchitect",
      summary: "A crash-test simulator that breaks your architecture before production does.",
      year: "2026",
      role: "Solo, full-stack",
      stack: ["Next.js", "TypeScript", "FastAPI", "NetworkX", "React Flow"],
      cover: "/images/projects/chaos-architect.jpg",
      coverFocus: "center 20%",
      gallery: ["/images/projects/chaos-architect-1.jpg", "/images/projects/chaos-architect-2.jpg", "/images/projects/chaos-architect-3.jpg"],
      tint: "#c9b8a3",
      links: { live: "https://chaos-architect.netlify.app/", code: "https://github.com/BiswasGaurav/chaos-architect" },
      demo: "cascade",
      problem:
        "Most outages aren't a bug in one service. They're a cache that falls over and takes the database with it, or a slow API that quietly backs up everything upstream. Teams usually discover these chains in production, at 3am.",
      challenge:
        "Making failure spread realistically without it turning into random noise was the hard bit. I modelled the system as a graph and ran the chaos as discrete ticks, so each step depends only on the one before: load spills from a dead node to its neighbours and retries amplify traffic. The same scenario always plays out the same way, which is what makes 'apply a fix, re-run, compare' actually meaningful.",
      architecture: [
        { label: "Frontend", items: ["Next.js + React Flow canvas", "Zustand state", "Live telemetry view"] },
        { label: "API", items: ["FastAPI (REST)", "Server-sent events", "OpenAPI-generated types"] },
        { label: "Engine", items: ["Chaos simulator (8 ticks)", "NetworkX graph analyzer", "Red-team agent + offline fallback"] },
        { label: "Storage", items: ["SQLModel database", "Saved designs & reports"] },
      ],
      description: [
        "Most systems only find out where they're fragile when real users are already watching. ChaosArchitect lets you find out first. Drop in a docker-compose.yml or sketch your stack on a canvas, pull the plug on something, and watch the failure ripple through every service.",
        "Under the hood, a discrete-event engine plays out the cascade tick by tick: cache stampedes, hanging synchronous calls, rate limiters shedding traffic and costs quietly multiplying. A graph analyzer built on NetworkX flags single points of failure, and a red-team agent writes adversarial attack chains, then proposes patches you can verify before anything ships.",
        "Telemetry streams live to the browser over server-sent events, and the API types are generated straight from FastAPI's OpenAPI spec, so the frontend and backend can't quietly drift apart.",
      ],
      highlights: [
        "Imports real docker-compose files and exports a hardened version back",
        "8-tick failure cascade engine simulating stampedes, hangs, load shedding and cost spikes",
        "Red-team agent uses an LLM when available and falls back to deterministic offline synthesis",
        "Backed by pytest suites for the engine, parser, graph analyzer and full API",
      ],
    },
    {
      slug: "loyalnet",
      title: "LoyalNet",
      summary: "A neural network that spots which bank customers are about to leave.",
      year: "2026",
      role: "Solo, ML",
      stack: ["TensorFlow", "Keras", "Scikit-learn", "Streamlit"],
      cover: "/images/projects/loyalnet.jpg",
      coverFocus: "center 100%",
      tint: "#a3abb9",
      links: { live: "https://loyalnet.streamlit.app/", code: "https://github.com/BiswasGaurav/LoyalNet" },
      problem:
        "Banks spend far more winning a new customer than keeping an existing one, but by the time someone closes their account it's too late. The question: do the warning signs already show up in data the bank has?",
      challenge:
        "It wasn't the network, it was consistency. A model trained on encoded, scaled data gives nonsense if live inputs are prepared even slightly differently. I saved the exact fitted encoders and scaler alongside the model, so the app transforms every new customer precisely the way training did.",
      description: [
        "Banks lose customers quietly. LoyalNet tries to hear it coming: it learns from 10,000 real banking records (credit score, age, balance, tenure, products, activity) and predicts how likely a customer is to churn.",
        "The data gets proper preprocessing first: gender is label-encoded, geography one-hot encoded and every feature standardized, with the fitted encoders and scaler saved so predictions see exactly what training saw. A small 64-32-1 feed-forward network does the rest, trained with Adam, early stopping and TensorBoard logging. A Streamlit app wraps it all into a form where you enter a customer and get a churn probability back.",
      ],
      highlights: [
        "85.9% validation accuracy on 10,000+ banking records",
        "64-32-1 feed-forward network with early stopping to avoid overfitting",
        "Saved encoders and scaler keep training and live predictions consistent",
      ],
    },
    {
      slug: "assembly-translator",
      title: "Assembly Translator",
      summary: "A two-pass assembler and emulator, written from scratch in C++.",
      year: "2025",
      role: "Solo",
      stack: ["C++", "STL", "Assembly"],
      cover: "/images/projects/assembly-translator.jpg",
      coverFocus: "12% center",
      gallery: ["/images/projects/assembly-translator-1.jpg"],
      tint: "#a3b3a5",
      links: { code: "https://github.com/BiswasGaurav/Assembly-Language-Translator" },
      problem:
        "Most developers never see what happens between assembly and machine code. I wanted to build that layer myself, from labels to opcodes, and then actually run the result.",
      challenge:
        "Forward references: an instruction can jump to a label that hasn't been defined yet. A two-pass design solves it. The first pass only builds the symbol table and tracks literals; the second emits code once every address is known. Keeping the passes in separate modules also made the error messages precise, down to unused labels and a missing HALT.",
      description: [
        "A love letter to the layer most developers never touch. The assembler reads assembly source and translates it into machine code in two passes: the first resolves every label and literal, the second emits the actual instructions.",
        "It produces three files for every program: a detailed listing, an error log and a machine-readable object file. It also warns about the small mistakes humans make, like labels declared but never used or a missing HALT. The companion emulator loads that object file and runs it, with memory dumps before and after execution and a step-by-step trace mode.",
      ],
      highlights: [
        "Symbol resolution, literal tracking and diagnostics split into independent modules",
        "Emulator supports memory dumps and full execution traces, and catches errant programs",
        "Validated against 15+ sample programs, including a bubble sort",
      ],
    },
    {
      slug: "web-editor",
      title: "WebEditor",
      summary: "A CodePen-style playground for HTML, CSS and JavaScript in the browser.",
      year: "2024",
      role: "Solo, frontend",
      stack: ["React", "Material UI", "CodeMirror"],
      cover: "/images/projects/web-editor.jpg",
      coverFocus: "center 78%",
      gallery: ["/images/projects/web-editor-1.jpg"],
      tint: "#b9a3ab",
      links: { live: "https://biswasgaurav.github.io/WebEditor/", code: "https://github.com/BiswasGaurav/WebEditor" },
      problem:
        "I wanted a CodePen-style playground I fully understood: type HTML, CSS and JavaScript, see the result instantly, and never let a broken script take down the editor itself.",
      challenge:
        "The live preview. Re-rendering on every keystroke made typing stutter, and running user code inside the main page is a security hole. So the output runs in a sandboxed iframe built from the three editors, and updates are debounced by a second, so the preview waits until you pause.",
      description: [
        "Write HTML, CSS and JavaScript in three side-by-side editors and see the result render live underneath, no setup, no refresh button.",
        "The output runs inside a sandboxed iframe so your experiments can't break the editor around them, and updates are debounced so the preview waits until you pause typing instead of re-rendering on every keystroke.",
      ],
      highlights: [
        "Three CodeMirror editors sharing state through React Context",
        "Sandboxed live preview with a one-second debounce for smooth typing",
      ],
    },
  ] as Project[],

  // ── Contact ──────────────────────────────────────────────
  email: "biswasgaurav.work@gmail.com",
  /** Path inside /public, e.g. "/resume.pdf". null hides the button. */
  resume: "/Gaurav_Biswas_Resume.pdf" as string | null,
  socials: [
    { label: "GitHub", href: "https://github.com/BiswasGaurav" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/biswasgaurav/" },
    { label: "Instagram", href: "https://www.instagram.com/gauravb_04/" },
  ] as Link[],
};
