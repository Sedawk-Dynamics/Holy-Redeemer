import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { aliases, titles } from "../src/routes.js";
const html = await readFile("dist/index.html", "utf8");
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
for (const [route, title] of Object.entries(titles)) {
  if (route === "/") continue;
  const folder = join("dist", route);
  await mkdir(folder, { recursive: true });
  await writeFile(
    join(folder, "index.html"),
    html.replace(
      "<title>Holy Redeemer Foundation</title>",
      "<title>" + escape(title) + " | Holy Redeemer Foundation</title>",
    ),
  );
}
for (const [route, target] of Object.entries(aliases)) {
  const folder = join("dist", route);
  await mkdir(folder, { recursive: true });
  await writeFile(
    join(folder, "index.html"),
    '<!doctype html><html lang="en"><meta charset="utf-8"><title>Continue to Holy Redeemer Foundation</title><meta http-equiv="refresh" content="0;url=' +
      escape(target) +
      '"><p><a href="' +
      escape(target) +
      '">Continue to the Foundation</a></p></html>',
  );
}
await writeFile("dist/404.html", html);
