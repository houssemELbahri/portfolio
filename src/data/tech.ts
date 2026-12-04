// Shown on the About page as grouped lists (like the iPhone Settings app).
export const TECH_GROUPS: { title: string; items: { name: string; note: string }[] }[] = [
  {
    title: "Languages & frameworks",
    items: [
      { name: "React Native", note: "mobile" },
      { name: "React", note: "web" },
      { name: "TypeScript", note: "daily" },
      { name: "JavaScript", note: "daily" },
      { name: "Expo", note: "mobile" },
    ],
  },
  {
    title: "State & data",
    items: [
      { name: "Redux", note: "state" },
      { name: "MobX", note: "state" },
      { name: "Firebase", note: "backend" },
      { name: "SQLite", note: "on-device" },
    ],
  },
  {
    title: "Tooling",
    items: [
      { name: "Xcode", note: "iOS" },
      { name: "Android Studio", note: "Android" },
      { name: "Git", note: "always" },
    ],
  },
];

export const ACTIVITIES = ["Football", "Video games", "Swimming", "Building with React"];
