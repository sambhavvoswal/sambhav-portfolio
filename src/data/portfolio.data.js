// ─────────────────────────────────────────────────────────────────
// portfolio.data.js — Single Source of Truth · v2.0
// Import named exports into any page or section component.
// NEVER hardcode strings in JSX. All content lives here.
// ─────────────────────────────────────────────────────────────────

export const META = {
    name: "Sambhav Oswal",
    shortName: "SO",
    title: "AI Engineer & Full-Stack Builder",
    tagline: "AI Engineering Intern at Black Box · Full-stack builder · Speaker & creator · Former IEEE Student Branch Chair",
    bio: [
        "Computer Science graduate (B.E., 2026) focused on developing full-stack web applications and real-time data-driven systems.",
        "Hands-on experience with React, Node.js, MongoDB and API integrations through academic and personal projects.",
        "Continuously deepening backend architecture and performance optimization skills, while leading the IEEE Student Branch as Chair.",
    ],
    bioShort: "AI engineering intern at Black Box's AI Center of Excellence. I build full-stack and LLM-powered products, speak on stage, make content, and previously chaired a 450+ volunteer IEEE student branch.",
    email: "sambhavoswal23@gmail.com",
    phone: "+91 911 080 1713",
    linkedin: "https://linkedin.com/in/sambhav-oswal",     // ← update with real URL
    github: "https://github.com/sambhavvoswal",            // ← update with real URL
    resumeUrl: "/Sambhav_Oswal_Resume.pdf",               // ← place PDF in /public/
    availableForWork: true,
    availabilityLabel: "Open to FDE & AI Engineer roles",
};

export const ROUTES = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/projects", label: "Projects" },
    { path: "/experiences", label: "Experiences" },
    { path: "/leadership", label: "Leadership" },
    { path: "/contact", label: "Contact" },
];

export const HERO = {
    badge: META.availabilityLabel,
    headlineParts: [
        { text: "Building a life", gradient: false },
        { text: "worth re-watching", gradient: true },
        { text: "again and again.", gradient: false },
    ],
    subheading: META.tagline,
    ctas: [
        { label: "View My Projects", href: "/projects", type: "primary" },
        { label: "Download Resume", href: META.resumeUrl, type: "secondary", external: true },
    ],
    socials: [
        { label: "GitHub", href: META.github, icon: "github" },
        { label: "LinkedIn", href: META.linkedin, icon: "linkedin" },
        { label: "Email", href: `mailto:${META.email}`, icon: "mail" },
    ],
};

export const ABOUT = {
    sectionLabel: "// ABOUT ME",
    heading: "Building things, and building people",
    headingParts: { plain: "Building things,", gradient: "and building people" },
    paragraphs: META.bio,
    bioShort: META.bioShort,
    stats: [
        { value: 450, suffix: "+", label: "Volunteers Led" },
        { value: 10, suffix: "+", label: "Projects Shipped" },
        { value: 4, suffix: "yr", label: "IEEE Volunteer" },
    ],
    floatingTags: ["AI", "Full Stack", "Content", "Public Speaking", "Stage", "Team Management", "Volunteering"],
};

