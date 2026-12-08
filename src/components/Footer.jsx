// Footer: logo, quick links, social icons and copyright.
// Content comes from personalData.js and socialLinks.js
import { Mail } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons.jsx";
import personalData from "../data/personalData.js";
import socialLinks from "../data/socialLinks.js";

const socials = [
  { name: "GitHub", icon: Github, href: socialLinks.github },
  { name: "LinkedIn", icon: Linkedin, href: socialLinks.linkedin },
  { name: "Email", icon: Mail, href: socialLinks.email && `mailto:${socialLinks.email}` },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-bg2/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center sm:px-8 md:flex-row md:justify-between md:text-left">
        <div>
          <a href="#home" className="font-mono text-lg font-bold text-white">
            {personalData.logo.split(".")[0]}
            <span className="text-neon">.{personalData.logo.split(".")[1]}</span>
          </a>
          <p className="mt-2 text-sm text-gray-500">{personalData.footerNote}</p>
        </div>

        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-gray-400">
          {personalData.navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="transition-colors hover:text-neon">{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="flex gap-3">
          {socials.map(({ name, icon: Icon, href }) =>
            href ? (
              <a
                key={name}
                href={href}
                target={name === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={name}
                className="glass rounded-lg p-2.5 text-gray-400 hover:text-neon"
              >
                <Icon size={18} />
              </a>
            ) : (
              <span key={name} aria-label={`${name} (not added yet)`} className="cursor-not-allowed rounded-lg border border-dashed border-white/10 p-2.5 text-gray-700">
                <Icon size={18} />
              </span>
            )
          )}
        </div>
      </div>

      <p className="mt-8 text-center font-mono text-xs text-gray-600">
        © {new Date().getFullYear()} {personalData.name}. All rights reserved.
      </p>
    </footer>
  );
}
