// ============================================================
//  PERSONAL DATA  -  edit this file to change text across the site
// ============================================================

const personalData = {
  // ---- Basic info (Navbar, Hero, Footer) ----
  name: "Swastik Meena",
  firstName: "Swastik",
  logo: "SWASTIK.DEV",
  role: "Python Full Stack Developer",
  location: "Indore, Madhya Pradesh, India",

  // ---- Hero section ----
  heroGreeting: "Hi, I'm",
  // These roles type out one after another in the hero. Add or remove freely.
  typingRoles: [
    "Python Full Stack Developer",
    "React Developer",
    "FastAPI Developer",
    "Problem Solver",
  ],
  heroIntro:
    "I build fast, clean and scalable web applications - from pixel-perfect React interfaces to robust Python APIs and well-designed databases.",

  // Quick stats shown on the hero visual card. Edit numbers when they change.
  stats: [
    { label: "Projects", value: "3+" },
    { label: "Technologies", value: "12+" },
    { label: "Learning", value: "Daily" },
  ],

  // ---- Navbar links (id must match the section id in each component) ----
  navLinks: [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
    { label: "Contact", id: "contact" },
  ],

  // ---- About section ----
  about: {
    title: "About Me",
    subtitle: "A developer who loves turning ideas into working products.",
    paragraphs: [
      "I'm Swastik Meena, a Python Full Stack Developer from Indore, Madhya Pradesh. I enjoy building complete web applications - designing the interface, writing the API, and modelling the database that powers it all.",
      "My journey began with HTML, CSS and JavaScript, then grew into React on the frontend and Python with FastAPI on the backend. Every project I build teaches me something new about writing cleaner, more maintainable code.",
    ],
    interestsTitle: "What I love building",
    interests: [
      "Responsive, modern user interfaces with React & Tailwind CSS",
      "Fast REST APIs with Python and FastAPI",
      "Data-driven apps backed by SQL and MySQL",
      "CRUD systems, dashboards and e-commerce platforms",
    ],
    // Profile card (left/right side of the About section)
    profileCard: {
      // Put your photo in src/assets (e.g. profile.jpg), import it in About.jsx
      // and set it there. Until then, initials are shown.
      initials: "SM",
      headline: "Python Full Stack Developer",
      status: "Open to opportunities", // shown with a green pulsing dot
      education: [
        {
          degree: "MCA (Pursuing)",
          institute: "Shri Vaishnav Institute of Technology & Science, Indore",
        },
        {
          degree: "BCA (Completed)",
          institute: "DAVV, Indore",
        },
      ],
    },
  },

  // ---- Contact section ----
  contact: {
    title: "Let's Work Together",
    subtitle:
      "Have a project, an internship or a job opportunity? Send me a message and I'll get back to you.",
  },

  // ---- Footer ----
  footerNote: "Designed & built with React, Tailwind CSS and Framer Motion.",
};

export default personalData;
