import { SERVICES } from "@/data/experience";

const ICONS = {
  phone: <><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="M10.5 18.5h3" /></>,
  rocket: <><path d="M12 15l-3-3c1.2-4.6 4.3-8 9-9-1 4.7-4.4 7.8-9 9" /><path d="M9 12H5l2-4h4M12 15v4l4-2v-4" /><path d="M6.5 17.5 4 20" /></>,
  chip: <><rect x="7" y="7" width="10" height="10" rx="2" /><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" /></>,
  wrench: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a1.8 1.8 0 0 0 2.5 2.5l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.4 2.4-2.4-.5-.5-2.4z" />,
};

export function Services() {
  return (
    <div className="services">
      {SERVICES.map((s) => (
        <div key={s.title} className="card service">
          <span className="service-icon" aria-hidden>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {ICONS[s.icon]}
            </svg>
          </span>
          <h3 className="service-title">{s.title}</h3>
          <p className="service-text">{s.text}</p>
        </div>
      ))}
    </div>
  );
}
