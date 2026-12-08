// About section: intro text, interests list and a profile card.
// Content comes from personalData.about in src/data/personalData.js
import { motion } from "framer-motion";
import { CheckCircle2, GraduationCap, MapPin } from "lucide-react";
import personalData from "../data/personalData.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function About() {
  const { about } = personalData;
  const card = about.profileCard;

  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="about" title={about.title} subtitle={about.subtitle} />

        <div className="grid items-center gap-12 lg:grid-cols-5">
          {/* Profile card */}
          <Reveal className="lg:col-span-2">
            <motion.div whileHover={{ y: -6 }} className="glass relative rounded-3xl p-7">
              <div className="absolute -top-px right-8 left-8 h-px bg-gradient-to-r from-transparent via-neon to-transparent" />

              <div className="flex items-center gap-5">
                {/* Replace this block with <img src={...} /> to show your photo */}
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-neon to-violet text-2xl font-bold text-black">
                  {card.initials}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{personalData.name}</h3>
                  <p className="text-sm text-neon">{card.headline}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                    <MapPin size={12} /> {personalData.location}
                  </p>
                </div>
              </div>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-neon/20 bg-neon/5 px-3 py-1 text-xs text-neon">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
                </span>
                {card.status}
              </div>

              <div className="mt-6 space-y-4 border-t border-white/5 pt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs tracking-widest text-gray-400 uppercase">
                  <GraduationCap size={16} className="text-violet" /> Education
                </h4>
                {card.education.map((e) => (
                  <div key={e.degree} className="rounded-xl bg-white/[0.03] p-4">
                    <p className="font-semibold text-white">{e.degree}</p>
                    <p className="mt-0.5 text-sm text-gray-400">{e.institute}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </Reveal>

          {/* Text */}
          <div className="lg:col-span-3">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p className="mb-5 text-base leading-relaxed text-gray-300 sm:text-lg">{p}</p>
              </Reveal>
            ))}

            <Reveal delay={0.2}>
              <h3 className="mt-8 mb-4 text-xl font-semibold text-white">{about.interestsTitle}</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {about.interests.map((interest) => (
                  <motion.li
                    key={interest}
                    whileHover={{ x: 4 }}
                    className="glass flex items-start gap-3 rounded-xl p-4 text-sm text-gray-300"
                  >
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-neon" />
                    {interest}
                  </motion.li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
