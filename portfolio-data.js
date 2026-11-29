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
      categoryLabel: "Full-Stack • React & MERN",
      title: "Uber Clone",
      tagline:
        "Full-stack ride-booking application with user authentication, location autocomplete, and distance-based fare calculation.",
      description:
        "Developed a full-stack ride-booking application pairing a React-based frontend with a Node.js, Express.js, and MongoDB backend.",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
      highlights: [
        "Developed a full-stack ride-booking application with a React-based frontend and Node.js/Express.js backend.",
        "Implemented user authentication and integrated frontend functionality with backend services.",
        "Integrated location search and autocomplete functionality for pickup and drop locations.",
        "Implemented distance-based fare calculation and ride creation functionality.",
        "Worked on deployment using Vercel, Render, and MongoDB Atlas.",
      ],
      deploymentNotes: "Deployed with Vercel, Render, and MongoDB Atlas.",
      githubUrl: "https://github.com/vasakb/uber-clone-",
      liveUrl: "https://uber-clone-frontend-7tumnfipw-aksharaguru123-3517s-projects.vercel.app/",
    },
    {
      id: "ecommerce-website",
      number: "02",
      category: "server-rendered",
      categoryLabel: "Full-Stack • Server-Side Rendered",
      title: "E-commerce Website",
      tagline:
        "Dynamic e-commerce web application built with server-side rendering in EJS, Node.js, and Express.js.",
      description:
        "Developed a dynamic e-commerce web application integrating server-rendered EJS views with Node.js and Express.js backend services.",
      stack: ["Node.js", "Express.js", "EJS", "HTML", "CSS"],
      highlights: [
        "Developed a dynamic e-commerce web application using server-side rendering with EJS.",
        "Built frontend interfaces using HTML and CSS.",
        "Implemented backend functionality and application routing using Node.js and Express.js.",
        "Integrated frontend pages with backend services.",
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
        "Web-based Lost & Found application using dynamic EJS templates and Express.js routing.",
      description:
        "Developed a web-based Lost & Found application powered by Node.js, Express.js, and dynamic server-rendered EJS pages.",
      stack: ["Node.js", "Express.js", "EJS", "HTML", "CSS"],
      highlights: [
        "Developed a web-based Lost & Found application using EJS and Express.js.",
        "Created dynamic server-rendered pages using EJS templates.",
        "Built frontend interfaces using HTML and CSS.",
        "Implemented backend routing and application functionality using Node.js and Express.js.",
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
      subtitle: "Server logic, routing & persistence",
      items: ["Node.js", "Express.js", "EJS", "MongoDB", "Mongoose"],
    },
    {
      title: "Core CS Concepts",
      subtitle: "Architecture & problem solving",
      items: [
        "Data Structures and Algorithms",
        "CRUD Operations",
        "Authentication",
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
