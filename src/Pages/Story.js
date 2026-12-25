import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
const SECTION_TITLE = "My story";
const chapters = [
    {
        when: "Year one",
        marker: "Python",
        title: "Building the foundations.",
        details: [
            { heading: "How I started", text: "Progressed from simple Python scripts to solving data structures and algorithms problems, completed courses and built a small e-commerce website." },
            { heading: "Result", text: "Gained a strong command of Python, a grounding in web development and experience with Git and GitHub for version control." },
        ],
        lesson: "Breaking a problem into small, manageable parts is the most effective way to solve it.",
        art: "code",
        ink: "#5b3f4f",
    },
    {
        when: "University",
        marker: "Projects",
        title: "Taking on larger projects.",
        details: [
            { heading: "What I did", text: "Managed multiple university projects, including Pogomogo, a platform designed to make student placements more interactive and engaging. Built web and mobile applications and explored AI development." },
            { heading: "Result", text: "Developed experience in managing complex projects and working across a range of technologies." },
        ],
        lesson: "Understanding each teammate’s strengths and weaknesses, and allocating roles accordingly, leads to better results.",
        art: "blocks",
        ink: "#3f5560",
    },
    {
        when: "Internship",
        marker: "Zao Studio",
        title: "Tackling a real challenge for Unilever.",
        details: [
            { heading: "The problem", text: "Integrating AI into Unilever’s data lake." },
            { heading: "What I did", text: "Contributed to problem framing and solution design, and used AI tools to develop a prototype." },
            { heading: "Result", text: "Delivered a working prototype, including a feature since taken up as an option for the main application." },
        ],
        lesson: "Reframing a problem, addressing blind spots and thinking creatively are essential to good engineering.",
        art: "data",
        ink: "#56456b",
    },
];
const range = (length) => Array.from({ length }, (_, i) => i);
function ChapterArt({ art }) {
    return (_jsxs("svg", { viewBox: "0 0 200 200", "aria-hidden": "true", children: [range(17).map((i) => (_jsx("path", { className: "dots", d: `M${20 + i * 10} 20h0M${20 + i * 10} 180h0M20 ${20 + i * 10}h0M180 ${20 + i * 10}h0` }, i))), art === "code" && (_jsxs(_Fragment, { children: [_jsx("path", { d: "M45 55l12 9-12 9", className: "line" }), [[68, 64, 60], [68, 86, 40], [84, 104, 68], [84, 122, 50], [68, 140, 30]].map(([x, y, w]) => (_jsx("rect", { x: x, y: y - 4, width: w, height: "8", rx: "2" }, y))), _jsx("rect", { x: "103", y: "135", width: "6", height: "11", className: "accent" })] })), art === "blocks" &&
                /* projects stacking up, one layer at a time */
                range(4).map((row) => range(row + 1).map((col) => (_jsx("rect", { x: 87 - row * 17 + col * 34, y: 55 + row * 27, width: "28", height: "20", rx: "2", className: row === 0 ? "accent" : undefined }, `${row}-${col}`)))), art === "data" && (_jsxs(_Fragment, { children: [range(20).map((i) => (_jsx("circle", { cx: 60 + (i % 5) * 20, cy: 55 + Math.floor(i / 5) * 20, r: i === 12 ? 8 : 4, className: i === 12 ? "accent" : undefined }, i))), [145, 157].map((y) => (_jsx("path", { d: `M45 ${y}q14-10 28 0t28 0 28 0 28 0`, className: "line" }, y)))] })), art === "stack" && (_jsxs(_Fragment, { children: [_jsx("rect", { x: "55", y: "38", width: "90", height: "42", rx: "4", className: "line" }), _jsx("path", { d: "M55 50h90", className: "line" }), _jsx("path", { d: "M100 82v16M100 126v14", className: "dots" }), _jsx("rect", { x: "65", y: "100", width: "70", height: "24", rx: "3", className: "accent" }), _jsx("path", { d: "M70 146v18c0 10 60 10 60 0v-18", className: "line" }), _jsx("ellipse", { cx: "100", cy: "146", rx: "30", ry: "7" })] }))] }));
}
export default function Story() {
    const [active, setActive] = useState(0);
    const refs = useRef([]);
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                // switch only once 70% of the chapter is on screen
                if (e.intersectionRatio >= 0.69)
                    setActive(Number(e.target.dataset.index));
            });
        }, { rootMargin: "-88px 0px 0px 0px", threshold: 0.7 });
        refs.current.forEach((el) => el && observer.observe(el));
        return () => observer.disconnect();
    }, []);
    return (_jsxs("section", { id: "story", className: "story", children: [_jsx("style", { children: css }), _jsx("h2", { children: _jsx("em", { children: SECTION_TITLE }) }), _jsxs("div", { className: "story-layout", children: [_jsx("ol", { className: "timeline", children: chapters.map((c, i) => (_jsx("li", { children: _jsxs("a", { href: `#chapter-${i}`, "aria-current": i === active ? "step" : undefined, children: [c.when, _jsx("small", { children: c.marker })] }) }, c.when))) }), _jsx("div", { children: chapters.map((c, i) => (_jsxs("article", { id: `chapter-${i}`, "data-index": i, ref: (el) => { refs.current[i] = el; }, className: "chapter", children: [_jsxs("div", { children: [_jsx("h3", { children: c.title }), _jsx("dl", { children: c.details.map((d) => (_jsxs("div", { children: [_jsx("dt", { children: d.heading }), _jsx("dd", { children: d.text })] }, d.heading))) }), _jsx("blockquote", { children: c.lesson })] }), _jsx("figure", { style: { background: c.ink }, children: c.image ? _jsx("img", { src: c.image, alt: c.title }) : _jsx(ChapterArt, { art: c.art }) })] }, c.when))) })] })] }));
}
const css = `
.story-layout { display: grid; grid-template-columns: 8rem 1fr; gap: 3rem; }
.timeline { position: sticky; top: calc(var(--nav) + 3rem); align-self: start; list-style: none; padding: 0; margin: 2rem 0; }
.pf .timeline a { display: block; text-decoration: none; border-left: 1px solid #ddd5c6; padding: .8rem 0 .8rem 1rem; opacity: .65; }
.pf .timeline a[aria-current] { border-left: 2px solid #23211e; opacity: 1; }
.timeline small { display: block; }
.chapter { min-height: calc(100svh - var(--nav)); display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr)); gap: 2rem; align-items: center; scroll-margin-top: var(--nav); }
.chapter h3 { font-size: clamp(2rem, 3.5vw, 3.2rem); }
.chapter dd { font-size: 1.3rem; }
.chapter figure { width: min(100%, calc(100svh - var(--nav) - 6rem)); justify-self: end; }
.chapter dt { font: .7rem Jost, sans-serif; letter-spacing: .18em; text-transform: uppercase; margin-top: 1.2rem; }
.chapter dd { margin: .2rem 0 0; }
.chapter blockquote { margin: 1.5rem 0 0; padding-left: 1rem; border-left: 2px solid #8a6f52; font-style: italic; font-size: 1.3rem; }
.pf .chapter figure { margin: 0; aspect-ratio: 1; display: grid; place-items: center; position: relative; }
.chapter figure::after { content: ""; position: absolute; inset: .8rem; border: 1px solid rgba(255,255,255,.3); }
.chapter img { width: 100%; height: 100%; object-fit: cover; }
.chapter svg { width: 100%; fill: #f2eee4; }
.chapter svg .line { fill: none; stroke: #f2eee4; stroke-width: 2; }
.chapter svg .dots { fill: none; stroke: #f2eee4; stroke-width: 2; stroke-linecap: round; stroke-dasharray: 0 6; }
.chapter svg .accent { fill: #e8b960; }
@media (max-width: 40rem) {
  .story-layout { display: block; }
  .chapter figure { justify-self: center; }
  .timeline { display: none; }
  .chapter { min-height: 0; padding: 2rem 0; }
}
`;
