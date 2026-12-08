// Contact section: contact info cards + a contact form.
// There is no backend yet, so the form opens the visitor's email app
// (mailto:) addressed to the email set in src/data/socialLinks.js.
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons.jsx";
import personalData from "../data/personalData.js";
import socialLinks from "../data/socialLinks.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition focus:border-neon/60 focus:shadow-[0_0_20px_-6px_rgba(57,255,136,0.5)]";

// Info cards. Cards with an empty value are shown as "not added yet".
const contactItems = [
  { label: "Email", icon: Mail, value: socialLinks.email, href: socialLinks.email && `mailto:${socialLinks.email}` },
  { label: "GitHub", icon: Github, value: socialLinks.github, href: socialLinks.github },
  { label: "LinkedIn", icon: Linkedin, value: socialLinks.linkedin, href: socialLinks.linkedin },
  { label: "Phone", icon: Phone, value: socialLinks.phone, href: socialLinks.phone && `tel:${socialLinks.phone.replace(/\s/g, "")}` },
  { label: "Location", icon: MapPin, value: personalData.location, href: "" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(""); // "", "sent", "no-email"

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!socialLinks.email) {
      setStatus("no-email");
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${socialLinks.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="contact"
          title={personalData.contact.title}
          subtitle={personalData.contact.subtitle}
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Info cards */}
          <div className="space-y-4 lg:col-span-2">
            {contactItems
              .filter((c) => c.label !== "Phone" || c.value) /* hide phone if not provided */
              .map((c, i) => {
                const Icon = c.icon;
                const inner = (
                  <>
                    <div className="rounded-xl bg-neon/10 p-3 text-neon">
                      <Icon size={20} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-xs tracking-widest text-gray-500 uppercase">{c.label}</p>
                      <p className={`truncate text-sm ${c.value ? "text-white" : "text-gray-600 italic"}`}>
                        {c.value || "Not added yet - edit socialLinks.js"}
                      </p>
                    </div>
                  </>
                );
                return (
                  <Reveal key={c.label} delay={i * 0.06}>
                    {c.href ? (
                      <motion.a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        whileHover={{ x: 6 }}
                        className="glass flex items-center gap-4 rounded-2xl p-4"
                      >
                        {inner}
                      </motion.a>
                    ) : (
                      <div className="glass flex items-center gap-4 rounded-2xl p-4">{inner}</div>
                    )}
                  </Reveal>
                );
              })}
          </div>

          {/* Form */}
          <Reveal className="lg:col-span-3" delay={0.1}>
            <form onSubmit={handleSubmit} className="glass space-y-5 rounded-3xl p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm text-gray-300">Name</label>
                  <input id="name" name="name" required value={form.name} onChange={handleChange} placeholder="Your name" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm text-gray-300">Email</label>
                  <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass} />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm text-gray-300">Message</label>
                <textarea id="message" name="message" required rows={6} value={form.message} onChange={handleChange} placeholder="Tell me about your project or opportunity..." className={`${inputClass} resize-none`} />
              </div>

              <motion.button
                type="submit"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neon px-6 py-3.5 font-semibold text-black shadow-[0_0_30px_-6px_rgba(57,255,136,0.6)] sm:w-auto"
              >
                Send Message <Send size={18} />
              </motion.button>

              {status === "sent" && (
                <p role="status" className="text-sm text-neon">
                  Your email app should open with the message ready to send.
                </p>
              )}
              {status === "no-email" && (
                <p role="status" className="text-sm text-yellow-400">
                  Add your email address in src/data/socialLinks.js to enable this form.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
