import type { StaticImageData } from "next/image";

import vegeta from "@/assets/projects/vegeta.webp";
import copaDelMundo from "@/assets/projects/copadelmundo.webp";
import esperoo from "@/assets/projects/esperoo.webp";
import pointeuse from "@/assets/projects/pointeuse.webp";
import kafu from "@/assets/projects/kafu.webp";
import auditTab from "@/assets/projects/audittab.webp";
import actifPlanner from "@/assets/projects/actifplanner.webp";

export type ProjectKind = "app" | "game" | "library";

export interface Project {
  slug: string;
  name: string;
  kind: ProjectKind;
  from: string; // "MM/YYYY"
  to: string; // "MM/YYYY" or "Present"
  company: string;
  technologies: string[];
  image?: StaticImageData;
  description: string;
  links: {
    appStore?: string;
    googlePlay?: string;
    npm?: string;
    github?: string;
  };
}

// Newest first. Add a project by adding an object here.
export const PROJECTS: Project[] = [
  {
    slug: "vegeta",
    name: "Vegeta",
    kind: "game",
    from: "02/2025",
    to: "Present",
    company: "Personal",
    technologies: ["React Native", "Expo", "Skia", "Reanimated", "Gesture Handler"],
    image: vegeta,
    description:
      "A fast-paced mobile game: tap to keep an astronaut afloat while dodging obstacles in the extreme conditions of Neptune. Built for quick reflexes and high-score chasers.",
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.elbahri.neptune",
    },
  },
  {
    slug: "copa-del-mundo",
    name: "Copa Del Mundo",
    kind: "app",
    from: "12/2024",
    to: "Present",
    company: "Personal",
    technologies: ["React Native", "TypeScript", "Reanimated", "Gesture Handler"],
    image: copaDelMundo,
    description:
      "A mobile app for football fans that keeps them connected to the world of football in real time.",
    links: {
      googlePlay:
        "https://play.google.com/store/apps/details?id=com.elbahri.copaDelMundo.premium",
    },
  },
  {
    slug: "react-native-swipeable-container",
    name: "react-native-swipeable-container",
    kind: "library",
    from: "04/2024",
    to: "Present",
    company: "Open source",
    technologies: ["React Native", "TypeScript", "Reanimated", "Gesture Handler"],
    description:
      "An open-source library that makes it easy to add swipeable components to React Native apps on Android and iOS, with smooth, responsive swipe gestures.",
    links: {
      npm: "https://www.npmjs.com/package/react-native-swipeable-container",
      github: "https://github.com/houssemELbahri/react-native-swipeable-container",
    },
  },
  {
    slug: "bee-bus",
    name: "Bee Bus",
    kind: "app",
    from: "02/2024",
    to: "Present",
    company: "Freelance",
    technologies: ["React Native", "TypeScript", "Redux Toolkit", "Mapbox"],
    description:
      "An app for drivers to take on missions and follow predefined routes on an interactive map, with real-time tracking powered by Mapbox.",
    links: {},
  },
  {
    slug: "esperoo",
    name: "Esperoo",
    kind: "app",
    from: "10/2022",
    to: "Present",
    company: "FullStack Ltd",
    technologies: ["React Native", "TypeScript", "MobX"],
    image: esperoo,
    description:
      "A complete solution for scheduling, timekeeping and team management, alongside its companion app Esperoo Pointeuse.",
    links: {
      appStore: "https://apps.apple.com/app/id1542651708",
      googlePlay: "https://play.google.com/store/apps/details?id=io.aurax.esperoo",
    },
  },
  {
    slug: "esperoo-pointeuse",
    name: "Esperoo Pointeuse",
    kind: "app",
    from: "10/2022",
    to: "Present",
    company: "Esperoo",
    technologies: ["React Native", "TypeScript", "MobX"],
    image: pointeuse,
    description:
      "The time-clock companion app to Esperoo, used by teams to record clock-ins and clock-outs.",
    links: {
      appStore: "https://apps.apple.com/id/app/esperoo-pointeuse/id1533557525",
      googlePlay: "https://play.google.com/store/apps/details?id=fr.esperoo.pointeuse",
    },
  },
  {
    slug: "kafu-games",
    name: "Kafu Games",
    kind: "app",
    from: "07/2022",
    to: "09/2022",
    company: "Esperoo",
    technologies: ["React Native", "TypeScript", "MobX"],
    image: kafu,
    description:
      "An elite gaming app that organizes esports tournaments for the most renowned game titles.",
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
    technologies: ["React Native", "TypeScript", "MobX"],
    image: auditTab,
    description:
      "Runs technical quality and safety audits, manages defect rework requests, and tracks non-conformance costs and action plans on web and mobile.",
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
    technologies: ["React Native", "TypeScript", "MobX"],
    image: actifPlanner,
    description:
      "Simplified task scheduling with real-time monitoring for proactive management of delays.",
    links: {
      appStore: "https://apps.apple.com/tn/app/actifplanner/id1301312856",
      googlePlay: "https://play.google.com/store/apps/details?id=com.actifplanner",
    },
  },
];
