// A button that opens a link in a new tab.
// If the link is empty (""), it renders as a disabled "not added yet" button
// so the site never points to a fake address.
import { motion } from "framer-motion";

const styles = {
  primary:
    "bg-neon text-black font-semibold hover:shadow-[0_0_30px_-4px_rgba(57,255,136,0.7)]",
  outline:
    "border border-white/15 text-white hover:border-neon/60 hover:text-neon",
  ghost: "text-gray-300 hover:text-neon",
};

export default function LinkButton({
  href,
  icon: Icon,
  children,
  variant = "outline",
  fallbackText = "Coming soon",
  className = "",
}) {
  const base = `inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm transition-colors ${styles[variant]} ${className}`;

  if (!href) {
    return (
      <button
        type="button"
        disabled
        title="Add this link in the src/data files"
        className={`inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-dashed border-white/10 px-4 py-2.5 text-sm text-gray-500 ${className}`}
      >
        {Icon && <Icon size={16} />}
        {children} · {fallbackText}
      </button>
    );
  }

  return (
    <motion.a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
      className={base}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
    >
      {Icon && <Icon size={16} />}
      {children}
    </motion.a>
  );
}
