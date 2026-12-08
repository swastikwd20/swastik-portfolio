// ============================================================
//  SKILLS DATA  -  add / remove skills here
// ============================================================
//
//  Each category has:
//    title : heading of the category card
//    icon  : an icon name from components/iconMap.js
//    color : "neon" (green) or "violet" (purple) - used for the glow
//    skills: list of { name, icon }
//
//  To ADD a skill: add a new { name: "...", icon: "Code2" } line.
//  To use a new icon: add it to components/iconMap.js first.

const skillsData = [
  {
    title: "Frontend",
    icon: "Layout",
    color: "neon",
    skills: [
      { name: "HTML", icon: "FileCode" },
      { name: "CSS", icon: "Palette" },
      { name: "JavaScript", icon: "Braces" },
      { name: "React", icon: "Atom" },
      { name: "Tailwind CSS", icon: "Wind" },
    ],
  },
  {
    title: "Backend",
    icon: "Server",
    color: "violet",
    skills: [
      { name: "Python", icon: "Terminal" },
      { name: "FastAPI", icon: "Zap" },
    ],
  },
  {
    title: "Database",
    icon: "Database",
    color: "neon",
    skills: [
      { name: "SQL", icon: "Database" },
      { name: "MySQL", icon: "Database" },
    ],
  },
  {
    title: "Developer Tools",
    icon: "Wrench",
    color: "violet",
    skills: [
      { name: "REST APIs", icon: "Plug" },
      { name: "Git", icon: "GitBranch" },
      { name: "GitHub", icon: "Github" },
    ],
  },
];

export default skillsData;
