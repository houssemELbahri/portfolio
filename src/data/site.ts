export const SITE = {
  name: "Houssem Bahri",
  firstName: "Houssem",
  handle: "@ElBahri",
  role: "Software engineer",
  location: "Tunisia",
  email: "elbahri.dev@gmail.com", // "Get in touch" and "Let's talk" open an email to this address
  description:
    "Houssem Bahri (@ElBahri) — software engineer from Tunisia, building iOS and Android apps with React Native.",
  url: "https://houssemelbahri.github.io/portfolio/",
  startYear: 2020, // first year shipping mobile apps
};

export const SOCIALS = [
  { name: "GitHub", handle: "houssemELbahri", href: "https://github.com/houssemELbahri", icon: "github" },
  { name: "LinkedIn", handle: "houssem-bahri", href: "https://linkedin.com/in/houssem-bahri", icon: "linkedin" },
  { name: "X / Twitter", handle: "@el__Bahri", href: "https://twitter.com/el__Bahri", icon: "x" },
] as const;

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];
