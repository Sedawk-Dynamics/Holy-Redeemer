import React from "react";
import { motion } from "framer-motion";
import {
  channels,
  email,
  enquire,
  initiatives,
  newsletter,
  pathFor,
  phone,
  services,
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
  useScrollMotion,
} from "./ui";
import photos from "./photos.json";

function PhotoBanner({ id }) {
  const { reveal, settle } = useScrollMotion();
  return (
    <motion.div className="photo-banner" {...reveal()}>
      <motion.div className="photo-banner-inner" {...settle}>
        <Photo id={id} loading="eager" />
      </motion.div>
      {photos[id].illustrative && (
        <a className="image-label" href="/photo-credits">
          <span /> Illustrative photo
        </a>
      )}
    </motion.div>
  );
}

export function Work() {
  return (
    <>
      <PageIntro eye="Our work" title="Faith put into practice.">
        Four charitable initiatives, and the people at their heart.
      </PageIntro>
      <div className="section container">
        <WorkGrid />
      </div>
      <GivingBand />
    </>
  );
}
export function Initiative({ item }) {
  const { reveal } = useScrollMotion();
  return (
    <>
      <PageIntro eye={item.category} title={item.title}>
        {item.intro}
      </PageIntro>
      <section className="container initiative">
        <PhotoBanner id={item.image} />
        <div className="initiative-facts">
          <motion.div {...reveal(0)}>
            <Icon name="serve" />
            <h2>Who it serves</h2>
            <p>{item.people}</p>
          </motion.div>
          <motion.div {...reveal(1)}>
            <Icon name="heart" />
            <h2>What support makes possible</h2>
            <p>{item.support}</p>
          </motion.div>
        </div>
        <div className="actions">
          <Button href={"/donate?fund=" + item.slug} icon="heart">
            Support this work
          </Button>
          <a href="/our-work" className="text-link">
            All initiatives
          </a>
        </div>
      </section>
    </>
  );
}
export function About() {
  const { reveal } = useScrollMotion();
  const areas = [
    ...initiatives.map((i) => [i.title, pathFor(i), i.icon]),
    ["Media programmes", "/watch-listen", "tv"],
    ["Mass & prayer", "/faith", "faith"],
  ];
  return (
    <>
      <PageIntro
        eye="About the Foundation"
        title="Faith in the service of people."
      >
        A Section 8 charitable nonprofit rooted in Catholic and Christian
        values.
      </PageIntro>
      <section className="section container about-grid">
        <div className="prose">
          <Kicker>Who we are</Kicker>
          <h2>The Foundation’s work</h2>
          <p>
            HRF serves children, learners and communities through education,
            media training, books and meals. Its Catholic ministries help people
            take part in Mass, pray and grow in faith.
          </p>
          <p>
            The media work grew from the Redemptorist Province of Bangalore’s
            ministry of communication.
          </p>
        </div>
        <ul className="area-grid" aria-label="What we do">
          {areas.map(([title, href, icon], n) => (
            <motion.li key={href} {...reveal(n)}>
              <a href={href}>
                <Icon name={icon} size={26} />
                <span>{title}</span>
              </a>
            </motion.li>
          ))}
        </ul>
      </section>
      <section className="muted">
        <div className="container section" id="partners">
          <SectionTitle
            eye="Our partners"
            title="Working with Sanctus Redemptor."
          />
          <div className="roles">
            <motion.div {...reveal(0)}>
              <h3>Holy Redeemer Foundation</h3>
              <ul>
                <li>Charitable programmes and donations</li>
                <li>Editorial and production work on Liguorian International</li>
                <li>Commissions and owns its apps</li>
              </ul>
            </motion.div>
            <motion.div {...reveal(1)}>
              <h3>Sanctus Redemptor Private Limited</h3>
              <ul>
                <li>Sales and marketing, including Liguorian International</li>
                <li>Store purchases and subscriptions</li>
                <li>Develops HRF’s apps as a client service</li>
              </ul>
            </motion.div>
          </div>
          <p className="roles-note">
            Purchases are not donations. Gifts to the Foundation are made on the{" "}
            <a href="/donate">Donate page</a>.
          </p>
        </div>
      </section>
      <section className="container section two-features">
        <motion.div id="team" {...reveal(0)}>
          <h2>Our team</h2>
          <p>
            For introductions to the education, media or community teams,
            contact the Foundation.
          </p>
          <a className="text-link" href="/contact">
            Contact HRF
          </a>
        </motion.div>
        <motion.div {...reveal(1)}>
          <h2>Work alongside us</h2>
          <p>Schools, parishes, organisations and volunteers are welcome.</p>
          <a className="text-link" href="/get-involved">
            Get involved
          </a>
        </motion.div>
      </section>
    </>
  );
}
export function Watch() {
  const { reveal, settle } = useScrollMotion();
  return (
    <>
      <PageIntro eye="Watch & listen" title="Conversations with purpose.">
        Video, audio and social programmes for older adults, young people and
        families.
      </PageIntro>
      <div className="container section media-layout">
        <motion.div className="media-intro" {...reveal()}>
          <motion.div className="media-photo" {...settle}>
            <Photo id="media" />
          </motion.div>
          <div>
            <Kicker>Our programmes</Kicker>
            <h2>Stories across generations.</h2>
          </div>
        </motion.div>
        <ProgrammeLinks />
      </div>
      <div className="muted">
        <section className="container section">
          <SectionTitle eye="Ministry hub" title="Find your channel." />
          {channels.map((c, n) => (
            <LinkRow
              key={c.url}
              href={c.url}
              title={c.title}
              icon={c.icon}
              image={c.image}
              service={c.service}
              index={n}
            >
              {c.text}
            </LinkRow>
          ))}
          <LinkRow
            href="/faith"
            title="Mass, prayer & faith formation"
            icon="faith"
            index={3}
          >
            Explore the Foundation’s Catholic offerings.
          </LinkRow>
        </section>
      </div>
      <section className="container section two-features">
        <motion.div id="radio" {...reveal(0)}>
          <Kicker>Audio ministries</Kicker>
          <h2>Radio &amp; podcasts</h2>
          <p>
            Holy Redeemer Radio in Kannada, Tamil, Telugu and Hindi, plus
            homilies and talk shows.
          </p>
          <div className="actions">
            <a href={services.radio} className="text-link">
              Open the radio player
            </a>
            <a href={services.podcasts} className="text-link">
              Browse the podcast library
            </a>
          </div>
        </motion.div>
        <motion.div {...reveal(1)}>
          <Kicker>Social channels</Kicker>
          <h2>Follow the conversation</h2>
          <div className="link-chips">
            {Object.entries(social).map(([l, u]) => (
              <a key={l} href={u}>
                {l}
              </a>
            ))}
          </div>
        </motion.div>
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
            Watch {item.title} on the Holy Redeemer YouTube channel, or listen
            in the podcast library.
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
            <a href={services.podcasts} className="text-link">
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
        Take part in Mass, bring an intention to prayer and explore the faith at
        home or at school.
      </PageIntro>
      <section className="container section detail-grid">
        <Photo id="faith" />
        <div>
          <LinkRow
            href={social.YouTube + "/streams"}
            title="Mass broadcasts"
            icon="tv"
            service="YouTube"
          >
            Watch the livestream and recent broadcasts.
          </LinkRow>
          <LinkRow
            href={services.prayer}
            title="Prayer & prayer requests"
            icon="faith"
            service="the prayer app"
            index={1}
          >
            Open Holy Redeemer Prayer.
          </LinkRow>
          <LinkRow
            href="/faith/mass-intention"
            title="Request a Mass intention"
            icon="heart"
            index={2}
          >
            Arrange an intention through the Mass ministry.
          </LinkRow>
          <LinkRow
            href="/our-work/faith-champs"
            title="Faith formation for children"
            icon="book"
            index={3}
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
        Bring an intention for a person or community to the Mass ministry.
      </PageIntro>
      <section className="container section prose narrow">
        <h2>Make a request</h2>
        <p>
          Requests use HRF’s Mass intention form, which also handles any
          offering.
        </p>
        <Button href={services.massIntention} icon="faith">
          Open the Mass intention form
        </Button>
      </section>
    </>
  );
}
export function Impact() {
  const { reveal } = useScrollMotion();
  return (
    <>
      <PageIntro eye="Impact" title="From the Foundation.">
        The Foundation’s own account of its work, in the Holy Redeemer
        newsletter.
      </PageIntro>
      <section className="container section two-features" id="newsletters">
        <motion.div {...reveal(0)}>
          <Kicker>Newsletter archive</Kicker>
          <h2>September 2026</h2>
          <p>Community news, reflections and features.</p>
          <Button href={newsletter} icon="file">
            Read the newsletter (PDF)
          </Button>
        </motion.div>
        <motion.div {...reveal(1)}>
          <Kicker>Community voices</Kicker>
          <h2>Share your story</h2>
          <p>
            Has a Mass broadcast or an HRF programme been part of your life?
            Tell the Foundation.
          </p>
          <a
            className="text-link"
            href={enquire("My story for Holy Redeemer Foundation")}
          >
            Email your story
          </a>
        </motion.div>
      </section>
      <GivingBand />
    </>
  );
}
export function Involved() {
  const { reveal } = useScrollMotion();
  return (
    <>
      <PageIntro eye="Get involved" title="Bring your gifts to the work.">
        Share your time, connect your school or parish, or stay in touch.
      </PageIntro>
      <section className="container section columns">
        {[
          [
            "Volunteer",
            "Teaching, writing, production or community service: tell us how you can help.",
            "Enquire about volunteering",
            "Volunteering with Holy Redeemer Foundation",
            "serve",
          ],
          [
            "Partner with HRF",
            "Schools, parishes and organisations: introduce your community.",
            "Discuss a partnership",
            "Partnership enquiry",
            "globe",
          ],
          [
            "Receive the newsletter",
            "Ask for updates by email, or read the latest issue online.",
            "Request newsletter updates",
            "Please send me HRF newsletter updates",
            "mail",
          ],
        ].map(([title, desc, cta, subject, icon], n) => (
          <motion.article className="feature-card" key={title} {...reveal(n)}>
            <Icon name={icon} />
            <h2>{title}</h2>
            <p>{desc}</p>
            <a className="text-link" href={enquire(subject)}>
              {cta}
            </a>
          </motion.article>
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
        Programme, volunteering and donor enquiries, in Bengaluru.
      </PageIntro>
      <section className="container section two-features">
        <div>
          <h2>Contact the team</h2>
          <p>
            <a href={"mailto:" + email}>{email}</a>
          </p>
          <p>
            <a href={phone.href}>{phone.label}</a>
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
  const { reveal } = useScrollMotion();
  return (
    <>
      <PageIntro eye="Publications & store" title="Books and publications.">
        Liguorian International and the Holy Redeemer Store.
      </PageIntro>
      <section className="container section pub-grid">
        <motion.div className="pub-block" {...reveal(0)}>
          <Kicker>HRF’s contribution</Kicker>
          <h2>Liguorian International</h2>
          <p>
            Holy Redeemer Foundation contributes the editorial and production
            work behind the magazine.
          </p>
          <LinkRow
            href={services.magazine}
            title="June–July 2026 edition"
            icon="file"
            service="a PDF"
            still
          >
            Read the digital edition.
          </LinkRow>
        </motion.div>
        <motion.div className="pub-block" {...reveal(1)}>
          <Kicker>Sales &amp; marketing</Kicker>
          <h2>Buy or subscribe</h2>
          <p>
            Sales, subscriptions and marketing are handled by Sanctus Redemptor
            Private Limited. Purchases are not donations.
          </p>
          <LinkRow
            href={services.subscription}
            title="Magazine subscription"
            icon="book"
            service="the subscription service"
            still
          >
            Subscribe to Liguorian International.
          </LinkRow>
          <LinkRow
            href={services.store}
            title="Holy Redeemer Store"
            icon="book"
            service="store checkout"
            still
          >
            Browse books and products.
          </LinkRow>
        </motion.div>
      </section>
      <section className="muted">
        <div className="container section pub-give">
          <div>
            <Kicker>Giving is separate</Kicker>
            <h2>Support the Foundation.</h2>
            <p>Donations fund HRF’s charitable work, apart from any purchase.</p>
          </div>
          <Button href="/donate" icon="heart">
            Donate to HRF
          </Button>
        </div>
      </section>
    </>
  );
}
export function Credits() {
  return (
    <>
      <PageIntro eye="Photography" title="Photo credits.">
        Licensed photographs used as illustrations until HRF’s own programme
        photography replaces them.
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
