import { site } from "@/content/site";
import Reveal from "@/components/Reveal";
import RichText from "@/components/RichText";
import HeroName from "@/components/HeroName";
import Marquee from "@/components/Marquee";
import ScrollText from "@/components/ScrollText";
import StackCards from "@/components/StackCards";
import Media from "@/components/Media";
import Sparkline from "@/components/Sparkline";
import { getProfiles, totalSolved } from "@/lib/cp";
import { getNotes } from "@/lib/notes";
import NoteList from "@/components/NoteList";
import Link from "next/link";

// Rebuild this page at most once a day so the coding stats stay current.
export const revalidate = 86400;

export default async function Home() {
  const profiles = await getProfiles();
  const anyLive = profiles.some((p) => p.live);
  const notes = getNotes();

  return (
    <>
      {/* ── Hero ── */}
      <section className="hero">
        <div className="wrap hero-top">
          <p className="hero-lede rise" style={{ "--d": "0ms" } as React.CSSProperties}>
            <RichText text={site.headline} />
          </p>
          <div className="hero-side rise" style={{ "--d": "120ms" } as React.CSSProperties}>
            {site.availability.show && (
              <p className="status"><span className="status-dot" aria-hidden="true" />{site.availability.text}</p>
            )}
            <p className="hero-meta"><span className="label">Role</span>{site.role}</p>
            <p className="hero-meta"><span className="label">Based in</span>{site.location}</p>
            {site.resume && (
              <a href={site.resume} target="_blank" rel="noreferrer" className="resume-btn">
                <span>Résumé</span><span className="resume-btn-icon" aria-hidden="true">↓</span>
              </a>
            )}
          </div>
        </div>

        <div className="wrap hero-mid rise" style={{ "--d": "250ms" } as React.CSSProperties}>
          <p className="hero-intro">{site.intro}</p>
          <span className="scroll-cue" aria-hidden="true"><span>Scroll</span><i /></span>
        </div>

        <div className="wrap-wide">
          <HeroName name={site.name} />
        </div>
      </section>

      <Marquee items={site.marquee} />

      {/* ── Statement ── */}
      <section className="wrap section statement-wrap">
        <span className="label">(About me)</span>
        <ScrollText text={site.statement} />
      </section>

      {/* ── Work ── */}
      <section id="work" className="section work">
        <div className="wrap section-head">
          <Reveal as="h2" className="section-title">Selected <em>work</em></Reveal>
          <Reveal delay={100} className="label">({String(site.projects.length).padStart(2, "0")})</Reveal>
        </div>
        <div className="wrap">
          <StackCards projects={site.projects} />
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="wrap section">
        <div className="section-head">
          <Reveal as="h2" className="section-title">A bit <em>about me</em></Reveal>
        </div>

        <div className="about-grid">
          <div className="about-side">
            <Reveal className="about-photo reveal-clip">
              <Media src={site.photo} alt={`Portrait of ${site.name}`} label="Your photo" tint="#c9b8a3" sizes="(max-width: 820px) 100vw, 40vw" />
            </Reveal>

            {profiles.length > 0 && (
              <Reveal className="cp" delay={120}>
                <div className="cp-head">
                  <div>
                    <span className="label">
                      Coding profiles
                      {anyLive && <span className="cp-live" title="Pulled from each platform, refreshed daily"><i aria-hidden="true" />Live</span>}
                    </span>
                    <h3 className="cp-title">Competitive <em>programming</em></h3>
                  </div>
                  <div className="cp-solved">
                    <strong>{totalSolved(profiles)}</strong>
                    <span>problems solved</span>
                  </div>
                </div>
                <ul className="cp-list">
                  {profiles.map((c) => (
                    <li key={c.platform}>
                      <a href={c.href} target="_blank" rel="noreferrer" className="cp-row">
                        <span className="cp-platform">
                          {c.platform}
                          <Sparkline values={c.history} label={`${c.platform} rating over ${c.history.length} contests`} />
                        </span>
                        <span className="cp-rank">{c.rank}</span>
                        <span className="cp-rating">{c.rating}<small>{c.note}</small></span>
                        <span className="cp-arrow" aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
                {site.otherSolved.length > 0 && (
                  <p className="cp-other">
                    {site.otherSolved.map((o) => (
                      <a key={o.platform} href={o.href} target="_blank" rel="noreferrer">
                        <span>{o.platform}</span> {o.solved} solved <span className="cp-arrow" aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </p>
                )}
                {site.bestFinishes.length > 0 && (
                  <div className="cp-best">
                    <span className="label">Best contest finishes</span>
                    <ul>
                      {site.bestFinishes.map((f) => {
                        const body = (
                          <>
                            <strong>{f.rank}</strong>
                            <span className="cp-best-field">{f.field}</span>
                            <span className="cp-best-contest">{f.contest}</span>
                          </>
                        );
                        return (
                          <li key={f.contest}>
                            {f.href ? <a href={f.href} target="_blank" rel="noreferrer">{body}</a> : <div>{body}</div>}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </Reveal>
            )}
          </div>
          <div className="about-text">
            {site.about.map((p, i) => (
              <Reveal key={i} delay={i * 100} as="p">{p}</Reveal>
            ))}

            {site.skills.length > 0 && (
              <Reveal className="skills">
                {site.skills.map((g) => (
                  <div key={g.group}>
                    <h4 className="label">{g.group}</h4>
                    <ul>{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
                  </div>
                ))}
              </Reveal>
            )}
          </div>
        </div>

        <Timeline label="Experience" items={site.experience} />
        <Timeline label="Education" items={site.education} />
      </section>

      {/* ── Notes ── */}
      {notes.length > 0 && (
        <section id="notes" className="wrap section notes-section">
          <div className="section-head">
            <Reveal as="h2" className="section-title">Notes &amp; <em>writing</em></Reveal>
            <Reveal delay={100}><Link href="/notes" className="label link">All notes ({notes.length}) →</Link></Reveal>
          </div>
          <NoteList notes={notes.slice(0, 3)} />
        </section>
      )}
    </>
  );
}

function Timeline({ label, items }: { label: string; items: typeof site.experience }) {
  if (items.length === 0) return null;
  return (
    <div className="xp">
      <Reveal as="h3" className="label xp-label">{label}</Reveal>
      <ul className="xp-list">
        {items.map((x, i) => (
          <Reveal as="li" key={i} delay={i * 80} className="xp-row">
            <span className="xp-period">{x.period}</span>
            <span className="xp-role">{x.role}</span>
            <span className="xp-company">
              {x.href ? <a href={x.href} target="_blank" rel="noreferrer">{x.company} ↗</a> : x.company}
            </span>
            <span className="xp-desc">{x.description}</span>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
