// Speech bubble for the 3D avatar in the home page hero.
// It cycles through short lines and reacts to what the visitor does (leaving the
// window, coming back, hovering links, shaking the cursor, switching theme...).
// No AI: a handful of cheap event listeners make it feel aware.
// It tells AvatarViewer.js when it is "talking" through an "avatar-talk" event,
// so the head can nod along.
(() => {
    const container = document.querySelector("[data-avatar-viewer]");
    const bubble = container && container.querySelector(".avatar-bubble");
    const textEl = bubble && bubble.querySelector(".avatar-bubble-text");
    if (!bubble || !textEl) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const pick = (list) => list[Math.floor(Math.random() * list.length)];

    const LINE_MS = 6000;       // a new line roughly every 6 seconds
    const MIN_READ_MS = 3200;   // time a line stays up after it finishes typing
    const TYPE_MS = 28;         // per character
    const THINK_MS = 550;       // "..." before each line

    // --- what he says -----------------------------------------------------------
    function isDark() {
        const theme = document.documentElement.getAttribute("data-theme");
        if (theme) return theme === "dark";
        return !window.matchMedia("(prefers-color-scheme: light)").matches;
    }

    function greeting() {
        // Count visits, not page loads: only the first home page view of a browser session counts.
        let visits = 0;
        try {
            let before = sessionStorage.getItem("avatarVisitsBefore");
            if (before === null) {
                before = localStorage.getItem("avatarVisits") || "0";
                sessionStorage.setItem("avatarVisitsBefore", before);
                localStorage.setItem("avatarVisits", String(Number(before) + 1));
            }
            visits = Number(before);
        } catch (error) { /* storage blocked: treat as a first visit */ }
        if (visits > 0) {
            return pick([
                "Good to see you again!",
                "Back for another look? Welcome!",
                "Oh, it's you again. Welcome back!",
                "Nice to see a familiar face.",
                "You came back! I knew you would."
            ]);
        }
        const hour = new Date().getHours();
        const thanks = pick(["Thanks for stopping by.", "Welcome to my portfolio.", "Glad you found me.", "Make yourself at home."]);
        if (hour < 5) return pick(["You're up late!", "Burning the midnight oil?", "Can't sleep either?"]) + " " + thanks;
        if (hour < 12) return pick(["Good morning!", "Morning!", "Hope your morning's going well."]) + " " + thanks;
        if (hour < 18) return pick(["Good afternoon!", "Afternoon!", "Hope your day's going well."]) + " " + thanks;
        return pick(["Good evening!", "Evening!", "Hope you've had a good day."]) + " " + thanks;
    }

    // Each line is a list of ways to say it; one is picked at random each time it comes up.
    // Functions are worked out when shown, so they stay accurate (theme, time).
    const lines = [
        ["Hi there, my name is Dylan."],
        [greeting()],
        [
            "Check out my projects below.",
            "Scroll down to see what I've been building.",
            "My projects are just below. Take a look!",
            "Want to see my work? It's right down there."
        ],
        [
            "I make games in Unity and Unreal.",
            "Games are my thing. Unity and Unreal, mostly.",
            "I've made games in Unity, Unreal and even the browser.",
            "Game development is what I love most."
        ],
        [
            "I also build full-stack websites.",
            "By day, I build websites for a living.",
            "Front end, back end, I do a bit of both.",
            "I build web apps too, from the database up."
        ],
        [
            "My latest game is a retro FPS where you hold a different gun in each hand.",
            "Right now I'm building a retro FPS. Two guns, one in each hand.",
            "Ask me about my dual-wield shooter. It's at the top of my projects.",
            "Two guns, one in each hand, every pair has its own combo. That's my latest game."
        ],
        hasMouse ? [
            "Move your cursor around. I'll keep an eye on it.",
            "Go on, move your mouse. I'll follow it.",
            "I'm watching your cursor. Try me.",
            "Wherever your cursor goes, I'll be looking."
        ] : [
            "Tap the Photo button to see the real me.",
            "This is the wireframe me. Tap Photo for the real one.",
            "I look better in 3D, but there's a photo too."
        ],
        [
            () => isDark() ? "Prefer light mode? There's a switch up top." : "Prefer dark mode? There's a switch up top.",
            () => isDark() ? "Too dark in here? Try the switch up top." : "Too bright? Try the switch up top for dark mode.",
            () => isDark() ? "Fun fact: this site has a light mode too." : "Fun fact: this site has a dark mode too."
        ],
        [
            "Most of my games play right in your browser on itch.io.",
            "You can play most of my games on itch.io, no download needed.",
            "Want to play something? My games are on itch.io.",
            "Got five minutes? Try one of my games on itch.io."
        ],
        [
            "Want to work together? There's a contact form at the bottom.",
            "Got a question? Send me a message at the bottom of the page.",
            "Hiring? I'd love to hear from you. The contact form is at the bottom.",
            "Say hi! There's a contact form at the bottom."
        ]
    ];
    const LOOP_FROM = 2; // after the first pass, skip the two greetings

    // --- bubble output -----------------------------------------------------------
    let index = 0;
    let timer = 0;
    let typing = 0;
    let started = false;
    let paused = false;
    let lastReactionAt = 0;
    const once = new Set();

    function setTalking(talking) {
        bubble.classList.toggle("is-talking", talking);
        container.dispatchEvent(new CustomEvent("avatar-talk", { detail: { talking } }));
    }

    function say(text, after = LINE_MS) {
        clearTimeout(timer);
        clearInterval(typing);
        bubble.classList.add("is-visible");

        const finish = () => {
            textEl.textContent = text;
            bubble.classList.remove("is-thinking");
            setTalking(false);
            schedule(Math.max(after, MIN_READ_MS));
        };

        if (reduceMotion.matches) {
            finish();
            return;
        }

        // A short "..." first, then type it out a letter at a time.
        bubble.classList.add("is-thinking");
        textEl.textContent = "";
        timer = setTimeout(() => {
            bubble.classList.remove("is-thinking");
            setTalking(true);
            let shown = 0;
            typing = setInterval(() => {
                shown += 1;
                textEl.textContent = text.slice(0, shown);
                if (shown >= text.length) {
                    clearInterval(typing);
                    finish();
                }
            }, TYPE_MS);
        }, THINK_MS);
    }

    function schedule(delay) {
        clearTimeout(timer);
        timer = setTimeout(next, delay);
    }

    function next() {
        if (paused) return;
        const line = pick(lines[index]);
        index = index + 1 >= lines.length ? LOOP_FROM : index + 1;
        const text = typeof line === "function" ? line() : line;
        say(text, LINE_MS - (reduceMotion.matches ? 0 : THINK_MS + text.length * TYPE_MS));
    }

    // A reaction cuts in, then the normal lines carry on after it.
    function react(text, { key, cooldown = 1500 } = {}) {
        if (!started || paused) return;
        if (key && once.has(key)) return;
        const now = performance.now();
        if (now - lastReactionAt < cooldown) return;
        lastReactionAt = now;
        if (key) once.add(key);
        say(typeof text === "function" ? text() : text);
    }

    function pause() {
        paused = true;
        clearTimeout(timer);
        clearInterval(typing);
        setTalking(false);
    }

    function resume(withLine) {
        if (!paused) return;
        paused = false;
        if (withLine) say(withLine);
        else schedule(800);
    }

    // --- start once the 3D model is showing ---------------------------------------
    function syncMode() {
        const is3d = container.classList.contains("is-3d") && container.classList.contains("is-ready");
        if (is3d && !started) {
            started = true;
            setTimeout(next, reduceMotion.matches ? 0 : 1600); // after the scan-line reveal
        } else if (!is3d && started) {
            bubble.classList.remove("is-visible");
            pause();
        } else if (is3d && paused && !document.hidden) {
            resume(pick(["I'm back!", "Wireframe mode, activated.", "Did you miss me?", "Back in 3D!"]));
        }
    }
    new MutationObserver(syncMode).observe(container, { attributes: true, attributeFilter: ["class"] });
    syncMode();

    // --- reactions ----------------------------------------------------------------
    // Cursor leaves the window, then comes back.
    let cursorAway = false;
    document.documentElement.addEventListener("mouseleave", () => {
        if (!hasMouse) return;
        cursorAway = true;
        react(() => pick(["Where did you go?", "Hey, come back!", "Was it something I said?", "Don't leave me hanging!"]), { cooldown: 0 });
    });
    document.documentElement.addEventListener("mouseenter", () => {
        if (!cursorAway) return;
        cursorAway = false;
        react(() => pick(["There you are!", "You're back!", "Welcome back!", "Oh, hi again!", "Ah, there you are.", "Phew, I thought you'd left."]), { cooldown: 0 });
    });

    // Switching tabs: stop talking while away, greet on return.
    let hiddenAt = 0;
    document.addEventListener("visibilitychange", () => {
        if (!started || !container.classList.contains("is-3d")) return;
        if (document.hidden) {
            hiddenAt = performance.now();
            pause();
        } else {
            const away = performance.now() - hiddenAt;
            resume(away > 4000 ? pick(["Welcome back!", "Oh, you're back!", "Missed you!", "I waited right here for you.", "Back from another tab, I see."]) : undefined);
        }
    });

    // Scrolled away from the hero and back again. The back-to-top button always gets
    // "Find anything you liked?"; scrolling back up by hand gets it once.
    let heroLeftAt = 0;
    let backToTop = false;
    const topButton = document.querySelector(".back-to-top");
    if (topButton) topButton.addEventListener("click", () => { backToTop = true; });
    new IntersectionObserver(([entry]) => {
        if (!started || !container.classList.contains("is-3d") || document.hidden) return;
        if (!entry.isIntersecting) {
            heroLeftAt = performance.now();
            pause();
        } else if (heroLeftAt) {
            const away = performance.now() - heroLeftAt;
            let line;
            if (backToTop) line = "Find anything you liked?";
            else if (away > 5000 && !once.has("scroll")) line = pick(["Find anything you liked?", "How was the tour?", "See anything interesting down there?"]);
            if (line) once.add("scroll");
            backToTop = false;
            resume(line);
        }
    }, { threshold: 0.2 }).observe(container);

    // Hovering things on the hero gets a comment, once each.
    const hoverLines = [
        ['a[href*="linkedin"]', ["Let's connect on LinkedIn!", "Add me on LinkedIn, I don't bite.", "LinkedIn has the professional version of me."]],
        ['a[href*="github"]', ["All my code lives on GitHub.", "Want to read my code? It's all on GitHub.", "GitHub: where my commits live."]],
        ['a[href*="itch.io"]', ["My games are on itch.io. Go play one!", "itch.io is where you can play my games.", "Fancy a game? They're on itch.io."]],
        ['.about .dropbtn', ["Good choice. My projects are below.", "Ooh, the good stuff.", "Yes! Go see my projects."]],
        ['.about .project-link-button', ["Here's my resume, all on one page.", "My resume, short and sweet.", "Everything I've done, on one page."]]
    ];
    const hero = container.closest(".home-hero") || document;
    for (const [selector, text] of hoverLines) {
        const el = hero.querySelector(selector);
        if (!el) continue;
        let hoverTimer = 0;
        el.addEventListener("mouseenter", () => { hoverTimer = setTimeout(() => react(() => pick(text), { key: selector }), 350); });
        el.addEventListener("mouseleave", () => clearTimeout(hoverTimer));
    }

    // Hovering the avatar itself.
    let avatarHover = 0;
    container.addEventListener("mouseenter", (event) => {
        if (event.target.closest && event.target.closest(".avatar-toggle")) return;
        avatarHover = setTimeout(() => react(() => pick(["Hey, I can see you!", "That tickles!", "Yes, I'm following your cursor.", "Personal space, please!", "Hello up close!"]), { key: "avatar" }), 500);
    });
    container.addEventListener("mouseleave", () => clearTimeout(avatarHover));

    // Shaking the cursor back and forth quickly.
    let lastX = 0;
    let lastDir = 0;
    let flips = [];
    window.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;
        const dx = event.clientX - lastX;
        lastX = event.clientX;
        if (Math.abs(dx) < 12) return;
        const dir = Math.sign(dx);
        if (dir !== lastDir) {
            lastDir = dir;
            const now = performance.now();
            flips = flips.filter((t) => now - t < 1000);
            flips.push(now);
            if (flips.length >= 6) {
                flips = [];
                react(pick(["Whoa, I'm getting dizzy!", "Easy! My neck only turns so far.", "Stop, I'm going to be sick!", "Is this a test? I'm passing it."]), { cooldown: 8000 });
            }
        }
    }, { passive: true });

    // Changing the theme.
    new MutationObserver(() => {
        react(() => isDark() ? pick(["Ooh, dark mode. Very sleek.", "Much better. Lights off.", "Dark mode, the developer's choice."]) : pick(["Bright! Easier on the eyes in daylight.", "Let there be light!", "Light mode, bold choice."]), { cooldown: 3000 });
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    // Nobody has moved, scrolled or typed for a while.
    let idleTimer = 0;
    const resetIdle = () => {
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => react(() => pick(["Still there?", "Hello? Anyone there?", "Take your time, I'll wait.", "Did you fall asleep?"]), { key: "idle" }), 30000);
    };
    for (const type of ["pointermove", "scroll", "keydown", "touchstart"]) {
        window.addEventListener(type, resetIdle, { passive: true });
    }
    resetIdle();
})();
