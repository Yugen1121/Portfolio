import { useEffect, useRef, useState } from "react";

interface Chapter {
  when: string;
  marker: string;
  title: string;
  // Name these headings whatever you like, and add or remove as many as you need.
  details: { heading: string; text: string }[];
  lesson: string;
  art: "code" | "blocks" | "data" | "stack";
  ink: string; // artwork background colour
  image?: string; // screenshot or photo to use instead of the artwork
}

const SECTION_TITLE = "My story";

const chapters: Chapter[] = [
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

const range = (length: number) => Array.from({ length }, (_, i) => i);

function ChapterArt({ art }: { art: Chapter["art"] }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      {range(17).map((i) => (
        <path key={i} className="dots" d={`M${20 + i * 10} 20h0M${20 + i * 10} 180h0M20 ${20 + i * 10}h0M180 ${20 + i * 10}h0`} />
      ))}
      {art === "code" && (
        <>
          {/* first script: a prompt and a few lines of indented code */}
          <path d="M45 55l12 9-12 9" className="line" />
          {[[68, 64, 60], [68, 86, 40], [84, 104, 68], [84, 122, 50], [68, 140, 30]].map(([x, y, w]) => (
            <rect key={y} x={x} y={y - 4} width={w} height="8" rx="2" />
          ))}
          <rect x="103" y="135" width="6" height="11" className="accent" />
        </>
      )}
      {art === "blocks" &&
        /* projects stacking up, one layer at a time */
        range(4).map((row) =>
          range(row + 1).map((col) => (
            <rect key={`${row}-${col}`} x={87 - row * 17 + col * 34} y={55 + row * 27} width="28" height="20" rx="2"
              className={row === 0 ? "accent" : undefined} />
          ))
        )}
      {art === "data" && (
        <>
          {/* a data lake: many records, one flagged */}
          {range(20).map((i) => (
            <circle key={i} cx={60 + (i % 5) * 20} cy={55 + Math.floor(i / 5) * 20} r={i === 12 ? 8 : 4}
              className={i === 12 ? "accent" : undefined} />
          ))}
          {[145, 157].map((y) => (
            <path key={y} d={`M45 ${y}q14-10 28 0t28 0 28 0 28 0`} className="line" />
          ))}
        </>
      )}
      {art === "stack" && (
        <>
          {/* the whole stack: browser, server, database */}
          <rect x="55" y="38" width="90" height="42" rx="4" className="line" />
          <path d="M55 50h90" className="line" />
          <path d="M100 82v16M100 126v14" className="dots" />
          <rect x="65" y="100" width="70" height="24" rx="3" className="accent" />
          <path d="M70 146v18c0 10 60 10 60 0v-18" className="line" />
          <ellipse cx="100" cy="146" rx="30" ry="7" />
        </>
      )}
    </svg>
  );
}

export default function Story() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          // switch only once 70% of the chapter is on screen
          if (e.intersectionRatio >= 0.69) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-88px 0px 0px 0px", threshold: 0.7 }
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="story" className="story">
      <style>{css}</style>
      <h2><em>{SECTION_TITLE}</em></h2>
      <div className="story-layout">
        <ol className="timeline">
          {chapters.map((c, i) => (
            <li key={c.when}>
              <a href={`#chapter-${i}`} aria-current={i === active ? "step" : undefined}>
                {c.when}
                <small>{c.marker}</small>
              </a>
            </li>
          ))}
        </ol>
        <div>
          {chapters.map((c, i) => (
            <article
              key={c.when}
              id={`chapter-${i}`}
              data-index={i}
              ref={(el) => { refs.current[i] = el; }}
              className="chapter"
            >
              <div>
                <h3>{c.title}</h3>
                <dl>
                  {c.details.map((d) => (
                    <div key={d.heading}>
                      <dt>{d.heading}</dt><dd>{d.text}</dd>
                    </div>
                  ))}
                </dl>
                <blockquote>{c.lesson}</blockquote>
              </div>
              <figure style={{ background: c.ink }}>
                {c.image ? <img src={c.image} alt={c.title} /> : <ChapterArt art={c.art} />}
              </figure>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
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
