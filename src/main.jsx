import React from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import "./style.css";
import { initiatives, pathFor, programmes } from "./content";
import { aliases, titles } from "./routes";
import { Button, Header, Footer, Home, PageIntro } from "./ui";
import {
  Work,
  Initiative,
  About,
  Watch,
  Programme,
  Faith,
  Mass,
  Impact,
  Involved,
  Contact,
  Publications,
  Credits,
} from "./pages";
import { Donate } from "./donate";
import { Gallery } from "./gallery";

const path = location.pathname.replace(/\/+$/, "") || "/";
const pages = {
  "/": Home,
  "/our-work": Work,
  "/about": About,
  "/watch-listen": Watch,
  "/gallery": Gallery,
  "/faith": Faith,
  "/faith/mass-intention": Mass,
  "/impact": Impact,
  "/get-involved": Involved,
  "/contact": Contact,
  "/publications": Publications,
  "/photo-credits": Credits,
  "/donate": Donate,
};
function CurrentPage() {
  const Page = pages[path];
  if (Page) return <Page />;
  const initiative = initiatives.find((i) => pathFor(i) === path);
  if (initiative) return <Initiative item={initiative} />;
  const programme = programmes.find((p) => "/watch-listen/" + p.slug === path);
  if (programme) return <Programme item={programme} />;
  return (
    <>
      <PageIntro eye="Page unavailable" title="Page not found.">
        Use the navigation to find the Foundation’s work, ministries and giving
        information.
      </PageIntro>
      <div className="container section">
        <Button href="/">Return home</Button>
      </div>
    </>
  );
}
if (aliases[path]) location.replace(aliases[path]);
else {
  document.title =
    (path === "/" ? "" : (titles[path] || "Page not found") + " | ") +
    "Holy Redeemer Foundation";
  createRoot(document.getElementById("root")).render(
    <MotionConfig reducedMotion="user">
      <Header />
      <main id="main" tabIndex="-1">
        <CurrentPage />
      </main>
      <Footer />
    </MotionConfig>,
  );
  if (location.hash)
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        document
          .getElementById(decodeURIComponent(location.hash.slice(1)))
          ?.scrollIntoView(),
      ),
    );
}
