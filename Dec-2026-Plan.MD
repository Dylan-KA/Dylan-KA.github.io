# Portfolio Plan: December 2026

A review of dylan-archer-dev.com, written to be worked through later. It covers web design, copy, layout, SEO, and how findable the site is beyond its own pages.

Sources for this plan:

- A side-by-side comparison with another developer's portfolio site (deliberately not named here).
- An AI search answer about Sydney game developer portfolios.
- A local build of this site, screenshotted on desktop and phone.
- My own notes on the header photo, human-sounding copy, and a less "SaaS" design.

Each item is a checkbox. File paths point to where the change goes.

---

## 1. Summary

### What the site already does well (keep these)

- **Per-page SEO.** Every page has its own title and meta description, Open Graph and Twitter tags, and a canonical URL. The site also has `sitemap.xml`, `robots.txt`, `llms.txt` and a full favicon set. Many portfolios, including the one I compared against, have none of this.
- **Detailed project write-ups.** The Untitled Shooter page explains what playtesters disliked in Dual Wield and how the design changed in response. Studios want to read exactly this.
- **Good alt text where it has been written.** The Untitled Shooter page is the model to follow.
- **Practical features:** a resume link, light and dark themes, WebP images, lazy loading, and Solo/Group tags with engine badges on every card.

### Where the site falls short

1. **No proof that the work went anywhere.** Nothing is on Steam. Two of three awards are nominations and aren't linked to a project. There are no player numbers, downloads or showcase appearances.
2. **Unclear identity.** The hero says "Software Developer - Games, Web, Mobile", the About text says "full-stack web developer", and games are listed first. A visitor can't tell what I'm best at.
3. **My role is buried.** The cards describe each game, not what I built in it.
4. **No reel, and nothing playable from the home page.**
5. **Thirteen projects get equal weight,** so the best work is diluted.
6. **No contact section or email address anywhere on the site.**
7. **The design reads as a generic SaaS or Tailwind template** rather than a game developer's site.
8. **Some copy sounds corporate or AI-written.**
9. **Hardly findable off-site.** "Sydney" never appears on the site, and few or no other sites link to it.

---

## 2. Positioning and copy

### 2.1 Choose one headline identity
- [x] Decide which job the site is mainly for, and lead with it: **decided games-first (8 Dec 2026).**
  - Games-first: "Gameplay programmer (Unity and Unreal) who also builds full-stack web apps."
  - Web-first: "Full-stack developer with a games background", with games framed as proof of performance and UX skill.
- [x] Update the hero role line (`html/index.html:22`) ✓, the About text ✓, the home `seo_title` and `seo_description` (`html/index.html:4-5`), the default description in `_includes/layout.njk`, and `llms.txt` to match.
- [ ] Don't use the word "solo" for the brand. Most of my games are group projects; only Untitled Shooter and PacStudent are solo. "Game developer" or "gameplay programmer" are accurate and just as searchable.

### 2.2 Make the copy sound like me, not like AI or a corporate brochure

**Ground rules:**
- Write the way I'd explain the project to another developer at a meetup.
- Say what I built, what went wrong, and what happened. Use concrete nouns and numbers.
- Use one idea per sentence, and prefer short words: "use" over "utilise", "show" over "showcase".
- Cut filler openers like "Additionally", "Furthermore" and "Overall".
- Drop generic claims ("polished, reliable products", "user-friendly", "seamless"). If something was good, show why with a detail.
- Go easy on em dashes and on lists of three adjectives. Both are common tells of AI-written copy.
- Keep Australian spelling consistent (the site already uses "criticised" and "utilise").
- A little personality is fine: what I enjoyed, what annoyed me, what I'd do differently.
- Read every paragraph out loud. If I wouldn't say it, rewrite it.

**Phrases to rewrite (found by search):** all rewritten 8 Dec 2026.

