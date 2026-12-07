import React, { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import {
  channels,
  email,
  enquire,
  initiatives,
  newsletter,
  oldSite,
  origin,
  pathFor,
  programmes,
  social,
} from "./content";
import {
  Button,
  GivingBand,
  Icon,
  Kicker,
  LinkRow,
  PageIntro,
  Photo,
  ProgrammeLinks,
  SectionTitle,
  WorkGrid,
} from "./ui";
import photos from "./photos.json";

export function Work() {
  return (
    <>
      <PageIntro eye="Our work" title="Faith put into practice.">
        Meet the people and purposes at the heart of our four charitable
        initiatives.
      </PageIntro>
      <div className="section container">
        <WorkGrid />
      </div>
      <GivingBand />
    </>
  );
}
export function Initiative({ item }) {
  return (
    <>
      <PageIntro eye={item.category} title={item.title}>
        {item.intro}
      </PageIntro>
      <section className="section container detail-grid">
        <Photo id={item.image} />
        <div className="prose">
          <h2>Who it serves</h2>
          <p>{item.people}</p>
          <h2>What support makes possible</h2>
          <p>{item.support}</p>
          <div className="actions">
            <Button href={"/donate?fund=" + item.slug} icon="heart">
              Support this work
            </Button>
            <a href="/our-work" className="text-link">
              All initiatives
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
export function About() {
  return (
    <>
      <PageIntro
        eye="About the Foundation"
        title="Faith in the service of people."
      >
        Holy Redeemer Foundation is a Section 8 charitable nonprofit rooted in
        Catholic and Christian values.
      </PageIntro>
      <section className="section container detail-grid">
        <Photo id="education" />
        <div className="prose">
          <Kicker>Who we are</Kicker>
          <h2>The Foundation’s work</h2>
          <p>
            HRF serves children, learners and communities through education,
            media training, book distribution and meals. Our Catholic ministries
            give people a way to take part in Mass, pray and learn about their
            faith.
          </p>
          <p>
            Our media work grew out of the Redemptorist Province of Bangalore’s
            ministry of communication. Today, video, audio and social programmes
            make those conversations accessible across generations.
          </p>
          <a className="text-link" href="/our-work">
            Explore our work
          </a>
        </div>
      </section>
      <section className="muted">
        <div className="container section prose narrow" id="partners">
          <Kicker>Our partners</Kicker>
          <h2>Working with Sanctus Redemptor</h2>
          <p>
            Holy Redeemer Foundation leads the charitable, educational and
            nonprofit work. HRF commissions and owns its apps. Sanctus Redemptor
            Private Limited develops them for the Foundation as a client, just
            as it serves Liguori.
          </p>
          <p>
            For some products HRF helped conceive or create, Sanctus Redemptor
            handles publishing, marketing and sales. Purchases go through the
            commercial store. Charitable gifts go to the Foundation.
          </p>
          <a className="text-link" href="/publications">
            Publications &amp; commercial store
          </a>
        </div>
      </section>
      <section className="container section two-features">
        <div id="team">
          <h2>Our team</h2>
          <p>
            For introductions to the people responsible for education, media or
            community work, contact the Foundation in Bengaluru.
          </p>
          <a className="text-link" href="/contact">
            Contact HRF
          </a>
        </div>
        <div>
          <h2>Work alongside us</h2>
          <p>
            Schools, parishes, organisations and volunteers can bring their
            experience to the Foundation’s work.
          </p>
          <a className="text-link" href="/get-involved">
            Get involved
          </a>
        </div>
      </section>
    </>
  );
}
export function Watch() {
  return (
    <>
      <PageIntro eye="Watch & listen" title="Conversations with purpose.">
        Our video, audio and social programmes offer older adults, young people
        and families a place to learn and reflect.
      </PageIntro>
      <div className="container section media-layout">
        <div className="media-intro">
          <Photo id="media" />
          <div>
            <Kicker>Our programmes</Kicker>
            <h2>Stories across generations.</h2>
          </div>
        </div>
        <ProgrammeLinks />
      </div>
      <div className="muted">
        <section className="container section">
          <SectionTitle eye="Ministry hub" title="Find your channel." />
          {channels.map((c) => (
            <LinkRow key={c.url} href={c.url} title={c.title} icon={c.icon}>
              {c.text}
            </LinkRow>
          ))}
          <LinkRow
            href="/faith"
            title="Mass, prayer & faith formation"
            icon="faith"
          >
            Explore the Foundation’s Catholic offerings.
          </LinkRow>
        </section>
      </div>
      <section className="container section two-features">
        <div id="radio">
          <Kicker>Audio ministries</Kicker>
          <h2>Radio &amp; podcasts</h2>
          <p>
            Listen to Holy Redeemer Radio in Kannada, Tamil, Telugu and Hindi.
            Explore homilies and talk shows in the podcast library.
          </p>
          <div className="actions">
            <a href={origin + "/listen/radio"} className="text-link">
              Open radio
            </a>
            <a href={origin + "/listen/podcast"} className="text-link">
              Browse podcasts
            </a>
          </div>
        </div>
        <div>
          <Kicker>Social channels</Kicker>
          <h2>Follow the conversation</h2>
          <div className="link-chips">
            {Object.entries(social).map(([l, u]) => (
              <a key={l} href={u}>
                {l}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
export function Programme({ item }) {
  return (
    <>
      <PageIntro eye={item.audience} title={item.title}>
        {item.description}
      </PageIntro>
      <section className="container section detail-grid">
        <Photo id="media" />
        <div className="prose">
          <h2>Find the programme</h2>
          <p>
            Look for {item.title} on the Foundation’s YouTube channel, or
            explore the Holy Redeemer audio library.
          </p>
          <div className="actions">
            <Button
              icon="tv"
              href={
                social.YouTube +
                "/search?query=" +
                encodeURIComponent(item.title)
              }
            >
              Find on YouTube
            </Button>
            <a href={origin + "/listen/podcast"} className="text-link">
              Podcast library
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
export function Faith() {
  return (
    <>
      <PageIntro eye="Catholic faith" title="A place for prayer.">
        Take part in Mass, bring an intention to prayer and explore the Catholic
        faith at home or at school.
      </PageIntro>
      <section className="container section detail-grid">
        <Photo id="faith" />
        <div>
          <LinkRow
            href={social.YouTube + "/streams"}
            title="Mass broadcasts"
            icon="tv"
          >
            Visit the Foundation’s livestream and recent broadcasts.
          </LinkRow>
          <LinkRow
            href={origin + "/prayer/"}
            title="Prayer & prayer requests"
            icon="faith"
          >
            Open Holy Redeemer Prayer.
          </LinkRow>
          <LinkRow
            href="/faith/mass-intention"
            title="Request a Mass intention"
            icon="heart"
          >
            Arrange an intention through the existing ministry.
          </LinkRow>
          <LinkRow
            href="/our-work/faith-champs"
            title="Faith formation for children"
            icon="book"
          >
            Discover Faith Champs for schoolchildren.
          </LinkRow>
        </div>
      </section>
    </>
  );
}
export function Mass() {
  return (
    <>
      <PageIntro eye="Catholic faith" title="Mass intentions.">
        Bring an intention for a person or community to the Foundation’s Mass
        ministry.
      </PageIntro>
      <section className="container section prose narrow">
        <h2>Make a request</h2>
        <p>
          Use HRF’s existing Mass intention page to provide the details of your
          request. The ministry manages any offering associated with the
          intention.
        </p>
        <Button href={oldSite + "/mass-intention"} icon="faith">
          Open Mass intention request
        </Button>
      </section>
    </>
  );
}
export function Impact() {
  return (
    <>
      <PageIntro eye="Impact" title="From the Foundation.">
        Read the Foundation’s own account of its work and ministry in the Holy
        Redeemer newsletter.
      </PageIntro>
      <section className="container section two-features" id="newsletters">
        <div>
          <Kicker>Newsletter archive</Kicker>
          <h2>September 2026</h2>
          <p>
            Open the full issue of the Holy Redeemer newsletter for community
            news, reflections and features.
          </p>
          <Button href={newsletter} icon="file">
            Read the newsletter (PDF)
          </Button>
        </div>
        <div>
          <Kicker>Community voices</Kicker>
          <h2>In members’ words</h2>
          <p>
            On the earlier HRF website, members share how televised Mass and
            faith programmes fit into daily life, including times when they
            cannot travel to church.
          </p>
          <a className="text-link" href={oldSite + "/"}>
            Read the original testimonials
          </a>
        </div>
      </section>
      <GivingBand />
    </>
  );
}
export function Involved() {
  return (
    <>
      <PageIntro eye="Get involved" title="Bring your gifts to the work.">
        Share your time, connect your school or parish, or stay in touch with
        the Foundation.
      </PageIntro>
      <section className="container section columns">
        {[
          [
            "Volunteer",
            "Offer your teaching, writing, production or community-service skills. Tell us what you enjoy doing and when you can help.",
            "Enquire about volunteering",
            "Volunteering with Holy Redeemer Foundation",
            "serve",
          ],
          [
            "Partner with HRF",
            "If you represent a school, parish or organisation, introduce your community and the work you would like to explore together.",
            "Discuss a partnership",
            "Partnership enquiry",
            "globe",
          ],
          [
            "Receive the newsletter",
            "Email the Foundation to request newsletter updates. You can also read the latest available issue online.",
            "Request newsletter updates",
            "Please send me HRF newsletter updates",
            "mail",
          ],
        ].map(([title, desc, cta, subject, icon]) => (
          <article className="feature-card" key={title}>
            <Icon name={icon} />
            <h2>{title}</h2>
            <p>{desc}</p>
            <a className="text-link" href={enquire(subject)}>
              {cta}
            </a>
          </article>
        ))}
      </section>
      <GivingBand />
    </>
  );
}
export function Contact() {
  return (
    <>
      <PageIntro eye="Contact" title="Talk to the Foundation.">
        Reach the HRF team in Bengaluru for programme, volunteering and donor
        enquiries.
      </PageIntro>
      <section className="container section two-features">
        <div>
          <h2>Contact the team</h2>
          <p>
            <a href={"mailto:" + email}>{email}</a>
          </p>
          <p>
            <a href="tel:+917625088500">+91 76250 88500</a>
          </p>
        </div>
        <div>
          <h2>Our address</h2>
          <p>
            Redemptorist Media Center, Liguori Bhavan
            <br />
            #8 John Armstrong Road, Thomas Town Post
            <br />
            Bengaluru, India 560084
          </p>
        </div>
      </section>
    </>
  );
}
export function Publications() {
  return (
    <>
      <PageIntro
        eye="Publications & commercial store"
        title="Books and publications."
      >
        Browse publications and subscription options. Orders and payments for
        purchases go through the commercial service.
      </PageIntro>
      <div className="section container narrow">
        <LinkRow href={origin + "/store/"} title="Commercial store" icon="book">
          Browse products and purchases.
        </LinkRow>
        <LinkRow
          href={origin + "/files/liguorian-international-2026-06-07.pdf"}
          title="Liguorian International"
          icon="file"
        >
          Read the June–July 2026 digital edition (PDF).
        </LinkRow>
        <LinkRow
          href={origin + "/liguorian-subscription"}
          title="Magazine subscription"
          icon="book"
        >
          Open the existing commercial subscription service.
        </LinkRow>
        <LinkRow href="/donate" title="Charitable giving" icon="heart">
          Support the work of Holy Redeemer Foundation.
        </LinkRow>
      </div>
    </>
  );
}
export function Credits() {
  return (
    <>
      <PageIntro eye="Photography" title="Photo credits.">
        These licensed photographs illustrate the themes of the first review.
        HRF programme photography will follow once permissions are confirmed.
      </PageIntro>
      <div className="container section credits">
        {Object.entries(photos).map(([k, p]) => (
          <article key={k}>
            <Photo id={k} />
            <div>
              <h3>{p.photographer}</h3>
              <p>{p.alt}</p>
              <a href={p.sourceUrl}>Original photograph</a> ·{" "}
              <a href={p.licenseUrl}>Pexels licence</a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

const amounts = [200, 500, 1000, 2000, 5000, 10000];
const format = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(n);
export function Donate() {
  const params = new URLSearchParams(location.search);
  const [monthly, setMonthly] = useState(params.get("frequency") === "monthly"),
    [amount, setAmount] = useState(
      amounts.includes(Number(params.get("amount")))
        ? Number(params.get("amount"))
        : 1000,
    ),
    [custom, setCustom] = useState(""),
    [review, setReview] = useState(false);
  const funds = [
    ["general", "Where most needed"],
    ...initiatives.map((i) => [i.slug, i.title]),
    ["media", "Media programmes"],
  ];
  const [fund, setFund] = useState(
    funds.some(([id]) => id === params.get("fund"))
      ? params.get("fund")
      : "general",
  );
  const value = amount === "custom" ? Number(custom) : amount,
    frequency = monthly ? "Monthly" : "One-time",
    purpose = funds.find(([key]) => key === fund)[1];
  const support =
    initiatives.find((i) => i.slug === fund)?.support ||
    (fund === "media"
      ? "Support helps bring educational video, audio and social content to different audiences."
      : "Support can help HRF prepare meals, source books and bring learning opportunities to its communities.");
  return (
    <>
      <div className="container giving-page">
        <div className="giving-story">
          <a className="breadcrumb" href="/">
            Home
          </a>
          <Kicker>Donate to HRF</Kicker>
          <h1>
            Give with
            <br />
            <em>purpose.</em>
          </h1>
          <p>
            Help Holy Redeemer Foundation bring books to schoolchildren, meals
            to neighbours and education to learners.
          </p>
          <Photo id="meals" />
          <p className="image-note">
            Illustrative photography · <a href="/photo-credits">Credits</a>
          </p>
        </div>
        <div className="gift-panel">
          {review ? (
            <div
              className="gift-summary"
              role="region"
              aria-label="Your gift selection"
            >
              <button className="back" onClick={() => setReview(false)}>
                <ArrowLeft size={16} /> Edit selection
              </button>
              <Kicker>Giving preview</Kicker>
              <h2>Your gift selection</h2>
              <p className="gift-total">{format(value)}</p>
              <dl>
                <div>
                  <dt>Frequency</dt>
                  <dd>{frequency}</dd>
                </div>
                <div>
                  <dt>Purpose</dt>
                  <dd>{purpose}</dd>
                </div>
              </dl>
              <p>{support}</p>
              <p className="notice">
                No payment has been taken. Ask HRF about giving instructions,
                eligibility and receipts using the email link below.
              </p>
              <Button
                href={enquire(
                  frequency + " gift enquiry",
                  "I would like to ask about a " +
                    frequency.toLowerCase() +
                    " gift of " +
                    format(value) +
                    " for " +
                    purpose +
                    ". Please share the approved giving route and receipt information.",
                )}
                icon="mail"
              >
                Email the Foundation
              </Button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setReview(true);
              }}
            >
              <Kicker>Support the mission</Kicker>
              <h2>Choose your gift</h2>
              <fieldset>
                <legend>Giving frequency</legend>
                <div className="segmented">
                  {["One-time", "Monthly"].map((f, i) => (
                    <button
                      type="button"
                      key={f}
                      aria-pressed={monthly === Boolean(i)}
                      onClick={() => setMonthly(Boolean(i))}
                    >
                      {monthly === Boolean(i) && <Check size={15} />} {f}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>Amount in Indian rupees</legend>
                <div className="amounts">
                  {amounts.map((n) => (
                    <button
                      type="button"
                      aria-pressed={amount === n}
                      onClick={() => setAmount(n)}
                      key={n}
                    >
                      {format(n)}
                    </button>
                  ))}
                </div>
                <button
                  className="custom"
                  type="button"
                  aria-pressed={amount === "custom"}
                  onClick={() => setAmount("custom")}
                >
                  Enter a custom amount
                </button>
                {amount === "custom" && (
                  <label className="field">
                    Custom amount (₹)
                    <input
                      autoFocus
                      required
                      type="number"
                      min="0.01"
                      step="0.01"
                      inputMode="decimal"
                      value={custom}
                      onChange={(e) => setCustom(e.target.value)}
                    />
                  </label>
                )}
              </fieldset>
              <label className="field">
                What would you like to support?
                <select value={fund} onChange={(e) => setFund(e.target.value)}>
                  {funds.map(([k, l]) => (
                    <option key={k} value={k}>
                      {l}
                    </option>
                  ))}
                </select>
              </label>
              <p className="fund-context">{support}</p>
              <button className="btn primary wide" type="submit">
                <Icon name="heart" size={17} />
                Review gift selection
              </button>
              <small className="form-note">
                First-review preview. Payment collection is pending HRF
                approval.
              </small>
            </form>
          )}
        </div>
      </div>
      <section className="muted">
        <div className="container section two-features">
          <div>
            <Kicker>Donor information</Kicker>
            <h2>Before you give</h2>
            <p>
              HRF is a Section 8 charitable nonprofit. Contact the Foundation
              for current donor eligibility, recurring gift arrangements and
              receipt requirements.
            </p>
            <a className="text-link" href="/contact">
              Contact the donor team
            </a>
          </div>
          <div>
            <h2>Policies &amp; other payments</h2>
            <p>
              <a href={origin + "/refund-policy"}>
                Current refund and cancellation policy
              </a>
              <br />
              <a href={origin + "/privacy-policy"}>Current privacy policy</a>
            </p>
            <p>
              For product purchases, visit the{" "}
              <a href="/publications">commercial store</a>. For a Mass
              intention, visit the{" "}
              <a href="/faith/mass-intention">Mass ministry</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
