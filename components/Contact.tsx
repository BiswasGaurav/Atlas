import Image from "next/image";
import { site } from "@/content/site";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import CopyEmail from "./CopyEmail";
import RollLink from "./RollLink";
import LocalTime from "./LocalTime";
import SocialIcon from "./SocialIcon";

/** Contact section + footer. Shown at the bottom of every page. */
export default function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <div className="contact-top">
          <Reveal as="h2" className="contact-big">
            Have an idea?<br />
            <em>Let&rsquo;s talk.</em>
          </Reveal>
          <Reveal delay={150} className="contact-btn-wrap">
            <Magnetic>
              <a href={`mailto:${site.email}`} className="contact-btn" aria-label="Contact me by email">
                <svg className="contact-arc" viewBox="0 0 200 200" aria-hidden="true">
                  <defs>
                    <path id="contact-arc-path" d="M 21,100 A 79,79 0 0 1 179,100" />
                  </defs>
                  <text>
                    <textPath href="#contact-arc-path" startOffset="50%" textAnchor="middle">Contact me</textPath>
                  </text>
                </svg>
                <span className="contact-btn-img">
                  <Image src="/images/contact-kitten-round2.jpg" alt="" fill sizes="190px" />
                </span>
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <div className="contact-grid">
          <div>
            <h3 className="label">Email</h3>
            <div className="email-row">
              <a href={`mailto:${site.email}`} className="email"><span className="email-icon"><SocialIcon label="mail" /></span><span className="link">{site.email}</span></a>
              <CopyEmail email={site.email} />
            </div>
          </div>
          <div>
            <h3 className="label">Elsewhere</h3>
            <ul className="socials">
              {site.socials.map((s) => (
                <li key={s.label}><RollLink href={s.href} external icon={<SocialIcon label={s.label} />}>{s.label}</RollLink></li>
              ))}
              {site.resume && (
                <li><RollLink href={site.resume} external>Résumé</RollLink></li>
              )}
            </ul>
          </div>
        </div>

        <div className="footer-bar">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <LocalTime />
          <a href="#main" className="link">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
