import { Link } from "react-router-dom";
import "./Landing.css";

/*
  Public home page ("/"). Nobody needs to be signed in to see it.
  Flow of the page: question -> before/after -> one repair told in order
  -> the three people -> how it is built -> try it (button + QR code).

  Things you can change without touching the layout are in this block.
*/
const GITHUB_URL = "https://github.com/gaterude/MaintainIt";

// Add demo accounts here and they show in the last section.
// Leave the list empty to hide that line. Example:
// { role: "Tenant", email: "tenant@example.com", password: "demo1234" }
const DEMO_ACCOUNTS = [];

const HOME_BY_ROLE = {
  admin: "/admin/dashboard",
  fundi: "/fundi/dashboard",
  tenant: "/tenant/dashboard",
};

// If someone is already signed in, the top button takes them to their own dashboard.
function readHome() {
  try {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    return token && user?.role ? HOME_BY_ROLE[user.role] || null : null;
  } catch {
    return null;
  }
}

const BEFORE = [
  "A photo of the damage, buried in a long group chat",
  "Nobody can say for sure who agreed to pay",
  "The fundi is chased by phone, and so is the money",
  "Cash changes hands and nothing is written down",
];

const AFTER = [
  "One request with photos, in one place",
  "The decision on who pays is saved, with the reason and the cost",
  "The fundi sees the job and is told when it is theirs",
  "M-Pesa or cash, confirmed and on the record",
];

const STORY = [
  {
    n: "01",
    title: "The tenant reports it",
    text: "A few lines and some photos from their phone. The request goes straight to the property manager.",
    who: "Tenant",
  },
  {
    n: "02",
    title: "The manager decides who pays",
    text: "Tenant or property, with a reason and a repair cost. The decision is saved so it cannot be disputed later.",
    who: "Property manager",
  },
  {
    n: "03",
    title: "A fundi takes the job",
    text: "The manager assigns a fundi, who is notified and can see the photos and the room.",
    who: "Manager and fundi",
  },
  {
    n: "04",
    title: "The work gets done",
    text: "The fundi marks it complete. If it runs late, the dashboard flags it and shows for how long.",
    who: "Fundi",
  },
  {
    n: "05",
    title: "The fundi is paid",
    text: "An M-Pesa prompt, or cash that the fundi confirms they received. Then the tenant can rate the work.",
    who: "Tenant or manager",
  },
];

const PEOPLE = [
  {
    name: "Tenants",
    points: [
      "Report a problem with photos",
      "Follow every status change",
      "Pay your share by M-Pesa or cash",
      "Rate the fundi when the work is done",
    ],
  },
  {
    name: "Property managers",
    points: [
      "Review requests and decide who pays",
      "Assign the right fundi to each job",
      "Manage properties, rooms and how many people each room holds",
      "See the numbers for one property or all of them",
    ],
  },
  {
    name: "Fundis",
    points: [
      "See the jobs assigned to you",
      "Accept a job and propose a visit time",
      "Mark work complete and confirm cash received",
      "Build a rating from real jobs",
    ],
  },
];

const BUILT_WITH = [
  ["Front end", "React and Vite"],
  ["Back end", "Node.js and Express"],
  ["Database", "PostgreSQL on Neon, with versioned migrations"],
  ["Sign in", "JWT, with a separate role for tenant, manager and fundi"],
  ["Payments", "M-Pesa Daraja API (sandbox) and cash with confirmation"],
  ["Messages", "Email through Resend, SMS through Africa's Talking"],
  ["Hosting", "Vercel for the app, Render for the API"],
];

const NEXT = [
  "Suggest the best fundi for each request by category and rating, and let the manager confirm with one click",
  "Send updates by WhatsApp as well as email and SMS",
  "Move M-Pesa from Safaricom's sandbox to live payments",
];

// A simple browser-style frame around a screenshot.
function Shot({ src, alt, width, height, className = "", eager = false }) {
  return (
    <figure className={`lp-shot ${className}`}>
      <div className="lp-shot-bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
      />
    </figure>
  );
}