// Content for the full /about page. Facts mirror resume-source/resume.html.
export const ABOUT_PAGE = {
    location: "Bangalore, India",
    sections: {
        principles: {
            label: "// HOW I WORK",
            title: "Four habits I bring to every build",
            subtitle: "Pulled from real work, not a poster. Each one is something I did this year.",
        },
        journey: {
            label: "// THE STORY SO FAR",
            title: "From campus to client work",
            subtitle: "Four years of building, leading and shipping, one step at a time.",
        },
        toolkit: { label: "// TOOLKIT", title: "What I reach for" },
        cta: { title: "Have a workflow that needs an AI teammate?", button: "Let’s talk" },
    },
    now: {
        label: "Currently",
        role: "AI Engineering Intern",
        org: "Black Box · AI Center of Excellence",
        since: "June 2026 – Present",
        summary:
            "I work with client stakeholders to map their workflows, then build and deploy the LLM-integrated full-stack software that solves them.",
        stack: ["Python", "TypeScript", "Next.js", "PostgreSQL", "Azure"],
    },
    stats: [
        { value: 450, suffix: "+", label: "Volunteers led as IEEE Chair" },
        { value: 2, suffix: "", label: "Engineering internships" },
        { value: 4, suffix: "", label: "LLM families evaluated" },
        { value: 25, suffix: "ms", label: "AttendX scan feedback, down from 2.5 s" },
    ],
    principles: [
        {
            icon: "compass",
            title: "Start with the workflow",
            body: "Weekly syncs with client stakeholders. Gaps, demo feedback and edge cases become specs before they become code.",
        },
        {
            icon: "gauge",
            title: "Measure, then pick",
            body: "Compared GPT, Claude, Mistral and DeepSeek on quality, latency and token cost before recommending one for rollout.",
        },
        {
            icon: "rocket",
            title: "Ship it to production",
            body: "CI/CD with tests, security scans and Docker, taken through DEV and QA/UAT into a locked-down enterprise Azure subscription.",
        },
        {
            icon: "users",
            title: "Bring people with you",
            body: "Chaired a 450+ volunteer IEEE student branch and coordinated teams to run large technical events.",
        },
    ],
    journey: [
        {
            year: "2022",
            title: "Started B.E. in Computer Science",
            place: "Basaveshwar Engineering College, Bagalkot",
        },
        {
            year: "2023",
            title: "Joined BEC IEEE, then became its Secretary",
            place: "Volunteer, web developer and designer for the branch",
        },
        {
            year: "2024",
            title: "Became Chair of the IEEE Student Branch",
            place: "450+ volunteers · Dec 2024 – Dec 2025",
        },
        {
            year: "2026",
            title: "Full Stack Intern at VStand4U Technologies",
            place: "REST APIs, React features and Python services, shipped to production",
        },
        {
            year: "2026",
            title: "AI Engineering Intern at Black Box",
            place: "Client discovery, LLM evaluation and Azure delivery",
            current: true,
        },
    ],
    toolkit: [
        {
            category: "Applied AI",
            items: ["LLM APIs", "Agentic tool calling", "Prompt design", "Structured outputs", "Model evaluation", "Azure AI Foundry"],
        },
        {
            category: "Engineering",
            items: ["Python", "TypeScript", "JavaScript", "SQL", "FastAPI", "Next.js", "React", "Node.js", "Express"],
        },
        {
            category: "Cloud & Data",
            items: ["Azure Container Apps", "Key Vault", "Docker", "GitHub Actions", "PostgreSQL", "MongoDB", "Firebase"],
        },
        {
            category: "Client Delivery",
            items: ["Requirements discovery", "Workflow mapping", "Technical specs", "Stakeholder demos", "UAT feedback"],
        },
    ],
};

export const SKILLS = {
    sectionLabel: "// SKILLS",
    heading: "My Toolkit",
    groups: [
        {
            category: "Languages",
            items: [
                { name: "JavaScript", icon: "devicon-javascript-plain", color: "#F7DF1E" },
                { name: "Python", icon: "devicon-python-plain", color: "#3776AB" },
                // { name: "SQL", icon: "devicon-mysql-plain", color: "#4479A1" },
            ],
        },
        {
            category: "Web & Frameworks",
            items: [
                { name: "React.js", icon: "devicon-react-original", color: "#61DAFB" },
                { name: "Node.js", icon: "devicon-nodejs-plain", color: "#339933" },
                { name: "Express.js", icon: "devicon-express-original", color: "#ffffff" },
                { name: "HTML5", icon: "devicon-html5-plain", color: "#E34F26" },
                { name: "CSS3", icon: "devicon-css3-plain", color: "#1572B6" },
            ],
        },
        {
            category: "Tools & Platforms",
            items: [
                { name: "MongoDB", icon: "devicon-mongodb-plain", color: "#47A248" },
                { name: "GitHub", icon: "devicon-github-original", color: "#ffffff" },
                { name: "VS Code", icon: "devicon-vscode-plain", color: "#007ACC" },
                { name: "Postman", icon: "devicon-postman-plain", color: "#FF6C37" },
                // { name: "Firebase", icon: "devicon-firebase-plain", color: "#FFCA28" },
            ],
        },
        {
            category: "Soft Skills",
            items: [
                { name: "Teamwork", icon: null, emoji: "🤝", color: null },
                { name: "Public Speaking", icon: null, emoji: "🎤", color: null },
                { name: "Communication", icon: null, emoji: "💬", color: null },
                { name: "Problem Solving", icon: null, emoji: "🧩", color: null },
            ],
        },
    ],
};

