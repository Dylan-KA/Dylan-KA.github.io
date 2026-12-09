const fs = require("fs");
const path = require("path");

const CSS_BUNDLE_FILES = [
    "css/base.css",
    "css/header-and-profile.css",
    "css/buttons-and-dropdowns.css",
    "css/projects.css",
    "css/experience.css",
    "css/contact.css",
    "css/footer.css",
    "css/utilities.css",
    "css/gallery.css"
];

// Small stroke icons drawn for this site (24x24, currentColor), replacing Font Awesome.
const ICONS = {
    "chevron-left": '<path d="M15 5l-7 7 7 7"/>',
    "chevron-right": '<path d="M9 5l7 7-7 7"/>',
    "chevron-down": '<path d="M6 9l6 6 6-6"/>',
    "menu": '<path d="M4 7h16M4 12h16M4 17h16"/>',
    "xmark": '<path d="M6 6l12 12M18 6L6 18"/>',
    "expand": '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
    "arrow-up-right-from-square": '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    "arrow-right-long": '<path d="M3 12h17M14 6l6 6-6 6"/>',
    "arrow-up": '<path d="M12 20V5M6 11l6-6 6 6"/>',
    "camera": '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',
    "cube": '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',
    "trophy": '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M10 17h4"/>'
};

function icon(name) {
    if (!ICONS[name]) {
        throw new Error(`Unknown icon: ${name}`);
    }
    return `<svg class="icon icon-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
}

function bundleCss() {
    const bundled = CSS_BUNDLE_FILES
        .map((file) => fs.readFileSync(path.join(__dirname, file), "utf8"))
        .join("\n");
    const target = path.join(__dirname, "stylesheet.css");
    // Only write on change; rewriting the watched file would retrigger --serve forever.
    if (!fs.existsSync(target) || fs.readFileSync(target, "utf8") !== bundled) {
        fs.writeFileSync(target, bundled);
    }
}

module.exports = function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("Images");
    eleventyConfig.addPassthroughCopy("Scripts");
    eleventyConfig.addPassthroughCopy("stylesheet.css");
    eleventyConfig.addPassthroughCopy("Resume.pdf");
    eleventyConfig.addPassthroughCopy("robots.txt");
    eleventyConfig.addPassthroughCopy("llms.txt");
    eleventyConfig.addWatchTarget("css");
    eleventyConfig.on("eleventy.before", bundleCss);

    eleventyConfig.addFilter("encodeUri", (value) => encodeURI(value));
    // Which projects.json category (games, web...) the page at this URL belongs to, if any.
    eleventyConfig.addFilter("categoryOf", (projects, url) =>
        Object.keys(projects).find((key) => projects[key].some((project) => "/" + project.link === url)) || "");
    // Path of a gallery image's smaller copy, made by tools/make-gallery-sizes.sh.
    eleventyConfig.addFilter("gallerySize", (src, width) => src.replace(/\/([^/]+)\.webp$/, `/sized/$1-${width}.webp`));
    // The 2560px copy for high-DPI screens, or "" if that image has none (originals under 2560px wide).
    eleventyConfig.addFilter("galleryHiDpi", (src) => {
        const big = src.replace(/\/([^/]+)\.webp$/, "/sized/$1-2560.webp");
        return fs.existsSync(path.join(__dirname, big)) ? big : "";
    });
    eleventyConfig.addShortcode("icon", icon);
    eleventyConfig.addShortcode("structuredData", require("./_includes/lib/structured-data.js"));

    return {
        dir: {
            input: ".",
            output: "_site",
            includes: "_includes",
            data: "_data"
        },
        templateFormats: ["html", "njk", "md"],
        markdownTemplateEngine: "njk",
        htmlTemplateEngine: "njk",
        dataTemplateEngine: "njk"
    };
};