export default function Landing() {
  const home = readHome();

  return (
    <div className="lp">
      <header className="lp-wrap lp-top">
        <Link to="/" className="lp-logo">
          Maintain It
        </Link>
        <nav className="lp-nav" aria-label="Main">
          <a href="#story">One repair, told in order</a>
          <a href="#people">Who it is for</a>
          <a href="#built">How it is built</a>
          {home ? (
            <Link to={home} className="lp-nav-cta">
              Open your dashboard
            </Link>
          ) : (
            <Link to="/login" className="lp-nav-cta">
              Log in
            </Link>
          )}
        </nav>
      </header>

      <section className="lp-wrap lp-hero">
        <h1>Who pays for the broken tap?</h1>
        <p className="lp-lead">
          Every landlord and tenant has had this argument. Maintain It records
          the answer, pays the fundi, and keeps everyone looking at the same
          facts.
        </p>
        <div className="lp-actions">
          <Link to={home || "/login"} className="lp-btn">
            {home ? "Open your dashboard" : "Try the live demo"}
          </Link>
          <a href="#story" className="lp-link">
            Read one repair from start to finish
          </a>
        </div>
        <p className="lp-small">
          Demo build. Payments run on Safaricom's M-Pesa sandbox, so no real
          money moves.
        </p>

        {/* The three sides of the app, one screenshot each */}
        <div className="lp-collage">
          <Shot
            src="/landing/admin-analytics.png"
            alt="The property manager's page: requests, finance, issues by category and fundi performance"
            width={1830}
            height={959}
            className="lp-collage-main"
            eager
          />
          <Shot
            src="/landing/fundi-job.png"
            alt="A fundi's assigned job with the property, priority, room and an Accept job button"
            width={1350}
            height={442}
            className="lp-collage-fundi"
            eager
          />
          <Shot
            src="/landing/tenant-requests.png"
            alt="A tenant's request showing the manager's decision on who pays and the repair cost"
            width={657}
            height={184}
            className="lp-collage-tenant"
            eager
          />
        </div>
        <p className="lp-caption">
          The same job, seen by the manager, the fundi and the tenant.
        </p>
      </section>

      <section className="lp-band">
        <div className="lp-wrap lp-stack">
          <h2>Repairs go wrong in the gaps between people.</h2>
          <div className="lp-compare">
            <div>
              <h3 className="lp-tag lp-tag-bad">Without it</h3>
              <ul>
                {BEFORE.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="lp-tag lp-tag-good">With Maintain It</h3>
              <ul className="lp-strong">
                {AFTER.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="story" className="lp-wrap lp-stack lp-pad">
        <div>
          <h2>One repair, told in order</h2>
          <p className="lp-sub">
            A leaking tap in Room A1, from the first message to the last
            payment.
          </p>
        </div>
        <ol className="lp-story">
          {STORY.map((beat) => (
            <li key={beat.n}>
              <span className="lp-num">{beat.n}</span>
              <div className="lp-beat">
                <h3>{beat.title}</h3>
                <p>{beat.text}</p>
              </div>
              <span className="lp-who">{beat.who}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="people" className="lp-band">
        <div className="lp-wrap lp-stack">
          <h2>Three people, three views of the same job</h2>
          <div className="lp-people">
            {PEOPLE.map((p) => (
              <div key={p.name} className="lp-person">
                <h3>{p.name}</h3>
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="built" className="lp-wrap lp-stack lp-pad">
        <div className="lp-two">
          <div>
            <h2>How it is built</h2>
            <dl className="lp-built">
              {BUILT_WITH.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <a
              href={GITHUB_URL}
              className="lp-link"
              target="_blank"
              rel="noreferrer"
            >
              Read the code on GitHub
            </a>
          </div>
          <div>
            <h2>Where it stands, and what comes next</h2>
            <p className="lp-sub">
              The full flow works today: report, decide, assign, fix, pay and
              rate. Payments use the M-Pesa sandbox until the app goes through
              Safaricom's live approval. Planned next:
            </p>
            <ul className="lp-next">
              {NEXT.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="lp-cta">
        <div className="lp-wrap lp-cta-in">
          <div className="lp-cta-text">
            <h2>See one repair, from report to receipt.</h2>
            <p>
              Sign in to the live demo as a tenant, a property manager or a
              fundi, and follow a request all the way to payment.
            </p>
            <Link to={home || "/login"} className="lp-btn lp-btn-light">
              {home ? "Open your dashboard" : "Open the live demo"}
            </Link>
            {DEMO_ACCOUNTS.length > 0 && (
              <ul className="lp-demo">
                {DEMO_ACCOUNTS.map((a) => (
                  <li key={a.role}>
                    <strong>{a.role}</strong> {a.email} / {a.password}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="lp-qr">
            <img
              src="/landing/qr.png"
              alt="QR code that opens Maintain It on your phone"
              width={150}
              height={150}
              loading="lazy"
            />
            <span>Scan to open it on your phone</span>
          </div>
        </div>
      </section>

      <footer className="lp-foot">
        <div className="lp-wrap lp-foot-in">
          <span>
            <strong>Maintain It</strong> · Property maintenance management
          </span>
          <span>
            Built by Michira ·{" "}
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
