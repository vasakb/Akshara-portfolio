/**
 * Centralized portfolio data configuration.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Akshara P",
    role: "Software Developer",
    degreeTag: "B.E. – Artificial Intelligence & Machine Learning (2025 – 2029)",
    location: "Bengaluru, Karnataka",
    availability: "Open to Software Development Internships & Roles",
    summary:
      "Software Developer pursuing a B.E. in Artificial Intelligence and Machine Learning, with hands-on experience building full-stack web & AI mobile applications (React.js, React Native, Node.js, Express.js, MongoDB) and contributing merged PRs to Layer5 & Meshery open-source projects. Solved 96+ DSA problems in C++ on LeetCode.",
    email: "aksharaguru123@gmail.com",
    phone: "7010268337",
    linkedin: "https://linkedin.com/in/akshara-p-441674381",
    github: "https://github.com/vasakb",
    leetcode: "https://leetcode.com/u/ZAJaFlp8YM/",
    resumeUrl: "Akshara_P_Resume.pdf",
  },

  highlights: [
    { value: "8.4 / 10", label: "First Year CGPA" },
    { value: "4", label: "Featured Projects (SIH '26)" },
    { value: "8+", label: "Merged OSS PRs (Layer5)" },
    { value: "96+", label: "LeetCode Problems Solved" },
  ],

  openSource: {
    eyebrow: "Open-Source Contributions",
    title: "Layer5 & Meshery",
    subtitle:
      "Active open-source contributor with 8 merged pull requests across Layer5, Meshery ecosystem docs, and production web codebases — focused on UI engineering, accessibility, dark-mode polish, and collaborative code reviews.",
    stats: [
      { value: "8", label: "Merged Pull Requests" },
      { value: "Layer5 & Meshery", label: "CNCF Cloud-Native Ecosystem" },
      { value: "UI / A11y / Bugfix", label: "Core Contribution Areas" },
    ],
    prs: [
      {
        repo: "layer5io/layer5",
        number: "#8719",
        title: 'Fix "Recent" sort by including frontmatter.date in DataWrapper query',
        tag: "Data & Query",
        url: "https://github.com/layer5io/layer5/pull/8719",
      },
      {
        repo: "layer5io/layer5",
        number: "#8631",
        title: "Use react-slick responsive breakpoints in RelatedResources carousel",
        tag: "Responsive UI",
        url: "https://github.com/layer5io/layer5/pull/8631",
      },
      {
        repo: "layer5io/layer5",
        number: "#8627",
        title: "Fix Recent sort dropdown dark-mode visibility and chevron padding",
        tag: "Dark Mode & UI",
        url: "https://github.com/layer5io/layer5/pull/8627",
      },
      {
        repo: "layer5io/layer5",
        number: "#8618",
        title: "Make filter toggles and Clear Filters accessible semantic buttons",
        tag: "Accessibility",
        url: "https://github.com/layer5io/layer5/pull/8618",
      },
      {
        repo: "layer5io/layer5",
        number: "#8597",
        title: "Fix invalid nested anchor tags and whitespace IDs in Handbook pages",
        tag: "Bug Fix",
        url: "https://github.com/layer5io/layer5/pull/8597",
      },
      {
        repo: "layer5io/docs",
        number: "#1392",
        title: "Hide carousel controls and indicators for single-slide views",
        tag: "Docs & UI",
        url: "https://github.com/layer5io/docs/pull/1392",
      },
    ],
    profileUrl: "https://github.com/vasakb",
  },

  codingProfiles: [
    {
      platform: "LeetCode",
      handle: "ZAJaFlp8YM",
      url: "https://leetcode.com/u/ZAJaFlp8YM/",
      summary: "Consistent Data Structures & Algorithms practice in C++.",
      badges: ["96+ Problems Solved", "50+ Days Badge"],
      ctaLabel: "View LeetCode",
    },
    {
      platform: "GitHub",
      handle: "@vasakb",
      url: "https://github.com/vasakb",
      summary: "Full-stack & AI projects, plus 8 merged open-source PRs in Layer5 & Meshery.",
      badges: ["8+ Merged OSS PRs", "Layer5 • React • Node.js"],
      ctaLabel: "View GitHub",
    },
  ],

  projects: [
    {
      id: "fitbyte-fitpilot",
      number: "01",
      category: "ai-mobile",
      categoryLabel: "SIH 2026 • AI & React Native",
      title: "FitByte – FitPilot (Smart India Hackathon 2026)",
      tagline:
        "AI-powered fitness coach using Expo Camera + MediaPipe body-landmark tracking for real-time form feedback, rep counting, and Gemini AI nutrition/workout plans.",
      description:
        "Proposed and built for Smart India Hackathon 2026: an AI-powered mobile fitness application using React Native, Expo, TypeScript, MediaPipe, and Gemini AI to deliver real-time exercise posture correction and personalized coaching.",
      stack: ["React Native", "Expo", "TypeScript", "MediaPipe", "Gemini AI"],
      highlights: [
        "Captures live exercise movements via the Expo camera and uses MediaPipe to detect 3D body landmarks and compute joint angles in real time.",
        "Provides instant posture/form feedback and automatic repetition counting across exercises without manual input.",
        "Integrates Gemini AI for personalized workout routines and intelligent food nutrition analysis.",
      ],
      deploymentNotes: "Built with React Native, Expo, TypeScript, MediaPipe & Gemini AI for Smart India Hackathon 2026.",
      demoVideo: "videos/fitpilot-demo.mp4",
      videoNote: "Tip: View at 0.90–0.95 zoom or fullscreen for best clarity.",
      liveUrl: "https://www.youtube.com/watch?v=9Kmy4n54zm8",
      featured: true,
    },
    {
      id: "uber-clone",
      number: "02",
      category: "fullstack-react",
      categoryLabel: "Full-Stack • React & Socket.IO",
      title: "Uber Clone",
      tagline:
        "Full-stack ride-booking web application with real-time Socket.IO dispatch, Leaflet maps, and distance-based fare calculation.",
      description:
        "Developed a full-stack ride-booking web application with separate passenger and captain (driver) flows using React.js, Node.js, Express.js, MongoDB, Socket.IO, and Leaflet.",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "Leaflet"],
      highlights: [
        "Developed a full-stack ride-booking web application with separate passenger and captain (driver) flows using React, Node.js, Express.js, and MongoDB.",
        "Implemented JWT-based user and captain authentication, pickup/drop location search with autocomplete, interactive maps (Leaflet), and distance-based fare calculation.",
        "Integrated Socket.IO for real-time ride dispatch and status tracking, notifying nearby captains of new ride requests and updating passengers on ride acceptance, start, and completion.",
        "Deployed the frontend on Vercel and backend/database services using Render and MongoDB Atlas.",
      ],
      deploymentNotes: "Deployed with Vercel, Render, and MongoDB Atlas.",
      githubUrl: "https://github.com/vasakb/uber-clone-",
      liveUrl: "https://myuber-clone-frontend-seven.vercel.app/",
      demoVideo: "videos/uber-demo.mp4",
    },
    {
      id: "ecommerce-website",
      number: "03",
      category: "server-rendered",
      categoryLabel: "Full-Stack • Server-Side Rendered",
      title: "Scatch — Handbag E-Commerce Website",
      tagline:
        "Full-stack, server-rendered e-commerce web application for handbags with JWT auth, search/sorting, and dynamic cart pricing.",
      description:
        "Built a full-stack, server-rendered e-commerce web application for handbags using Node.js, Express.js, EJS, MongoDB, and Multer.",
      stack: ["Node.js", "Express.js", "EJS", "MongoDB", "Multer", "HTML", "CSS"],
      highlights: [
        "Built a full-stack, server-rendered e-commerce web application for handbags using Node.js, Express.js, EJS, and MongoDB.",
        "Implemented JWT authentication (bcrypt password hashing) and protected shopping routes with custom middleware.",
        "Added product search, price-based sorting, discounted item filtering, multi-image product detail pages, and an admin panel with Multer file uploads for creating products.",
        "Developed shopping cart functionality supporting add-to-cart, quantity updates, and dynamic calculation of item discounts, platform fees, and total payable amount.",
      ],
      deploymentNotes: "Full-stack server-rendered app with video demo & source code on GitHub.",
      githubUrl: "https://github.com/vasakb/e-commerce-scatch",
      demoVideo: "videos/ecommerce-demo.mp4",
    },
    {
      id: "lost-and-found",
      number: "04",
      category: "server-rendered",
      categoryLabel: "Full-Stack • Server-Side Rendered",
      title: "Lost & Found Website",
      tagline:
        "Full-stack Lost & Found web platform with multi-image uploads, notification inbox, and item resolution tracking.",
      description:
        "Built a full-stack Lost & Found web platform using Node.js, Express.js, EJS, MongoDB, and Multer to help users report and recover lost or found items.",
      stack: ["Node.js", "Express.js", "EJS", "MongoDB", "Multer", "HTML", "CSS"],
      highlights: [
        "Built a full-stack Lost & Found web platform using Node.js, Express.js, EJS, and MongoDB to help users report and recover lost or found items.",
        "Implemented JWT-based authentication, categorized Lost and Found item feeds, and multi-image item posting with Multer uploads.",
        "Built an in-app contact and notification workflow allowing users to send messages with their contact details to item owners or finders and track notifications in an inbox.",
        "Added item resolution tracking so owners/finders can mark posts as resolved once an item is recovered.",
      ],
      deploymentNotes: "Full-stack server-rendered platform with video demo & source code on GitHub.",
      githubUrl: "https://github.com/vasakb/Lost-and-Found",
      demoVideo: "videos/lost-and-found-demo.mp4",
    },
  ],

  skills: [
    {
      title: "Languages & Frontend",
      subtitle: "Core programming & interface development",
      items: ["C++", "JavaScript", "TypeScript", "Python", "React.js", "React Native", "HTML5", "CSS3", "EJS"],
    },
    {
      title: "Backend & Databases",
      subtitle: "Server logic, real-time APIs & persistence",
      items: ["Node.js", "Express.js", "MongoDB", "Mongoose", "Socket.IO", "Multer"],
    },
    {
      title: "AI / ML & Mobile",
      subtitle: "Computer vision, LLMs & cross-platform apps",
      items: ["MediaPipe", "Gemini AI", "Expo", "Real-Time Pose Tracking"],
    },
    {
      title: "CS & Developer Workflow",
      subtitle: "Problem solving, auth & open-source collaboration",
      items: [
        "Data Structures & Algorithms",
        "JWT Authentication",
        "CRUD & REST APIs",
        "Git & GitHub",
        "Open-Source Code Reviews",
      ],
    },
  ],

  education: {
    degree: "Bachelor of Engineering (B.E.) – Artificial Intelligence and Machine Learning",
    institution: "Rathinam Institute of Technology",
    location: "Bengaluru, Karnataka",
    period: "2025 – 2029",
    gpa: "8.4 / 10",
    details: "CGPA: 8.4/10 (First Year)",
    focusPoints: [
      "Pursuing undergraduate engineering studies in Artificial Intelligence and Machine Learning.",
      "Contributed 8 merged pull requests across Layer5, Meshery ecosystem docs, and open-source web projects.",
      "Built FitByte – FitPilot for Smart India Hackathon 2026 alongside deployed full-stack MERN/EJS apps.",
      "Solved 96+ DSA problems on LeetCode and earned the 50+ Days Badge using C++.",
    ],
  },
};
