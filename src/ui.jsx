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
  ExternalLink,
  Sun,
  FileText,
} from "lucide-react";
import {
  channels,
  enquire,
  initiatives,
  nav,
  origin,
  pathFor,
  programmes,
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
  return (
    <p className="kicker">
      <span aria-hidden="true" />
      {children}
    </p>
  );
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
            <a href="/publications">Publications &amp; store · Commercial</a>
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
              ["Privacy", "/privacy-policy"],
              ["Terms", "/terms-and-conditions"],
              ["Refunds & cancellations", "/refund-policy"],
            ].map(([l, u]) => (
              <a key={u} href={origin + u}>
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
          <span>/</span>04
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
  return (
    <div className="work-grid">
      {initiatives.map((i) => (
        <a className="work-card" href={pathFor(i)} key={i.slug}>
          <div className="card-image">
            <Photo id={i.image} />
            <span className="card-icon">
              <Icon name={i.icon} />
            </span>
          </div>
          <div className="card-body">
            <small>{i.category}</small>
            <h3>{i.title}</h3>
            <p>{i.intro}</p>
          </div>
        </a>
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
  return (
    <div className="programme-list">
      {programmes.map((p) => (
        <a key={p.slug} href={"/watch-listen/" + p.slug}>
          <div>
            <small>{p.audience}</small>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
          </div>
          <span className="round-icon">
            <Play size={17} />
          </span>
        </a>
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
              We’re a Section 8 charitable nonprofit rooted in Catholic and
              Christian values, serving communities through education, media,
              books and meals.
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
      <div className="hub-bar">
        <div className="container hub-inner">
          <span className="hub-label">
            <i /> Ministry hub
          </span>
          {channels.map((c) => (
            <a key={c.title} href={c.url}>
              <Icon name={c.icon} />
              <span>{c.title}</span>
              <ExternalLink size={13} />
            </a>
          ))}
        </div>
      </div>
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
          <div className="media-intro">
            <Photo id="media" />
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
          </div>
          <ProgrammeLinks />
        </div>
      </section>
      <section className="container section two-features">
        <div>
          <Icon name="faith" />
          <h2>A place for faith.</h2>
          <p>
            Join Mass, share a prayer intention or explore Catholic faith
            formation.
          </p>
          <a className="text-link" href="/faith">
            Mass, prayer &amp; formation
          </a>
        </div>
        <div>
          <Icon name="file" />
          <h2>From the Foundation.</h2>
          <p>
            Read the September 2026 newsletter for a closer look at the life of
            our community.
          </p>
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
        </div>
      </section>
      <GivingBand />
    </>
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
export function LinkRow({ href, title, children, icon }) {
  return (
    <a className="link-row" href={href}>
      {icon && <Icon name={icon} />}
      <div>
        <h3>{title}</h3>
        {children && <p>{children}</p>}
      </div>
      <ChevronRight size={18} aria-hidden="true" />
    </a>
  );
}
