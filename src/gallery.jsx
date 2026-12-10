import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Play,
  Volume2,
} from "lucide-react";
import { social } from "./content";
import { Button, GivingBand, Kicker, PageIntro, useScrollMotion } from "./ui";
// Each reel: { title, caption, date, instagram, video, poster, demo }.
// Add videos with `npm run gallery:add -- <files>` (see scripts/gallery.mjs).
// `demo: true` marks a placeholder made from illustrative photos; it shows a
// "Demo reel" label until HRF's own reels replace it.
import reels from "./gallery.json";
import "./gallery.css";

const handle = "@theholyredeemerofficial";
const pad = (n) => String(n).padStart(2, "0");
const dateLabel = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export function Gallery() {
  const { reveal } = useScrollMotion();
  return (
    <>
      <PageIntro eye="Gallery" title="Moments from our work.">
        Short films from HRF’s programmes, ministries and community, as shared
        on Instagram.
      </PageIntro>
      <section className="reels" aria-labelledby="reels-title">
        <div className="container reels-head">
          <motion.div {...reveal()}>
            <Kicker>On Instagram</Kicker>
            <h2 id="reels-title">Watch our latest reels.</h2>
          </motion.div>
          <a className="reels-follow" href={social.Instagram}>
            <Instagram size={18} aria-hidden="true" />
            Follow {handle}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        {reels.length ? <ReelCarousel items={reels} /> : <NoReels />}
      </section>
      <GivingBand />
    </>
  );
}

function NoReels() {
  return (
    <div className="container">
      <div className="reels-empty">
        <Instagram size={30} aria-hidden="true" />
        <p>New reels are on their way. Until then, see the latest on Instagram.</p>
        <Button href={social.Instagram}>Open Instagram</Button>
      </div>
    </div>
  );
}

// The current reel sits at the left margin and plays a silent preview;
// pressing it plays it with sound.
// Swipe or scroll the strip, or use the arrows, dots and arrow keys. There is
// no silent preview for reduced motion, Data Saver, or off-screen strips.
function ReelCarousel({ items }) {
  const reduce = useReducedMotion();
  const track = useRef(null);
  const videos = useRef([]);
  const [active, setActive] = useState(0);
  const [sound, setSound] = useState(null);
  const [inView, setInView] = useState(false);
  const preview = inView && !reduce && navigator.connection?.saveData !== true;

  useEffect(() => {
    const el = track.current;
    let frame = 0;
    // Reels snap to the margin where the first one starts.
    const distance = (slide) =>
      Math.abs(slide.offsetLeft - el.firstElementChild.offsetLeft - el.scrollLeft);
    const measure = () => {
      frame = 0;
      const slides = [...el.children];
      setActive(
        slides.reduce(
          (best, s, i) => (distance(s) < distance(slides[best]) ? i : best),
          0,
        ),
      );
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(measure);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    // In view while the strip crosses the middle of the window, whatever the
    // screen height.
    const seen = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "-20% 0px" },
    );
    seen.observe(el);
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      seen.disconnect();
    };
  }, []);

  // Moving to another reel ends the one playing with sound.
  useEffect(() => {
    setSound((s) => (s === active ? s : null));
  }, [active]);

  // A reel playing with sound is left to its own controls, so it keeps
  // playing while the visitor scrolls to read its caption.
  useEffect(() => {
    videos.current.forEach((video, i) => {
      if (!video || i === sound) return;
      video.muted = true;
      if (i === active && preview) video.play().catch(() => {});
      else video.pause();
    });
  }, [active, sound, preview]);

  function go(index) {
    const el = track.current;
    const slide = el.children[(index + items.length) % items.length];
    el.scrollTo({
      left: slide.offsetLeft - el.firstElementChild.offsetLeft,
      behavior: reduce ? "auto" : "smooth",
    });
  }
  function listen(index) {
    const video = videos.current[index];
    setSound(index);
    video.muted = false;
    video.currentTime = 0;
    video.play().catch(() => {});
    requestAnimationFrame(() => video.focus());
  }

  const item = items[active];
  return (
    <div
      aria-roledescription="carousel"
      aria-label="Instagram reels"
      role="region"
      onKeyDown={(e) => {
        if (e.target.tagName === "VIDEO") return;
        const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
        if (step) {
          e.preventDefault();
          go(active + step);
        }
      }}
    >
      <div className="reel-track" ref={track}>
        {items.map((reel, i) => (
          <div
            key={reel.video}
            className={"reel" + (i === active ? " is-active" : "")}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
          >
            <video
              ref={(v) => (videos.current[i] = v)}
              src={reel.video}
              poster={reel.poster}
              muted
              playsInline
              preload="none"
              loop={i !== sound}
              controls={i === sound}
              tabIndex={i === sound ? 0 : -1}
              aria-hidden={i !== sound}
              aria-label={reel.title}
              onEnded={() => setSound(null)}
            />
            {i !== sound && (
              <button
                type="button"
                className="reel-cover"
                tabIndex={i === active ? 0 : -1}
                aria-label={
                  (i === active ? "Play with sound: " : "Show reel: ") +
                  reel.title +
                  (reel.demo ? " (demo reel)" : "")
                }
                onClick={() => (i === active ? listen(i) : go(i))}
              >
                {i === active && (
                  <span className="reel-play" aria-hidden="true">
                    {preview ? (
                      <Volume2 size={17} />
                    ) : (
                      <Play size={16} fill="currentColor" />
                    )}
                    {preview ? "Play with sound" : "Play"}
                  </span>
                )}
                <span className="reel-title" aria-hidden="true">
                  {reel.title}
                </span>
              </button>
            )}
            {reel.demo && (
              <span className="image-label reel-badge" aria-hidden="true">
                <span /> Demo reel
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="container reels-foot">
        <div className="reel-info" aria-live="polite">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {item.date && <small>{dateLabel(item.date)}</small>}
            <h3>{item.title}</h3>
            {item.caption && <p>{item.caption}</p>}
            {item.instagram && (
              <a className="light-link" href={item.instagram}>
                View on Instagram
              </a>
            )}
          </motion.div>
        </div>
        <div className="slide-controls">
          <div className="slide-counter">
            <strong>{pad(active + 1)}</strong>
            <span>/</span>
            {pad(items.length)}
          </div>
          <div className="slide-dots">
            {items.map((reel, i) => (
              <button
                key={reel.video}
                aria-label={"Show reel: " + reel.title}
                aria-pressed={i === active}
                onClick={() => go(i)}
              >
                <span />
              </button>
            ))}
          </div>
          <div className="slide-arrows">
            <button aria-label="Previous reel" onClick={() => go(active - 1)}>
              <ChevronLeft size={18} />
            </button>
            <button aria-label="Next reel" onClick={() => go(active + 1)}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
