// Hero section: greeting, typing roles, buttons, social icons and a
// developer-style code card on the right.
// All text comes from personalData.js, socialLinks.js and skillsData.js
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Mail, MapPin } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons.jsx";
import personalData from "../data/personalData.js";
import socialLinks from "../data/socialLinks.js";
import skillsData from "../data/skillsData.js";

// Types and deletes each role from personalData.typingRoles in a loop
function useTyping(words, speed = 70, pause = 1600) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let timeout;

    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      timeout = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      }, 0);
    } else {
      timeout = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? speed / 2 : speed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// The social icons: icon is shown as a link if set in socialLinks.js
const socials = [
  { name: "GitHub", icon: Github, href: socialLinks.github },
  { name: "LinkedIn", icon: Linkedin, href: socialLinks.linkedin },
  { name: "Email", icon: Mail, href: socialLinks.email ? `mailto:${socialLinks.email}` : "" },
];

export default function Hero() {
  const typed = useTyping(personalData.typingRoles);
  const skillNames = skillsData.flatMap((c) => c.skills.map((s) => s.name));

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
      <div className="grid-bg absolute inset-0 -z-10" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        {/* ---------- Left: text ---------- */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-gray-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
            </span>
            <MapPin size={12} className="text-neon" />
            {personalData.location}
          </motion.div>

          <motion.h1
            variants={item}
            className="text-4xl leading-tight font-bold text-white sm:text-5xl md:text-6xl xl:text-7xl"
          >
            {personalData.heroGreeting}{" "}
            <span className="gradient-text">{personalData.name}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 h-9 font-mono text-lg text-neon sm:text-2xl"
            aria-label={personalData.role}
          >
            <span className="cursor">{typed}</span>
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg">
            {personalData.heroIntro}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-xl bg-neon px-6 py-3 font-semibold text-black shadow-[0_0_30px_-6px_rgba(57,255,136,0.6)]"
            >
              View My Work
              <ArrowDown size={18} />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white"
            >
              Contact Me
            </motion.a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-3">
            {socials.map(({ name, icon: Icon, href }) =>
              href ? (
                <motion.a
                  key={name}
                  href={href}
                  target={name === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={name}
                  whileHover={{ y: -4 }}
                  className="glass rounded-xl p-3 text-gray-300 hover:text-neon"
                >
                  <Icon size={20} />
                </motion.a>
              ) : (
                <span
                  key={name}
                  title={`Add your ${name} link in src/data/socialLinks.js`}
                  aria-label={`${name} (not added yet)`}
                  className="cursor-not-allowed rounded-xl border border-dashed border-white/10 p-3 text-gray-600"
                >
                  <Icon size={20} />
                </span>
              )
            )}
          </motion.div>
        </motion.div>

        {/* ---------- Right: developer code card ---------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-lg"
        >
          {/* glow behind the card */}
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-neon/20 via-transparent to-violet/30 blur-2xl" />

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass overflow-hidden rounded-2xl"
          >
            {/* window bar */}
            <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.02] px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <span className="h-3 w-3 rounded-full bg-neon/80" />
              <span className="ml-3 font-mono text-xs text-gray-500">developer.py</span>
            </div>

            <pre className="overflow-x-auto p-5 font-mono text-[12px] leading-6 sm:text-sm">
              <code>
                <span className="text-violet">class</span>{" "}
                <span className="text-yellow-300">Developer</span>:{"\n"}
                {"    "}name = <span className="text-neon">"{personalData.name}"</span>
                {"\n"}
                {"    "}role = <span className="text-neon">"{personalData.role}"</span>
                {"\n"}
                {"    "}location = <span className="text-neon">"{personalData.location.split(",")[0]}"</span>
                {"\n\n"}
                {"    "}skills = [{"\n"}
                {skillNames.slice(0, 6).map((s) => (
                  <span key={s}>
                    {"        "}
                    <span className="text-neon">"{s}"</span>,{"\n"}
                  </span>
                ))}
                {"    "}]{"\n\n"}
                {"    "}
                <span className="text-violet">def</span>{" "}
                <span className="text-sky-300">build</span>(self):{"\n"}
                {"        "}
                <span className="text-violet">return</span>{" "}
                <span className="text-neon">"amazing web apps"</span>
              </code>
            </pre>
          </motion.div>

          {/* floating stat chips */}
          {personalData.stats.map((s, i) => (
            <motion.div
              key={s.label}
              animate={{ y: [0, i % 2 ? 8 : -8, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
              className={`glass absolute rounded-xl px-4 py-2 text-center ${
                i === 0
                  ? "-top-5 -right-2 sm:-right-6"
                  : i === 1
                  ? "-bottom-5 -left-2 sm:-left-6"
                  : "-right-2 -bottom-8 sm:-right-4"
              }`}
            >
              <div className="gradient-text text-lg font-bold">{s.value}</div>
              <div className="font-mono text-[10px] tracking-wider text-gray-400 uppercase">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
