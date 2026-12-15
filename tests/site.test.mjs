import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { projects } from "../dist/content/projects.js";
import { videoDescriptions } from "../dist/content/videoDescriptions.js";

const read = (file) => readFileSync(file, "utf8");
function available(path) {
  assert.ok(statSync(path).size > 0, path);
}

test("Each case study has a unique key, destination, accessible description and media", () => {
  assert.equal(projects.length, 5);
  assert.equal(new Set(projects.map((p) => p.kind)).size, projects.length);
  for (const { kind, href, title } of projects) {
    assert.ok(title && videoDescriptions[kind]);
    assert.equal(new URL(href).protocol, "https:");
    available("dist/video/" + kind + "-poster.jpg");
    const video = readFileSync("dist/video/" + kind + "-demo.mp4");
    assert.equal(video.toString("ascii", 4, 8), "ftyp");
  }
});

test("Pages, local fonts and static module imports resolve in the build", () => {
  for (const page of ["index", "privacy"]) {
    for (const [, url] of read("dist/" + page + ".html").matchAll(
      /(?:src|href)="(\/[^"?]+)[^"]*"/g,
    ))
      available("dist" + url);
  }
  const fonts = [
    ...read("dist/styles/fonts.css").matchAll(/url\((\/fonts\/[^)]+)\)/g),
  ];
  assert.ok(fonts.length);
  for (const [, url] of fonts) available("dist" + url);
  for (const file of readdirSync("dist", { recursive: true }).filter((f) =>
    f.endsWith(".js"),
  )) {
    for (const [, url] of read(join("dist", file)).matchAll(
      /(?:from\s*|import\(\s*)["'`](\.\.?\/[^"'`]+)["'`]/g,
    ))
      available(join("dist", dirname(file), url));
  }
});

test("Enquiry is a local simulation", () => {
  const form = read("dist/components/Enquiry.js");
  assert.match(form, /preventDefault\(\)/);
  assert.match(form, /لم يُرسل أي طلب/);
  assert.doesNotMatch(
    form,
    /fetch\s*\(|XMLHttpRequest|sendBeacon|script\.google\.com/,
  );
});

test("Arabic pages, project metadata and mirrored gallery", () => {
  for (const page of ["index", "privacy"]) {
    assert.match(read("dist/" + page + ".html"), /<html lang="ar" dir="rtl">/);
  }
  for (const project of projects) {
    for (const value of [
      project.title,
      project.text,
      project.cta,
      videoDescriptions[project.kind],
    ]) {
      assert.match(value, /\p{Script=Arabic}/u);
    }
  }
  const app = read("dist/components/App.js");
  assert.match(app, /x: \(\) => t\(\)/);
});

test("The Arabic headline has a CSS entrance independent of font and module loading", () => {
  const html = read("dist/index.html");
  const heading = html.match(/<h1 class="h1 hero-headline">(.*?)<\/h1>/s)?.[1];
  assert.equal(heading?.replace(/<[^>]*>/g, ""), "نبني مواقع تنبض بالحياة.");
  const app = read("dist/components/App.js");
  assert.doesNotMatch(app, /SplitText|document\.fonts\.ready/);
  assert.match(app, /entry\?\.currentTime/);
  const css = read("dist/styles/arabic.css");
  assert.match(css, /prefers-reduced-motion: no-preference/);
  assert.match(css, /@keyframes hero-word-rise/);
  assert.match(css, /@keyframes hero-word-focus/);
  assert.match(css, /var\(--hero-elapsed, 0ms\)\) both/);
});
