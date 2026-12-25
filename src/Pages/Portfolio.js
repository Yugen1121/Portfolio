import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import Story from "./Story";
import cv from "../assets/YugenLimbuCV.pdf";
// Give each project its own repository link when you can.
const GITHUB = "https://github.com/Yugen1121";
const LINKEDIN = "https://www.linkedin.com/in/yugen-limbu-profile/";
// Put YugenLimbuCV.pdf in your project’s public folder.
const CV_URL = cv;
const EMAIL = "yugenlimbu777@gmail.com";
const projects = [
    {
        title: "TradingEngine",
        ink: "#3b4a63",
        caption: "Matched",
        note: "Buy and sell orders meeting in the middle.",
        points: ["In-memory storage with a write-ahead log for durability.", "P99.9 latency of 1.4 ms with durability and 0.055 ms without."],
        category: "Backend Services",
        description: "A trading engine that receives buy and sell orders and matches the most optimal trades.",
        tags: ["FastAPI", "asyncio", "SQLAlchemy"],
        href: GITHUB,
        images: [],
    },
    {
        title: "Distributed Rate Limiter & API Gateway",
        ink: "#56456b",
        caption: "Hold the line",
        note: "A burst of requests stopping at a gate.",
        points: ["Closes an IP-rotation bypass that per-IP limiting allows.", "Capped a simulated 38-IP attack at 100 requests per /24 block, against 152 with per-IP limits only (34% fewer).", "Blocked 99.2% of a 500-request burst at 1,700 RPS, with p99 latency under 70 ms."],
        category: "Backend Services",
        description: "A two-tier atomic rate limiter that limits requests per IP and per subnet.",
        tags: ["Node.js", "TypeScript", "Redis (Lua)", "Express"],
        href: GITHUB,
        images: [],
    },
    {
        title: "CharityNepal",
        ink: "#7c3f55",
        caption: "Finding a cause",
        note: "A search lens over a field of charities.",
        points: ["Added pagination.", "Cut document reads from 100 to 10 per request."],
        category: "Web Applications",
        description: "A full-stack web app for searching and filtering charities across Nepal.",
        tags: ["Firebase", "React", "TypeScript"],
        href: "https://charitynepal.net",
        linkLabel: "Visit charitynepal.net",
        images: [],
    },
    {
        title: "Security Dispatch System",
        ink: "#2f5a57",
        caption: "Fastest route",
        note: "A route picked across a city grid.",
        points: ["Dashboard for live unit locations, traffic and dispatch analytics.", "Multithreading and queue management to handle many requests at once.", "Race conditions solved with synchronisation."],
        category: "Desktop Applications",
        description: "An automated dispatch engine that matches and tracks emergency routes for security alerts.",
        tags: ["Java", "Algorithms", "Concurrency"],
        href: GITHUB,
        images: [],
    },
    {
        title: "RecordShop",
        ink: "#5b3f4f",
        caption: "Side A",
        note: "A record on the platter, grooves and all.",
        points: ['Browse an online record shop and keep a wishlist.', 'React front end with a Flask backend.'],
        category: "Web Applications",
        description: "An online record shop with a wishlist, built with React and a Flask backend.",
        tags: ["React", "TypeScript", "Python", "Flask", "Database"],
        href: GITHUB,
        images: [],
    },
    {
        title: "Java Inventory Management",
        ink: "#3f5560",
        caption: "Every shelf counted",
        note: "Each block is stock; each row is a warehouse.",
        points: ['Manages inventory across multiple warehouses.', 'Create, view, update and delete records from the console.'],
        category: "Console Applications",
        description: "A Java console application for managing inventory across multiple warehouses, with tools to create, view, update, and delete records.",
        tags: ["Java", "SQL"],
        href: GITHUB,
        images: [],
    },
    {
        title: "SQL Insurance Management Network",
        ink: "#4d5a44",
        caption: "Who can see what",
        note: "Each dot is a role, connected through one set of records.",
        points: ['Role-based console application for filing insurance claims.', 'Messaging with adjusters.', 'Manages policy and beneficiary records.'],
        category: "Console Applications",
        description: "A role-based console application for filing insurance claims, messaging adjusters, and managing policy and beneficiary records.",
        tags: ["Python", "SQLite", "SQL"],
        href: GITHUB,
        images: [],
    },
    {
        title: "Python Inventory Management",
        ink: "#7a5a35",
        caption: "Sales at a glance",
        note: "Bars rising from rows of store data.",
        points: ['Console application and Tkinter dashboard using store CSV data.', 'Analyses sales, categories and payment methods.'],
        category: "Desktop Applications",
        description: "A console application and Tkinter dashboard that use store CSV data to manage inventory and analyse sales, categories, and payment methods.",
        tags: ["Python", "Tkinter", "CSV"],
        href: GITHUB,
        images: [],
    },
    {
        title: "FitnessHub",
        ink: "#8a4b3c",
        caption: "Keep moving",
        note: "A pulse line across the week.",
        points: ['Meal planning and calorie tracking.', 'Fitness news and a symptom checker.'],
        category: "Web Applications",
        description: "An interactive fitness web app featuring meal planning, calorie tracking, fitness news, and a symptom checker.",
        tags: ["React", "TypeScript", "Frontend"],
        href: GITHUB,
        images: [],
    },
];
// Put a photo path here (e.g. "/images/me.jpg") to replace the hero artwork.
const PHOTO = "";
function HeroArt() {
    return (_jsxs("svg", { viewBox: "0 0 400 500", "aria-hidden": "true", children: [_jsx("rect", { x: "28", y: "28", width: "344", height: "444", className: "line" }), [80, 120, 160, 200, 240].map((r) => _jsx("circle", { cx: "200", cy: "235", r: r - 30, className: "line" }, r)), _jsx("rect", { x: "85", y: "165", width: "230", height: "145", rx: "8" }), _jsx("rect", { x: "95", y: "175", width: "210", height: "125", rx: "3", fill: "#5b3f4f" }), [[112, 194, 70], [130, 214, 120], [130, 234, 90], [148, 254, 110], [112, 274, 50]].map(([x, y, w], i) => (_jsx("rect", { x: x, y: y, width: w, height: "7", rx: "2", className: i === 2 ? "accent" : undefined }, y))), _jsx("path", { d: "M62 322h276l-14 16H76z" }), _jsx("circle", { cx: "200", cy: "415", r: "14", className: "accent" })] }));
}
function AboutArt() {
    return (_jsxs("svg", { viewBox: "0 0 400 400", role: "img", "aria-label": "Music, art, problem solving and basketball", children: [_jsx("path", { d: "M200 30v340M30 200h340", className: "line" }), _jsx("path", { d: "M85 140V65l60-14v75", className: "line thick-solid" }), _jsx("ellipse", { cx: "72", cy: "142", rx: "16", ry: "12" }), _jsx("ellipse", { cx: "132", cy: "128", rx: "16", ry: "12" }), _jsx("path", { d: "M295 55c45 0 72 27 70 58-2 26-30 16-42 28-14 14 6 32-28 34-44 3-75-24-75-60s32-60 75-60z" }), _jsx("circle", { cx: "255", cy: "100", r: "10", fill: "#8a4b3c" }), _jsx("circle", { cx: "288", cy: "80", r: "10", fill: "#e8b960" }), _jsx("circle", { cx: "326", cy: "90", r: "10", fill: "#4d5a44" }), _jsx("circle", { cx: "255", cy: "138", r: "10", fill: "#3f5560" }), _jsx("path", { d: "M60 250h30c-8-28 40-28 32 0h30v32c28-8 28 40 0 32v32H60z", className: "accent" }), _jsx("circle", { cx: "290", cy: "290", r: "62", fill: "#c8703a" }), _jsx("path", { d: "M228 290h124M290 228v124M247 245c28 25 28 65 0 90M333 245c-28 25-28 65 0 90", className: "line solid" })] }));
}
function Mountains() {
    return (_jsxs("div", { className: "peaks", children: [_jsxs("svg", { className: "range", viewBox: "0 0 1200 300", preserveAspectRatio: "none", "aria-hidden": "true", children: [_jsx("path", { fill: "#8d9aa0", d: "M0 230L150 130 250 190 430 70 600 200 790 90 960 190 1080 130 1200 200V300H0z" }), _jsx("path", { fill: "#3f5560", d: "M0 280L180 190 360 110 520 230 680 160 830 250 1020 150 1200 260V300H0z" }), _jsx("path", { fill: "#f2eee4", d: "M360 110l-52 26 26-3 16 14 14-14 22 10zM1020 150l-42 25 25-5 17 12 16-12 20 9z" }), _jsx("path", { fill: "#56456b", d: "M0 300V265L210 230 420 285 700 235 920 290 1200 245V300z" })] }), _jsxs("svg", { className: "flag", viewBox: "0 0 100 150", role: "img", "aria-label": "Flag of Nepal", children: [_jsx("path", { d: "M8 0v150", stroke: "#6d665b", strokeWidth: "5" }), _jsx("path", { d: "M10 6L86 58H42L90 116H10z", fill: "#a8324a", stroke: "#2f4063", strokeWidth: "6", strokeLinejoin: "round" }), _jsx("path", { d: "M21 36a13 12 0 0 0 26 0a15 8 0 0 1-26 0z", fill: "#f2eee4" }), _jsx("circle", { cx: "34", cy: "37", r: "5", fill: "#f2eee4" }), _jsx("path", { fill: "#f2eee4", d: "M36 76l4 8 8-4-2 9 9 2-8 5 6 7-9 0 0 9-8-6-8 6 0-9-9 0 6-7-8-5 9-2-2-9 8 4z" })] }), _jsx("a", { className: "signpost", href: "#top", children: _jsx("span", { children: "Way to the top \u2191" }) })] }));
}
const skillGroups = [
    { name: "Languages", items: ["Python", "Java", "TypeScript", "JavaScript", "SQL"] },
    { name: "Frontend", items: ["React"] },
    { name: "Backend & databases", items: ["Node.js", "Express", "Flask", "FastAPI", "PostgreSQL", "MongoDB", "REST APIs"] },
    { name: "Testing", items: ["Jest", "Cypress", "Cucumber"] },
    { name: "Tools & DevOps", items: ["Docker", "Git", "GitHub", "Kafka", "Redis", "Spark"] },
];
const filters = ["All", "Web Applications", "Backend Services", "Desktop Applications", "Console Applications"];
function Art({ title }) {
    const n = (length) => Array.from({ length }, (_, i) => i);
    return (_jsxs("svg", { viewBox: "0 0 320 200", "aria-hidden": "true", children: [_jsx("rect", { x: "22", y: "22", width: "276", height: "156", className: "line" }), title === "TradingEngine" &&
                [0, 1, 2, 3, 4].map((i) => (_jsxs("g", { children: [_jsx("rect", { x: 150 - 30 - i * 18, y: 45 + i * 24, width: 30 + i * 18, height: "16" }), _jsx("rect", { x: "170", y: 45 + i * 24, width: 30 + i * 18, height: "16", className: i === 0 ? "accent" : undefined })] }, i))), title === "Distributed Rate Limiter & API Gateway" && (_jsxs(_Fragment, { children: [n(5).map((i) => _jsx("line", { x1: "45", y1: 55 + i * 22, x2: "175", y2: 55 + i * 22, className: "line thick" }, i)), _jsx("rect", { x: "185", y: "42", width: "14", height: "116" }), _jsx("line", { x1: "205", y1: "99", x2: "275", y2: "99", className: "line thick" }), _jsx("circle", { cx: "275", cy: "99", r: "9", className: "accent" })] })), title === "CharityNepal" && (_jsxs(_Fragment, { children: [n(40).map((i) => _jsx("circle", { cx: 52 + (i % 10) * 24, cy: 55 + Math.floor(i / 10) * 30, r: "3" }, i)), _jsx("circle", { cx: "172", cy: "100", r: "34", className: "line thick" }), _jsx("circle", { cx: "172", cy: "85", r: "9", className: "accent" }), _jsx("path", { d: "M197 125l35 35", className: "line thick" })] })), title === "Security Dispatch System" && (_jsxs(_Fragment, { children: [n(6).map((i) => _jsx("line", { x1: 60 + i * 40, y1: "40", x2: 60 + i * 40, y2: "160", className: "line" }, `v${i}`)), n(4).map((i) => _jsx("line", { x1: "45", y1: 40 + i * 40, x2: "275", y2: 40 + i * 40, className: "line" }, `h${i}`)), _jsx("path", { d: "M60 160V120H140V80H220V40", className: "line thick" }), _jsx("circle", { cx: "60", cy: "160", r: "9" }), _jsx("circle", { cx: "220", cy: "40", r: "11", className: "accent" })] })), title === "RecordShop" && (_jsxs(_Fragment, { children: [n(9).map((i) => _jsx("circle", { cx: "160", cy: "100", r: 30 + i * 6, className: "line" }, i)), _jsx("circle", { cx: "160", cy: "100", r: "22", className: "accent" }), _jsx("path", { d: "M250 45l-10 60-35 18", className: "line thick" })] })), title === "Java Inventory Management" &&
                n(24).map((i) => (_jsx("rect", { x: 50 + (i % 6) * 38, y: 40 + Math.floor(i / 6) * 32, width: "30", height: "22", className: i % 5 === 0 ? "line" : i === 8 ? "accent" : undefined }, i))), title === "SQL Insurance Management Network" &&
                [[60, 45], [260, 45], [60, 155], [260, 155]].map(([x, y]) => (_jsxs("g", { children: [_jsx("line", { x1: "160", y1: "100", x2: x, y2: y, className: "line" }), _jsx("circle", { cx: x, cy: y, r: "12" }), _jsx("circle", { cx: "160", cy: "100", r: "10", className: "accent" }), _jsx("circle", { cx: "160", cy: "100", r: "26", className: "line" })] }, `${x}-${y}`))), title === "Python Inventory Management" &&
                [30, 55, 45, 80, 70, 105, 130].map((h, i) => (_jsx("rect", { x: 55 + i * 31, y: 165 - h, width: "20", height: h, className: i === 6 ? "accent" : undefined }, i))), title === "FitnessHub" && (_jsx("polyline", { className: "line thick", points: "30,110 95,110 112,70 135,155 158,45 178,110 215,110 232,85 250,110 290,110" })), title === "FitnessHub" && (_jsx("circle", { cx: "158", cy: "45", r: "8", className: "accent" }))] }));
}
function ProjectCard({ project }) {
    const [slide, setSlide] = useState(0);
    const { linkLabel = "View code", title, category, tags, href, images, ink, caption, note, points, description } = project;
    return (_jsxs("article", { className: "project", children: [_jsxs("figure", { children: [_jsx("div", { className: "media", style: { background: ink }, children: images[slide] ? _jsx("img", { src: images[slide], alt: `${title} screenshot` }) : _jsx(Art, { title: title }) }), images.length > 1 && (_jsx("div", { className: "tabs", children: images.map((src, i) => (_jsx("button", { "aria-pressed": i === slide, onClick: () => setSlide(i), children: i + 1 }, src))) })), _jsxs("figcaption", { children: [_jsx("em", { children: caption }), _jsx("small", { children: category }), !images.length && _jsx("span", { children: note })] })] }), _jsx("h3", { children: title }), _jsx("p", { className: "tagline", children: _jsx("em", { children: description }) }), _jsx("small", { children: tags.join(" · ") }), _jsx("ul", { className: "points", style: { color: ink }, children: points.map((point) => _jsx("li", { children: _jsx("span", { children: point }) }, point)) }), _jsxs("a", { href: href, target: "_blank", rel: "noreferrer", children: [linkLabel, " \u2197"] })] }));
}
export default function Portfolio() {
    const [filter, setFilter] = useState("All");
    const [expanded, setExpanded] = useState(false);
    const matching = projects.filter((p) => filter === "All" || p.category === filter);
    const visible = expanded ? matching : matching.slice(0, 6);
    // Scroll to sections ourselves, so app routers can’t swallow the #links.
    const goTo = (e) => {
        const link = e.target.closest('a[href^="#"]');
        const target = link && document.getElementById(link.getAttribute("href").slice(1));
        if (!target)
            return;
        e.preventDefault();
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    };
    return (_jsxs("div", { className: "pf", onClick: goTo, children: [_jsx("style", { children: css }), _jsxs("nav", { children: [_jsxs("a", { href: "#top", className: "brand", children: ["Yugen Limbu ", _jsx("small", { children: "Portfolio" })] }), _jsxs("div", { children: [_jsx("a", { href: "#story", children: "Story" }), _jsx("a", { href: "#works", children: "Projects" }), _jsx("a", { href: "#about", children: "About" }), _jsx("a", { href: "#skills", children: "Skills" }), _jsx("a", { href: "#contact", children: "Contact" })] })] }), _jsxs("main", { id: "top", children: [_jsxs("section", { className: "hero", children: [_jsxs("div", { children: [_jsx("small", { children: "London, UK \u00B7 Developer portfolio" }), _jsxs("h1", { children: ["Yugen ", _jsx("em", { children: "Limbu" })] }), _jsx("p", { className: "lead", children: _jsx("em", { children: "I build software that scales." }) }), _jsx("p", { className: "intro", children: "In the past two years, I\u2019ve gone from writing simple Python code to building full-stack applications and managing multiple university projects." }), _jsxs("div", { children: [_jsx("a", { className: "button", href: "#works", children: "See what I build" }), _jsx("a", { className: "button", href: CV_URL, target: "_blank", rel: "noreferrer", "data-cv": true, children: "View CV" })] }), _jsx("a", { href: "#contact", children: _jsx("em", { children: "Get in touch \u2192" }) })] }), _jsx("div", { className: "media portrait", children: PHOTO ? _jsx("img", { src: PHOTO, alt: "Yugen Limbu" }) : _jsx(HeroArt, {}) })] }), _jsx(Story, {}), _jsxs("section", { id: "works", children: [_jsx("small", { children: "Self learning" }), _jsxs("div", { className: "row", children: [_jsx("h2", { children: _jsx("em", { children: "Personal projects" }) }), _jsx("div", { className: "tabs", children: filters.map((f) => (_jsx("button", { "aria-pressed": f === filter, onClick: () => { setFilter(f); setExpanded(false); }, children: f }, f))) })] }), _jsx("div", { className: "grid", children: visible.map((p) => _jsx(ProjectCard, { project: p }, p.title)) }), matching.length > 6 && (_jsx("button", { className: "button more", "aria-expanded": expanded, onClick: () => setExpanded(!expanded), children: expanded ? "Show fewer" : `Show all ${matching.length} projects` }))] }), _jsxs("section", { id: "about", children: [_jsxs("div", { className: "about-row", children: [_jsxs("div", { children: [_jsx("small", { children: "Background" }), _jsxs("h2", { children: ["About ", _jsx("em", { children: "Me" })] }), _jsx("p", { className: "intro wide", children: "I\u2019m an aspiring software engineer based in London, UK, pursuing a BSc in Computer Science at St Mary\u2019s University with a specialization in software engineering. I\u2019m interested in building efficient, scalable applications that are easy to use, and I use my projects to explore new technologies and approaches." }), _jsx("p", { className: "intro wide", children: "Outside my studies, I love learning about history, hearing people\u2019s stories, playing video games and basketball with friends, listening to music, going to gigs, and exploring nature and new places. I bring the same curiosity, creativity, enthusiasm and drive to solve problems to my work as an engineer." })] }), _jsx("div", { className: "media about-art", children: _jsx(AboutArt, {}) })] }), _jsx(Mountains, {})] }), _jsxs("section", { id: "skills", children: [_jsx("small", { children: "Tools & technologies" }), _jsx("h2", { children: _jsx("em", { children: "Skills" }) }), _jsx("dl", { className: "skill-groups", children: skillGroups.map((g) => (_jsxs("div", { children: [_jsx("dt", { children: g.name }), _jsx("dd", { children: _jsx("ul", { children: g.items.map((item) => _jsx("li", { children: item }, item)) }) })] }, g.name))) })] }), _jsxs("section", { id: "contact", children: [_jsx("small", { children: "Correspondence" }), _jsxs("h2", { children: ["Get in ", _jsx("em", { children: "Touch" })] }), _jsxs("div", { className: "contact", children: [_jsx("a", { className: "email", href: `mailto:${EMAIL}`, children: EMAIL }), _jsxs("div", { children: [_jsx("a", { className: "button", href: GITHUB, target: "_blank", rel: "noreferrer", children: "GitHub \u2197" }), _jsx("a", { className: "button", href: LINKEDIN, target: "_blank", rel: "noreferrer", children: "LinkedIn \u2197" }), _jsx("a", { className: "button", href: `mailto:${EMAIL}`, children: "Email \u2197" })] })] })] })] }), _jsxs("footer", { children: ["Yugen Limbu", _jsx("br", {}), _jsx("small", { children: "Software Developer \u00B7 London, UK" })] })] }));
}
const css = `
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Jost:wght@400&display=swap");
html { scroll-behavior: smooth; }
body { margin: 0; }
.pf { background: #f2eee4; color: #23211e; font: 1.15rem/1.6 "Cormorant Garamond", Georgia, serif; }
.pf a { color: inherit; text-underline-offset: 4px; }
.pf :focus-visible { outline: 2px solid #8a6f52; outline-offset: 3px; }
.pf small, .pf nav div a, .pf .button { font: .7rem/1.5 Jost, sans-serif; letter-spacing: .18em; text-transform: uppercase; }
.pf nav { position: sticky; top: 0; z-index: 1; display: flex; flex-wrap: wrap; justify-content: space-between; gap: .5rem; padding: 1rem 5vw; background: #f2eee4; border-bottom: 1px solid #ddd5c6; }
.pf nav a { text-decoration: none; }
.pf nav div { display: flex; flex-wrap: wrap; gap: 1.5rem; align-items: center; }
.pf .brand { font-size: 1.4rem; }
.pf main { max-width: 66rem; margin: auto; padding: 0 5vw; }
.pf section { padding: 4.5rem 0; border-bottom: 1px solid #ddd5c6; scroll-margin-top: 4rem; }
.pf h1, .pf h2, .pf h3 { font-weight: 400; line-height: 1.15; margin: .5rem 0; }
.pf h1 { font-size: clamp(3.2rem, 9vw, 5.5rem); }
.pf h2 { font-size: 2.6rem; }
.pf h3 { font-size: 1.55rem; }
.pf .lead { font-size: 1.9rem; margin: .5rem 0; }
.pf .intro { max-width: 30rem; margin-bottom: 2rem; }
.pf .wide { max-width: 42rem; }
.pf .button { display: inline-block; border: 1px solid #6d665b; padding: .8rem 1.4rem; margin: 0 1rem .5rem 0; text-decoration: none; }
.pf .button:hover { background: #23211e; color: #f2eee4; }
.pf .row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 1rem; margin-bottom: 1.5rem; }
.pf .tabs { display: flex; flex-wrap: wrap; gap: 1rem; }
.pf .tabs button { background: none; border: 0; border-bottom: 1px solid transparent; padding: .3rem 0; font: inherit; color: inherit; cursor: pointer; }
.pf .tabs button[aria-pressed="true"] { border-color: currentColor; }
.pf .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 23rem), 1fr)); gap: 4.5rem 3rem; }
.pf .project figure { margin: 0 0 2rem; }
.pf .media { aspect-ratio: 8 / 5; position: relative; display: grid; place-items: center; }
.pf .media::after { content: ""; position: absolute; inset: .8rem; border: 1px solid rgba(255,255,255,.3); pointer-events: none; }
.pf .media svg, .pf .media img { width: 100%; height: 100%; min-height: 0; object-fit: cover; }
.pf .media svg { fill: #f2eee4; }
.pf .media .line { fill: none; stroke: #f2eee4; stroke-width: 1.2; stroke-dasharray: 1 3; stroke-linecap: round; }
.pf .media .accent { fill: #e8b960; }
.pf .media .thick { stroke-width: 5; stroke-dasharray: 1 9; }
.pf figcaption { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: .3rem 1rem; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid currentColor; }
.pf figcaption span { flex-basis: 100%; font: .85rem/1.6 Jost, sans-serif; opacity: .75; }
.pf .project h3 { font-size: 2.2rem; }
.pf .tagline { font-size: 1.35rem; line-height: 1.4; margin: .5rem 0 1rem; }
.pf .points { list-style: square; padding-left: 1.2rem; }
.pf .points li { margin-bottom: .4rem; }
.pf .points span { color: #23211e; }
.pf .contact { border: 1px solid #d3c9b8; padding: 2rem; }
.pf .email { display: inline-block; font-size: clamp(1.1rem, 4vw, 1.8rem); margin-bottom: 1.5rem; overflow-wrap: anywhere; }
.pf { --nav: 5.5rem; }
.pf nav { min-height: var(--nav); box-sizing: border-box; align-items: center; padding-block: 1.2rem; }
.pf nav .brand { font-size: 1.7rem; }
.pf nav div a { font-size: .8rem; }
.pf main { max-width: 80rem; }
.pf section { min-height: calc(100vh - var(--nav)); min-height: calc(100svh - var(--nav)); box-sizing: border-box; display: flex; flex-direction: column; justify-content: center; scroll-margin-top: var(--nav); }
.pf section.hero { display: grid; grid-template-columns: 1.1fr .9fr; align-items: center; align-content: center; gap: 4rem; padding-block: 3rem; }
.pf .hero h1 { font-size: clamp(3.2rem, 6vw, 5.25rem); }
.pf .portrait { aspect-ratio: 4 / 5; background: #3f5560; width: min(100%, calc((100svh - var(--nav) - 6rem) * .8)); justify-self: end; }
.pf .portrait::after { display: none; }
.pf #about, .pf #skills, .pf #contact { min-height: 0; }
.pf #about .wide { font-size: 1.6rem; max-width: 48rem; }
@media (max-width: 50rem) {
  .pf { --nav: 7rem; }
  .pf section.hero { grid-template-columns: 1fr; gap: 2rem; }
  .pf .portrait { justify-self: center; width: min(100%, 24rem); }
}
.pf .more { align-self: center; margin-top: 3rem; background: none; color: inherit; cursor: pointer; }
.pf .more:hover { background: #23211e; color: #f2eee4; }
.pf .about-row { display: grid; grid-template-columns: 1.2fr .8fr; gap: 4rem; align-items: center; }
.pf .about-art { aspect-ratio: 1; background: #56456b; width: min(100%, 28rem); justify-self: end; }
.pf .media svg .solid { stroke-dasharray: none; stroke-width: 3; }
.pf .media svg .thick-solid { stroke-dasharray: none; stroke-width: 9; }
@media (max-width: 50rem) {
  .pf .about-row { grid-template-columns: 1fr; gap: 2rem; }
  .pf .about-art { justify-self: center; }
}
.pf { overflow-x: clip; }
.pf #top { scroll-margin-top: var(--nav); }
.pf #about { padding-bottom: 0; }
.pf .peaks { position: relative; height: clamp(12rem, 24vw, 20rem); margin-top: 3rem; overflow: hidden; }
.pf .range { position: absolute; inset: 0; width: 100%; height: 100%; }
.pf .flag { position: absolute; left: calc(30% - 4px); bottom: 62%; height: 36%; }
.pf .signpost { position: absolute; right: 8%; bottom: 8%; padding-bottom: 3.5rem; text-decoration: none; background: linear-gradient(#6d4f36, #6d4f36) center bottom / .5rem 100% no-repeat; }
.pf .signpost span { display: block; background: #8a6344; color: #f2eee4; padding: .7rem 2rem .7rem 1rem; clip-path: polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%); font: .8rem Jost, sans-serif; letter-spacing: .16em; text-transform: uppercase; white-space: nowrap; }
.pf .signpost:hover span { background: #6d4f36; }
.pf .skill-groups div { display: grid; grid-template-columns: 14rem 1fr; gap: 1rem; align-items: baseline; border-top: 1px solid #ddd5c6; padding: 1.2rem 0; }
.pf .skill-groups dt { font: .75rem Jost, sans-serif; letter-spacing: .18em; text-transform: uppercase; }
.pf .skill-groups dd { margin: 0; }
.pf .skill-groups ul { display: flex; flex-wrap: wrap; gap: .4rem 2rem; margin: 0; padding: 0; list-style: none; font-size: 1.7rem; }
@media (max-width: 40rem) { .pf .skill-groups div { grid-template-columns: 1fr; gap: .5rem; } }
.pf footer { text-align: center; padding: 3rem 1rem; }
`;
