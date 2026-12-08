// ============================================================
//  PROJECTS DATA  -  add / edit your projects here
// ============================================================
//
//  Each project has:
//    title       : project name
//    description : 1-2 short sentences
//    tech        : list of technologies used
//    icon        : icon name from components/iconMap.js (used in the preview)
//    color       : "neon" or "violet" (gradient of the preview)
//    image       : OPTIONAL. A screenshot URL or imported file. If empty,
//                  a stylish gradient preview with the icon is shown.
//    github      : your repo link  ("" = button shows as "Coming soon")
//    demo        : your live link  ("" = button shows as "Coming soon")
//
//  Tip: to use a local screenshot, put it in src/assets, then at the top
//  of this file:   import myshop from "../assets/myshop.png";
//  and write       image: myshop,

const projectsData = [
  {
    title: "MyShop - E-Commerce Website",
    description:
      "A full-featured online store with product listings, cart and a clean checkout flow, built with a React frontend and a Python backend.",
    tech: ["React", "Tailwind CSS", "Python", "FastAPI", "MySQL"],
    icon: "ShoppingCart",
    color: "neon",
    image: "",
    github: "", // TODO: paste your GitHub repo link, e.g. "https://github.com/your-username/myshop"
    demo: "", // TODO: paste your live demo link
  },
  {
    title: "Expense Tracker",
    description:
      "Track income and expenses, categorise spending and see where your money goes with a simple, easy-to-read interface.",
    tech: ["React", "JavaScript", "Tailwind CSS", "REST API"],
    icon: "Wallet",
    color: "violet",
    image: "",
    github: "", // TODO: paste your GitHub repo link
    demo: "", // TODO: paste your live demo link
  },
  {
    title: "Student Management CRUD System",
    description:
      "A CRUD application to add, view, update and delete student records, backed by a relational database and a REST API.",
    tech: ["Python", "FastAPI", "MySQL", "SQL", "REST API"],
    icon: "Users",
    color: "neon",
    image: "",
    github: "", // TODO: paste your GitHub repo link
    demo: "", // TODO: paste your live demo link
  },
];

export default projectsData;
