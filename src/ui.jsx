import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Heart,
  Menu,
  X,
  Camera,
  BookOpen,
  Sparkles,
  Soup,
  TvMinimalPlay,
  AudioLines,
  Church,
  Globe2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Mail,
  Headphones,
  HandHeart,
  Sun,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import {
  enquire,
  initiatives,
  ministryApps,
  nav,
  pathFor,
  programmes,
  services,
  social,
  newsletter,
} from "./content";
import photos from "./photos.json";

const icons = {
  camera: Camera,
  book: BookOpen,
  spark: Sparkles,
  meal: Soup,
  tv: TvMinimalPlay,
  audio: AudioLines,
  faith: Church,
  heart: Heart,
  globe: Globe2,
  mail: Mail,
  listen: Headphones,
  serve: HandHeart,
  file: FileText,
};
export function Icon({ name, size = 21, ...props }) {
  const Item = icons[name] || Sun;
  return <Item size={size} strokeWidth={1.6} aria-hidden="true" {...props} />;
}
export function Kicker({ children }) {
  return <p className="kicker">{children}</p>;
}

// Scroll movement for stories and cards. Smaller and unstaggered on phones,
// and switched off entirely when the visitor asks for reduced motion.
const smallScreen = "(max-width: 700px)";
function useSmallScreen() {
  const [small, setSmall] = useState(() => matchMedia(smallScreen).matches);
  useEffect(() => {
    const query = matchMedia(smallScreen);
    const update = () => setSmall(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return small;
}
const ease = [0.22, 1, 0.36, 1];
export function useScrollMotion() {
  const reduce = useReducedMotion();
  const small = useSmallScreen();
  const off = reduce;
  return {
    reveal: (index = 0) =>
      off
        ? {}
        : {
            initial: { opacity: 0, y: small ? 14 : 34 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: small ? 0.1 : 0.2 },
            transition: {
              duration: small ? 0.4 : 0.65,
              delay: small ? 0 : Math.min(index, 4) * 0.09,
              ease,
            },
          },
    // A photo that settles from a slight zoom as it scrolls in (not on phones).
    settle:
      off || small
        ? {}
        : {
            initial: { scale: 1.08 },
            whileInView: { scale: 1 },
            viewport: { once: true, amount: 0.2 },
            transition: { duration: 1.2, ease },
          },
  };
}
export function Button({ href, children, secondary = false, icon, ...rest }) {
  return (
    <a
      className={"btn " + (secondary ? "secondary" : "primary")}
      href={href}
      {...rest}
    >
      {icon && <Icon name={icon} size={17} />} {children}
    </a>
  );
}
export function Brand() {
  return (
    <a href="/" className="brand" aria-label="Holy Redeemer Foundation home">
      <span className="brand-mark">
        <img src="/logo-small.webp" alt="" />
      </span>
      <span>
        HOLY REDEEMER<small>FOUNDATION</small>
      </span>
    </a>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    const esc = (e) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <div className="container header-inner">
          <Brand />
          <nav
            aria-label="Main navigation"
            id="navigation"
            className={open ? "open" : ""}
          >
            {nav.map(([label, href]) => (
              <a
                aria-current={
                  location.pathname.startsWith(href) ? "page" : undefined
                }
                key={href}
                href={href}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-buttons">
            <Button href="/donate" icon="heart">
              Donate
            </Button>
            <button
              ref={toggle}
              className="menu"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              aria-controls="navigation"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-main">
          <div>
            <Brand />
            <p>
              A Section 8 charitable nonprofit
              <br />
              rooted in Catholic and Christian values.
            </p>
          </div>
          <div>
            <h3>Foundation</h3>
            {[
              ...nav.filter(([l]) => l !== "Watch & Listen"),
              ["Contact", "/contact"],
            ].map(([l, u]) => (
              <a key={l} href={u}>
                {l}
              </a>
            ))}
          </div>
          <div>
            <h3>Ministries</h3>
            <a href="/watch-listen">Watch &amp; Listen</a>
            <a href="/faith">Mass &amp; Prayer</a>
            <a href="/impact#newsletters">Newsletters</a>
            <a href="/publications">Publications &amp; store</a>
          </div>
          <div>
            <h3>Follow HRF</h3>
            {Object.entries(social).map(([l, u]) => (
              <a key={l} href={u}>
                {l}
              </a>
            ))}
          </div>
        </div>
        <p className="partner-note">
          Sanctus Redemptor Private Limited is HRF’s commercial and technical
          partner. <a href="/about#partners">About the partnership</a>
        </p>
        <div className="legal">
          <span>© Holy Redeemer Foundation</span>
          <div>
            {[
              ["Privacy", services.privacy],
              ["Terms", services.terms],
              ["Refunds & cancellations", services.refunds],
            ].map(([l, u]) => (
              <a key={u} href={u}>
                {l}
              </a>
            ))}
            <a href="/photo-credits">Photo credits</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
export function Photo({ id, ...rest }) {
  const p = photos[id];
  return (
    <img loading="lazy" decoding="async" {...rest} src={p.src} alt={p.alt} />
  );
}
const slideOrder = [
  initiatives[0],
  initiatives[2],
  initiatives[3],
  initiatives[1],
];
export function Carousel() {
  const [index, setIndex] = useState(0),
    [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion(),
    touch = useRef(null);
  function move(step) {
    setIndex((i) => (i + step + slideOrder.length) % slideOrder.length);
  }
  function change(step) {
    setPlaying(false);
    move(step);
  }
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => move(1), 6000);
    return () => clearInterval(timer);
  }, [playing]);
  const item = slideOrder[index];
  return (
    <section
      className="carousel"
      aria-roledescription="carousel"
      aria-label="Featured initiatives"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          change(-1);
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          change(1);
        }
      }}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current !== null) {
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 48) change(dx < 0 ? 1 : -1);
        }
        touch.current = null;
      }}
    >
      <div className="photo-window">
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: reduce ? 1 : 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.45 }}
            className="slide-photo"
          >
            <Photo id={item.image} loading="eager" />
          </motion.div>
        </AnimatePresence>
        <div className="photo-shade" />
        <a className="image-label" href="/photo-credits">
          <span /> Illustrative photo
        </a>
        <button
          className="autoplay"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
        </button>
        <div className="slide-caption" aria-live={playing ? "off" : "polite"}>
          <span className="small-label">Featured initiative</span>
          <a href={pathFor(item)}>{item.title}</a>
        </div>
      </div>
      <div className="slide-controls">
        <div className="slide-counter">
          <strong>{String(index + 1).padStart(2, "0")}</strong>
          <span>/</span>
          {String(slideOrder.length).padStart(2, "0")}
        </div>
        <div className="slide-dots">
          {slideOrder.map((s, i) => (
            <button
              key={s.slug}
              aria-label={"Show " + s.title}
              aria-pressed={index === i}
              onClick={() => {
                setPlaying(false);
                setIndex(i);
              }}
            >
              <span />
            </button>
          ))}
        </div>
        <div className="slide-arrows">
          <button aria-label="Previous initiative" onClick={() => change(-1)}>
            <ChevronLeft size={18} />
          </button>
          <button aria-label="Next initiative" onClick={() => change(1)}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