| File | Phrase(s) |
| --- | --- |
| `html/index.html:44` | "polished, reliable products across a range of platforms" |
| `html/GroceryStore.html:21-28` and `_data/projects.json` (Online Grocery Store description) | "fully functional", "utilising", "user-friendly interface", "seamlessly", "enhanced", "valuable experience" |
| `html/CarRentalSystem.html:27-31` | "seamless", "ensure", "showcasing", "robust" |
| `html/DualWield.html:30,37` | "Additionally", "gained valuable experience" |
| `html/Caved-In.html:34,41` | "Additionally", "polished" |
| `html/ClashOfCommands.html:32-40` | "enhances", "hands-on experience", "ensuring", "gained insight" |
| `html/3DAnim.html:25,30` | "gained hands-on experience", "polished final piece" |
| `html/PacStudent.html:23,25` and `_data/projects.json` | "utilise", "gained hands-on experience" |
| `html/Quiz-App.html:28` | "Additionally" |
| `html/OnTaskPro.html:31,36` | "ensure", "showcasing" |
| `html/Snaked-Together.html:29` | "ensuring" |
| `html/Blender.html:30` | "enhance" |
| `html/index.html:5` | "Checkout my work" should be "Check out my work" |

**Example About rewrite (edit the facts to suit):**

> I'm a developer in Sydney. By day I build WordPress and Shopify sites at a marketing agency. Outside work I'm making a retro FPS in Unity where you hold a different gun in each hand, and every pairing has its own combo. I studied Games Development at UTS (graduated with Distinction), and games are still what I most like building.

**Example card rewrite (Caved In):**

> Before: "A cooperative Unreal extraction game about sampling, survival, and escape."
> After: "Built the inventory, character select and almost every player item for a 4–8 player co-op horror game in Unreal."

### 2.3 Role first, on every card and project page
- [x] Add a `role` field to each project in `_data/projects.json` and show it on the card (`_includes/components/project-card.njk`), above or instead of the summary.
- [x] Add a facts box to the top of each project page: Role, Team size, Duration, Engine, Platform, Status, and links (Play, Source, Trailer). Consider making it an include so every page matches.
- [x] Change generic button labels to say what happens: "Play it", "Watch the trailer", "Read the breakdown" instead of "View Project".
  - Page buttons now say "Play it on itch.io", "See the code on GitHub" and "Watch the video on YouTube". I tried "Read the breakdown" on the cards but preferred "View Project".
- [x] Add a month and year to every project, from each repo's commit history (8 Dec 2026).
- [x] Simplify the cards: drop the tags (they repeated the icons and facts box), show the role under the title and the date beside "View Project", and make the whole card one link.
- [x] Redraw the engine and language icons as solid single-colour SVGs that flip in dark mode like the social icons (`Images/Logos/Tech/`, sources in `SOURCE.txt`).
- [x] Move the showcase nominations and itch.io links into the facts box, and remove the itch.io embeds and duplicate buttons below the text.

### 2.4 Add numbers wherever I have them
- [ ] Playtester counts, itch.io views and downloads or ratings, weapon and combo counts, team sizes, frame rate targets, how many players a game supports.
  - Done 8 Dec 2026: team sizes (from itch.io credits), player counts, Untitled Shooter's weapon, combo, enemy and arena counts, Dual Wield's 10 combos, and showcase nominations, all in the facts boxes.
  - Still needed from me: playtester counts, itch.io views and downloads, and any frame rate targets.

### 2.5 Add a "Currently" line
- [ ] Something like "Currently building: Untitled Shooter Project", linking to its page (and later to a devlog). It shows momentum.

---

## 3. Proof: shipped and playable work

### 3.1 Get a game on Steam
- [ ] **Untitled Shooter:** set up a Steam "Coming Soon" page early (Steamworks charges a US$100 fee per app). Add a "Wishlist on Steam" button and Steam's embeddable store widget to the project page and its card. Even a free demo counts.
- [ ] **A finished group game:** consider putting Snaked Together or Caved In on Steam for free. Get the team's agreement first and check who owns the IP under UTS rules.
- [ ] **A team that ships:** ask whether UTS's student game development society (Playmakers) takes alumni onto its development team, or find a similar Sydney team that puts games on Steam.
- [ ] **Keep the scope small.** A short, finished, polished release is worth more than a big work-in-progress. Plan a vertical slice of Untitled Shooter rather than waiting for the full game.

### 3.2 Make everything playable now (before Steam)
- [x] **Done 8 Dec 2026.** Every game on this site that has an itch.io page links to it from the "Play" button in its page's facts box. Dual Wield and Snaked Together link both their browser versions and their Windows downloads. Untitled Shooter has no public build yet. No more builds planned.

### 3.3 Game jams
- [ ] Enter a jam or two (itch.io, or local Sydney jams). Each entry is a small finished game, plus a public page with my name and a link back to the site. The Snaked Together jam is a good precedent.