export const PROJECTS = [
    {
        id: "video-editing-team",
        numLabel: "01",
        title: "Video Editing Team",
        shortTitle: "video-edit-team",
        type: "AI Agent System",
        timeline: "Oct 2026 – Present",
        status: "In Progress",
        description:
            "An AI video-editing team made of Claude Skills. Raw footage goes in, a captioned vertical reel comes out, with two checks before anything is posted.",
        descriptionLong:
            "A team of specialist editors, each one a Claude Skill, that cuts raw footage, adds graphics, captions and sound, and hands back a finished vertical reel. Every caption and sound effect is pinned to a spoken word, so a re-cut never breaks the timing. Two checks stop a bad edit, and nothing is posted without approval.",
        techStack: ["Python", "Claude Skills"],
        links: { github: "https://github.com/sambhavvoswal/video-editing-team", live: null },
        highlight: "Claude Skills · Word-Timed Captions · Human Approval",
        featured: true,
        filterTags: ["AI"],
    },
    {
        id: "attendx",
        numLabel: "02",
        title: "AttendX",
        shortTitle: "AttendX",
        type: "Full-Stack Web App",
        timeline: "Apr 2026",
        status: "Completed",
        description:
            "QR attendance for organisations that keep records in Google Sheets. Scan feedback dropped from 1.6–2.5 s to 10–25 ms.",
        descriptionLong:
            "AttendX marks attendance by scanning QR codes and writes it back to the organisation's own Google Sheet, so there is no data to migrate. Moving QR decoding, roster lookup and duplicate checks into the browser cut scan feedback from about 1.6–2.5 s to 10–25 ms. Attendance is saved in one batched write at the end of a session instead of a request per scan, tested with bursts of 60+ scans.",
        techStack: ["React.js", "FastAPI", "Firebase", "Google Sheets API"],
        links: { github: "https://github.com/sambhavvoswal/AttendX", live: "https://attends.vercel.app" },
        highlight: "10–25 ms Scans · Batched Writes · Zero Migration",
        featured: true,
        filterTags: ["Web App", "API"],
    },
    {
        id: "deskmate",
        numLabel: "03",
        title: "DeskMate",
        shortTitle: "DeskMate",
        type: "Agentic AI Assistant",
        timeline: "May 2026",
        status: "Completed",
        description:
            "Agentic IT helpdesk that checks software entitlements, raises access tickets and reports ticket status from plain-language requests.",
        descriptionLong:
            "DeskMate is a FastAPI and MongoDB assistant that handles IT helpdesk requests by chaining tool calls over multiple steps. It routes between Gemini (via OpenRouter) and Claude with automatic fallback. A live trace pane shows each tool call, token count and latency, and the app keeps running in a degraded mode when the database is down.",
        techStack: ["Python", "FastAPI", "MongoDB", "Gemini", "Claude"],
        links: { github: "https://github.com/sambhavvoswal/Desk_Mate", live: "https://desk-mate-black-box.vercel.app" },
        highlight: "Tool Calling · Model Fallback · Live Trace",
        featured: true,
        filterTags: ["AI", "API"],
    },
    {
        id: "im-prompt",
        numLabel: "04",
        title: "im-prompt",
        shortTitle: "im-prompt",
        type: "MERN Stack Application",
        timeline: "Mar 2026",
        status: "Completed",
        description:
            "A gallery of AI image prompts with before-and-after previews. Browse, copy and contribute your own.",
        descriptionLong:
            "im-prompt is a MERN gallery of generative AI prompts that compares seed images with the final posters through a sliding before-and-after view. Visitors copy prompts in one click and can suggest their own, which admins turn into live posters from a dashboard. The Express API uses JWT authentication and rate limiting.",
        techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
        links: { github: "https://github.com/sambhavvoswal/im-prompt", live: "https://im-prompt.vercel.app" },
        highlight: "Before/After Previews · Community Prompts · Admin CMS",
        featured: true,
        filterTags: ["MERN", "Web App"],
    },
    {
        id: "disaster-management-system",
        numLabel: "05",
        title: "Disaster Response Platform",
        shortTitle: "DisasterGuard",
        type: "Full-Stack Web App",
        timeline: "Aug 2025 – Dec 2025",
        status: "Completed",
        description:
            "Live disaster data on one map and dashboard, with push alerts for people nearby. My final-year B.E. major project.",
        descriptionLong:
            "A React platform that pulls live feeds from USGS, GDACS, NOAA's National Hurricane Center and OpenWeatherMap onto Leaflet maps and Recharts dashboards. Users get nearby alerts and push notifications through Firebase Cloud Messaging, with sign-up and login handled by an Express server using Firebase Admin. A FastAPI cyclone predictor ships with a trained LSTM model and currently returns sample predictions while the model is wired in.",
        techStack: ["React.js", "Leaflet", "Firebase", "Express.js", "FastAPI", "Python"],
        links: { github: "https://github.com/sambhavvoswal/Disaster-Management---Major-Project", live: null },
        highlight: "Live Hazard Feeds · Push Alerts · Map Dashboard",
        featured: true,
        filterTags: ["Web App", "API"],
    },
    {
        id: "formgenius-ai",
        numLabel: "06",
        title: "FormGenius AI",
        shortTitle: "FormGenius",
        type: "Chrome Extension",
        timeline: "Mar 2026 – Apr 2026",
        status: "Completed",
        description:
            "Chrome extension that drafts answers to long Google Forms with a choice of OpenAI, Gemini or Grok, and shows editable previews before filling.",
        descriptionLong:
            "FormGenius AI is a Manifest V3 Chrome extension that detects the questions on a Google Form and drafts answers with field-aware prompts. You choose the model provider: OpenAI, Gemini or Grok. Answers appear as editable previews, so nothing is filled in until you review it.",
        techStack: ["JavaScript", "Chrome Extension", "OpenAI", "Gemini", "Grok"],
        links: { github: "https://github.com/sambhavvoswal/formgenius-ai", live: null },
        highlight: "Manifest V3 · Multi-LLM · Review Before Fill",
        featured: true,
        filterTags: ["AI"],
    },
    {
        id: "url-shortener",
        numLabel: "07",
        title: "URL Shortener",
        shortTitle: "SnipURL",
        type: "MERN Stack Application",
        timeline: "Feb 2025 – Present",
        status: "In Progress",
        description:
            "Full-stack URL shortener using MongoDB, Express, React and Node.js. Generates 8-character short links with nanoid, redirects them and counts every click.",
        descriptionLong:
            "A MERN application that turns long URLs into 8-character short links generated with nanoid. The Express API stores each link in MongoDB, redirects visitors to the original URL and increments a click count on every visit. The React front end lets you paste a URL, get the short link and copy it in one click.",
        techStack: ["MongoDB", "Express.js", "React.js", "Node.js"],
        links: { github: "https://github.com/sambhavvoswal/URL-shortner", live: null },
        highlight: "Short Links · Click Tracking",
        featured: false,
        filterTags: ["MERN"],
    },
    {
        id: "air-contamination-monitor",
        numLabel: "08",
        title: "Air Contamination & Heat Wave Monitor",
        shortTitle: "EnviroWatch",
        type: "Web Application",
        timeline: "Oct 2024 – Jan 2025",
        status: "Completed",
        description:
            "Software tool that fetches real-time environmental data via meteorological APIs to display air contamination levels and heat wave risks based on user location, with clear visualization and risk interpretation.",
        descriptionLong:
            "A data-driven web application that integrates with meteorological APIs to pull real-time environmental metrics including AQI, temperature extremes, and particulate matter levels. The tool uses user geolocation to surface relevant local risk data, presented through clear visual indicators and risk score breakdowns.",
        techStack: ["React.js", "Node.js", "Meteorological APIs", "CSS"],
        links: { github: "https://github.com/sambhavvoswal/AirPollutionIndicator-main", live: "https://air-pollution-indicator-main-gray.vercel.app" },
        highlight: "Real-Time API Data · Geolocation · Risk Visualization",
        featured: false,
        filterTags: ["Web App", "API"],
    },
];

