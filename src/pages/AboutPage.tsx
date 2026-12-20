import { usePageMeta } from "../hooks/usePageMeta";
import { achievements, bio, documents, education, experience, lenses, skillGroups } from "../data/profile";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ButtonLink } from "../components/ui/Button";
import styles from "./AboutPage.module.css";

export default function AboutPage() {
  usePageMeta(
    "About",
    "Alex Chea's path across computer science, human factors, product strategy, data analytics and business, and how it shapes the way they solve problems.",
  );

  return (
    <div className={`container ${styles.page}`}>
      <SectionHeading
        level={1}
        eyebrow="About — Alex Chea"
        title="I work where people, systems and decisions meet."
      />

      <div className={`grid-12 ${styles.intro}`}>
        <figure className={styles.portrait}>
          <picture>
            <source type="image/webp" srcSet="/assets/images/optimized/profile-800.webp" />
            <img
              src="/assets/images/profile.jpg"
              alt="Alex Chea in sunglasses, a silk headscarf and an embroidered linen shirt."
              width={800}
              height={888}
            />
          </picture>
        </figure>
        <div className={styles.bio}>
          {bio.map((p, i) => (
            <p key={i} className={i === 0 ? styles.bioLead : undefined}>
              {p}
            </p>
          ))}
          <div className={styles.bioActions}>
            <ButtonLink to={documents.resume.href} icon="arrow-up-right">
              Full resume
            </ButtonLink>
            <ButtonLink to="/portfolio" variant="secondary" icon="arrow-right">
              See the work
            </ButtonLink>
          </div>
        </div>
      </div>

      <section className={styles.section} aria-labelledby="lenses-title">
        <SectionHeading
          id="lenses-title"
          eyebrow="01 — Background"
          title="Five lenses on the same problem."
          intro="My background isn’t a straight line, and that’s the point. Each discipline changes what I notice."
        />
        <ol className={styles.lenses}>
          {lenses.map((l, i) => (
            <li key={l.title} className={styles.lens}>
              <span className={`mono ${styles.lensIndex}`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={styles.lensTitle}>{l.title}</h3>
              <p className={styles.lensBody}>{l.body}</p>
              <p className={`mono ${styles.lensGrounding}`}>{l.grounding}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="experience-title">
        <SectionHeading id="experience-title" eyebrow="02 — Experience" title="Where I’ve practised it." />
        <ol className={styles.experience}>
          {experience.map((x) => (
            <li key={x.role + x.period} className={styles.job}>
              <p className={`mono ${styles.jobPeriod}`}>{x.period}</p>
              <div className={styles.jobMain}>
                <h3 className={styles.jobRole}>{x.role}</h3>
                <p className={styles.jobOrg}>{x.organization}</p>
              </div>
              <p className={styles.jobDetails}>{x.details}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`grid-12 ${styles.section} ${styles.split}`} aria-label="Education and recognition">
        <div className={styles.educationCol}>
          <h2 className={`mono ${styles.colHeading}`}>03 — Education</h2>
          <ol className={styles.education}>
            {education.map((e) => (
              <li key={e.institution}>
                <p className={`mono ${styles.eduStatus}`}>{e.status}</p>
                <h3 className={styles.eduName}>{e.institution}</h3>
                <p>{e.credential}</p>
                {e.note && <p className={styles.eduNote}>{e.note}</p>}
              </li>
            ))}
          </ol>
        </div>
        <div className={styles.awardsCol}>
          <h2 className={`mono ${styles.colHeading}`}>04 — Recognition</h2>
          <ul className={styles.awards}>
            {achievements.map((a) => (
              <li key={a.text}>{a.text}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="skills-title">
        <SectionHeading id="skills-title" eyebrow="05 — Capabilities" title="Tools and methods." />
        <div className={styles.skills}>
          {skillGroups.map((g) => (
            <div key={g.title} className={styles.skillGroup}>
              <h3 className={`mono ${styles.skillTitle}`}>{g.title}</h3>
              <ul>
                {g.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