### 3.4 Showcases
- [ ] Submit Untitled Shooter to Sydney playtest nights and showcases, and later to bigger events such as PAX Aus or SXSW Sydney's games program.
- [ ] List each showcase appearance on the site.

### 3.5 Awards
- [ ] Say which project each award or nomination was for, and link it.
- [ ] Put a small badge on the matching project card (for example "UTS Tech Fest 2024 nominee").

---

## 4. Media

- [ ] **A 60–90 second gameplay reel.** Lead with Untitled Shooter's combos (ice bomb, shard storm, airburst), then Caved In, Snaked Together and Dual Wield. Put it in or just under the hero.
- [ ] **Short, muted, looping clips on the project cards** that play on hover (or when the card scrolls into view on mobile), in place of static screenshots.
- [x] **A 1200×630 social share image** for the home page. The fallback is currently the square profile photo, which crops badly in link previews. (done 8 Dec 2026: `Images/share-image.jpg`, built from `tools/share-image.html` with `npm run share-image`)

---

## 5. Layout and content structure

- [x] **Featured projects.** A large "Featured" section with the best three (suggested: Untitled Shooter, Caved In, Snaked Together), then a compact "More projects" list for the rest.
  - **Done 8 Dec 2026, changed my mind:** only Untitled Shooter is featured, as one wide card (16:9 screenshot beside the full description; stacked on narrower screens). Every other project keeps the normal card in its category. A project is featured by `"featured": true` in `_data/projects.json`.
- [x] **PacStudent.** Consider dropping it or demoting it to the compact list. A remake of a famous game from an intro course is the weakest piece, and the trademark-adjacent name doesn't help.
  - **Done 8 Dec 2026:** demoted: it is now the last of the game cards.
- [x] **Work experience section.** Company type, role, dates, stack, and two or three results with numbers. It's currently only in the resume PDF, and it's my strongest credential.
  - **Done 8 Dec 2026:** Experience section on the home page (after Projects) with the COG Marketing role, its stack chips, and the Youngster.co role. McDonald's left on the résumé only. Still to add: results with numbers (sites built, stores launched) when I have them.
- [x] **Skills block, grouped** (done 8 Dec 2026, also adds Java, Python, HTML, CSS and domains/hosting from the résumé):
  - Engines: Unity, Unreal
  - Languages: C#, C++, JavaScript, PHP, SQL, Swift
  - Web: WordPress, Shopify
  - Tools: Git, Blender
- [x] **Contact section with an email address,** plus a line like "Open to game programming and full-stack roles in Sydney or remote". A domain address (for example `hello@dylan-archer-dev.com`) looks more professional. Add the email to the footer too.
  - **Done differently (8 Dec 2026):** a Web3Forms contact form instead of a visible email address, to keep the address away from scrapers. Free plan, about 250 messages a month; account under my Gmail.
- [ ] **Simplify the Projects navigation.** There are two hover-only nested dropdowns: one in the nav (`_includes/layout.njk`) and a duplicate in the About hero (`html/index.html:48-92`). Hover menus are awkward on touch screens. Replace the hero copy with a plain "See my projects" button, and consider category pages or filter chips.
- [ ] **Tighten the mobile hero.** On a phone, the photo and name fill the whole first screen and the About text is below the fold. Shrink the avatar on small screens so the headline and a call to action are visible straight away.

---

## 6. Visual design: less SaaS, more me

### 6.1 Why it reads as SaaS today
- The colours are Tailwind's defaults: slate backgrounds (`#0f141b`, `#161d27`) and a sky-blue accent (`#38bdf8` / `#0ea5e9`, Tailwind's sky-400/500). This is one of the most common palettes on SaaS landing pages.
- Inter is used for everything.
- The nav and hero sit in bordered, rounded panels with soft glow shadows.
- Every project is the same card in a uniform three-column grid, with chip tags and an identical blue "View Project" link.
- Nothing above the fold says "games".