export const PROJECT_FILTERS = ["All", "AI", "MERN", "Web App", "API"];

export const EDUCATION = [
    {
        degree: "Bachelor of Engineering — Computer Science and Engineering",
        institution: "Basaveshwar Engineering College, Bagalkote",
        duration: "2022 – 2026",
        status: "Graduated 2026",
        courses: [
            "Data Structures and Algorithms",
            "Computer Networks",
            "Operating Systems",
            "Machine Learning",
        ],
    },
];

// Source: LinkedIn experience + volunteering sections (checked Dec 2026).
export const LEADERSHIP_PAGE = {
    sectionLabel: "// LEADERSHIP",
    heading: "Leadership & Community",
    subtext:
        "Three years of student community work, from volunteering at events to chairing a 450+ volunteer IEEE student branch.",
    highlight: { value: "450+", label: "Volunteers led as Chair" },
};

export const LEADERSHIP = [
    {
        id: "bec-ieee",
        organization: "BEC IEEE Student Branch",
        detail: "Basaveshwar Engineering College, Bagalkot · STB35261",
        icon: "🏛️",
        duration: "Feb 2023 – Jun 2026",
        featured: true,
        summary:
            "Joined as a volunteer, built the branch website and designs, served as Secretary, then led the branch as Chair.",
        roles: [
            {
                role: "Chair",
                duration: "Dec 2024 – Dec 2025",
                note: "Led a 450+ volunteer student branch, coordinating teams to deliver large-scale technical events.",
            },
            { role: "Secretary", duration: "Dec 2023 – Dec 2024", note: "Team leadership and branch administration." },
            { role: "Web Developer", duration: "Jun 2023 – Dec 2025", note: "Built and maintained the branch website with React and HTML." },
            { role: "Graphic Designer", duration: "Aug 2023 – Nov 2025", note: "Branch designs in Canva." },
            { role: "Volunteer", duration: "Feb 2023 – Jun 2026", note: "Volunteer engagement at branch events." },
        ],
    },
    {
        id: "ieee-bangalore",
        organization: "IEEE Bangalore Section",
        icon: "🌐",
        duration: "Jan 2025 – Jan 2026",
        roles: [{ role: "Student Activities Committee Member", duration: "Jan 2025 – Jan 2026" }],
    },
    {
        id: "ieee-nkss",
        organization: "IEEE NKSS",
        icon: "🤝",
        duration: "Mar 2024 – Jan 2026",
        roles: [{ role: "Student Activities Committee Member", duration: "Mar 2024 – Jan 2026" }],
    },
    {
        id: "bec-focus",
        organization: "BEC FOCUS",
        icon: "🎯",
        duration: "Nov 2024 – Nov 2025",
        roles: [{ role: "Event Secretary", duration: "Nov 2024 – Nov 2025" }],
    },
    {
        id: "ieee-member",
        organization: "IEEE",
        icon: "⚡",
        duration: "Feb 2023 – Present",
        roles: [{ role: "Student Member", duration: "Feb 2023 – Present" }],
    },
];

