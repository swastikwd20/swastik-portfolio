// Projects section: one animated card per project.
// Content comes from src/data/projectsData.js
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Github } from "./BrandIcons.jsx";
import projectsData from "../data/projectsData.js";
import { getIcon } from "./iconMap.js";
import LinkButton from "./LinkButton.jsx";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const gradients = {
  neon: "from-neon/30 via-emerald-900/20 to-violet/20",
  violet: "from-violet/30 via-purple-900/20 to-neon/20",
};

function ProjectCard({ project, index }) {
  const Icon = getIcon(project.icon);

  return (
    <Reveal delay={index * 0.1} className="h-full">
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="glass group flex h-full flex-col overflow-hidden rounded-2xl"
      >
        {/* Visual preview: screenshot if provided, otherwise a gradient preview */}
        <div className="relative h-48 overflow-hidden">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${
                gradients[project.color] || gradients.neon
              }`}
            >
              <div className="grid-bg absolute inset-0 opacity-70" />
              <motion.div
                whileHover={{ rotate: 6, scale: 1.1 }}
                className="relative rounded-2xl border border-white/10 bg-black/40 p-5 text-neon backdrop-blur"
              >
                <Icon size={44} strokeWidth={1.5} />
              </motion.div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-bg/70 to-transparent" />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-xl font-bold text-white">{project.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">{project.description}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-violet/30 bg-violet/10 px-3 py-1 font-mono text-xs text-violet"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href={project.github} icon={Github} variant="outline" className="flex-1">
              GitHub
            </LinkButton>
            <LinkButton href={project.demo} icon={ExternalLink} variant="primary" className="flex-1">
              Live Demo
            </LinkButton>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="projects"
          title="Featured Projects"
          subtitle="A selection of applications I have built to practise and showcase my full stack skills."
        />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
