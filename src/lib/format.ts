// Safe to import from client components (no Node APIs here).
export function formatDate(date: string) {
  if (!date) return "";
  const d = new Date(`${date}T00:00:00Z`);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
