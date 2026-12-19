import type { StaticImageData } from "next/image";

import wingfall from "@/assets/projects/wingfall.webp";
import dineroo from "@/assets/projects/dineroo.webp";
import felora from "@/assets/projects/felora.webp";
import esperoo from "@/assets/projects/esperoo.webp";
import pointeuse from "@/assets/projects/pointeuse.webp";
import kafu from "@/assets/projects/kafu.webp";
import auditTab from "@/assets/projects/audittab.webp";
import actifPlanner from "@/assets/projects/actifplanner.webp";

export type ProjectKind = "app" | "game" | "library";
export type Platform = "iOS" | "Android" | "npm";

export interface Project {
  slug: string; // used in the URL: /work/<slug>
  name: string;
  shortName?: string; // label under the icon on the home-screen phone
  kind: ProjectKind;
  from: string; // "MM/YYYY"
  to: string; // "MM/YYYY" or "Present"
  company: string;
  tagline: string; // one line, shown under the name on the project page
  description: string; // card text
  story?: string[]; // paragraphs for the project page ("About the app")
  highlights?: { title: string; text: string }[];
  technologies: string[];
  platforms: Platform[];
  role?: string;
  category?: string;
  image?: StaticImageData; // app icon
  screenshots?: { src: StaticImageData; caption: string }[];
  tint: string; // card background colour
  featured?: boolean; // shown on the home page
  inDevelopment?: boolean;
  nowBuilding?: boolean; // shown in the "Now building / Just launched" widget on the home phone
  comingSoon?: string; // e.g. "Android coming soon", shown on the project page
  links: {
    appStore?: string;
    googlePlay?: string;
    npm?: string;
    github?: string;
  };
  relatedPost?: string; // slug of a blog article
}

