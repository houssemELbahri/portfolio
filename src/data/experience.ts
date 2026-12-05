// Shown as a timeline on the About page. Newest first.
// `projects` are slugs from src/data/projects.ts (their icons appear on the card).
export const EXPERIENCE = [
  {
    company: "Independent",
    role: "Freelance & own products", // TODO: adjust
    from: "2024",
    to: "Now",
    summary:
      "Open-source React Native libraries and my own apps and games, from the first idea to the store release.",
    projects: ["react-native-device-health", "felora", "dineroo", "react-native-swipeable-container"],
  },
  {
    company: "Esperoo",
    role: "Software engineer", // TODO: your exact job title
    from: "2022",
    to: "Now",
    summary:
      "Building Esperoo's scheduling, timekeeping and team-management apps for iOS and Android, used by teams every day.",
    projects: ["esperoo", "esperoo-pointeuse"],
  },
  {
    company: "FullStack Ltd",
    role: "Software engineer", // TODO: your exact job title
    from: "2020",
    to: "2022",
    summary:
      "Shipped business and consumer apps for iOS and Android: task planning, quality audits and an esports tournament platform.",
    projects: ["actif-planner", "audittab", "kafu-games"],
  },
];

// "What I can help with" cards on the About page.
export const SERVICES = [
  {
    icon: "phone",
    title: "Mobile apps for iOS & Android",
    text: "One codebase, native feel on both platforms, with smooth animations and gestures.",
  },
  {
    icon: "rocket",
    title: "From MVP to the stores",
    text: "Turn an idea into a first version, then handle App Store and Google Play releases.",
  },
  {
    icon: "chip",
    title: "Native modules & performance",
    text: "Bridge native iOS and Android features into React Native and make slow screens fast.",
  },
  {
    icon: "wrench",
    title: "Upgrade an existing app",
    text: "Upgrade React Native versions, fix crashes and clean up a codebase that grew too fast.",
  },
] as const;