### 6.2 Changes (restrained, not over the top)
- [ ] **Moodboard first.** Collect 5–10 sites, game UIs, posters or menus I like, and note what I like about each before changing anything.
- [ ] **A signature colour from my own work or my own space (see 6.4).** For example, the cryo blue or a HUD colour from Untitled Shooter, or a warm lamplight or lava orange from Caved In or Snaked Together. Use one accent and one secondary colour, and keep contrast at WCAG AA or better.
- [ ] **A heading font with character.** Pair a condensed or slightly retro display face (a nod to retro FPS menus) with a readable body font. Keep Inter for body text or swap it for something warmer. Test both themes.
- [ ] **Drop the boxed hero panel.** Let the avatar and name sit directly on the page, or over a full-width gameplay still or muted loop.
- [ ] **Vary the layout.** Big alternating image/text rows for featured games instead of a uniform grid.
- [ ] **One personality element per section at most,** for example:
  - HUD-style section labels on the Untitled Shooter page.
  - Hand-written notes on a couple of screenshots.
  - A line about influences (Halo and Red vs. Blue are already mentioned on the animation page).
  - A subtle texture or grain on the background.
  - Lean into the wireframe 3D avatar; it's already distinctive.
- [ ] **Check readability and mobile layout after each change.** Personality should never cost legibility.

### 6.3 Circular profile photo in the header
Since the home page now shows the 3D model by default, my real face should be visible somewhere else.
- [x] Add a small circular photo (about 32–36px) next to "Dylan Archer" in the nav (`.site-mark` in `_includes/layout.njk`), on every page, linking home.
- [x] Give it `alt=""` because the name text sits right beside it, plus explicit `width` and `height` to avoid layout shift.
- [x] Use a small thumbnail (see 7.2), not the full-size photo.
- [x] Style it in `css/header-and-profile.css` with `border-radius: 50%` and a thin accent ring that matches the hero avatar.
- [x] Check it on mobile: the name and photo should stay on one line next to the theme toggle.

### 6.4 Palette and motifs taken from my own room
Looking at photos of my desk and room over the years, a few things are consistent enough to count as genuine taste rather than a trend. That makes them a better source for the "signature colour" in 6.2 than anything picked from a palette generator.

What keeps showing up:
- **Sage / pistachio green walls,** the same from childhood to now. This is the strongest signal.
- **Warm pine wood with black,** in the desk top, black legs and black shelf brackets.
- **Deep, dusty blue as the accent,** in the chair (bright cyan as a kid, navy now), the slate-blue keycaps, the drink bottle, the controller and the night-sky Halo wallpaper. So blue is genuinely mine; the problem today is only that it's the stock Tailwind sky-blue. A deeper, greyer blue keeps the familiarity without the SaaS look.
- **A topographic contour-line pattern** on the desk mat.
- **Flat, layered silhouette art** (the framed Halo Infinite poster: muted greens, simple shapes, one figure).
- **A shelf of things I like:** WALL-E, Master Chief, LEGO, Minecraft, a Mario block, basketball trophies, plus Terraria, Skylanders and Sydney Kings posters from when I was younger.

