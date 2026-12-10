import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarHeart,
  Check,
  ChevronDown,
  Copy,
  Facebook,
  Globe,
  HeartHandshake,
  Instagram,
  Link as LinkIcon,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Repeat,
  Share2,
  ShieldCheck,
  Twitter,
  Youtube,
} from "lucide-react";
import {
  donateVideo,
  email,
  enquire,
  initiatives,
  pathFor,
  phone,
  services,
  social,
} from "./content";
import { Icon, Kicker, Photo, SectionTitle } from "./ui";
import "./donate.css";

const amounts = [200, 500, 1000, 2000, 5000, 10000];
const DEFAULT_AMOUNT = 1000;
const MAX_AMOUNT = 10000000;

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});
const rupees = (n) => inr.format(n);

const funds = [
  {
    id: "general",
    title: "Where most needed",
    category: "Flexible support",
    icon: "heart",
    href: "/our-work",
    support:
      "Support can help HRF prepare meals, source books and bring learning opportunities to its communities.",
  },
  ...initiatives.map((i) => ({
    id: i.slug,
    title: i.title,
    category: i.category,
    icon: i.icon,
    image: i.image,
    href: pathFor(i),
    support: i.support,
  })),
  {
    id: "media",
    title: "Media programmes",
    category: "Faith-filled media",
    icon: "tv",
    image: "media",
    href: "/watch-listen",
    support:
      "Support helps bring educational video, audio and social content to different audiences.",
  },
];

// Reads ?frequency=monthly&amount=750&fund=faith-champs so legacy links,
// campaign links and initiative pages can preselect a gift.
function initialGift() {
  const params = new URLSearchParams(location.search);
  const n = Number(params.get("amount"));
  const ok = Number.isInteger(n) && n >= 1 && n <= MAX_AMOUNT;
  const preset = ok && amounts.includes(n);
  const fund = params.get("fund");
  return {
    monthly: params.get("frequency") === "monthly",
    amount: preset ? n : ok ? "custom" : DEFAULT_AMOUNT,
    custom: ok && !preset ? String(n) : "",
    fund: funds.some((f) => f.id === fund) ? fund : "general",
  };
}

const slide = (direction) => ({
  initial: { opacity: 0, x: 18 * direction },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -18 * direction },
  transition: { duration: 0.22, ease: "easeOut" },
});

function NewTab({ children, ...props }) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="dn-sr"> (opens in a new tab)</span>
    </a>
  );
}

