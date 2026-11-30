"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronDown,
  Construction,
  HardHat,
  Layers3,
  MapPin,
  Menu,
  MessageCircle,
  PackageOpen,
  Phone,
  Plus,
  Route,
  X,
} from "lucide-react";
import { business, equipment, materialCategories, navigation, projects, services } from "./content";
import { imageCredits } from "./image-credits";

type SelectService = (service: string) => void;

function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Mirioto home">
      <svg className="brand-mark" viewBox="0 0 42 42" aria-hidden="true">
        <path fill="currentColor" d="M0 0h42v42H0z" />
        <path fill="#171a1d" d="M7 31V14l5-5 9 10 9-10 5 5v17h-6V19l-8 9-8-9v12z" />
      </svg>
      <span>
        <strong>MIRIOTO</strong>
        <small>CONSTRUCTION & SUPPLY</small>
      </span>
    </a>
  );
}

function Button({
  children,
  href,
  variant = "primary",
  onClick,
}: {
  children: ReactNode;
  href: string;
  variant?: "primary" | "outline" | "dark";
  onClick?: () => void;
}) {
  return (
    <a className={`button button--${variant}`} href={href} onClick={onClick}>
      {children}
      {variant === "outline" ? <ArrowDown size={17} /> : <ArrowUpRight size={17} />}
    </a>
  );
}

function Eyebrow({ children, number }: { children: ReactNode; number?: string }) {
  return (
    <p className="eyebrow">
      <span className="eyebrow-line" />
      {number && <span className="section-number">{number} /</span>} {children}
    </p>
  );
}

