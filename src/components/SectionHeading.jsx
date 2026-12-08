// Reusable section title used by About, Skills, Projects, Experience, Contact.
import Reveal from "./Reveal.jsx";

export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center">
      <span className="font-mono text-sm tracking-widest text-neon uppercase">
        {"// "}
        {eyebrow}
      </span>
      <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && <p className="mt-4 text-gray-400">{subtitle}</p>}
      <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-neon to-violet" />
    </Reveal>
  );
}
