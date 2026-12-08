// Builds the JSON-LD block for a page: Person and WebSite on the home page,
// VideoGame on each game page (looked up in _data/projects.json by its link).

const MONTHS = ["january", "february", "march", "april", "may", "june", "july",
    "august", "september", "october", "november", "december"];

const SAME_AS = [
    "https://github.com/Dylan-KA",
    "https://www.linkedin.com/in/dylan-archer-44a783338/",
    "https://dylanka.itch.io/"
];

// "June 2024" or "Started August 2026" -> "2024-06"
function isoMonth(text) {
    const match = /([a-z]+)\s+(\d{4})/i.exec(text || "");
    if (!match) return undefined;
    const month = MONTHS.indexOf(match[1].toLowerCase());
    return month < 0 ? undefined : `${match[2]}-${String(month + 1).padStart(2, "0")}`;
}

// "4–8, online multiplayer" -> {min 4, max 8}; "2, co-op" -> {value 2}
function playerCount(text) {
    const match = /^(\d+)(?:\s*[–-]\s*(\d+))?/.exec(text || "");
    if (!match) return undefined;
    if (match[2]) {
        return { "@type": "QuantitativeValue", minValue: Number(match[1]), maxValue: Number(match[2]) };
    }
    return { "@type": "QuantitativeValue", value: Number(match[1]) };
}

function playMode(project) {
    const text = `${project.players || ""} ${project.genre || ""}`;
    if (/co-?op/i.test(text)) return "CoOp";
    if (/multiplayer/i.test(text)) return "MultiPlayer";
    return undefined;
}

function absolute(site, path) {
    return `${site.url}/${encodeURI(path.replace(/^\//, ""))}`;
}

// Drop empty values so the output only states what the site actually knows.
function clean(object) {
    return JSON.parse(JSON.stringify(object, (key, value) =>
        value === "" || value === null || (Array.isArray(value) && value.length === 0) ? undefined : value));
}

function personRef(site) {
    return { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: `${site.url}/` };
}

function homeGraph(site, description) {
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                "@id": `${site.url}/#person`,
                name: site.name,
                url: `${site.url}/`,
                image: absolute(site, "Images/Profile/profile-800.webp"),
                jobTitle: "Game Developer",
                description,
                alumniOf: {
                    "@type": "CollegeOrUniversity",
                    name: "University of Technology Sydney",
                    url: "https://www.uts.edu.au/"
                },
                address: {
                    "@type": "PostalAddress",
                    addressLocality: "Sydney",
                    addressRegion: "NSW",
                    addressCountry: "AU"
                },
                knowsAbout: ["Game development", "Unity", "Unreal Engine", "C#", "C++", "Full-stack web development"],
                sameAs: SAME_AS
            },
            {
                "@type": "WebSite",
                "@id": `${site.url}/#website`,
                url: `${site.url}/`,
                name: site.name,
                inLanguage: "en-AU",
                author: { "@id": `${site.url}/#person` }
            }
        ]
    };
}

function gameData(site, project, url, description) {
    const links = project.links || {};
    const solo = /^solo/i.test(project.team || "");
    return {
        "@context": "https://schema.org",
        "@type": "VideoGame",
        name: project.title,
        description,
        url,
        image: absolute(site, project.img),
        genre: project.genre,
        gamePlatform: project.platform,
        applicationCategory: "Game",
        keywords: project.built,
        playMode: playMode(project),
        numberOfPlayers: playerCount(project.players),
        dateCreated: isoMonth(project.date),
        [solo ? "creator" : "contributor"]: personRef(site),
        sameAs: [links.play, links.playWeb, links.video, links.source].filter(Boolean)
    };
}

// Home > Category > Project, matching the visible breadcrumbs.
function breadcrumbData(site, categories, categoryKey, title, url) {
    const category = categories.find((c) => c.key === categoryKey);
    const trail = [
        { name: "Home", item: `${site.url}/` },
        category && { name: category.label, item: `${site.url}/index.html#${category.anchor}` },
        { name: title, item: url }
    ].filter(Boolean);
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: trail.map((step, i) => ({ "@type": "ListItem", position: i + 1, ...step }))
    };
}

function script(data) {
    const json = JSON.stringify(clean(data), null, 2).replace(/</g, "\\u003c");
    return `<script type="application/ld+json">\n${json}\n</script>`;
}

module.exports = function structuredData(page, projects, site, description, categories, title) {
    if (page.url === "/") return script(homeGraph(site, description));

    const link = `${page.fileSlug}.html`;
    const url = site.url + page.url;
    const categoryKey = Object.keys(projects).find((key) => projects[key].some((p) => p.link === link));
    if (!categoryKey) return "";

    const blocks = [breadcrumbData(site, categories || [], categoryKey, title, url)];
    const project = projects[categoryKey].find((p) => p.link === link);
    if (project.genre) blocks.push(gameData(site, project, url, description));
    return blocks.map(script).join("\n");
};
