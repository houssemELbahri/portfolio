export const SITE = {
  name: "Houssem Bahri",
  handle: "@ElBahri",
  role: "Front-end & mobile developer",
  location: "Nabeul, Tunisia",
  // Badge above the hero title. Set to "" to hide it.
  availability: "Open to freelance projects",
  email: "", // optional: add your email to show a mailto link in the contact section
  formspreeKey: "xoqgqqvq",
  description:
    "Houssem Bahri (@ElBahri) — front-end and mobile developer from Nabeul, Tunisia, building iOS and Android apps with React Native.",
  url: "https://houssemelbahri.github.io/portfolio/",
};

export const SOCIALS = [
  { name: "GitHub", href: "https://github.com/houssemELbahri", icon: "github" },
  { name: "LinkedIn", href: "https://linkedin.com/in/houssem-bahri", icon: "linkedin" },
  { name: "X / Twitter", href: "https://twitter.com/el__Bahri", icon: "x" },
] as const;

export type SocialIcon = (typeof SOCIALS)[number]["icon"];