// Newest first. Add a project by adding an object here.
export const PROJECTS: Project[] = [
  {
    slug: "wingfall",
    name: "Wingfall: Retro Sky Shooter",
    shortName: "Wingfall",
    kind: "game",
    from: "10/2026",
    to: "Present",
    company: "Personal",
    tagline: "A retro vertical shoot 'em up for iPhone.",
    description:
      "A retro vertical shoot 'em up: fly a fighter jet through waves of enemies up to the final boss. Built natively in Swift with SpriteKit.",
    story: [
      "Wingfall is a vertical shoot 'em up in the style of old console arcade games. You fly a fighter jet, take on waves of small enemies up to the final boss, then move on to the next level.",
      "I designed and built it natively in Swift with SpriteKit, from the first idea to the App Store release.",
    ],
    technologies: ["Swift", "SpriteKit"],
    platforms: ["iOS"],
    category: "Arcade game",
    role: "Design & development",
    image: wingfall,
    tint: "#DCE6F5",
    nowBuilding: true,
    links: {
      appStore: "https://apps.apple.com/tn/app/wingfall-retro-sky-shooter/id6839746929",
    },
  },
  {
    slug: "react-native-device-health",
    name: "react-native-device-health",
    shortName: "device-health",
    kind: "library",
    from: "11/2026",
    to: "Present",
    company: "Open source",
    tagline: "A React Native native module, built from scratch.",
    description:
      "A native module built from scratch with Turbo Modules: Swift on iOS, Kotlin on Android.",
    story: [
      "A React Native native module built from scratch with the New Architecture (Turbo Modules), with native code in Swift (behind an Objective-C++ bridge) on iOS and Kotlin on Android.",
    ],
    technologies: ["React Native", "Turbo Modules", "TypeScript", "Swift", "Objective-C++", "Kotlin"],
    platforms: ["npm"],
    category: "Open-source library",
    role: "Author & maintainer",
    tint: "#0E0E10",
    featured: true,
    links: {
      npm: "https://www.npmjs.com/package/react-native-device-health",
      github: "https://github.com/houssemELbahri/react-native-device-health",
    },
    relatedPost: "react-native-device-health-turbo-module",
  },
  {
    slug: "felora",
    name: "Felora: Cozy Island Resort",
    shortName: "Felora",
    kind: "game",
    from: "11/2026", // TODO: start date
    to: "Present",
    company: "Personal",
    tagline: "A cozy island resort simulation game.",
    description: "A cozy island resort simulation game for mobile.",
    technologies: ["React Native", "Expo", "React Native Skia", "Supabase", "RevenueCat"],
    platforms: ["iOS", "Android"],
    category: "Simulation game",
    role: "Design & development",
    image: felora,
    tint: "#FDE7D6",
    featured: true,
    links: {
      appStore: "https://apps.apple.com/tn/app/felora-cozy-island-resort/id6837716490",
      googlePlay: "https://play.google.com/store/apps/details?id=com.houssem.felora",
    },
  },
  {
    slug: "dineroo",
    name: "Dineroo",
    kind: "app",
    from: "04/2026",
    to: "Present",
    company: "Personal",
    tagline: "Track your money in any currency, by voice.",
    description:
      "Expense tracking in any currency, with voice input for income, expenses and transfers.",
    story: [
      "Dineroo is a personal expense tracker that works with any currency. Instead of filling in forms, you can add income, expenses and transfers by voice.",
    ],
    highlights: [
      { title: "Voice input", text: "Say it, and Dineroo logs income, expenses and transfers." },
      { title: "Any currency", text: "Not just dinars: track money in whatever currency you use." },
    ],
    technologies: ["React Native", "Expo", "TypeScript", "Supabase"],
    platforms: ["iOS", "Android"],
    category: "Finance",
    role: "Design & development",
    image: dineroo,
    tint: "#E9F0DF",
    links: {
      appStore: "https://apps.apple.com/tn/app/dineroo/id6765946695",
      googlePlay: "https://play.google.com/store/apps/details?id=com.elbahri.dineroo",
    },
  },
  {
    slug: "react-native-swipeable-container",
    name: "react-native-swipeable-container",
    shortName: "swipeable",
    kind: "library",
    from: "04/2024",
    to: "Present",
    company: "Open source",
    tagline: "Swipeable components for React Native.",
    description:
      "Swipeable components for React Native on Android and iOS, with smooth, responsive gestures.",
    story: [
      "An open-source library that makes it easy to add swipeable components to React Native apps on Android and iOS, with smooth, responsive swipe gestures.",
    ],
    technologies: ["React Native", "TypeScript", "Reanimated", "Gesture Handler"],
    platforms: ["npm"],
    category: "Open-source library",
    role: "Author & maintainer",
    tint: "#0E0E10",
    links: {
      npm: "https://www.npmjs.com/package/react-native-swipeable-container",
      github: "https://github.com/houssemELbahri/react-native-swipeable-container",
    },
  },
  {
    slug: "esperoo",
    name: "Esperoo",
    kind: "app",
    from: "10/2022",
    to: "Present",
    company: "Esperoo",
    tagline: "Scheduling, timekeeping and team management.",
    description: "Scheduling, timekeeping and team management in one app.",
    story: [
      "Esperoo, with its companion app Esperoo Pointeuse, offers a complete solution for scheduling, timekeeping and team management.",
    ],
    technologies: ["React Native", "TypeScript", "Redux Toolkit", "Sentry", "Matomo"],
    platforms: ["iOS", "Android"],
    category: "Business",
    image: esperoo,
    tint: "#E5EBFF",
    featured: true,
    links: {
      appStore: "https://apps.apple.com/app/id1542651708",
      googlePlay: "https://play.google.com/store/apps/details?id=io.aurax.esperoo",
    },
  },
  {
    slug: "esperoo-pointeuse",
    name: "Esperoo Pointeuse",
    shortName: "Pointeuse",
    kind: "app",
    from: "10/2022",
    to: "Present",
    company: "Esperoo",
    tagline: "The time clock for Esperoo teams.",
    description: "The time-clock companion app to Esperoo, for recording clock-ins and clock-outs.",
    story: ["The time-clock companion app to Esperoo, used by teams to record clock-ins and clock-outs."],
    technologies: ["React Native", "TypeScript", "Redux Toolkit", "Sentry", "Matomo"],
    platforms: ["iOS", "Android"],
    category: "Business",
    image: pointeuse,
    tint: "#E5EBFF",
    links: {
      appStore: "https://apps.apple.com/id/app/esperoo-pointeuse/id1533557525",
      googlePlay: "https://play.google.com/store/apps/details?id=fr.esperoo.pointeuse",
    },
  },
  {
    slug: "kafu-games",
    name: "Kafu Games",
    shortName: "Kafu",
    kind: "app",
    from: "07/2022",
    to: "09/2022",
    company: "FullStack Ltd",
    tagline: "Esports tournaments in your pocket.",
    description: "An esports app that organizes tournaments for the most renowned game titles.",
    story: ["An elite gaming app that organizes esports tournaments for the most renowned game titles."],
    technologies: ["React Native", "TypeScript", "MobX"],
    platforms: ["iOS", "Android"],
    category: "Games & esports",
    image: kafu,
    tint: "#E6E4DE",
    links: {
      appStore: "https://apps.apple.com/tn/app/kafu-games/id1502370934",
      googlePlay: "https://play.google.com/store/apps/details?id=com.uxbert.kafu",
    },
  },
  {
    slug: "audittab",
    name: "AuditTab",
    kind: "app",
    from: "03/2021",
    to: "09/2022",
    company: "FullStack Ltd",
    tagline: "Quality and safety audits on web and mobile.",
    description:
      "Quality and safety audits, defect rework requests and action plans, on web and mobile.",
    story: [
      "AuditTab runs technical quality and safety audits, manages defect rework requests, and tracks non-conformance costs and action plans on web and mobile.",
    ],
    technologies: ["React Native", "TypeScript", "MobX", "LogRocket", "Crashlytics"],
    platforms: ["iOS", "Android"],
    category: "Business",
    image: auditTab,
    tint: "#E4F4EA",
    links: {
      appStore: "https://apps.apple.com/tn/app/audittab-entreprise/id1517587823",
      googlePlay: "https://play.google.com/store/search?q=audittab&c=apps",
    },
  },
  {
    slug: "actif-planner",
    name: "Actif Planner",
    kind: "app",
    from: "11/2020",
    to: "03/2021",
    company: "FullStack Ltd",
    tagline: "Task scheduling with real-time delay tracking.",
    description: "Simplified task scheduling with real-time monitoring of delays.",
    story: [
      "Actif Planner enables simplified scheduling of tasks and provides real-time monitoring for proactive management of delays.",
    ],
    technologies: ["React Native", "TypeScript", "MobX"],
    platforms: ["iOS", "Android"],
    category: "Productivity",
    image: actifPlanner,
    tint: "#E5F1FB",
    links: {
      appStore: "https://apps.apple.com/tn/app/actifplanner/id1301312856",
      googlePlay: "https://play.google.com/store/apps/details?id=com.actifplanner",
    },
  },
];

export const KIND_LABEL: Record<ProjectKind, string> = {
  app: "App",
  game: "Game",
  library: "Library",
};

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function yearsOf(p: Project) {
  const start = p.from.split("/")[1];
  const end = p.to.toLowerCase() === "present" ? "now" : p.to.split("/")[1];
  return start === end ? start : `${start} — ${end}`;
}

/** Apps whose store links are filled in. */
export function isOnStores(p: Project) {
  return Boolean(p.links.appStore || p.links.googlePlay);
}
