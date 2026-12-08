// Experience / Journey section: a vertical animated timeline.
// Content comes from src/data/experienceData.js
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Rocket } from "lucide-react";
import experienceData from "../data/experienceData.js";
import SectionHeading from "./SectionHeading.jsx";

const typeIcons = {
  education: GraduationCap,
  learning: BookOpen,
  milestone: Rocket,
};

export default function Experience() {
  return (
    <section id="experience" className="bg-bg2/60 py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="journey"
          title="Education & Journey"
          subtitle="My learning path and the milestones along the way."
        />

        <div className="relative">
          {/* vertical line */}
          <div className="absolute top-0 bottom-0 left-5 w-px bg-gradient-to-b from-neon via-violet to-transparent md:left-1/2" />

          {experienceData.map((item, i) => {
            const Icon = typeIcons[item.type] || Rocket;
            const left = i % 2 === 0; // alternate sides on desktop

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: left ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`relative mb-10 pl-14 md:w-1/2 md:pl-0 ${
                  left ? "md:pr-12" : "md:ml-auto md:pl-12"
                }`}
              >
                {/* dot on the line */}
                <div
                  className={`absolute top-5 left-0 flex h-10 w-10 items-center justify-center rounded-full border border-neon/40 bg-bg text-neon shadow-[0_0_20px_-4px_rgba(57,255,136,0.6)] md:left-auto ${
                    left ? "md:-right-5" : "md:-left-5"
                  }`}
                >
                  <Icon size={18} />
                </div>

                <motion.div whileHover={{ y: -4 }} className="glass rounded-2xl p-6">
                  <span className="font-mono text-xs tracking-widest text-violet uppercase">
                    {item.period}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
                  {item.organisation && (
                    <p className="mt-1 text-sm text-neon">{item.organisation}</p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-gray-400">{item.description}</p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
