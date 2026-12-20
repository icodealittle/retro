import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { getFeaturedProjects, getProject, projects } from "../lib/projects";
import { documents, education, experience, person, practiceAreas } from "../data/profile";
import { ProjectPreview } from "../components/ProjectPreview";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ButtonLink } from "../components/ui/Button";
import { ContactLinks } from "../components/ui/ContactLinks";
import { Icon } from "../components/ui/Icon";
import styles from "./HomePage.module.css";

export default function HomePage() {
  usePageMeta();
  const featured = getFeaturedProjects();
  const [first, second, third, fourth, fifth] = featured;

  return (
    <>
      {/* ---------------------------------------------------- Hero */}
      <section className={`container ${styles.hero}`} aria-labelledby="hero-title">
        <div className={`grid-12 ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <p className={`mono ${styles.kicker}`}>
              <span>Alex Chea</span>
              <span aria-hidden="true">—</span>
              <span>Research · Design · Engineering</span>
            </p>
            <h1 id="hero-title" className={styles.headline}>
              I make complex technology more&nbsp;<em>human</em>.
            </h1>
            <p className={styles.lead}>
              I’m a multidisciplinary researcher, designer, and engineer working at the intersection of
              human-centered AI, product innovation, and complex systems.
            </p>
            <div className={styles.actions}>
              <ButtonLink to="/portfolio" icon="arrow-right">
                Explore my work
              </ButtonLink>
              <ButtonLink to={documents.resume.href} variant="secondary" icon="arrow-up-right">
                View resume
              </ButtonLink>
            </div>
          </div>

          <figure className={styles.portrait}>
            <picture>
              <source type="image/webp" srcSet="/assets/images/optimized/profile-800.webp" />
              <img
                src="/assets/images/profile.jpg"
                alt="Alex Chea in sunglasses, a silk headscarf and an embroidered linen shirt."
                width={800}
                height={888}
                loading="eager"
              />
            </picture>
            <figcaption className="mono">Fig. 0 — Alex Chea, {person.location.split(" (")[0]}</figcaption>
          </figure>
        </div>

        <dl className={styles.spec}>
          <div>
            <dt className="mono">Now</dt>
            <dd>MBA + MS Human Factors in Information Design, Bentley University</dd>
          </div>
          <div>
            <dt className="mono">Trained in</dt>
            <dd>Master’s in Computer Science, Northeastern University</dd>
          </div>
          <div>
            <dt className="mono">Focus</dt>
            <dd>Human-centered AI, healthcare and complex systems</dd>
          </div>
          <div>
            <dt className="mono">Status</dt>
            <dd>
              <span className={styles.statusDot} aria-hidden="true" />
              {person.availability}
            </dd>
          </div>
        </dl>
      </section>

      {/* ------------------------------------------- Selected work */}
      <section className={`container ${styles.section}`} aria-labelledby="work-title">
        <SectionHeading
          id="work-title"
          eyebrow="01 — Selected work"
          title="Research that changed what got built."
          intro="Five projects across healthcare AI, enterprise adoption, voice interfaces and medical devices. Each one shows the problem, my role, and the evidence behind the decisions."
        />

        <div className={styles.workFlow}>
          {first && <ProjectPreview project={first} variant="feature" />}
          <div className={styles.workPair}>
            {second && <ProjectPreview project={second} />}
            {third && <ProjectPreview project={third} />}
          </div>
          {fourth && <ProjectPreview project={fourth} variant="feature" reverse />}
          <div className={styles.workPair}>
            {fifth && <ProjectPreview project={fifth} />}
            <aside className={styles.indexCard} aria-label="More work">
              <p className="mono">Index</p>
              <p className={styles.indexCount}>
                {String(projects.length).padStart(2, "0")}
                <span> projects</span>
              </p>
              <p className={styles.indexNote}>
                Including cognitive-psychology studies, a behavioral A/B experiment and the original
                AlexOS 95 build.
              </p>
              <ButtonLink to="/portfolio" variant="text" icon="arrow-right">
                Browse all work
              </ButtonLink>
            </aside>
          </div>
        </div>
      </section>

      {/* --------------------------------------------- How I work */}
      <section className={`container ${styles.section}`} aria-labelledby="approach-title">
        <SectionHeading
          id="approach-title"
          eyebrow="02 — How I work"
          title="Three disciplines, one problem at a time."
          intro="I move between research, engineering and strategy inside the same project, so findings don’t get lost in translation between teams."
        />
        <ol className={styles.practice}>
          {practiceAreas.map((area) => (
            <li key={area.id} className={styles.practiceItem}>
              <p className={`mono ${styles.practiceIndex}`}>{area.index}</p>
              <h3 className={styles.practiceTitle}>{area.title}</h3>
              <p className={styles.practiceSummary}>{area.summary}</p>
              <p className={`mono ${styles.practiceLabel}`}>In practice</p>
              <ul className={styles.evidence}>
                {area.evidence.map((e) => {
                  const p = getProject(e.projectId);
                  if (!p) return null;
                  return (
                    <li key={e.projectId}>
                      <Link to={`/project/${p.id}`} className={styles.evidenceLink}>
                        <span className={styles.evidenceName}>{p.name}</span>
                        <span className={styles.evidenceNote}>{e.note}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* ------------------------------------- Professional journey */}
      <section className={`container ${styles.section}`} aria-labelledby="journey-title">
        <SectionHeading
          id="journey-title"
          eyebrow="03 — Journey"
          title="From code to research to strategy."
          action={
            <ButtonLink to="/about" variant="text" icon="arrow-right">
              The full story
            </ButtonLink>
          }
        />
        <div className={`grid-12 ${styles.journey}`}>
          <div className={styles.journeyCol}>
            <h3 className={`mono ${styles.colLabel}`}>Experience</h3>
            <ol className={styles.timeline}>
              {experience.slice(0, 5).map((x) => (
                <li key={x.role + x.period}>
                  <span className={`mono ${styles.period}`}>{x.period}</span>
                  <span className={styles.role}>{x.role}</span>
                  <span className={styles.org}>{x.organization}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className={styles.educationCol}>
            <h3 className={`mono ${styles.colLabel}`}>Education</h3>
            <ol className={styles.timeline}>
              {education.map((e) => (
                <li key={e.institution}>
                  <span className={`mono ${styles.period}`}>{e.status}</span>
                  <span className={styles.role}>{e.institution}</span>
                  <span className={styles.org}>{e.credential}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Contact */}
      <section className={`container ${styles.section}`} aria-labelledby="contact-title">
        <div className={`grid-12 ${styles.contact}`}>
          <p className={`mono ${styles.contactEyebrow}`}>04 — Contact</p>
          <div className={styles.contactBody}>
            <h2 id="contact-title" className={styles.contactTitle}>
              Working on something complex? Let’s make it more human.
            </h2>
            <p className={styles.contactLead}>
              I’m open to roles in UX research, human factors, product design and human-centered AI.
            </p>
            <a href="mailto:cheasoumeng@gmail.com" className={styles.email}>
              cheasoumeng@gmail.com
              <Icon name="arrow-right" size={28} />
            </a>
            <ContactLinks layout="inline" className={styles.contactLinks} />
          </div>
        </div>
      </section>
    </>
  );
}