export function Donate() {
  const [start] = useState(initialGift);
  const [monthly, setMonthly] = useState(start.monthly);
  const [amount, setAmount] = useState(start.amount);
  const [custom, setCustom] = useState(start.custom);
  const [fundId, setFundId] = useState(start.fund);
  const [step, setStep] = useState("choose");
  const [returning, setReturning] = useState(false);
  const [panelInView, setPanelInView] = useState(true);
  const panel = useRef(null);
  const reduce = useReducedMotion();

  const value = amount === "custom" ? Number(custom) : amount;
  const valid = Number.isInteger(value) && value >= 1 && value <= MAX_AMOUNT;
  const fund = funds.find((f) => f.id === fundId);
  const gift = { monthly, value, valid, fund };

  // Keep the address bar in step with the selection so it can be shared.
  useEffect(() => {
    const params = new URLSearchParams();
    if (monthly) params.set("frequency", "monthly");
    if (valid && value !== DEFAULT_AMOUNT) params.set("amount", String(value));
    if (fundId !== "general") params.set("fund", fundId);
    const query = params.toString();
    const next = location.pathname + (query ? "?" + query : "") + location.hash;
    if (next !== location.pathname + location.search + location.hash)
      history.replaceState(history.state, "", next);
  }, [monthly, value, valid, fundId]);

  // Show the mobile "Give now" bar only while the gift panel is off screen.
  useEffect(() => {
    const el = panel.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPanelInView(entry.isIntersecting),
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function showPanel(focusId) {
    panel.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
    const target =
      (focusId && document.getElementById(focusId)) ||
      panel.current?.querySelector("h2");
    target?.focus({ preventScroll: true });
  }

  function giveTo(id) {
    setFundId(id);
    if (step === "review") {
      setReturning(true);
      setStep("choose");
      showPanel();
    } else showPanel("fund-" + id);
  }

  return (
    <>
      <section className="dn-hero">
        <div className="orbit" aria-hidden="true" />
        <div className="container dn-hero-grid">
          <div className="dn-intro">
            <a className="breadcrumb" href="/">
              Home
            </a>
            <Kicker>Donate to HRF</Kicker>
            <h1>
              Together, we can carry <em>hope further.</em>
            </h1>
            <p>
              Your gift brings books to schoolchildren, meals to neighbours and
              faith-filled media to families.
            </p>
            <ul className="dn-trust">
              <li>
                <ShieldCheck size={16} aria-hidden="true" /> Section 8
                charitable nonprofit
              </li>
              <li>
                <HeartHandshake size={16} aria-hidden="true" /> You choose what
                your gift supports
              </li>
              <li>
                <MapPin size={16} aria-hidden="true" /> Based in Bengaluru
              </li>
            </ul>
            <a className="dn-watch" href="#film">
              <span>
                <Play size={14} fill="currentColor" aria-hidden="true" />
              </span>
              Watch our film
            </a>
          </div>

          <div className="dn-panel" id="give" ref={panel}>
            <ol className="dn-steps" aria-label="Gift steps">
              <li
                className={step === "review" ? "done" : undefined}
                aria-current={step === "choose" ? "step" : undefined}
              >
                <span>
                  {step === "review" ? (
                    <Check size={12} aria-hidden="true" />
                  ) : (
                    "1"
                  )}
                </span>
                Choose
              </li>
              <li aria-current={step === "review" ? "step" : undefined}>
                <span>2</span>
                Review &amp; send
              </li>
            </ol>
            <AnimatePresence mode="wait" initial={false}>
              {step === "choose" ? (
                <GiftForm
                  key="choose"
                  gift={gift}
                  amount={amount}
                  custom={custom}
                  setMonthly={setMonthly}
                  setAmount={setAmount}
                  setCustom={setCustom}
                  setFund={setFundId}
                  focusOnMount={returning}
                  onReview={() => setStep("review")}
                />
              ) : (
                <GiftReview
                  key="review"
                  gift={gift}
                  onBack={() => {
                    setReturning(true);
                    setStep("choose");
                  }}
                />
              )}
            </AnimatePresence>
          </div>

          <figure className="dn-film" id="film">
            <YouTubeVideo id={donateVideo.id} title={donateVideo.title} />
            <figcaption>
              <span>
                <strong>{donateVideo.title}</strong>
                {donateVideo.channel}
              </span>
              <NewTab
                href={"https://www.youtube.com/watch?v=" + donateVideo.id}
              >
                Watch on YouTube <ArrowUpRight size={15} aria-hidden="true" />
              </NewTab>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="container section" id="where">
        <SectionTitle
          eye="Where your gift goes"
          title="Choose the work you care about."
        >
          <p className="dn-heading-note">
            Give to a single initiative, or let HRF direct your gift where it’s
            needed most.
          </p>
        </SectionTitle>
        <div className="dn-causes">
          {funds.map((f, i) => {
            const on = fundId === f.id;
            return (
              <motion.article
                key={f.id}
                className={
                  "dn-cause" +
                  (f.image ? "" : " dn-cause--general") +
                  (on ? " is-on" : "")
                }
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.07 }}
              >
                {f.image && (
                  <div className="dn-cause-img">
                    <Photo id={f.image} />
                    <span className="card-icon">
                      <Icon name={f.icon} />
                    </span>
                  </div>
                )}
                <div className="dn-cause-body">
                  {!f.image && (
                    <span className="dn-cause-mark">
                      <Icon name={f.icon} size={26} />
                    </span>
                  )}
                  <small>{f.category}</small>
                  <h3>{f.title}</h3>
                  <p>{f.support}</p>
                  <div className="dn-cause-actions">
                    <button
                      type="button"
                      className="dn-cause-btn"
                      onClick={() => giveTo(f.id)}
                    >
                      {on ? (
                        <>
                          <Check size={16} aria-hidden="true" /> Selected
                          <span className="dn-sr">: {f.title}</span>
                        </>
                      ) : (
                        <>
                          Give to this
                          <span className="dn-sr">: {f.title}</span>
                          <ArrowRight size={16} aria-hidden="true" />
                        </>
                      )}
                    </button>
                    <a href={f.href}>
                      Learn more<span className="dn-sr"> about {f.title}</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
        <p className="dn-note">
          Photographs are illustrative ·{" "}
          <a href="/photo-credits">Photo credits</a>
        </p>
      </section>

      <section className="dn-how">
        <div className="container section">
          <SectionTitle eye="How giving works" title="Three simple steps." />
          <ol className="dn-timeline">
            {[
              [
                "Choose your gift",
                "Pick one-time or monthly, an amount, and the work you would like to support.",
              ],
              [
                "Send it to HRF",
                "Review your selection, then email it to the Foundation in one step or copy the details.",
              ],
              [
                "Hear back from the team",
                "HRF replies with the approved way to give, donor eligibility and receipt information.",
              ],
            ].map(([title, text], i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <span className="dn-step-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container section dn-faq-wrap" id="faq">
        <div>
          <Kicker>Questions</Kicker>
          <h2>Before you give.</h2>
          <div className="dn-faq">
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <ChevronDown size={20} aria-hidden="true" />
                </summary>
                <div className="dn-faq-a">{a}</div>
              </details>
            ))}
          </div>
        </div>
        <aside className="dn-contact" aria-labelledby="dn-contact-title">
          <h3 id="dn-contact-title">Talk to the donor team</h3>
          <p>
            Questions about giving, receipts or monthly gifts? Contact the
            Foundation’s team in Bengaluru.
          </p>
          <div className="dn-contact-links">
            <a href={"mailto:" + email}>
              <Mail size={18} aria-hidden="true" /> {email}
            </a>
            <a href={phone.href}>
              <Phone size={18} aria-hidden="true" /> {phone.label}
            </a>
          </div>
          <p className="dn-address">
            <MapPin size={16} aria-hidden="true" />
            <span>
              Redemptorist Media Center, Liguori Bhavan, #8 John Armstrong
              Road, Thomas Town Post, Bengaluru 560084
            </span>
          </p>
          <div className="dn-other">
            <h4>Other ways to help</h4>
            <a href="/faith/mass-intention">
              Request a Mass intention <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="/publications">
              Publications &amp; store <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="/get-involved">
              Volunteer or partner <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </section>

      <section className="dn-share">
        <div className="container dn-share-grid">
          <div>
            <Kicker>Thank you</Kicker>
            <h2>Spread the word.</h2>
            <p>
              Not able to give today? Sharing this page helps more people
              discover the Foundation’s work.
            </p>
            <ShareButtons />
          </div>
          <div className="dn-social-wrap">
            <h3>Follow Holy Redeemer</h3>
            <SocialLinks />
          </div>
        </div>
      </section>

      <AnimatePresence>
        {!panelInView && (
          <motion.div
            className="dn-sticky"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "110%" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <span>
              <strong>
                {valid ? rupees(value) : "Your gift"}
                {valid && monthly ? " / month" : ""}
              </strong>
              <small>{fund.title}</small>
            </span>
            <button
              type="button"
              className="btn primary"
              onClick={() => showPanel()}
            >
              <Icon name="heart" size={17} /> Give now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function GiftForm({
  gift,
  amount,
  custom,
  setMonthly,
  setAmount,
  setCustom,
  setFund,
  focusOnMount,
  onReview,
}) {
  const { monthly, value, valid, fund } = gift;
  const heading = useRef(null);
  const input = useRef(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (focusOnMount) heading.current?.focus();
  }, []);

  function submit(e) {
    e.preventDefault();
    if (!valid) {
      setError("Enter a whole amount from ₹1 to " + rupees(MAX_AMOUNT) + ".");
      input.current?.focus();
      return;
    }
    onReview();
  }

  return (
    <motion.form {...slide(-1)} onSubmit={submit} noValidate>
      <h2 ref={heading} tabIndex={-1}>
        Choose your gift
      </h2>

      <fieldset>
        <legend className="dn-label">How often would you like to give?</legend>
        <div className="dn-segment">
          {[
            [false, "One-time", "heart"],
            [true, "Monthly", "repeat"],
          ].map(([isMonthly, label, icon]) => {
            const on = monthly === isMonthly;
            return (
              <label key={label} className={on ? "is-on" : undefined}>
                <input
                  className="dn-sr"
                  type="radio"
                  name="dn-frequency"
                  checked={on}
                  onChange={() => setMonthly(isMonthly)}
                />
                {on && (
                  <motion.span
                    layoutId="dn-frequency-pill"
                    className="dn-pill"
                    transition={{ type: "spring", bounce: 0.18, duration: 0.4 }}
                  />
                )}
                <span className="dn-seg-text">
                  {icon === "repeat" ? (
                    <Repeat size={16} aria-hidden="true" />
                  ) : (
                    <Icon name="heart" size={16} />
                  )}
                  {label}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="dn-label">
          Amount <span>in Indian rupees</span>
        </legend>
        <div className="dn-amounts">
          {amounts.map((n) => (
            <label key={n} className={amount === n ? "is-on" : undefined}>
              <input
                className="dn-sr"
                type="radio"
                name="dn-amount"
                checked={amount === n}
                onChange={() => {
                  setAmount(n);
                  setCustom("");
                  setError("");
                }}
              />
              <strong>{rupees(n)}</strong>
              <small>{monthly ? "per month" : "one time"}</small>
              {amount === n && (
                <Check className="dn-tick" size={14} aria-hidden="true" />
              )}
            </label>
          ))}
        </div>
        <div
          className={
            "dn-custom" +
            (amount === "custom" ? " is-on" : "") +
            (error ? " has-error" : "")
          }
        >
          <label htmlFor="dn-custom">Or enter your own amount</label>
          <div className="dn-input">
            <span aria-hidden="true">₹</span>
            <input
              id="dn-custom"
              ref={input}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              placeholder="Other amount"
              value={custom}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "dn-error" : undefined}
              onFocus={() => custom && setAmount("custom")}
              onChange={(e) => {
                setCustom(e.target.value.replace(/\D/g, "").slice(0, 8));
                setAmount("custom");
                setError("");
              }}
            />
            {monthly && (
              <span className="dn-suffix" aria-hidden="true">
                per month
              </span>
            )}
          </div>
          {error && (
            <p className="dn-error" id="dn-error">
              {error}
            </p>
          )}
        </div>
        <AnimatePresence initial={false}>
          {monthly && valid && (
            <motion.p
              key="annual"
              className="dn-annual"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              <CalendarHeart size={16} aria-hidden="true" />
              That’s {rupees(value * 12)} over a year of giving.
            </motion.p>
          )}
        </AnimatePresence>
      </fieldset>

      <fieldset>
        <legend className="dn-label">What would you like to support?</legend>
        <div className="dn-funds">
          {funds.map((f) => (
            <label key={f.id} className={fund.id === f.id ? "is-on" : undefined}>
              <input
                id={"fund-" + f.id}
                className="dn-sr"
                type="radio"
                name="dn-fund"
                checked={fund.id === f.id}
                onChange={() => setFund(f.id)}
              />
              <Icon name={f.icon} size={18} />
              <span>{f.title}</span>
            </label>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={fund.id}
            className="dn-context"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
          >
            {fund.support}
          </motion.p>
        </AnimatePresence>
      </fieldset>

      <p className="dn-summary">
        {valid ? (
          <>
            A {monthly ? "monthly" : "one-time"} gift of{" "}
            <strong>{rupees(value)}</strong>{" "}
            {fund.id === "general" ? (
              "where it’s needed most"
            ) : (
              <>
                for <strong>{fund.title}</strong>
              </>
            )}
            .
          </>
        ) : (
          "Choose or enter an amount to continue."
        )}
      </p>
      <button className="btn primary dn-submit" type="submit">
        {valid
          ? "Continue with " + rupees(value) + (monthly ? " a month" : "")
          : "Continue"}
        <ArrowRight size={18} aria-hidden="true" />
      </button>
      <p className="dn-fine">No payment is taken on this page.</p>
    </motion.form>
  );
}

function GiftReview({ gift, onBack }) {
  const { monthly, value, fund } = gift;
  const heading = useRef(null);
  const [copied, setCopied] = useState("");
  const kind = monthly ? "Monthly" : "One-time";
  const subject = kind + " gift enquiry";
  const body =
    "I would like to ask about a " +
    kind.toLowerCase() +
    " gift of " +
    rupees(value) +
    " for " +
    fund.title +
    ". Please share the approved giving route and receipt information.";

  useEffect(() => {
    heading.current?.focus();
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(
        "To: " + email + "\nSubject: " + subject + "\n\n" + body,
      );
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  }

  return (
    <motion.div
      {...slide(1)}
      role="region"
      aria-labelledby="dn-review-title"
    >
      <button type="button" className="dn-back" onClick={onBack}>
        <ArrowLeft size={16} aria-hidden="true" /> Edit gift
      </button>
      <h2 id="dn-review-title" ref={heading} tabIndex={-1}>
        Review your gift
      </h2>
      <p className="dn-total">
        {rupees(value)}
        {monthly && <span> / month</span>}
      </p>
      <dl className="dn-dl">
        <div>
          <dt>Frequency</dt>
          <dd>{kind}</dd>
        </div>
        <div>
          <dt>Supports</dt>
          <dd>{fund.title}</dd>
        </div>
        {monthly && (
          <div>
            <dt>Over 12 months</dt>
            <dd>{rupees(value * 12)}</dd>
          </div>
        )}
      </dl>
      <p className="dn-context">{fund.support}</p>
      <div className="dn-notice">
        <strong>Online payment isn’t available yet.</strong>
        Email your selection and the Foundation will reply with giving
        instructions, donor eligibility and receipt details.
      </div>
      <a className="btn primary dn-submit" href={enquire(subject, body)}>
        <Mail size={18} aria-hidden="true" /> Email the Foundation
      </a>
      <button type="button" className="dn-copy" onClick={copy}>
        {copied === "done" ? (
          <Check size={16} aria-hidden="true" />
        ) : (
          <Copy size={16} aria-hidden="true" />
        )}
        {copied === "done" ? "Gift details copied" : "Copy gift details"}
      </button>
      <p className="dn-fine" aria-live="polite">
        {copied === "failed" ? (
          <>
            Copying isn’t available here. Email{" "}
            <a href={"mailto:" + email}>{email}</a>.
          </>
        ) : (
          <>
            Prefer to talk? Call <a href={phone.href}>{phone.label}</a>.
          </>
        )}
      </p>
    </motion.div>
  );
}

// Loads YouTube only when the visitor presses play.
function YouTubeVideo({ id, title }) {
  const [playing, setPlaying] = useState(false);
  const frame = useRef(null);
  useEffect(() => {
    if (playing) frame.current?.focus();
  }, [playing]);
  return (
    <div className="dn-video">
      {playing ? (
        <iframe
          ref={frame}
          src={
            "https://www.youtube-nocookie.com/embed/" +
            id +
            "?autoplay=1&rel=0&modestbranding=1"
          }
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={"Play video: " + title}
        >
          <img
            src={"https://i.ytimg.com/vi/" + id + "/maxresdefault.jpg"}
            alt=""
            loading="lazy"
            decoding="async"
          />
          <span className="dn-play" aria-hidden="true">
            <Play size={28} fill="currentColor" />
          </span>
          <span className="dn-video-label" aria-hidden="true">
            Watch the film
          </span>
        </button>
      )}
    </div>
  );
}

function ShareButtons() {
  const [copied, setCopied] = useState(false);
  const url = location.origin + "/donate";
  const text =
    "Support Holy Redeemer Foundation’s work in education, media, books and meals.";
  const canShare = typeof navigator.share === "function";
  const links = [
    [
      "WhatsApp",
      MessageCircle,
      "https://wa.me/?text=" + encodeURIComponent(text + " " + url),
    ],
    [
      "Facebook",
      Facebook,
      "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url),
    ],
    [
      "X",
      Twitter,
      "https://x.com/intent/tweet?text=" +
        encodeURIComponent(text) +
        "&url=" +
        encodeURIComponent(url),
    ],
  ];
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div className="dn-share-row">
      {canShare && (
        <button
          type="button"
          onClick={() =>
            navigator.share({ title: document.title, text, url }).catch(() => {})
          }
        >
          <Share2 size={17} aria-hidden="true" /> Share
        </button>
      )}
      {links.map(([label, Glyph, href]) => (
        <NewTab key={label} href={href}>
          <Glyph size={17} aria-hidden="true" /> {label}
        </NewTab>
      ))}
      <button type="button" onClick={copyLink}>
        {copied ? (
          <Check size={17} aria-hidden="true" />
        ) : (
          <LinkIcon size={17} aria-hidden="true" />
        )}
        {copied ? "Link copied" : "Copy link"}
      </button>
      <span className="dn-sr" aria-live="polite">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}

const socialIcons = {
  YouTube: Youtube,
  Instagram: Instagram,
  Facebook: Facebook,
  "WhatsApp Channel": MessageCircle,
};
const handle = (href) => {
  const url = new URL(href);
  const first = url.pathname.split("/").filter(Boolean)[0];
  return url.hostname.replace(/^www\./, "") + (first ? "/" + first : "");
};

function SocialLinks() {
  return (
    <ul className="dn-social">
      {Object.entries(social).map(([label, href]) => {
        const Glyph = socialIcons[label] || Globe;
        return (
          <li key={label}>
            <NewTab
              href={href}
              data-network={label.split(" ")[0].toLowerCase()}
            >
              <span className="dn-social-icon">
                <Glyph size={19} aria-hidden="true" />
              </span>
              <span>
                <strong>{label}</strong>
                <small>{handle(href)}</small>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </NewTab>
          </li>
        );
      })}
    </ul>
  );
}

const faqs = [
  [
    "Is payment taken on this page?",
    <p>
      No. Online payment isn’t available yet. When you review your gift, you
      can email your selection to the Foundation, and HRF will reply with the
      approved way to give.
    </p>,
  ],
  [
    "Can I choose what my gift supports?",
    <p>
      Yes. Choose one of HRF’s initiatives or its media programmes, or pick
      “Where most needed” to let the Foundation direct your gift.
    </p>,
  ],
  [
    "Can I give a different amount?",
    <p>
      Yes. Choose a suggested amount or enter your own in whole rupees.
    </p>,
  ],
  [
    "How do monthly gifts work?",
    <p>
      Choose Monthly and send your selection to HRF. The Foundation will share
      how recurring gifts are arranged. To change or stop a monthly gift,
      contact the donor team by email or phone.
    </p>,
  ],
  [
    "Will I receive a receipt?",
    <p>
      Ask about receipts when you email HRF. The Foundation will confirm donor
      eligibility and receipt requirements before you give.
    </p>,
  ],
  [
    "Who is Holy Redeemer Foundation?",
    <p>
      HRF is a Section 8 charitable nonprofit rooted in Catholic and Christian
      values, based in Bengaluru. <a href="/about">Read about the Foundation</a>
      .
    </p>,
  ],
  [
    "Are store purchases and subscriptions donations?",
    <p>
      No. Store purchases and magazine subscriptions are sales handled by
      Sanctus Redemptor Private Limited, not gifts to HRF. See{" "}
      <a href="/publications">Publications &amp; store</a>.
    </p>,
  ],
  [
    "How do I request a Mass intention?",
    <p>
      Use the <a href="/faith/mass-intention">Mass intention</a> page. See also
      the <a href={services.refunds}>refund and cancellation policy</a> and{" "}
      <a href={services.privacy}>privacy policy</a>.
    </p>,
  ],
];
