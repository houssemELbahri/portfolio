export type TechIcon =
  | "react"
  | "javascript"
  | "typescript"
  | "redux"
  | "mobx"
  | "git"
  | "androidstudio"
  | "xcode"
  | "firebase"
  | "sqlite"
  | "expo";

export interface Tech {
  name: string;
  icon: TechIcon;
  color: string; // brand colour used on hover
}

export const TECH_GROUPS: { title: string; items: Tech[] }[] = [
  {
    title: "Languages & frameworks",
    items: [
      { name: "React Native", icon: "react", color: "#61dafb" },
      { name: "React", icon: "react", color: "#61dafb" },
      { name: "TypeScript", icon: "typescript", color: "#3178c6" },
      { name: "JavaScript", icon: "javascript", color: "#f7df1e" },
      { name: "Expo", icon: "expo", color: "#a3a3ff" },
    ],
  },
  {
    title: "State & data",
    items: [
      { name: "Redux", icon: "redux", color: "#764abc" },
      { name: "MobX", icon: "mobx", color: "#ff9955" },
      { name: "Firebase", icon: "firebase", color: "#ffca28" },
      { name: "SQLite", icon: "sqlite", color: "#4fa8d8" },
    ],
  },
  {
    title: "Tooling",
    items: [
      { name: "Xcode", icon: "xcode", color: "#1575f9" },
      { name: "Android Studio", icon: "androidstudio", color: "#3ddc84" },
      { name: "Git", icon: "git", color: "#f05032" },
    ],
  },
];

export const ACTIVITIES = [
  { name: "Football", icon: "football" },
  { name: "Video games", icon: "games" },
  { name: "Swimming", icon: "swimming" },
  { name: "Building with React", icon: "code" },
] as const;
