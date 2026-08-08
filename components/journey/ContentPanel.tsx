"use client";

import type { Reveal } from "@/lib/dialogue";
import {
  achievements,
  education,
  experience,
  profile,
  projects,
  skills,
  stats,
} from "@/lib/content";

/**
 * The portfolio itself, opened by a conversation.
 *
 * Always cream-on-ink inside a card — never text laid over a scene. That's the
 * only pairing in this palette that clears WCAG AA at body size, and the
 * backdrop behind it is a photograph whose contrast can't be controlled.
 */
export default function ContentPanel({
  reveal,
  /**
   * When the scene itself is showing this content — skills written on Bhide's
   * blackboard — the panel points at it instead of repeating it, but still
   * carries the full list for screen readers.
   */
  presentedInScene = false,
}: {
  reveal: Reveal;
  presentedInScene?: boolean;
}) {
  if (presentedInScene) {
    return (
      <div className="mt-5 border-t border-gokul-cream/15 pt-5">
        <p className="font-display text-sm text-gokul-mustard">
          ↑ Board par dekhiye.
        </p>
        <div className="sr-only">
          <Skills />
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 border-t border-gokul-cream/15 pt-5">
      {reveal === "about" ? <About /> : null}
      {reveal === "skills" ? <Skills /> : null}
      {reveal === "projects" ? <Projects /> : null}
      {reveal === "experience" ? <Experience /> : null}
      {reveal === "contact" ? <Contact /> : null}
    </div>
  );
}

function About() {
  return (
    <div className="space-y-3 text-sm leading-relaxed text-gokul-cream/85">
      <p>
        <span className="font-display text-base font-bold text-gokul-cream">
          {profile.name}
        </span>{" "}
        — {profile.role}, {profile.location}.
      </p>
      <p>
        CS undergrad at MAIT, currently interning at 108.systems, shipping
        product features end to end across Next.js, Node.js and MongoDB.
      </p>
      <dl className="grid grid-cols-3 gap-3 pt-1">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="text-[0.65rem] tracking-wide text-gokul-cream/50 uppercase">
              {s.label}
            </dt>
            <dd className="font-display mt-0.5 font-bold text-gokul-mustard">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Skills() {
  return (
    <ul className="space-y-3">
      {skills.map((group) => (
        <li key={group.category}>
          <p className="text-[0.65rem] tracking-[0.18em] text-gokul-cream/50 uppercase">
            {group.category}
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <span
                key={item}
                className="rounded-full bg-gokul-cream/10 px-2.5 py-1 text-xs text-gokul-cream"
              >
                {item}
              </span>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Projects() {
  return (
    <ul className="space-y-4">
      {projects.map((project) => (
        <li key={project.slug}>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-base font-bold text-gokul-cream">
              {project.title}
            </h3>
            {project.liveUrl || project.repoUrl ? (
              <span className="flex gap-2 text-xs">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    className="text-gokul-mustard underline underline-offset-2"
                  >
                    Live
                  </a>
                ) : null}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    className="text-gokul-mustard underline underline-offset-2"
                  >
                    Code
                  </a>
                ) : null}
              </span>
            ) : null}
          </div>
          <p className="mt-0.5 text-xs text-gokul-mustard/80">{project.tagline}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-gokul-cream/80">
            {project.description}
          </p>
          <p className="mt-1.5 text-[0.7rem] text-gokul-cream/50">
            {project.stack.join(" · ")}
          </p>
        </li>
      ))}
    </ul>
  );
}

function Experience() {
  return (
    <div className="space-y-4">
      {experience.map((job) => (
        <div key={job.company}>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-base font-bold text-gokul-cream">
              {job.role}
            </h3>
            <span className="text-[0.7rem] text-gokul-cream/50">
              {job.start} – {job.end}
            </span>
          </div>
          <p className="text-xs text-gokul-mustard/80">
            {job.company} · {job.location}
          </p>
          <ul className="mt-2 space-y-1.5">
            {job.points.map((point) => (
              <li
                key={point}
                className="text-sm leading-relaxed text-gokul-cream/80 before:mr-2 before:text-gokul-mustard before:content-['—']"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div>
        <p className="text-[0.65rem] tracking-[0.18em] text-gokul-cream/50 uppercase">
          Education
        </p>
        <ul className="mt-1.5 space-y-1">
          {education.map((item) => (
            <li key={item.qualification} className="text-sm text-gokul-cream/80">
              {item.qualification} · {item.period} ·{" "}
              <span className="text-gokul-mustard">{item.score}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="text-[0.65rem] tracking-[0.18em] text-gokul-cream/50 uppercase">
          Achievements
        </p>
        <ul className="mt-1.5 space-y-1">
          {achievements.map((item) => (
            <li key={item.title} className="text-sm text-gokul-cream/80">
              <span className="font-semibold text-gokul-cream">{item.title}</span>{" "}
              <span className="text-gokul-cream/55">— {item.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Contact() {
  const links = profile.links.filter((l) => l.url);

  return (
    <div className="space-y-3">
      <a
        href={`mailto:${profile.email}`}
        className="font-display inline-block rounded-full bg-gokul-mustard px-5 py-2.5 text-sm font-bold text-gokul-ink transition-transform hover:scale-105 focus-visible:scale-105"
      >
        {profile.email}
      </a>

      {links.length ? (
        <div className="flex flex-wrap gap-3 text-sm">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              className="text-gokul-mustard underline underline-offset-2"
            >
              {link.label}
            </a>
          ))}
        </div>
      ) : (
        // Rather than render dead links. See docs/08-phase-6-content-nav.md.
        <p className="text-xs text-gokul-cream/45">
          Social links coming soon.
        </p>
      )}
    </div>
  );
}
