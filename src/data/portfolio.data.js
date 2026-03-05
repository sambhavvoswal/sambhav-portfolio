// ─────────────────────────────────────────────────────────────────
// portfolio.data.js — Single Source of Truth · v2.0
// Import named exports into any page or section component.
// NEVER hardcode strings in JSX. All content lives here.
// ─────────────────────────────────────────────────────────────────

export const META = {
    name: "Sambhav Oswal",
    shortName: "SO",
    title: "Aspiring Full-Stack (MERN) Developer",
    tagline: "Final-year CSE student · MERN Stack Developer · IEEE Student Branch Chair",
    bio: [
        "Final-year Computer Science student focused on developing full-stack web applications and real-time data-driven systems.",
        "Hands-on experience with React, Node.js, MongoDB and API integrations through academic and personal projects.",
        "Continuously deepening backend architecture and performance optimization skills, while leading the IEEE Student Branch as Chair.",
    ],
    bioShort: "Final-year CSE student building full-stack MERN applications and real-time data-driven systems.",
    email: "sambhavoswal23@gmail.com",
    phone: "+91 911 080 1713",
    linkedin: "https://linkedin.com/in/sambhav-oswal",     // ← update with real URL
    github: "https://github.com/sambhavvoswal",            // ← update with real URL
    resumeUrl: "/Sambhav_Oswal_Resume.pdf",               // ← place PDF in /public/
    availableForWork: true,
    availabilityLabel: "👋 Available for Internships & Collaborations",
};

export const ROUTES = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/projects", label: "Projects" },
    { path: "/leadership", label: "Leadership" },
    { path: "/contact", label: "Contact" },
];

export const HERO = {
    badge: META.availabilityLabel,
    headlineParts: [
        { text: "Building", gradient: false },
        { text: "Digital", gradient: true },
        { text: "Experiences", gradient: false },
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
    heading: "Crafting solutions at the intersection of code & creativity",
    paragraphs: META.bio,
    bioShort: META.bioShort,
    stats: [
        { value: 3, suffix: "+", label: "Projects Built" },
        { value: 3, suffix: "yr", label: "IEEE Member" },
        { value: 1, suffix: "", label: "IEEE Chair Role" },
    ],
    floatingTags: ["React.js", "Node.js", "MongoDB", "MERN", "Express", "Python", "Firebase"],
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
        id: "disaster-management-system",
        numLabel: "01",
        title: "Disaster Management System",
        shortTitle: "DisasterGuard",
        type: "MERN Stack Application",
        timeline: "Aug 2025 – Dec 2025",
        status: "Completed",
        description:
            "MERN-based disaster management system integrating FastAPI ML models and Firebase Authentication to deliver real-time multi-hazard data, personalized alerts, and location-specific risk assessment.",
        descriptionLong:
            "A comprehensive MERN stack platform that uses machine learning models served via FastAPI to assess disaster risk in real-time. Firebase handles authentication and real-time data sync. Users receive personalized, location-based alerts for multiple hazard types including floods, earthquakes, and heatwaves. The system visualizes risk levels through an intuitive dashboard built in React.",
        techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "FastAPI", "Firebase", "Python"],
        links: { github: "https://github.com/sambhavoswal", live: null },  // ← update
        highlight: "ML-Powered · Real-Time Alerts · Location-Based",
        featured: true,
        filterTags: ["MERN", "API"],
    },
    {
        id: "url-shortener",
        numLabel: "02",
        title: "URL Shortener",
        shortTitle: "SnipURL",
        type: "MERN Stack Application",
        timeline: "Feb 2025 – Present",
        status: "In Progress",
        description:
            "Full-stack URL shortening app using MongoDB, Express, React, and Node.js with custom short links and a user dashboard for managing and tracking shortened URLs.",
        descriptionLong:
            "A full-stack MERN application that enables users to create custom short URLs, manage them via a personal dashboard, and track click analytics. The backend REST API handles link creation, redirection, and user authentication. The React frontend provides a clean dashboard experience with real-time statistics.",
        techStack: ["MongoDB", "Express.js", "React.js", "Node.js"],
        links: { github: "https://github.com/sambhavoswal", live: null },  // ← update
        highlight: "Custom Short Links · Analytics Dashboard",
        featured: true,
        filterTags: ["MERN"],
    },
    {
        id: "air-contamination-monitor",
        numLabel: "03",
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
        links: { github: null, live: null },        // ← update
        highlight: "Real-Time API Data · Geolocation · Risk Visualization",
        featured: true,
        filterTags: ["Web App", "API"],
    },
];

export const PROJECT_FILTERS = ["All", "MERN", "Web App", "API"];

export const EDUCATION = [
    {
        degree: "Bachelor of Engineering — Computer Science and Engineering",
        institution: "Basaveshwar Engineering College, Bagalkote",
        duration: "2022 – 2026",
        status: "Final Year",
        courses: [
            "Data Structures and Algorithms",
            "Computer Networks",
            "Operating Systems",
            "Machine Learning",
        ],
    },
];

export const LEADERSHIP = [
    {
        id: "ieee-volunteer",
        role: "IEEE Volunteer",
        organization: "IEEE — Global",
        duration: "Feb 2023 – Present",
        description:
            "Engaged in volunteering and networking opportunities with global IEEE members, expanding professional network.",
        icon: "🌐",
        side: "right",
    },
    {
        id: "ieee-chair",
        role: "Chair, IEEE Student Branch",
        organization: "Basaveshwar Engineering College IEEE SB",
        duration: "Dec 2024 – Dec 2025",
        description:
            "Led and organized regular college-level activities, enhancing leadership and professional skills across the student technical community.",
        icon: "🏛️",
        side: "left",
    },
    {
        id: "design-web",
        role: "Design & Web Team Member",
        organization: "IEEE Student Branch — becieee.org",
        duration: "Feb 2023 – Dec 2025",
        description:
            "Contribute to creative designs using Canva and assist in web development for the BECIEEE website.",
        icon: "🎨",
        side: "right",
    },
    {
        id: "SAC-member",
        role: "Member, Student Activities Committee",
        organization: "Basaveshwar Engineering College",
        duration: "Jan 2023 – Dec 2025",
        description:
            "Worked across different teams on various programs and initiatives, fostering cross-functional collaboration.",
        icon: "🤝",
        side: "left",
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
