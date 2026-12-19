/**
 * ============================================================================
 *  PORTFOLIO_DATA — Edit everything on your portfolio right here!
 * ============================================================================
 *  HOW TO USE IMAGES FOR ICONS:
 *  Anywhere you see `iconImg`, paste a direct image URL (PNG, SVG, WebP)
 *  or a relative path like "./icons/instagram.png".
 *  Leave `iconImg: ""` to use the built-in vector icon or emoji instead.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // 1. SITE & BRANDING
  site: {
    title: "Nikhil Raj — Developer Portfolio",
    logoText: "NR",
    footerTagline: "Code • Learn • Grow",
    footerSubtext: "Building a better digital tomorrow...",
    copyright: "© 2026 Nikhil Raj. All rights reserved.",
    defaultTheme: "dark" // "dark" or "light"
  },

  // 2. HERO & PROFILE
  profile: {
    name: "Nikhil Raj",
    greeting: "Hi, I’m",
    roles: "Full Stack Developer | Tech Enthusiast | JEE Aspirant",
    bio: "I love building modern web applications, exploring new technologies and solving real-world problems. My goal is to become a skilled developer, contribute to the tech community and achieve greater heights.",
    avatarUrl: "https://tools.pcmb.qzz.io/me.png",
    topLeftBadge: "Build • Learn • Innovate",
    topRightBadge: "Student • Developer • Creator",
    handwrittenQuote: "Dream Big...\nCode Bigger...",
    primaryCtaText: "Explore My Work",
    secondaryctaText: "CONTACT ME",
    aboutShort: "I'm <strong>Nikhil Raj</strong>, a passionate developer and Class 12 student. I enjoy coding, learning new technologies and building useful products. My interests include Web Development, AI, Cybersecurity and the Marvel Universe.",
    aboutFull: [
      "I'm Nikhil Raj, a Class 12 CBSE student and self-taught full-stack developer building web tools, APIs, and real-time apps under my personal ecosystem.",
      "I love working across the stack—from crafting responsive, high-contrast interfaces to deploying Node.js APIs, Cloudflare Workers, and PostgreSQL databases.",
      "When I'm not preparing for JEE or shipping side projects, I explore cybersecurity, system design, and UI customization."
    ],
    highlights: [
      { label: "Location", value: "Bihar, India" },
      { label: "Education", value: "Class 12 (CBSE)" },
      { label: "Focus", value: "Full-Stack & Cybersecurity" },
      { label: "Availability", value: "Open to Collaborations" }
    ]
  },

  // 3. SOCIAL MEDIA LINKS (Add as many as you want!)
  // Built-in `icon` keys: "github", "linkedin", "youtube", "x", "mail", "instagram", "discord", "telegram", "globe"
  // Or set `iconImg` to ANY image URL (PNG/SVG/WebP) to use a custom image icon.
  socials: [
    { name: "GitHub",   url: "https://github.com/Nikhilatry", icon: "github",   iconImg: "" },
    { name: "LinkedIn", url: "https://linkedin.com",          icon: "linkedin", iconImg: "" },
    { name: "YouTube",  url: "https://youtube.com",           icon: "youtube",  iconImg: "" },
    { name: "X",        url: "https://x.com",                 icon: "x",        iconImg: "" },
    { name: "Email",    url: "mailto:admin@pcmb.qzz.io",      icon: "mail",     iconImg: "" }
    // Example of adding a new social link with a custom image icon:
    // {
    //   name: "Instagram",
    //   url: "https://instagram.com/yourhandle",
    //   icon: "instagram",
    //   iconImg: "https://cdn.simpleicons.org/instagram/E4405F"
    // }
  ],

  // 4. SKILLS & TECHNOLOGIES (Add more or use `iconImg` for custom images)
  // Built-in `icon` keys: "js", "html", "css", "react", "node", "python", "git", "tailwind", "next", "ts", "sql", "cloudflare"
  skills: [
    { name: "JavaScript",   icon: "js",       iconImg: "", category: "Frontend" },
    { name: "HTML5",        icon: "html",     iconImg: "", category: "Frontend" },
    { name: "CSS3",         icon: "css",      iconImg: "", category: "Frontend" },
    { name: "React",        icon: "react",    iconImg: "", category: "Frontend" },
    { name: "Node.js",      icon: "node",     iconImg: "", category: "Backend"  },
    { name: "Python",       icon: "python",   iconImg: "", category: "Backend"  },
    { name: "Git & GitHub", icon: "git",      iconImg: "", category: "Tools"    },
    { name: "Tailwind",     icon: "tailwind", iconImg: "", category: "Frontend" }
    // Example custom skill with an image icon:
    // { name: "Cloudflare", icon: "", iconImg: "https://cdn.simpleicons.org/cloudflare/F38020", category: "Cloud" }
  ],

  // 5. PROJECTS (Add unlimited projects! Set `featured: true` to show on Home)
  // Built-in `icon` keys: "book", "chat", "planner", "code", "rocket", "shield", "link"
  // Or set `iconImg` to a logo/image URL!
  projects: [
    {
      id: "pcmb",
      title: "PCMB",
      tagline: "Study. Learn. Grow.",
      category: "Education",
      featured: false,
      icon: "book",
      iconImg: "",
      status: "Under Development",
      year: "2026",
      liveUrl: "https://pcmb.qzz.io",
      repoUrl: "https://github.com/Nikhilatry",
      tech: ["HTML5", "CSS3", "JavaScript", "Cloudflare", "PostgreSQL"],
      summary: "A personal science & competitive exam web ecosystem with study resources, tools, and fast search.",
      details: [
        "Built to organize Physics, Chemistry, Mathematics, and coding tools under one fast, custom domain.",
        "Powered by Cloudflare edge routing, custom Workers, and lightweight frontend architecture for instant loads.",
        "Includes dedicated micro-apps such as a URL shortener API, study utilities, and interactive search."
      ]
    },
    {
      id: "chat-app",
      title: "Chat App",
      tagline: "Connect. Chat. Share.",
      category: "Web App",
      featured: true,
      icon: "chat",
      iconImg: "",
      status: "Testing",
      year: "2026",
      liveUrl: "https://chat.pcmb.qzz.io",
      repoUrl: "https://github.com/Nikhilatry",
      tech: ["JavaScript", "Cloudflare Workers", "D1", "Backblaze B2"],
      summary: "Real-time group chat platform with media uploads, custom profiles, and clean dark/light UI.",
      details: [
        "Supports instant group messaging, rich profile settings, and media attachments backed by Backblaze B2.",
        "Engineered to stay well within Cloudflare Workers and D1 free-tier request limits through smart polling and caching.",
        "Includes admin moderation controls, responsive mobile navigation, and custom Terms & Privacy pages."
      ]
    },
    {
      id: "study-planner",
      title: "Study Planner",
      tagline: "Plan. Track. Achieve.",
      category: "Productivity",
      featured: false,
      icon: "planner",
      iconImg: "",
      status: "In Progress",
      year: "2026",
      liveUrl: "https://pcmb.qzz.io",
      repoUrl: "https://github.com/Nikhilatry",
      tech: ["React", "Tailwind", "LocalStorage"],
      summary: "Goal-driven revision planner built for JEE & board exam preparation with daily streak tracking.",
      details: [
        "Helps break down Physics, Chemistry, and Math chapters into bite-sized daily targets.",
        "Tracks revision cycles, mock test scores, and weak topics with visual progress bars.",
        "Works completely offline with instant browser persistence and zero sign-up friction."
      ]
    },
    {
      id: "url-shortener",
      title: "ShortLink API",
      tagline: "Fast Links. Deep Analytics.",
      category: "Backend",
      featured: true,
      icon: "",
      iconImg: "https://static.pcmb.qzz.io/s-logo.png",
      status: "Live",
      year: "2026",
      liveUrl: "https://s.pcmb.qzz.io/",
      repoUrl: "https://github.com/Nikhilatry/my-api-server",
      tech: ["Node.js", "Express", "Supabase", "Chart.js", "self-hosted server"],
      summary: "Custom Node.js REST API for short URLs with click analytics, rate limiting, and in-memory caching.",
      details: [
        "Built with Express and Supabase PostgreSQL featuring a 60-second in-memory cache and per-minute rate limits.",
        "Tracks click referrers, device types, browsers, OS, and country breakdowns on a Chart.js dashboard.",
        "Deployed behind Cloudflare with custom origin routing and clean branded error pages."
      ]
    },
    {
      id: "Tools",
      title: "Quick Tools",
      tagline: "Professional Tools. Zero Friction.",
      category: "web Application",
      featured: true,
      icon: "",
      iconImg: "https://tools.pcmb.qzz.io/logo.png",
      status: "Live",
      year: "2026",
      liveUrl: "https://tools.pcmb.qzz.io/admin",
      repoUrl: "https://github.com/Nikhilatry/tools",
      tech: ["javascript", "html", "css", "external APIs", "browser-based processing"],
      summary: "A privacy-first collection of free online utilities for image editing, PDF conversion, QR code generation, barcode creation, and everyday tasks — with no account or subscription required.",
      details: [
        "Built a collection of browser-based tools, including image resizing, image compression, image-to-PDF conversion, photo editing, sketching, and manual background removal.",
    "Implemented QR code generation with custom logos and colors, barcode creation supporting EAN, UPC, and Code128, and instant QR scanning using a camera or image upload.",
    "Designed around a privacy-first approach, processing user files directly in the browser without storing them on application servers."
        
      ]
    }
  ],

  // 6. GITHUB ACTIVITY & COMMITS BY DATE
  github: {
    username: "Nikhilatry",
    profileUrl: "https://github.com/Nikhilatry",
    // Set `liveFetch: true` to automatically fetch real daily commits from GitHub!
    // If offline or `liveFetch: false`, it uses the `stats` and `commitsByDate` below.
    liveFetch: true,
    // Set `overrideStatsWithLive: false` to keep your custom "100+", "50+", "1.2k+" labels
    // while still using the real live daily commit calendar!
    overrideStatsWithLive: true,
    stats: {
      commits: "100+",
      repositories: "50+",
      totalStars: "1.2k+"
    },
    // Manual fallback / custom commits by date ("YYYY-MM-DD": commitCount).
    // Hover over any square in the GitHub Activity card to see the exact date & commit count!
    commitsByDate: {
      "2026-01-04": 3, "2026-01-11": 6, "2026-01-18": 2, "2026-01-25": 8,
      "2026-02-02": 5, "2026-02-09": 9, "2026-02-14": 4, "2026-02-22": 7,
      "2026-03-03": 6, "2026-03-10": 11,"2026-03-19": 3, "2026-03-27": 8,
      "2026-04-06": 12,"2026-04-15": 5, "2026-04-21": 4, "2026-04-29": 7,
      "2026-05-05": 6, "2026-05-14": 10,"2026-05-23": 3, "2026-05-30": 8,
      "2026-06-08": 9, "2026-06-17": 5, "2026-06-24": 11,"2026-06-29": 4,
      "2026-07-04": 7, "2026-07-13": 3, "2026-07-22": 9, "2026-07-28": 6,
      "2026-08-03": 8, "2026-08-12": 12,"2026-08-19": 4, "2026-08-26": 6,
      "2026-09-05": 5, "2026-09-14": 10,"2026-09-21": 7, "2026-09-29": 3,
      "2026-10-04": 9, "2026-10-12": 14,"2026-10-20": 6, "2026-10-28": 8,
      "2026-11-03": 7, "2026-11-11": 11,"2026-11-19": 5, "2026-11-27": 9,
      "2026-12-01": 10,"2026-12-05": 6, "2026-12-09": 12,"2026-12-12": 8
    }
  },

  // 7. CURRENTLY LEARNING
  learning: {
    badge: "In Progress",
    items: [
      { title: "Advanced DSA & Competitive Programming", progress: 70 },
      { title: "System Design & Scalable Architecture",  progress: 40 },
      { title: "Web Development with Next.js",           progress: 60 }
    ]
  },

  // 8. BLOG ARTICLES (Add as many articles as you want!)
  articles: [
    {
      id: "building-fast-url-shortener",
      title: "Building a Fast URL Shortener with Node.js & Supabase",
      date: "Dec 12, 2026",
      readTime: "5 min read",
      category: "Backend",
      iconImg: "",
      excerpt: "How I built a low-latency URL shortener with in-memory caching, rate limiting, and click analytics on a free tier.",
      content: [
        "When deploying an API on a constrained server (like 256 MB RAM), every millisecond and database query counts.",
        "By adding a simple 60-second in-memory cache for hot short codes, redirect latency drops dramatically while keeping Supabase reads well within free limits.",
        "Pair that with per-minute rate limiting and async click logging for referrers, devices, and countries, and you have a production-ready shortener."
      ]
    },
    {
      id: "cloudflare-workers-b2-proxy",
      title: "Serving Private Backblaze B2 Media via Cloudflare Workers",
      date: "Nov 28, 2026",
      readTime: "4 min read",
      category: "Cloud",
      iconImg: "",
      excerpt: "A clean pattern for proxying private object storage over a custom subdomain with zero egress headaches.",
      content: [
        "Hosting user-uploaded images directly from a public bucket can expose bucket structure and rack up unnecessary bandwidth costs.",
        "Using a lightweight Cloudflare Worker proxy in front of Backblaze B2 lets you authenticate requests at the edge, enforce CORS headers, and cache static media close to users.",
        "This setup powers media attachments across my web apps while keeping storage keys completely hidden from the browser."
      ]
    },
    {
      id: "balancing-jee-and-coding",
      title: "Balancing JEE Preparation with Full-Stack Development",
      date: "Nov 10, 2026",
      readTime: "3 min read",
      category: "Personal",
      iconImg: "",
      excerpt: "Practical habits for staying consistent with Physics, Chemistry, and Math while shipping side projects.",
      content: [
        "Preparing for JEE Mains & Advanced requires deep focus, while coding rewards curiosity and iteration.",
        "The key that works for me is strict time-blocking: mornings and core study hours belong to PCM problem-solving, and weekend evenings are reserved for building tools I actually use.",
        "Ironically, building a study planner and question bank made my exam prep more organized than ever."
      ]
    }
  ],

  // 9. RESUME DATA
  resume: {
    pdfUrl: "", // Optional: paste a direct link to your resume.pdf (leave blank to open the printable Resume view)
    summary: "Self-driven Class 12 student and Full-Stack Developer focused on modern web apps, Node.js APIs, Cloudflare edge infrastructure, and cybersecurity fundamentals.",
    education: [
      {
        school: "CBSE Senior Secondary (Class 12)",
        period: "2025 – 2027",
        details: "Physics, Chemistry, Mathematics, English, and Fine Arts. Preparing for JEE Mains & Advanced 2027."
      },
      {
        school: "CBSE Secondary (Class 10)",
        period: "Completed",
        details: "Scored 91% in best five subjects."
      }
    ],
    experience: [
      {
        role: "Creator & Full-Stack Developer — PCMB Ecosystem",
        period: "2026 – Present",
        bullets: [
          "Architected and deployed web applications across custom subdomains using Cloudflare DNS, Workers, and SSL.",
          "Built a Node.js + Supabase URL shortener REST API with caching, rate limiting, and analytics dashboard.",
          "Developed a real-time group chat platform with Backblaze B2 media storage and responsive UI."
        ]
      }
    ]
  },

  // 10. CONTACT & GOOGLE FORMS CONFIGURATION
  contact: {
    heading: "Get In Touch",
    subtitle: "Have a project in mind or just want to say hi? Feel free to reach out!",
    email: "admin@pcmb.qzz.io",
    googleForm: {
      // Paste your form URL ending with /formResponse
      actionUrl: "https://docs.google.com/forms/d/e/1FAIpQLScYMsNJhx59yb42rUX6ISmo1z_aP0xd5JbgUddhnenHTAwO7Q/formResponse",
      // Paste the entry.XXXXXXX IDs from your Google Form's pre-filled link
      fields: {
        name: "entry.637605775",
        email: "entry.289250229",
        subject: "entry.792037953",
        message: "entry.1587228217"
      }
    }
  }
};
