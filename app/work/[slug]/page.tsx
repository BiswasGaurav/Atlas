import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import Media from "@/components/Media";
import Reveal from "@/components/Reveal";
import Cascade from "@/components/Cascade";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return site.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = site.projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    openGraph: p.cover ? { images: [p.cover] } : undefined,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = site.projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();

  const p = site.projects[index];
  const next = site.projects[(index + 1) % site.projects.length];
  const links = [
    p.links?.live && { label: "Live demo", href: p.links.live },
    p.links?.code && { label: "Source code", href: p.links.code },
    p.links?.caseStudy && { label: "Case study", href: p.links.caseStudy },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <article>
      <header className="wrap p-head">
        <Link href="/#work" className="back">← All work</Link>
        <Reveal as="h1" className="p-title">{p.title}</Reveal>
        <Reveal delay={100}><p className="p-summary">{p.summary}</p></Reveal>

        {(p.links?.live || p.links?.code) && (
          <Reveal delay={140} className="p-actions">
            {p.links?.live && (
              <a href={p.links.live} target="_blank" rel="noreferrer" className="p-btn p-btn-live">
                Try it live <span className="p-btn-arrow" aria-hidden="true">↗</span>
              </a>
            )}
            {p.links?.code && (
              <a href={p.links.code} target="_blank" rel="noreferrer" className="p-btn">
                View code <span aria-hidden="true">↗</span>
              </a>
            )}
          </Reveal>
        )}

        <Reveal delay={180}>
          <dl className="p-meta">
            <div><dt className="label">Year</dt><dd>{p.year}</dd></div>
            <div><dt className="label">Role</dt><dd>{p.role}</dd></div>
            <div><dt className="label">Stack</dt><dd>{p.stack.map((s) => <span key={s}>{s}</span>)}</dd></div>
            {links.length > 0 && (
              <div>
                <dt className="label">Links</dt>
                <dd>
                  {links.map((l) => (
                    <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                      <span className="link">{l.label}</span> <span className="arrow">↗</span>
                    </a>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </Reveal>
      </header>

      <Reveal className="wrap">
        <div className="p-cover">
          <Media src={p.cover} alt={p.title} tint={p.tint} priority sizes="(max-width: 1240px) 100vw, 1240px" />
        </div>
      </Reveal>

      <div className="wrap p-story">
        {p.problem && (
          <section className="p-body">
            <div className="p-body-label"><span className="p-step">01</span><h2 className="label">The problem</h2></div>
            <Reveal className="p-body-text"><p>{p.problem}</p></Reveal>
          </section>
        )}

        <section className="p-body">
          <div className="p-body-label"><span className="p-step">{p.problem ? "02" : "01"}</span><h2 className="label">What I built</h2></div>
          <Reveal className="p-body-text">
            {p.description.map((d, i) => <p key={i}>{d}</p>)}
          </Reveal>
        </section>

        {p.architecture && p.architecture.length > 0 && (
          <Reveal className="arch" aria-label="Architecture diagram">
            {p.architecture.map((col, i) => (
              <div key={col.label} className="arch-col">
                <span className="label arch-label">{col.label}</span>
                <ul>{col.items.map((it) => <li key={it}>{it}</li>)}</ul>
                {i < p.architecture!.length - 1 && <span className="arch-arrow" aria-hidden="true" />}
              </div>
            ))}
          </Reveal>
        )}

        {p.demo === "cascade" && <Cascade />}

        {p.challenge && (
          <section className="p-body">
            <div className="p-body-label"><span className="p-step">{p.problem ? "03" : "02"}</span><h2 className="label">The tricky part</h2></div>
            <Reveal className="p-body-text"><p>{p.challenge}</p></Reveal>
          </section>
        )}

        {p.highlights && p.highlights.length > 0 && (
          <section className="p-body">
            <div className="p-body-label">
              <span className="p-step">{String(1 + (p.problem ? 1 : 0) + 1 + (p.challenge ? 1 : 0)).padStart(2, "0")}</span>
              <h2 className="label">The result</h2>
            </div>
            <Reveal className="p-body-text">
              <ol className="p-highlights">
                {p.highlights.map((h) => <li key={h}>{h}</li>)}
              </ol>
            </Reveal>
          </section>
        )}
      </div>

      {p.gallery && p.gallery.length > 0 && (
        <section className="wrap gallery">
          {p.gallery.map((src, i) => (
            <Reveal key={src}>
              <Media src={src} alt={`${p.title} screenshot ${i + 1}`} tint={p.tint} sizes="(max-width: 1240px) 100vw, 1240px" />
            </Reveal>
          ))}
        </section>
      )}

      {next.slug !== p.slug && (
        <Link href={`/work/${next.slug}`} className="next" data-cursor="Next">
          <div className="wrap">
            <span className="label">Next project</span>
            <p className="next-title">{next.title} <span className="arrow">→</span></p>
          </div>
        </Link>
      )}
    </article>
  );
}
