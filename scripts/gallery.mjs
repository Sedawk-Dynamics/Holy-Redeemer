// Adds videos to the Gallery page carousel.
//
//   npm run gallery:add -- "path/to/St Gerards Kitchen.mp4" more.mov ...
//
// Each file is compressed for the web (H.264, at most 720px wide, starts
// playing before it has fully downloaded) into public/media/gallery/, with a
// poster frame beside it, and listed in src/gallery.json. Edit the title,
// caption, date (YYYY-MM-DD) and instagram link there afterwards. Adding a
// file with the same name again replaces its video and keeps its details.
// Needs ffmpeg and ffprobe on the PATH.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";

const files = process.argv.slice(2);
if (!files.length) {
  console.error('Usage: npm run gallery:add -- "video file" [more files]');
  process.exit(1);
}
const folder = "public/media/gallery";
const list = "src/gallery.json";
mkdirSync(folder, { recursive: true });
const reels = JSON.parse(readFileSync(list, "utf8"));
const ffmpeg = (...args) =>
  execFileSync("ffmpeg", ["-y", "-v", "error", ...args], { stdio: "inherit" });

for (const file of files) {
  const name = basename(file, extname(file));
  const slug =
    name
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "reel";
  const video = join(folder, slug + ".mp4");
  const poster = join(folder, slug + ".webp");
  ffmpeg(
    "-i", file,
    "-vf", "scale='min(720,iw)':-2",
    "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "96k",
    "-movflags", "+faststart",
    video,
  );
  // A representative frame from the opening seconds, not a black first frame.
  ffmpeg(
    "-i", video,
    "-vf", "thumbnail=90", "-frames:v", "1",
    "-c:v", "libwebp", "-quality", "78",
    poster,
  );
  const [width, height] = execFileSync("ffprobe", [
    "-v", "error", "-select_streams", "v:0",
    "-show_entries", "stream=width,height", "-of", "csv=p=0", video,
  ])
    .toString()
    .trim()
    .split(",")
    .map(Number);

  const entry = {
    title: name.replace(/[-_]+/g, " ").replace(/^./, (c) => c.toUpperCase()),
    caption: "",
    date: "",
    instagram: "",
    video: "/media/gallery/" + slug + ".mp4",
    poster: "/media/gallery/" + slug + ".webp",
  };
  const existing = reels.findIndex((r) => r.video === entry.video);
  if (existing === -1) reels.push(entry);
  else reels[existing] = { ...entry, ...reels[existing] };

  const mb = (statSync(video).size / 1048576).toFixed(1);
  console.log(`${existing === -1 ? "added" : "updated"}  ${entry.video}  ${width}x${height}, ${mb} MB`);
  if (width > height)
    console.warn("  This video is landscape. The carousel shows portrait reels, so its sides will be cropped.");
}
writeFileSync(list, JSON.stringify(reels, null, 2) + "\n");
console.log(`\n${reels.length} reels in ${list}. Add titles, captions, dates and Instagram links there.`);
