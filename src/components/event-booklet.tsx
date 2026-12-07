import { ArrowRight, FileText, Mail } from "lucide-react";

export const eventEmail = "contact@krantijyotirun.org";

const bookletUrl = "/booklet/krantijyoti-womens-run-2027.pdf";

const dignitaries = [
  { name: "Shri Devendra Fadnavis", role: "Chief Minister of Maharashtra" },
  { name: "Shri Eknath Shinde", role: "Deputy Chief Minister of Maharashtra" },
  { name: "Smt. Sunetra Ajit Pawar", role: "Deputy Chief Minister of Maharashtra" },
];

const sponsorPlans = [
  { name: "Title Sponsor", fee: "₹1,50,00,000" },
  { name: "Co-Sponsor", fee: "₹75,00,000" },
  { name: "Powered Sponsor", fee: "₹50,00,000" },
  { name: "Co-Powered Sponsor", fee: "₹25,00,000" },
  { name: "Supported By", fee: "₹15,00,000" },
];

const promotionalPlatforms = [
  "600+ residential societies",
  "175 cinema screens",
  "Pune Airport displays",
  "PVR & INOX promotions",
  "Citywide hoardings",
  "Event and main stage branding",
  "Expo and on-ground promotions",
  "Social media visibility",
];

export function EventLeadership() {
  return (
    <div className="content-wrap event-leadership">
      <div>
        <h3>Event leadership</h3>
        <dl className="leadership-list">
          <div>
            <dt>Organised by</dt>
            <dd>Bhide Wada Phule Wada Rashtriya Smarak Samiti</dd>
            <dd>Shri Nilesh Girme, Organiser and Samiti Chair</dd>
          </div>
          <div>
            <dt>Guidance and chairmanship</dt>
            <dd>Shri Atul Save, Cabinet Minister, Maharashtra</dd>
          </div>
        </dl>
      </div>
      <div>
        <h3>Dignitaries listed in the booklet</h3>
        <ul className="dignitary-list">
          {dignitaries.map(({ name, role }) => (
            <li key={name}><strong>{name}</strong><span>{role}</span></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Sponsorship() {
  return (
    <section className="sponsorship-section content-section" id="sponsorship" aria-labelledby="sponsorship-heading">
      <div className="content-wrap">
        <div className="sponsorship-intro">
          <div>
            <p className="section-eyebrow">EVENT SPONSORSHIP</p>
            <h2 id="sponsorship-heading">Partner with the run.</h2>
            <p className="section-lead">Connect with an expected 10,000+ women across Pune through citywide promotion and on-site visibility.</p>
            <a className="sponsorship-contact" href={`mailto:${eventEmail}?subject=Krantijyoti%20Women%27s%20Run%202027%20sponsorship`}>
              <Mail size={17} aria-hidden="true" /> Enquire about sponsorship
            </a>
          </div>
          <a className="event-booklet-link" href={bookletUrl} target="_blank" rel="noreferrer">
            <img src="/booklet/cover.webp" width={90} height={127} alt="" loading="lazy" />
            <div>
              <strong>View the event booklet <ArrowRight size={17} aria-hidden="true" /></strong>
              <span><FileText size={15} aria-hidden="true" /> PDF · 5 pages · Opens in a new tab</span>
            </div>
          </a>
        </div>
        <div className="sponsorship-grid">
          <div className="sponsorship-card">
            <h3>Partnership plans</h3>
            <dl className="sponsor-plans">
              {sponsorPlans.map(({ name, fee }) => (
                <div key={name}><dt>{name}</dt><dd>{fee}</dd></div>
              ))}
            </dl>
          </div>
          <div className="sponsorship-card">
            <h3>Promotional platforms</h3>
            <ul className="sponsor-platforms">
              {promotionalPlatforms.map((platform) => <li key={platform}>{platform}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
