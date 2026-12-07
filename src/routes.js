import { initiatives, pathFor, programmes } from "./content.js";
export const titles = {
  "/": "Home",
  "/about": "About",
  "/our-work": "Our Work",
  "/watch-listen": "Watch & Listen",
  "/impact": "Impact",
  "/faith": "Catholic Faith",
  "/faith/mass-intention": "Mass intentions",
  "/get-involved": "Get Involved",
  "/contact": "Contact",
  "/donate": "Donate",
  "/publications": "Publications and store",
  "/photo-credits": "Photography",
  ...Object.fromEntries(initiatives.map((i) => [pathFor(i), i.title])),
  ...Object.fromEntries(
    programmes.map((p) => ["/watch-listen/" + p.slug, p.title]),
  ),
};
export const aliases = {
  "/about-us": "/about",
  "/our-team": "/about#team",
  "/about/team": "/about#team",
  "/about/partners": "/about#partners",
  "/mass-intention": "/faith/mass-intention",
  "/coming-soon": "/",
  "/recurring-donations": "/donate?frequency=monthly",
  "/Radio": "/watch-listen#radio",
  "/kannada-radio": "/watch-listen#radio",
  "/podcast": "/watch-listen#radio",
  ...Object.fromEntries(
    ["kannada", "tamil", "telugu", "hindi"].map((l) => [
      "/" + l,
      "/watch-listen#radio",
    ]),
  ),
  "/chanel": "https://theholyredeemer.org/tv",
  ...Object.fromEntries(
    [200, 500, 1000, 2000, 5000, 10000].map((n) => [
      "/donate" + n,
      "/donate?frequency=monthly&amount=" + n,
    ]),
  ),
};