function Photo({ name, alt, className = "" }: { name: string; alt: string; className?: string }) {
  return (
    <img
      className={`photo ${className}`}
      src={`./images/${name}.webp`}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash;
      if (navigation.some(({ href }) => href === hash)) setActive(hash);
      else if (services.some(({ id }) => `#${id}` === hash) || hash === "#materials")
        setActive("#services");
      else setActive(hash ? "" : "#home");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <>
      <div className="utility">
        <div className="wrap utility-inner">
          <div className="utility-contact">
            <span>
              <MapPin size={13} /> Nairobi, Kenya
            </span>
            <a href={business.phoneLink}>
              <Phone size={12} /> {business.phone}
            </a>
          </div>
          <span className="concept-label">
            <span /> Private website concept
          </span>
        </div>
      </div>
      <header
        className="site-header"
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <div className="wrap navbar">
          <div onClick={() => setOpen(false)}>
            <Brand />
          </div>
          <button
            ref={toggle}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav
            id="main-nav"
            className={open ? "navigation is-open" : "navigation"}
            aria-label="Main navigation"
          >
            {navigation.map(({ label, href }) => (
              <a
                key={href}
                className={active === href ? "current" : undefined}
                aria-current={active === href ? "location" : undefined}
                href={href}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
            <span className="mobile-quote">
              <Button href="#quote" onClick={() => setOpen(false)}>
                Request a Quote
              </Button>
            </span>
          </nav>
          <div className="desktop-quote">
            <Button href="#quote">Request a Quote</Button>
          </div>
        </div>
      </header>
    </>
  );
}

function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <picture className="hero-media">
        <source media="(max-width: 680px)" srcSet="./images/hero-mobile.webp" />
        <img src="./images/hero.webp" alt="" fetchPriority="high" width="1920" height="1120" />
      </picture>
      <div className="hero-shade" />
      <div className="wrap hero-inner">
        <div className="hero-content">
          <Eyebrow>
            Construction <span className="label-slash">/</span> Infrastructure{" "}
            <span className="label-slash">/</span> Supply
          </Eyebrow>
          <h1 id="hero-title">
            Building progress.
            <br /> Delivering
            <br className="hero-break" /> <em>infrastructure.</em>
          </h1>
          <p>
            From construction and civil works to excavation, materials supply and heavy machinery
            solutions, Mirioto Construction brings together essential services that support projects
            from the ground up.
          </p>
          <div className="hero-actions">
            <Button href="#quote">Discuss Your Project</Button>
            <Button variant="outline" href="#services">
              Explore Our Services
            </Button>
          </div>
        </div>
        <div className="hero-meta">
          <a href="#about" className="hero-location">
            <MapPin size={15} /> Nairobi, Kenya
          </a>
          <span>Illustrative photography</span>
        </div>
      </div>
    </section>
  );
}

const pillars = [
  {
    icon: Building2,
    title: "Construction",
    caption: "Building & structural works",
    href: "#building",
  },
  { icon: Route, title: "Civil Works", caption: "Roads, earthworks & paving", href: "#roads" },
  {
    icon: Construction,
    title: "Machinery Hire",
    caption: "Heavy equipment enquiries",
    href: "#machinery",
  },
  {
    icon: Layers3,
    title: "Materials Supply",
    caption: "Materials for your build",
    href: "#materials",
  },
];

function CapabilityStrip() {
  return (
    <div className="capability-strip">
      <div className="wrap pillars">
        {pillars.map(({ icon: Icon, title, caption, href }) => (
          <a key={title} href={href} className="pillar">
            <Icon size={28} strokeWidth={1.55} />
            <span>
              <strong>{title}</strong>
              <small>{caption}</small>
            </span>
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        ))}
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <section id="about" className="section about">
      <div className="wrap split about-grid">
        <div>
          <Eyebrow number="01">About Mirioto</Eyebrow>
          <h2>A partner for building what matters.</h2>
          <p>
            Mirioto Construction, Supply and Dealer Limited is a Nairobi-based construction and
            supply business with services spanning building, civil works and site preparation.
          </p>
          <p>
            We also deal in construction materials and real estate development. Whether you’re
            planning a build, preparing a site or looking to hire machinery, start by telling us
            what your project needs.
          </p>
          <a className="text-link" href="#why">
            About Mirioto <ArrowUpRight size={17} />
          </a>
        </div>
        <figure className="feature-photo">
          <Photo
            name="about"
            alt="Construction workers in orange protective clothing on a tower crane"
          />
          <figcaption>
            <span /> Illustrative photography
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function ServicesGrid({ select }: { select: SelectService }) {
  return (
    <section id="services" className="section services-section">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <Eyebrow number="02">What we do</Eyebrow>
            <h2>Our services.</h2>
          </div>
          <p>
            From preparing the site to sourcing materials, explore the services that support each
            stage of a construction project.
          </p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <article className="service-card" id={service.id} key={service.id}>
              <div className="service-image">
                <Photo name={service.image} alt={service.alt} />
                <span>{String(index + 1).padStart(2, "0")} / 07</span>
              </div>
              <div className="service-body">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <a
                  className="text-link"
                  href="#quote"
                  onClick={() => select(service.option)}
                  aria-label={`Enquire about ${service.name}`}
                >
                  Enquire about this service <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
          <div className="service-consult">
            <HardHat size={31} strokeWidth={1.55} />
            <h3>
              Have a scope
              <br />
              in mind?
            </h3>
            <p>Share your project requirements with us.</p>
            <Button href="#quote">Request a Service Quote</Button>
          </div>
        </div>
        <p className="image-note">
          Service photography is illustrative and does not depict Mirioto projects or inventory.
        </p>
      </div>
    </section>
  );
}

function ProjectPortfolio() {
  const [category, setCategory] = useState("All categories");
  const filters = ["All categories", ...new Set(projects.map((project) => project.category))];
  const visible = projects.filter(
    (project) => category === "All categories" || category === project.category,
  );
  return (
    <section id="projects" className="section projects-section dark-section">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <Eyebrow number="03">Project portfolio</Eyebrow>
            <h2>
              Our work.
              <br />
              Our capabilities.
            </h2>
          </div>
          <p>
            These examples show how future case studies could be presented. Verified projects and
            authorised photographs will be added after approval.
          </p>
        </div>
        <div className="filters" aria-label="Filter project examples">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={category === filter}
              onClick={() => setCategory(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">
          {visible.length} {visible.length === 1 ? "entry" : "entries"}
        </p>
        <div className="projects-grid">
          {visible.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-image">
                <Photo name={project.image} alt={project.alt} />
                {project.status === "example" && <span>Demonstration example</span>}
              </div>
              <div className="project-body">
                <span className="micro-label">{project.category}</span>
                <h3>{project.title}</h3>
                <p>
                  <MapPin size={14} /> {project.location}
                </p>
                <p>{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MachineryShowcase({ select }: { select: SelectService }) {
  return (
    <section id="machinery" className="section machinery">
      <div className="wrap split machinery-grid">
        <figure className="feature-photo">
          <Photo name="machinery" alt="Illustrative image of tracked construction equipment" />
          <figcaption>
            <span /> Illustrative equipment · Not listed for hire
          </figcaption>
        </figure>
        <div>
          <Eyebrow number="04">Heavy machinery hire</Eyebrow>
          <h2>The equipment to move projects forward.</h2>
          <p>
            Tell us about the work, the site and your hire period so we can discuss what equipment
            would suit the job. Equipment and availability are not confirmed on this concept.
          </p>
          <Button href="#quote" onClick={() => select("Heavy machinery hire")}>
            Enquire About Machinery Hire
          </Button>
        </div>
      </div>
      <div className="wrap inventory">
        {equipment.map((item) => (
          <article className="inventory-card" key={item.name}>
            <div>
              <p className="micro-label">
                {item.status === "example" ? "Inventory placeholder" : "Hire listing"}
              </p>
              <h3>{item.name}</h3>
            </div>
            <dl>
              <div>
                <dt>Category</dt>
                <dd>{item.category}</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>{item.availability}</dd>
              </div>
              <div>
                <dt>Capacity / Specs</dt>
                <dd>{item.specifications}</dd>
              </div>
              <div>
                <dt>Hire terms</dt>
                <dd>{item.terms}</dd>
              </div>
            </dl>
            <a className="text-link" href="#quote" onClick={() => select("Heavy machinery hire")}>
              Enquire <ArrowUpRight size={16} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function MaterialsSection({ select }: { select: SelectService }) {
  return (
    <section id="materials" className="section materials">
      <div className="wrap split materials-grid">
        <div>
          <Eyebrow number="05">Materials supply</Eyebrow>
          <h2>Construction materials. Reliable supply.</h2>
          <p>
            Start with what your project needs. Share your specifications and quantities to discuss
            sourcing and request a materials quotation.
          </p>
          <div className="materials-list">
            {materialCategories.map((category, index) => (
              <details key={category.title}>
                <summary>
                  <span className="section-number">0{index + 1}</span>
                  {category.title}
                  <Plus size={18} />
                </summary>
                <p>{category.text}</p>
              </details>
            ))}
          </div>
          <Button href="#quote" onClick={() => select("Construction materials supply")}>
            Request a Materials Quote
          </Button>
        </div>
        <figure className="feature-photo">
          <Photo name="materials" alt="Illustrative construction materials" />
          <figcaption>
            <span /> Illustrative materials · Not a stock listing
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

const credibility = [
  {
    icon: Building2,
    title: "Construction & civil works",
    text: "Discuss building, roads, earthworks and site preparation through one point of contact.",
  },
  {
    icon: PackageOpen,
    title: "Materials & machinery",
    text: "Enquire about supply or hire alongside the construction requirements for your project.",
  },
  {
    icon: MapPin,
    title: "Based in Nairobi",
    text: "Mirioto’s listed business address is on Kuro Road, Nairobi, Kenya.",
  },
  {
    icon: MessageCircle,
    title: "Direct enquiries",
    text: "Call the business or prepare a quotation request on WhatsApp.",
  },
];

function WhyChooseUs() {
  return (
    <section id="why" className="section why">
      <div className="wrap">
        <Eyebrow number="06">Working with us</Eyebrow>
        <h2>Why consider Mirioto?</h2>
        <div className="why-grid">
          {credibility.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <Icon strokeWidth={1.6} size={28} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const quoteFields = [
  { name: "fullName", label: "Full name", placeholder: "Your full name", autoComplete: "name" },
  {
    name: "company",
    label: "Company or organisation",
    placeholder: "Company name",
    autoComplete: "organization",
    optional: true,
  },
  {
    name: "telephone",
    label: "Telephone number",
    placeholder: "+254…",
    autoComplete: "tel",
    type: "tel",
  },
  {
    name: "email",
    label: "Email address",
    placeholder: "you@example.com",
    autoComplete: "email",
    type: "email",
  },
  { name: "location", label: "Project location", placeholder: "Town or site location" },
  {
    name: "budget",
    label: "Estimated project budget",
    placeholder: "Budget in KSh",
    optional: true,
  },
] as const;

function QuoteForm({ service, select }: { service: string; select: SelectService }) {
  const [ready, setReady] = useState(false);
  const [prepared, setPrepared] = useState<{ service: string; url: string }>();
  const draft = prepared?.service === service ? prepared.url : undefined;
  const draftRef = useRef<HTMLDivElement>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const details = [
      ...quoteFields.map(({ name, label }) => [label, value(name)]),
      ["Service required", value("service")],
      ["Preferred contact method", value("method")],
      ["Project description", value("description")],
    ];
    const message = [
      "Hello Mirioto, I’d like to enquire about a project.",
      ...details.filter(([, answer]) => answer).map(([label, answer]) => `${label}: ${answer}`),
    ].join("\n");
    setPrepared({ service, url: `${business.whatsapp}?text=${encodeURIComponent(message)}` });
  };

  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (draft) draftRef.current?.focus();
  }, [draft]);

  return (
    <section id="quote" className="section quote dark-section">
      <div className="wrap quote-grid">
        <div className="quote-intro">
          <Eyebrow number="07">Project enquiries</Eyebrow>
          <h2>Let’s discuss your next project.</h2>
          <p>
            Tell us what you’re planning, where the work is based and what you need from us. Those
            details will help start a more useful quotation conversation.
          </p>
          <a className="quote-phone" href={business.phoneLink}>
            <Phone size={22} />
            <span>
              <small>Prefer to call?</small>
              <strong>{business.phone}</strong>
            </span>
            <ArrowUpRight size={17} />
          </a>
        </div>
        <form
          className="quote-form"
          aria-describedby="form-note"
          onSubmit={submit}
          onChange={() => setPrepared(undefined)}
        >
          <h3>Request a project quotation</h3>
          <p id="form-note">
            This form prepares a WhatsApp draft. Nothing is sent until you review and send it in
            WhatsApp.
          </p>
          <div className="form-grid">
            {quoteFields.map((field) => {
              const optional = "optional" in field;
              return (
                <label key={field.name}>
                  {field.label}
                  {optional && <small> (optional)</small>}
                  <input
                    name={field.name}
                    type={"type" in field ? field.type : "text"}
                    autoComplete={"autoComplete" in field ? field.autoComplete : undefined}
                    placeholder={field.placeholder}
                    required={!optional}
                    maxLength={field.name === "telephone" ? 28 : 130}
                    pattern={
                      field.name === "telephone"
                        ? "(?=(?:[^0-9]*[0-9]){7})[+0-9 .\\(\\)\\-]{7,28}"
                        : !optional && field.name !== "email"
                          ? ".*\\S.*"
                          : undefined
                    }
                  />
                </label>
              );
            })}
            <label>
              Service required
              <span className="select-wrap">
                <select
                  name="service"
                  value={service}
                  onChange={(event) => select(event.target.value)}
                  required
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map(({ option }) => (
                    <option key={option}>{option}</option>
                  ))}
                  <option>Other</option>
                </select>
                <ChevronDown size={16} />
              </span>
            </label>
            <label>
              Preferred contact method
              <span className="select-wrap">
                <select name="method" defaultValue="" required>
                  <option value="" disabled>
                    Select a contact method
                  </option>
                  <option>Telephone</option>
                  <option>WhatsApp</option>
                  <option>Email</option>
                </select>
                <ChevronDown size={16} />
              </span>
            </label>
            <label className="full-field">
              Project description
              <textarea
                name="description"
                rows={4}
                maxLength={1000}
                placeholder="Tell us about the scope, site conditions and timing…"
                required
                onChange={(event) => {
                  event.currentTarget.setCustomValidity(
                    event.currentTarget.value && !event.currentTarget.value.trim()
                      ? "Enter a project description."
                      : "",
                  );
                }}
              />
            </label>
          </div>
          <button type="submit" className="button button--primary" disabled={!ready}>
            Submit Project Enquiry <ArrowUpRight size={17} />
          </button>
          <noscript>
            <p>Enable JavaScript to prepare a draft, or use the telephone link to call.</p>
          </noscript>
          {draft && (
            <div className="draft" tabIndex={-1} ref={draftRef}>
              <p>
                Draft ready. Nothing has been sent. Open WhatsApp to review and send your message.
              </p>
              <a className="text-link" href={draft} target="_blank" rel="noopener noreferrer">
                Open WhatsApp draft <ArrowUpRight size={16} />
              </a>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="section contact">
      <div className="wrap contact-grid">
        <div>
          <Eyebrow number="08">Contact</Eyebrow>
          <h2>Get in touch.</h2>
          <p>{business.name}</p>
        </div>
        <address>
          <MapPin size={22} />
          <div>
            <strong>Business address</strong>
            <span>{business.address}</span>
          </div>
        </address>
        <address>
          <Phone size={22} />
          <div>
            <strong>Call or message</strong>
            <a href={business.phoneLink}>{business.phone}</a>
            <a
              className="text-link"
              href={business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp <ArrowUpRight size={15} />
            </a>
          </div>
        </address>
        <Button variant="dark" href="#quote">
          Make an Enquiry
        </Button>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer dark-section">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>{business.name}</p>
            <p>Construction, civil works, machinery hire and materials supply in Nairobi, Kenya.</p>
          </div>
          <div>
            <h2>Explore</h2>
            {navigation.map(({ label, href }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <h2>Services</h2>
            {services.map(({ id, name }) => (
              <a key={id} href={`#${id}`}>
                {name}
              </a>
            ))}
          </div>
          <div>
            <h2>Contact</h2>
            <p>{business.address}</p>
            <a href={business.phoneLink}>{business.phone}</a>
            <a href={business.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp <ArrowUpRight size={13} />
            </a>
            <a href="#quote">
              Request a Quote <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <div>
            <span>© {new Date().getFullYear()} · Mirioto website concept</span>
            <details>
              <summary>Privacy</summary>
              <p>
                Privacy policy pending approval. This concept does not store enquiry details. If you
                choose to open a draft, your details are passed to WhatsApp and are then subject to
                its privacy policy.
              </p>
            </details>
            <details>
              <summary>Image credits</summary>
              <ul>
                {imageCredits.map(({ name, source, author, license, licenseUrl }, index) => (
                  <li key={source}>
                    <a href={source} target="_blank" rel="noopener noreferrer">
                      {name}
                    </a>{" "}
                    — {author},{" "}
                    <a href={licenseUrl} target="_blank" rel="noopener noreferrer">
                      {license}
                    </a>
                    . Cropped and colour-adjusted{index === 0 ? ", and mirrored" : ""} for this
                    concept.
                  </li>
                ))}
              </ul>
            </details>
          </div>
          <span className="footer-credit">
            Website concept by <strong>Sennexa Technologies</strong>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [service, setService] = useState("");
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <CapabilityStrip />
        <AboutSection />
        <ServicesGrid select={setService} />
        <ProjectPortfolio />
        <MachineryShowcase select={setService} />
        <MaterialsSection select={setService} />
        <WhyChooseUs />
        <QuoteForm service={service} select={setService} />
        <ContactSection />
      </main>
      <Footer />
      <a
        className="quick-contact"
        href={business.whatsapp}
        aria-label="Chat with Mirioto on WhatsApp (opens in a new tab)"
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={22} />
      </a>
      <a className="back-to-top sr-only focus:not-sr-only" href="#home">
        Back to top <ArrowDownRight size={15} />
      </a>
    </>
  );
}