Suggested direction (pick from this, don't use all of it):
- [ ] **Light theme: "sage room".** Background a pale sage instead of white or grey, near-black green text, deep navy accent, wood tone only for small decorative details.
- [ ] **Dark theme: "night sky".** Background a deep navy instead of slate, off-white text, sage green as the accent (links, rings, focus states), with a warm wood tone as an occasional secondary.
- [ ] Starting values to test (contrast ratios checked against the backgrounds):

  | Role | Light theme | Dark theme |
  |---|---|---|
  | Background | `#eef2e6` (pale sage) | `#121a26` (deep navy) |
  | Text | `#1f2a24` (13.1:1) | `#e8ede2` (14.7:1) |
  | Accent | `#2c4a78` dusty navy (7.8:1) | `#a9c98f` sage (9.5:1) |
  | Secondary / wood | `#8a5526` for text (5.4:1); `#c98a4b` is decorative only (2.6:1) | `#d9a066` (7.6:1) |
  | Muted blue (tags, borders) | n/a | `#7f9bc4` (6.1:1) |

  These are a starting point. Adjust by eye against real screenshots, and recheck contrast after any change.
- [ ] **Contour lines as the one background texture.** A very faint topographic SVG pattern behind the hero or section breaks (low opacity, no animation). It is personal, quietly "map / level design" themed, and much less generic than a gradient glow. Make my own SVG rather than copying the mat's pattern.
- [ ] **Layered silhouette shapes for one spot only,** for example a section divider or the 404 page, in the flat style of the poster I like. Draw my own shapes; don't use any game's artwork.
- [ ] **A small "on my shelf" line in the About section** instead of a generic interests list: what got me into games as a kid, what I play now, and the basketball. Text only. Don't put other companies' characters or logos on the site as decoration.
- [ ] **Optional: a desk photo or a short "setup" note** (MacBook Air at school, then laptop and monitor, then a PC I built myself). A built-it-myself PC is a nice human detail for a games developer. If I use a photo, crop it to the desk, check nothing private is visible, and strip EXIF location data before committing. Don't commit the originals to this public repo.
- [ ] **Keep it restrained:** colour swap first, then at most the contour texture. Live with that for a week before adding anything else.

### 6.5 Image slider and full-screen viewer
The slider is used on 11 project pages (`Scripts/ImageCarousel.js`, styles in `css/utilities.css`, markup copied into each page). It works, but it looks like a stock widget and has some real problems.

**Done 8 Dec 2026.** Every bug below is fixed and the slider is rebuilt as one shared component: `_includes/components/gallery.njk`, `Scripts/Gallery.js` and `css/gallery.css`. Each page lists its screenshots in front matter (`gallery:`). The slider loads 1280px copies and the thumbnails 320px copies from a `sized/` folder next to each screenshot (`npm run gallery` makes them); full screen loads the original. `Scripts/ImageCarousel.js` is gone.

**Bugs to fix first**
- [x] **Autoplay stacks up.** Pressing Escape when full screen isn't open calls `CloseFullView()`, which starts a new 7-second timer without clearing the old one. Each press adds another timer, so the slides start changing faster and faster.
- [x] **Autoplay keeps running behind full screen.** Using the arrows inside full screen calls `moveSlide()`, which restarts the timer, so the full-screen image then changes on its own.
- [x] **Arrow keys are hijacked on the whole page.** The keydown listener is on `document`, so Left/Right change slides even when the slider isn't focused or on screen.
- [x] **Dots aren't usable by keyboard or screen reader.** They're `<span>`s with no labels, so the existing `:focus-visible` style can never apply.
- [x] **Alt text is "Image 1", "Image 2"** (also listed in 7.3).
- [x] **Full screen isn't a real dialog.** Focus isn't moved into it or returned afterwards, the page behind still scrolls, and screen readers aren't told it opened.
- [x] **Tapping the image closes full screen,** which is what people do on mobile when they're trying to zoom.
- [x] **No swipe on mobile,** only small buttons below the image.
- [x] Mobile height uses `82vh`, which jumps around as the browser bars show and hide; the bottom controls can overlap the image on short screens.

**Redesign**
- [x] **One shared component.** Move the markup into a Nunjucks macro (like `project-card.njk`), with each page passing a list of `{ src, alt, caption }`. Then fixes and restyling happen in one place, and the design history page (11.4) gets it for free.
- [x] **Drop autoplay,** or at least pause it on hover and focus and turn it off for `prefers-reduced-motion`. Anything that moves on its own for more than 5 seconds needs a pause control (WCAG 2.2.2). On a portfolio, people would rather look at a screenshot for as long as they like.
- [x] **Use CSS scroll-snap for the slide track** instead of switching `display: none/block`. That gives native swipe and momentum on phones, smooth movement on desktop, and much less JavaScript. Set a fixed aspect ratio (16:9) on the frame, so different-sized screenshots don't make the page jump.
- [x] **Controls on the image, not under it:** prev/next as large tap areas on the left and right edges on desktop (fading in on hover), a "2 / 5" counter, and the expand button in a corner. On mobile, rely on swipe plus the counter.
- [x] **Thumbnails instead of dots** for game screenshots: a small strip of thumbnails is more useful and more "game gallery" than dots. Make them real `<button>`s with `aria-label="Show screenshot 3 of 5"` and `aria-current` on the active one.
- [ ] **Optional captions** under each image (what the screenshot shows, what I built in it). This is a good place for the human-voice copy from 2.2. *(The gallery supports a `caption` per image now; none are written yet.)*
- [x] **Keyboard:** arrow keys only when focus is inside the slider or full screen is open.
- [x] **Style it to match the new palette (6.4).** Today the hover colours hard-code the old sky-blue (`rgba(56, 189, 248, ...)`); switch them to CSS variables. Lose the bordered, shadowed panel around the slider (part of the SaaS look), and the near-invisible `scale(1.002)` hover.

**Full-screen viewer**
- [x] **Use the native `<dialog>` element** with `showModal()`. It gives Escape to close, makes the rest of the page inert, and handles focus. Return focus to the button that opened it when it closes.
- [x] **Close button top-right,** same style as the other buttons. The current bright red pill is the most jarring element on those pages.
- [x] **Close by tapping the dark backdrop, not the image.**
- [x] **Mobile:** fill the screen using `100dvh`; swipe left/right to change image; allow pinch-zoom (don't block it), and ideally swipe down to close; controls sit at the bottom inside the safe area (`env(safe-area-inset-bottom)`) so they don't overlap the image or the phone's home bar.
- [x] **Load a bigger image in full screen than in the slider** (use `srcset`, or a separate larger file), and preload the next image so swiping doesn't flash.
- [x] Alternative if building pinch-zoom and swipe-to-close gets fiddly: use a small, well-maintained lightbox library (for example PhotoSwipe) for full screen only, and keep the simple scroll-snap slider for the page itself. *(Not needed: the native `<dialog>` viewer handles swipe, swipe-down to close and pinch-zoom.)*
- [ ] **Support video slides later,** so the gameplay clips from section 4 can sit in the same gallery.

**Testing**
- [ ] Test on a real phone (iOS Safari and Android Chrome), with keyboard only, and with a screen reader (VoiceOver), in both themes.

---

## 7. Bugs and technical fixes

### 7.1 Hero social icons are invisible in dark mode
- [x] In dark mode, the LinkedIn, GitHub and itch.io icons in the hero render black on a dark background.
  - The footer icons use `filter: var(--icon-filter)` (`css/footer.css:47`), but `.social-links img` (`css/header-and-profile.css:152`) doesn't.
  - Fix: add `filter: var(--icon-filter);` to `.social-links img`.

### 7.2 Profile photo is far too large
- [x] `Images/ProfilePicture.webp` is 3024×3024 and 425 KB. It loads on the home page and is the default `og:image`.
- [x] Export sized versions:
  - About 96px and 192px for the header avatar.
  - About 600–800px for the hero.
- [x] Use `srcset` for the hero image.

### 7.3 Generic alt text
- [x] About ten project pages use "Image 1", "Image 2" and so on. Write real descriptions, using the Untitled Shooter page as the model:

  | Page | Images |
  | --- | --- |
  | `html/Caved-In.html` | 8 |
  | `html/Blender.html` | 4 |
  | `html/CarRentalSystem.html` | 4 |
  | `html/DualWield.html` | 4 |
  | `html/GroceryStore.html` | 4 |
  | `html/OnTaskPro.html` | 4 |
  | `html/ClashOfCommands.html` | 3 |
  | `html/Wormy.html` | 3 |
  | `html/PacStudent.html` | 2 |
  | `html/Snaked-Together.html` | 2 |

### 7.4 Heading levels
- [x] On the home page, the category headings ("Game Development" and so on) are `<h2>`s inside the "Projects" `<h2>`. Make them `<h3>`, and make the card titles `<h4>`.
  - Files: `html/index.html`, `_includes/components/project-card.njk`, and the matching CSS.

### 7.5 Clean-up
- [x] Remove the repeated inline `style="margin-top: 0px;"` from project pages and move the spacing into CSS.
- [x] Delete `_includes/components/sidebar.njk` and `_includes/components/navigation.njk`. They look unused, and they link to a `Contact.html` that doesn't exist.
- [x] Replace the full Font Awesome stylesheet (loaded for about eight icons) with inline SVGs.
- [x] Remove `html/3DAnim.html`'s include of `Scripts/ImageCarousel.js`; that page has no carousel.

---

## 8. On-site SEO

- [x] **Add "Sydney".** It appears nowhere on the site except one link on the Snaked Together page. Add it to:
  - The home `seo_title` and `seo_description`.
  - One sentence of the About copy.
  - The footer (for example "Based in Sydney, NSW").
  - `llms.txt`.
- [x] **Use the target keywords.** Put "game developer" or "gameplay programmer" (whichever matches section 2.1) in the home title and description, alongside "Sydney".
- [x] **Add JSON-LD `Person` to the home page** with (done 8 Dec 2026, together with a `WebSite` entry):
  - Name and job title.
  - `alumniOf` (University of Technology Sydney).
  - `address` (Sydney, NSW, AU).
  - `sameAs` links to GitHub, LinkedIn and itch.io.
  - `url`.
- [x] **Add JSON-LD `VideoGame` (or `CreativeWork`) to each game page** with engine, genre, platform, and links to itch.io or Steam. A small Nunjucks include driven by front matter would keep it consistent.
  - **Done 8 Dec 2026:** built from `_data/projects.json` (not front matter) by `_includes/lib/structured-data.js`, on the seven game pages including Clash of Commands. A new `genre` field per game feeds it. Schema.org has no engine property, so the engine and language go in `keywords`. Check the pages with Google's Rich Results Test after deploying.

---

## 9. Off-site presence (findability)

AI search answers and normal search results both favour people who are mentioned on other sites: award lists, university showcases, directories and jam pages. The page code matters less. A web search for "dylan-archer-dev.com" in quotes found no page that mentions the domain.

- [x] **Check indexing.** Done 8 Dec 2026: Google by Dylan; Bing imported from Search Console and sitemap submitted.
  - Search `site:dylan-archer-dev.com` in Google.
  - Verify the domain in Google Search Console and submit `sitemap.xml`.
  - Do the same in Bing Webmaster Tools. Bing's index feeds ChatGPT search and Copilot.
- [x] **itch.io.** Profile links the site (checked 8 Dec 2026). Still worth doing: link the site from every game page I'm credited on, including teammates' pages. Caved In is hosted on a teammate's itch page, so ask them to add my site link in the credits.
- [x] **GitHub.** Website field filled in (checked 8 Dec 2026). Still worth doing: add a profile README that links to the site and the featured games.
- [x] **LinkedIn.** Website field filled in (checked 8 Dec 2026). Still worth doing: add the site as a "Featured" link.
- [ ] **UTS.** If the UTS Tech Fest showcase publishes nominee or project pages, ask for a link to the project or the site.
- [ ] **Communities.** Join and share progress in the Game Developers of Australia Discord and Sydney game dev meetups.
- [ ] **Directories.** Check before spending time:
  - An AI answer also suggested a "Sydney game dev" subreddit and an Australian indie dev directory, but I couldn't confirm either exists.
  - Studio maps such as gamedevmap list studios, so they only become useful once I have a studio name and a release.
- [ ] **Steam.** Once a game is on Steam, its developer page links back too.

---

## 10. Cautions

- **Don't trade the good technical base for looks.** Keep the metadata, alt text standards and performance work.
- **Avoid common portfolio mistakes:**
  - Placeholder text left in the footer.
  - Typos in project names.
  - Alt text like "icon" or "screenshot".
  - Mobile menu links pointing to the wrong section.
  - Logos hotlinked from random image sites.
- **Treat AI search answers as leads, not facts.** The one I reviewed got several details about real people and sites wrong. Verify anything before acting on it.

---

## 11. New project: "This website" (design history)

A web project card and page that shows how the site's design has changed over time, as a slideshow of screenshots with a "Month Year" label on each. It's good proof for the web section: it shows iteration, taste developing, and a real migration (plain HTML to Eleventy), and it's honest about where the site started.

### 11.1 What the git history gives me
- The history goes back to October 2024 (153 commits). Note: this session's clone was shallow; run `git fetch --unshallow` first if the history looks short.
- **Before May 2025** the site is plain HTML/CSS served from the repo root. **From May 2025** (`.eleventy.js` added) it's an Eleventy build.
- Months with the most CSS changes, which are the likely redesign points to check first: Nov 2024, May 2025, Jul 2025, Nov 2025, Jul 2026, Nov 2026. List them with:
  `git log --format='%h %ad %s' --date=short -- '*.css' css/`
- The December 2026 redesign from this plan (section 6) becomes the final slide, which gives the page a natural ending.

### 11.2 Picking the iterations
- [x] Walk the CSS and layout commits and shortlist 5–8 commits where the site looks clearly different. Small tweaks don't count; skip anything where only one colour or spacing changed.
- [x] For each, note the date (Month Year) and one sentence on what changed and why ("moved to Eleventy so project cards come from one data file", "added dark mode", "3D avatar replaced the photo in the hero").

### 11.3 Rendering old commits and capturing screenshots
- [x] Write a script (keep it in a `tools/` folder and add that folder to `.eleventyignore`) that, for each chosen commit:
  1. Checks it out into a temporary worktree: `git worktree add /tmp/site-<hash> <hash>`. This leaves my working copy alone.
  2. Builds it if needed. Before May 2025: no build, serve the folder as is. From May 2025: `npm ci && npx @11ty/eleventy`, then serve `_site`. Old lockfiles may need an older Node version; try the current one first.
  3. Serves it locally (for example `npx http-server -p 8080`).
  4. Opens the home page with Playwright at a fixed viewport (1440x900 desktop; optionally 390x844 mobile), waits for fonts, images and the 3D avatar to load, and saves a screenshot.
  5. Removes the worktree: `git worktree remove /tmp/site-<hash>`.
- [x] Use the same viewport, theme and scroll position for every capture so the slides compare fairly. Pick one theme (dark, probably) and stick to it; force it via the theme toggle's localStorage key if the old version had one.
- [x] Watch for things that have broken since: CDN links (Font Awesome, three.js) that have changed versions, and images that were later deleted. If a capture looks broken for that reason, fix it in the temporary worktree only, and say so in the caption if the difference is visible.
- [x] Before publishing, check each old screenshot for anything I've since removed on purpose (an old phone number, email, address or outdated personal info).
- [x] Save as WebP around 1600px wide in `Images/Project Screenshots/This Website/`, named by date (`2024-11.webp`, `2025-05.webp`, ...) so they sort in order.

### 11.4 The page and the slideshow
- [x] Add a card to the `web` group in `_data/projects.json` ("This website", role "Design and development", tags such as Eleventy, Nunjucks, CSS, JavaScript, Solo) and a project page in `html/`.
- [x] Use the redesigned slider and full-screen viewer from 6.5 (the shared macro), so there's no new slideshow code.
- [x] Put the "Month Year" label over each image as **HTML text, not baked into the screenshot**: a small badge in a corner (for example `<span class="slide-date">May 2025</span>` positioned absolutely inside the slide, with a semi-opaque background so it's readable over any screenshot). That keeps it readable to screen readers and search engines, and easy to edit.
- [x] Alt text per slide, e.g. "Home page in May 2025, after moving to Eleventy: dark theme, three-column project grid."
- [x] Below the slideshow, a short timeline: one line per version with the date and what changed. Written in my own voice (2.2), including what I'd do differently.
- [x] Optional extra: a side-by-side "first vs now" pair above the slideshow for people who won't click through.
- [ ] Make this the last step of the design refresh, so the newest slide shows the finished redesign. (The page exists now with December 2026 as the last slide; after the refresh, rerun `node tools/capture-design-history.js <commit>:<YYYY-MM>` for the new version and add a slide.)

---

## 12. Suggested order

**Phase 1: quick fixes (an evening or two)**
- [x] Hero icon contrast (7.1)
- [x] Resize the profile photo and add the header avatar (7.2, 6.3)
- [x] "Check out" typo, Sydney keywords and the new title and description (2.2, 8)
- [x] Contact section and email (5): contact form via Web3Forms
- [x] Alt text (7.3), heading levels (7.4), clean-up (7.5)
- [x] Search Console, Bing, and the GitHub/LinkedIn/itch.io links (9)

**Phase 2: content (one to two weeks)**
- [x] ~~Decide the positioning (2.1)~~ (done: games-first) and rewrite all the copy in my own voice (2.2) (done 8 Dec 2026)
- [x] Role field, facts box and numbers (2.3, 2.4) (done 8 Dec 2026; playtester counts and itch.io stats still to add when I have them)
- [x] Work experience and skills sections (5) (done 8 Dec 2026; numbers for the work results still to add)
- [x] Featured section and curation (5) (done 8 Dec 2026)
- [x] JSON-LD (8) (done 8 Dec 2026)
  - [x] Once live, test the home page and a game page (for example Caved In) in Google's Rich Results Test and the Schema Markup Validator. Done 8 Dec 2026: the validator found 0 errors and 0 warnings on both. Google's test says "No items detected", which is expected: Google shows no rich results for `Person`, and only shows `VideoGame` as a software app result when it has a price and reviews. The data still helps search engines and AI search understand the pages.
- [x] itch.io links for every game (3.2) (done 8 Dec 2026; no more builds planned)

**Phase 3: design refresh**
- [ ] Moodboard, then colour, type, hero and layout changes (6.2)
- [ ] Gameplay reel and hover clips (4)
- [x] Social share image (4) (done 8 Dec 2026)
- [x] Slider and full-screen viewer redesign (6.5); fix its bugs earlier if they annoy me (done 8 Dec 2026; still to do: test on a real phone and with VoiceOver)
- [ ] "This website" design history project, as the last step (11)

**Phase 4: ongoing**
- [ ] Untitled Shooter vertical slice, then a Steam page and wishlist button (3.1)
- [ ] Game jams and showcases (3.3, 3.4)
- [ ] Devlog or "Currently" updates (2.5)
