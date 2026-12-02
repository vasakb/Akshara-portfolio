/**
 * Centralized portfolio data configuration.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Akshara P",
    role: "Software Developer",
    degreeTag: "B.E. – Artificial Intelligence & Machine Learning (2025 – 2029)",
    location: "Bengaluru, Karnataka",
    availability: "Open to Software Development Internships & Opportunities",
    summary:
      "Aspiring Software Developer pursuing a B.E. in Artificial Intelligence and Machine Learning, with hands-on experience building full-stack web applications using React.js, Node.js, Express.js, EJS, and MongoDB. Experienced in developing frontend interfaces, backend functionality, and integrating application components. Actively strengthening Data Structures and Algorithms skills using C++ (96+ problems solved on LeetCode) while exploring AI/ML fundamentals.",
    email: "aksharaguru123@gmail.com",
    phone: "7010268337",
    linkedin: "https://linkedin.com/in/akshara-p-441674381",
    github: "https://github.com/vasakb",
    leetcode: "https://leetcode.com/u/ZAJaFlp8YM/",
    resumeUrl: "Akshara_P_Resume.pdf",
  },

  highlights: [
    { value: "8.4 / 10", label: "First Year CGPA" },
    { value: "3", label: "Deployed Web Apps" },
    { value: "96", label: "LeetCode Problems Solved" },
    { value: "50+ Days", label: "LeetCode Consistency Badge" },
  ],

  codingProfiles: [
    {
      platform: "LeetCode",
      handle: "ZAJaFlp8YM",
      url: "https://leetcode.com/u/ZAJaFlp8YM/",
      summary: "Consistent Data Structures & Algorithms practice in C++.",
      badges: ["96 Problems Solved", "50+ Days Badge"],
      ctaLabel: "View LeetCode",
    },
    {
      platform: "GitHub",
      handle: "@vasakb",
      url: "https://github.com/vasakb",
      summary: "Source code, full-stack web applications, and ongoing builds.",
      badges: ["Full-Stack Projects", "React • Node.js • EJS"],
      ctaLabel: "View GitHub",
    },
  ],

  projects: [
    {
      id: "uber-clone",
      number: "01",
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
      number: "02",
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
      deploymentNotes: "Live deployment hosted on Render.",
      githubUrl: "https://github.com/vasakb/e-commerce-scatch",
      liveUrl: "https://e-commerce-scatch.onrender.com",
    },
    {
      id: "lost-and-found",
      number: "03",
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
      deploymentNotes: "Live deployment hosted on Render.",
      githubUrl: "https://github.com/vasakb/Lost-and-Found",
      liveUrl: "https://lost-and-found-5py5.onrender.com",
    },
  ],

  skills: [
    {
      title: "Languages & Frontend",
      subtitle: "Core programming & interface development",
      items: ["JavaScript", "C++", "React.js", "HTML5", "CSS3"],
    },
    {
      title: "Backend & Databases",
      subtitle: "Server logic, real-time APIs & persistence",
      items: ["Node.js", "Express.js", "EJS", "MongoDB", "Mongoose", "Socket.IO", "Multer"],
    },
    {
      title: "Core CS Concepts",
      subtitle: "Architecture & problem solving",
      items: [
        "Data Structures and Algorithms",
        "CRUD Operations",
        "JWT Authentication",
        "Full-Stack Development",
      ],
    },
    {
      title: "AI / ML & Developer Tools",
      subtitle: "Emerging focus & workflow",
      items: [
        "AI/ML Fundamentals (Currently Learning)",
        "Exploring Beginner-Level ML Projects",
        "Git",
        "GitHub",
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
      "Building and deploying full-stack web applications with React.js, Node.js, Express.js, EJS, and MongoDB.",
      "Solved 96 DSA problems on LeetCode and earned the 50+ Days Badge using C++.",
    ],
  },
};
