// Skills section: one animated card per category, with a grid of skills.
// Content comes from src/data/skillsData.js
import { motion } from "framer-motion";
import skillsData from "../data/skillsData.js";
import { getIcon } from "./iconMap.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const colors = {
  neon: { text: "text-neon", bg: "bg-neon/10", border: "hover:border-neon/50" },
  violet: { text: "text-violet", bg: "bg-violet/10", border: "hover:border-violet/50" },
};

export default function Skills() {
  return (
    <section id="skills" className="bg-bg2/60 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="skills"
          title="Tech Stack"
          subtitle="The technologies and tools I use to build full stack applications."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillsData.map((category, ci) => {
            const c = colors[category.color] || colors.neon;
            const CategoryIcon = getIcon(category.icon);

            return (
              <Reveal key={category.title} delay={ci * 0.08}>
                <div className="glass h-full rounded-2xl p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <div className={`rounded-xl p-2.5 ${c.bg} ${c.text}`}>
                      <CategoryIcon size={22} />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {category.skills.map((skill, si) => {
                      const SkillIcon = getIcon(skill.icon);
                      return (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, scale: 0.85 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: si * 0.06, duration: 0.4 }}
                          whileHover={{ y: -5, scale: 1.04 }}
                          className={`flex flex-col items-center gap-2 rounded-xl border border-white/5 bg-white/[0.03] px-3 py-4 text-center transition-colors ${c.border}`}
                        >
                          <SkillIcon size={24} className={c.text} />
                          <span className="text-sm font-medium text-gray-200">{skill.name}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