export function WorkGrid() {
  const { reveal, settle } = useScrollMotion();
  return (
    <div className="work-grid">
      {initiatives.map((i, n) => (
        <motion.a
          className="work-card"
          href={pathFor(i)}
          key={i.slug}
          {...reveal(n)}
        >
          <div className="card-image">
            <motion.div className="card-photo" {...settle}>
              <Photo id={i.image} />
            </motion.div>
            <span className="card-icon">
              <Icon name={i.icon} />
            </span>
          </div>
          <div className="card-body">
            <small>{i.category}</small>
            <h3>{i.title}</h3>
            <p>{i.intro}</p>
          </div>
        </motion.a>
      ))}
    </div>
  );
}
export function SectionTitle({ eye, title, children }) {
  return (
    <div className="section-heading">
      <div>
        <Kicker>{eye}</Kicker>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}
export function ProgrammeLinks() {
  const { reveal } = useScrollMotion();
  return (
    <div className="programme-list">
      {programmes.map((p, n) => (
        <motion.a
          key={p.slug}
          href={"/watch-listen/" + p.slug}
          {...reveal(n)}
        >
          <div>
            <small>{p.audience}</small>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
          </div>
          <span className="round-icon">
            <Play size={17} />
          </span>
        </motion.a>
      ))}
    </div>
  );
}
export function GivingBand() {
  return (
    <section className="giving">
      <div className="container split">
        <div>
          <Kicker>Support the Foundation</Kicker>
          <h2>Make room for generosity.</h2>
          <p>
            Help provide books, meals, learning materials and media programmes
            for the people HRF serves.
          </p>
        </div>
        <div className="actions">
          <Button href="/donate" icon="heart">
            Give once
          </Button>
          <Button secondary href="/donate?frequency=monthly">
            Give monthly
          </Button>
        </div>
      </div>
    </section>
  );
}
export function Home() {
  const reduce = useReducedMotion();
  const { reveal, settle } = useScrollMotion();
  return (
    <>
      <section className="hero">
        <div className="orbit" aria-hidden="true" />
        <div className="container hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: reduce ? 1 : 0.65, y: reduce ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <Kicker>Holy Redeemer Foundation</Kicker>
            <h1>
              Rooted in faith.
              <br />
              <em>Here to serve.</em>
            </h1>
            <p>
              A Section 8 charitable nonprofit serving communities through
              education, media, books and meals.
            </p>
            <div className="actions">
              <Button href="/our-work">Explore our work</Button>
              <Button secondary icon="heart" href="/donate">
                Support the mission
              </Button>
            </div>
          </motion.div>
          <Carousel />
        </div>
      </section>
      <MinistryApps />
      <section className="section container">
        <SectionTitle eye="Our work" title="Faith put into practice.">
          <a className="text-link" href="/our-work">
            View all initiatives
          </a>
        </SectionTitle>
        <WorkGrid />
      </section>
      <section className="media-feature">
        <div className="container media-layout">
          <motion.div className="media-intro" {...reveal()}>
            <motion.div className="media-photo" {...settle}>
              <Photo id="media" />
            </motion.div>
            <div>
              <Kicker>Watch &amp; listen</Kicker>
              <h2>
                Conversations
                <br />
                with purpose.
              </h2>
              <a className="light-link" href="/watch-listen">
                Explore our media
              </a>
            </div>
          </motion.div>
          <ProgrammeLinks />
        </div>
      </section>
      <section className="container section two-features">
        <motion.div {...reveal(0)}>
          <Icon name="faith" />
          <h2>A place for faith.</h2>
          <p>
            Join Mass, share a prayer intention or explore Catholic faith
            formation.
          </p>
          <a className="text-link" href="/faith">
            Mass, prayer &amp; formation
          </a>
        </motion.div>
        <motion.div {...reveal(1)}>
          <Icon name="file" />
          <h2>From the Foundation.</h2>
          <p>Community news and reflections in the September 2026 newsletter.</p>
          <div className="actions">
            <a className="text-link" href={newsletter}>
              Read the newsletter (PDF)
            </a>
            <a
              className="text-link"
              href={enquire("Please send me HRF newsletter updates")}
            >
              Request updates
            </a>
          </div>
        </motion.div>
      </section>
      <GivingBand />
    </>
  );
}
// The four Holy Redeemer apps with their own icons. Each opens the app's
// existing page on theholyredeemer.org.
export function MinistryApps() {
  const { reveal } = useScrollMotion();
  return (
    <section className="apps" aria-labelledby="apps-title">
      <div className="container">
        <motion.div className="apps-head" {...reveal()}>
          <Kicker>Ministry hub</Kicker>
          <h2 id="apps-title">Accompanying your faith journey.</h2>
          <p>Four ways to watch, shop, listen and pray, all in one place.</p>
        </motion.div>
        <div className="apps-grid">
          {ministryApps.map((app, n) => (
            <motion.a
              key={app.name}
              href={app.url}
              className={"app-card app-" + app.tone}
              {...reveal(n)}
            >
              <span className="app-icon">
                <img src={app.image} alt="" width="160" height="160" loading="lazy" decoding="async" />
              </span>
              <small>Holy Redeemer</small>
              <h3>{app.name}</h3>
              <p>{app.text}</p>
              <span className="app-action">
                {app.action} <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
export function PageIntro({ eye, title, children }) {
  return (
    <div className="page-intro">
      <div className="container">
        <a className="breadcrumb" href="/">
          Home
        </a>
        <Kicker>{eye}</Kicker>
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </div>
  );
}
// Links to working services (DBTS, Zoho, YouTube) carry a visible label and
// an outward arrow, so visitors can tell when they leave the new pages.
export function LinkRow({
  href,
  title,
  children,
  icon,
  image,
  service,
  index = 0,
  still = false,
}) {
  const { reveal } = useScrollMotion();
  const external = /^https?:/.test(href);
  return (
    <motion.a
      className="link-row"
      href={href}
      {...(still ? {} : reveal(index))}
    >
      {image ? (
        <img className="link-row-image" src={image} alt="" width="56" height="56" loading="lazy" decoding="async" />
      ) : (
        icon && <Icon name={icon} />
      )}
      <div>
        <h3>{title}</h3>
        {children && <p>{children}</p>}
        {external && service && (
          <span className="service-tag">Opens {service}</span>
        )}
      </div>
      {external ? (
        <ArrowUpRight size={18} aria-hidden="true" />
      ) : (
        <ChevronRight size={18} aria-hidden="true" />
      )}
    </motion.a>
  );
}
