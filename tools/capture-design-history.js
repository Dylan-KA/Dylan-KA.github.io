#!/usr/bin/env node
// Screenshots the home page as it looked at past commits, for the "This website" project page.
//
//   node tools/capture-design-history.js <commit>:<YYYY-MM> [<commit>:<YYYY-MM> ...] [--out <dir>]
//
// For each commit it checks the site out into a temporary git worktree (the working copy is left
// alone), builds it with Eleventy if that commit has an .eleventy.js (May 2025 onwards; before that
// the repo root is served as is), serves it on a local port, and saves a 1600x900 screenshot of the
// top of the home page in the dark theme as <YYYY-MM>.png. Convert to WebP afterwards with
// `magick <file>.png -quality 82 <file>.webp`.
//
// Builds reuse this checkout's node_modules (every Eleventy commit uses @11ty/eleventy ^3.1), so run
// `npm ci` first. Needs Playwright with Chromium.
//
// Old versions load W3.CSS, Font Awesome and three.js from CDNs. Those requests are answered from the
// same versions on npm (downloaded once into a cache folder with `npm pack`), so a capture doesn't
// depend on the CDNs still serving them or being reachable.
const { execFileSync } = require("child_process");
const fs = require("fs");
const http = require("http");
const os = require("os");
const path = require("path");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const VIEWPORT = { width: 1600, height: 900 }; // 16:9, the gallery's slide shape
const TYPES = {
    ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
    ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
    ".webp": "image/webp", ".gif": "image/gif", ".ico": "image/x-icon", ".glb": "model/gltf-binary",
    ".gltf": "model/gltf+json", ".obj": "text/plain", ".mp4": "video/mp4", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".pdf": "application/pdf"
};

// CDN URL prefix -> [npm package, folder inside the package it maps to].
const MIRRORS = {
    "https://cdn.jsdelivr.net/npm/three@0.170.0/": ["three@0.170.0", ""],
    "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/": ["font-awesome@4.7.0", ""],
    "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/": ["@fortawesome/fontawesome-free@6.5.2", ""],
    // npm's newest W3.CSS is 4.10; w3schools now serves 4.15. Close enough for a screenshot.
    "https://www.w3schools.com/w3css/4/": ["w3-css@4.1.0", ""]
};
const CACHE = path.join(os.tmpdir(), "design-history-mirrors");

function mirrorDir(spec) {
    const dir = path.join(CACHE, spec.replace(/[@/]/g, "_"));
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        const tgz = execFileSync("npm", ["pack", spec, "--silent", "--pack-destination", dir], { encoding: "utf8" }).trim();
        execFileSync("tar", ["xzf", path.join(dir, tgz), "-C", dir, "--strip-components=1"]);
    }
    return dir;
}

async function routeMirrors(context) {
    // The first version still used the W3.CSS template's stock photos. Show them as plain grey boxes.
    await context.route("https://www.w3schools.com/w3images/**", (route) => route.fulfill({
        contentType: "image/svg+xml",
        body: '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#c8c8c8"/></svg>'
    }));
    for (const [prefix, [spec, sub]] of Object.entries(MIRRORS)) {
        const dir = path.join(mirrorDir(spec), sub);
        await context.route(prefix + "**", (route) => {
            const file = path.join(dir, route.request().url().slice(prefix.length).split("?")[0]);
            if (!fs.existsSync(file)) return route.fulfill({ status: 404 });
            route.fulfill({ path: file, contentType: TYPES[path.extname(file)] || "application/octet-stream" });
        });
    }
}

function git(...args) {
    return execFileSync("git", args, { cwd: ROOT, encoding: "utf8" }).trim();
}

function serve(dir) {
    const server = http.createServer((req, res) => {
        let file = path.join(dir, decodeURIComponent(req.url.split("?")[0]));
        if (!file.startsWith(dir)) { res.writeHead(403); return res.end(); }
        if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
        if (!fs.existsSync(file)) { res.writeHead(404); return res.end("Not found"); }
        res.writeHead(200, { "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream" });
        fs.createReadStream(file).pipe(res);
    });
    return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)));
}

async function capture(browser, commit, label, outDir) {
    const tree = fs.mkdtempSync(path.join(os.tmpdir(), `site-${commit}-`));
    fs.rmdirSync(tree);
    git("worktree", "add", "--detach", tree, commit);
    try {
        let siteDir = tree;
        if (fs.existsSync(path.join(tree, ".eleventy.js"))) {
            fs.symlinkSync(path.join(ROOT, "node_modules"), path.join(tree, "node_modules"));
            execFileSync(path.join(ROOT, "node_modules/.bin/eleventy"), ["--quiet"], { cwd: tree, stdio: "inherit" });
            siteDir = path.join(tree, "_site");
        }
        const server = await serve(siteDir);
        const context = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 1, colorScheme: "dark" });
        await routeMirrors(context);
        // Later versions remember the theme toggle here; force dark so every slide matches.
        await context.addInitScript(() => { try { localStorage.setItem("theme", "dark"); } catch (e) { } });
        const page = await context.newPage();
        page.on("pageerror", (err) => console.warn(`  [${label}] page error: ${err.message}`));
        page.on("requestfailed", (req) => console.warn(`  [${label}] failed: ${req.url()}`));
        page.on("response", (res) => { if (res.status() >= 400) console.warn(`  [${label}] ${res.status()}: ${res.url()}`); });
        await page.goto(`http://127.0.0.1:${server.address().port}/index.html`, { waitUntil: "networkidle", timeout: 60000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(3000); // let the 3D avatar and any entrance animations settle
        const out = path.join(outDir, `${label}.png`);
        await page.screenshot({ path: out });
        console.log(`${label}  ${commit}  ${out}`);
        await context.close();
        server.close();
    } finally {
        git("worktree", "remove", "--force", tree);
    }
}

(async () => {
    const args = process.argv.slice(2);
    const outAt = args.indexOf("--out");
    const outDir = path.resolve(outAt >= 0 ? args.splice(outAt, 2)[1] : "design-history");
    fs.mkdirSync(outDir, { recursive: true });
    const browser = await chromium.launch();
    try {
        for (const arg of args) {
            const [commit, label] = arg.split(":");
            await capture(browser, commit, label || commit, outDir);
        }
    } finally {
        await browser.close();
    }
})();
