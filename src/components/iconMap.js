// ============================================================
//  ICON MAP  -  connects icon NAMES used in the data files to
//  real Lucide icons. To use a new icon in your data files:
//    1. import it below from "lucide-react"
//    2. add it to the iconMap object
//  Browse all icons at https://lucide.dev/icons
// ============================================================
import {
  Atom, Braces, Code2, Database, FileCode, GitBranch, GraduationCap,
  Layout, Mail, MapPin, Palette, Phone, Plug, Rocket, Server,
  ShoppingCart, Terminal, Users, Wallet, Wind, Wrench, Zap, BookOpen,
} from "lucide-react";
import { Github, Linkedin } from "./BrandIcons.jsx";

const iconMap = {
  Github, Linkedin,
  Atom, Braces, Code2, Database, FileCode, GitBranch, GraduationCap,
  Layout, Mail, MapPin, Palette, Phone, Plug, Rocket, Server,
  ShoppingCart, Terminal, Users, Wallet, Wind, Wrench, Zap, BookOpen,
};

// Returns the icon component for a name, or a default code icon.
export const getIcon = (name) => iconMap[name] || Code2;

export default iconMap;
