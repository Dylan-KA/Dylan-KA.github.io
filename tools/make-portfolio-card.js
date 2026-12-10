#!/usr/bin/env node
// Makes the Portfolio Website card on the home page, "Images/Project Screenshots/Portfolio Website Card.webp":
// the October 2024 slide on the left and the current home page in the light theme on the right, split by
// a diagonal line, with "2024" and "Now" labels.
//
//   node tools/make-portfolio-card.js [<commit>] [--png <file>]
//
// <commit> is the version shown on the right (default HEAD). It is captured with
// tools/capture-design-history.js at --scale 2 --theme light, so run `npm ci` first and have Playwright
// with Chromium. The line takes the light theme's --color-accent and the labels the dark theme's
// --color-bg (at 78%), both read from that commit's css/base.css, so the card follows the palette.
//
// The card is rendered at 1600x900 and encoded with
// `magick card.png -strip -quality 92 -define webp:use-sharp-yuv=true <card>.webp` (needs ImageMagick 7).
// --png <file> saves the rendered PNG there instead, and skips the encode.
const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const SHOTS = path.join(ROOT, "Images/Project Screenshots");
const LEFT = path.join(SHOTS, "Portfolio Website/2024-10.webp"); // 3200x1800
const CARD = path.join(SHOTS, "Portfolio Website Card.webp");

// Where each screenshot sits on the card: card px = s * layout px + (x, y). Layout px are half the
// 3200x1800 source pixels. The right one frames the hero column (avatar, name, tagline, links).
const LEFT_AT = { s: 1.0725, x: 0, y: 0 };
const RIGHT_AT = { s: 1.3625, x: 418, y: -127 };
const LINE_TOP = 899, LINE_BOTTOM = 701.5; // x of the divider at the top and bottom edges

function cssVar(css, selector, name) {
    const start = css.indexOf(selector + " {");
    if (start < 0) throw new Error(`${selector} not found in css/base.css`);
    const block = css.slice(start, css.indexOf("}", start));
    const m = block.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`));
    if (!m) throw new Error(`--${name} not found in ${selector}`);
    return m[1];
}

function rgb(hex) {
    return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ");
}

function dataUrl(file) {
    return `data:image/${path.extname(file).slice(1)};base64,${fs.readFileSync(file).toString("base64")}`;
}

function cardHtml(right, line, pill) {
    const img = (file, at) =>
        `<img src="${dataUrl(file)}" style="left:${at.x}px;top:${at.y}px;width:${1600 * at.s}px">`;
    return `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@700&display=swap" rel="stylesheet">
<style>
  html, body { margin: 0; width: 1600px; height: 900px; overflow: hidden; }
  .layer { position: absolute; inset: 0; overflow: hidden; }
  .layer img { position: absolute; }
  .right { clip-path: polygon(${LINE_TOP}px 0, 1600px 0, 1600px 900px, ${LINE_BOTTOM}px 900px); }
  svg { position: absolute; left: 0; top: 0; }
  .label { position: absolute; bottom: 32px; height: 72px; border-radius: 36px; display: flex;
           align-items: center; justify-content: center; background: rgba(${rgb(pill)}, 0.78);
           color: #fff; font: 700 48px/1 "Inter", Arial, sans-serif; }
</style></head><body>
  <div class="layer">${img(LEFT, LEFT_AT)}</div>
  <div class="layer right">${img(right, RIGHT_AT)}</div>
  <svg width="1600" height="900"><line x1="${LINE_TOP}" y1="-2" x2="${LINE_BOTTOM}" y2="902" stroke="${line}" stroke-width="3"/></svg>
  <div class="label" style="left:32px;width:178px">2024</div>
  <div class="label" style="right:33px;width:162px">Now</div>
</body></html>`;
}

(async () => {
    const args = process.argv.slice(2);
    const pngAt = args.indexOf("--png");
    const pngOut = pngAt >= 0 ? path.resolve(args.splice(pngAt, 2)[1]) : null;
    const commit = args[0] || "HEAD";

    const css = execFileSync("git", ["show", `${commit}:css/base.css`], { cwd: ROOT, encoding: "utf8" });
    const line = cssVar(css, ':root[data-theme="light"]', "color-accent");
    const pill = cssVar(css, ":root", "color-bg");

    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-card-"));
    try {
        execFileSync(process.execPath, [path.join(__dirname, "capture-design-history.js"),
            `${commit}:now`, "--out", tmp, "--scale", "2", "--theme", "light"], { stdio: "inherit" });

        const browser = await chromium.launch();
        try {
            const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
            await page.setContent(cardHtml(path.join(tmp, "now.png"), line, pill), { waitUntil: "networkidle" });
            await page.evaluate(() => document.fonts.ready);
            await page.screenshot({ path: pngOut || path.join(tmp, "card.png") });
        } finally {
            await browser.close();
        }

        if (pngOut) {
            console.log(`card  ${commit}  ${pngOut}`);
        } else {
            execFileSync("magick", [path.join(tmp, "card.png"), "-strip", "-quality", "92",
                "-define", "webp:use-sharp-yuv=true", CARD]);
            console.log(`card  ${commit}  ${path.relative(ROOT, CARD)}`);
        }
    } finally {
        fs.rmSync(tmp, { recursive: true, force: true });
    }
})();