export const CERTIFICATIONS = [
    {
        id: "nptel-privacy",
        title: "Privacy and Security in Online Social Media",
        issuer: "NPTEL",
        verifyUrl: null,
        accentColor: "#F97316",
    },
    {
        id: "nptel-b2b",
        title: "Business to Business (B2B) Marketing",
        issuer: "NPTEL",
        verifyUrl: null,
        accentColor: "#F97316",
    },
    {
        id: "postman-api",
        title: "Postman API Fundamentals Student Expert",
        issuer: "Postman",
        verifyUrl: "https://badgr.com/public/assertions/",  // ← update with real badge link
        accentColor: "#FF6C37",
    },
];

export const CONTACT = {
    sectionLabel: "// LET'S CONNECT",
    heading: "Have an idea? Let's build it.",
    subtext:
        "Open to internship opportunities, collaborative projects, and interesting technical conversations.",
    methods: [
        {
            icon: "mail",
            label: "Email",
            value: META.email,
            href: `mailto:${META.email}`,
            copyable: true,
            copyValue: META.email,
        },
        {
            icon: "linkedin",
            label: "LinkedIn",
            value: "linkedin.com/in/sambhav-oswal",
            href: META.linkedin,
            copyable: false,
        },
        {
            icon: "github",
            label: "GitHub",
            value: "github.com/sambhavvoswal",
            href: META.github,
            copyable: false,
        },
    ],
    formFields: [
        { name: "name", label: "Your Name", type: "text", placeholder: "John Doe" },
        { name: "email", label: "Your Email", type: "email", placeholder: "john@example.com" },
        { name: "message", label: "Message", type: "textarea", placeholder: "Tell me about your idea or opportunity..." },
    ],
    formSubmitLabel: "Send Message",
    formSuccessMessage: "Thanks! I'll get back to you soon. 🚀",
};

export const FOOTER = {
    text: "Built with React & ❤️ by Sambhav Oswal",
    year: "2026",
    socials: HERO.socials,
};
