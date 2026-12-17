"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ArrowRight, ChevronDown, Code } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects, type Project, type ProjectCategory } from "../data/projects";
import "./projects.css";

type Filter = "All" | ProjectCategory;
const filters: Filter[] = ["All", "Full stack", "Frontend"];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [imageReady, setImageReady] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [previewPinned, setPreviewPinned] = useState(false);

  const canPreview = Boolean(project.image) && imageReady && !imageFailed;
  const visual = useRef<HTMLDivElement>(null);
  function move(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    const el = visual.current;
    if (!el) return;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - y) * 6}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 6}deg`);
  }
  function reset() {
    visual.current?.style.setProperty("--rx", "0deg");
    visual.current?.style.setProperty("--ry", "0deg");
  }
  return (
    <article
      className="work-card"
      data-work-card
      style={{ "--project-accent": project.accent } as CSSProperties}
    >
      <div className="work-card__meta">
        <span>
          <i /> PROJECT / {String(index + 1).padStart(2, "0")}
        </span>
        <span>{project.category.toUpperCase()}</span>
      </div>
      <div className="work-card__body">
        <div
          className="work-visual-slot"
          onPointerMove={move}
          onPointerLeave={reset}
        >
          <div className="work-visual" ref={visual}>
            <div className="work-visual__grid" aria-hidden="true" />
            <div className="work-visual__frame" data-work-parallax>
              <div className="work-browser">
                <span className="work-browser__dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>{project.id} / preview</span>
                <Code size={14} />
              </div>
              <div
                className={`work-browser__screen${canPreview ? " can-preview" : ""}${canPreview && previewPinned ? " is-pinned" : ""}`}
              >
                <div className="work-fallback" aria-hidden="true">
                  <span>{project.monogram}</span>
                  <small>{project.title.toUpperCase()}</small>
                  <em>PROJECT ARTWORK</em>
                </div>
                {project.image && !imageFailed && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className={`work-image ${imageReady ? "is-ready" : ""}`}
                    loading="eager"
                    onLoad={() => setImageReady(true)}
                    onError={() => setImageFailed(true)}
                    ref={(img) => {
                      if (img?.complete && img.naturalWidth > 0) {
                        setImageReady(true);
                      }
                    }}
                  />
                )}
                {canPreview && (
                  <>
                    <span className="work-preview-hint" aria-hidden="true">
                      <span className="work-preview-hint__hover">
                        Hover to preview
                      </span>
                      <span className="work-preview-hint__tap">
                        Tap to preview
                      </span>
                      <ArrowUpRight size={12} />
                    </span>
                    <button
                      type="button"
                      className="work-preview-toggle"
                      aria-label={`Keep ${project.title} screenshot visible`}
                      aria-pressed={previewPinned}
                      onClick={() => setPreviewPinned((value) => !value)}
                    />
                  </>
                )}
              </div>
            </div>
            <span className="work-visual__corner" aria-hidden="true">
              CM / {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>
        <div className="work-card__copy">
          <span className="work-card__number" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3>
            {project.title}
            <span>.</span>
          </h3>
          <p className="work-card__tagline">{project.tagline}</p>
          <p className="work-card__description">{project.description}</p>
          <ul className="work-tags" aria-label="Technologies">
            {project.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <div className="work-card__links">
            <a
              className="work-link work-link--primary"
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live demo <ArrowUpRight size={17} />
              <span className="sr-only">: {project.title} (new tab)</span>
            </a>
            {project.github && (
              <a
                className="work-link"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub size={17} /> Source code
                <span className="sr-only">: {project.title} (new tab)</span>
              </a>
            )}
          </div>
          <details
            className="work-details"
            onToggle={() =>
              requestAnimationFrame(() => ScrollTrigger.refresh())
            }
          >
            <summary>
              Project highlights <ChevronDown size={16} />
            </summary>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>
                  <ArrowRight size={13} />
                  {highlight}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<Filter>("All");
  const visible = projects.filter(
    (project) => filter === "All" || project.category === filter,
  );
  useEffect(() => {
    if (!root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const section = root.current;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      section
        .querySelectorAll<HTMLElement>("[data-work-heading]")
        .forEach((el) => {
          gsap.from(el, {
            y: 24,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 94%", once: true },
          });
        });
    });
    return () => media.revert();
  }, []);
  useEffect(() => {
    if (!root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const section = root.current;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      section
        .querySelectorAll<HTMLElement>("[data-work-card]")
        .forEach((card) => {
          gsap.from(card, {
            y: 36,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 94%", once: true },
          });
          const frame = card.querySelector("[data-work-parallax]");
          if (frame)
            gsap.fromTo(
              frame,
              { y: 12 },
              {
                y: -12,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              },
            );
        });
    });
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(frame);
      media.revert();
    };
  }, [filter]);
  return (
    <section
      className="work-section"
      id="projects"
      ref={root}
      aria-labelledby="work-title"
    >
      <div className="work-shell">
        <div className="work-heading" data-work-heading>
          <div>
            <div className="work-kicker">
              <i />
              02 / SELECTED WORK
            </div>
            <h2 id="work-title">
              Built with <span>purpose.</span>
            </h2>
          </div>
          <p>
            Ideas brought to life through code.
            <br />A collection of things I&apos;ve designed and built.
          </p>
        </div>
        <div className="work-toolbar" data-work-heading>
          <div
            className="work-filters"
            role="group"
            aria-label="Filter projects"
          >
            {filters.map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <span className="work-count" aria-live="polite">
            SHOWING {String(visible.length).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>
        <div className="work-list">
          {visible.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={projects.indexOf(project)}
            />
          ))}
        </div>
        <div className="work-end">
          <span>END OF SELECTED WORK / ALWAYS BUILDING</span>
          <a
            href="https://github.com/Just-0ne-Guy"
            target="_blank"
            rel="noopener noreferrer"
          >
            More on GitHub <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
