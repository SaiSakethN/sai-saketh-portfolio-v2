import { ArrowUpRight, ArrowUp } from "lucide-react";
import Navbar from "./components/Navbar";
import ReadingProgress from "./components/ReadingProgress";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { SectionLabel, Tags } from "./components/Shared";
import { Accordion, AccordionItem, AccordionContent, AccordionTrigger } from "./components/ui/Accordion";
import { experience, skills, certifications } from "./data/portfolio";
export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <ReadingProgress />
      <main id="main" tabIndex={-1}>
        <Hero />
        <section
          id="about"
          className="section container split-section"
          tabIndex={-1}
          aria-labelledby="about-heading"
        >
          <SectionLabel number="01">My story</SectionLabel>
          <div className="section-content about-copy">
            <p className="eyebrow">DATA → MODELS → REAL-WORLD USE</p>
            <h3 id="about-heading">
              From understanding behavior
              <br className="desktop-break" /> to building grounded AI.
            </h3>
            <p>
              I’m Sai Saketh, a data scientist working across generative AI, machine
              learning, and product analytics. I build systems that help people
              ask better questions of their data and act on the answers.
            </p>
            <p>
              At Databricks, my work focuses on a natural-language assistant for
              governed analytics. At Informative Web Solutions, I worked on
              demand forecasts and courier ETAs for a delivery and mobility
              marketplace. Earlier, I built a SaaS churn model as a freelancer
              with Vivma Software.
            </p>
            <a className="text-link" href="#experience">
              A closer look at my experience
              <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
        <section
          id="experience"
          className="section container split-section"
          tabIndex={-1}
          aria-labelledby="experience-heading"
        >
          <SectionLabel number="02">Experience</SectionLabel>
          <div className="section-content">
            <h3 id="experience-heading" className="section-intro">
              Applied work. Measurable outcomes.
            </h3>
            <Accordion type="multiple" defaultValue={[experience[0].number]} className="experience-list" aria-label="Work history">
              {experience.map((job) => (
                <AccordionItem className="experience-row" key={job.number} value={job.number}>
                  <div className="experience-meta">
                    <span className="job-marker" aria-hidden="true" />
                    <span>{job.dates}</span>
                  </div>
                  <AccordionTrigger>
                    <span className="experience-toggle-label">
                      <span>{job.company}</span>
                      <span className="experience-toggle-role">{job.role}</span>
                    </span>
                  </AccordionTrigger>
                  <p className="job-summary">{job.summary}</p>
                  <AccordionContent>
                    <ul className="experience-points">
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <Tags items={job.tags} />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
        <Projects />
        <section
          id="skills"
          className="section container split-section"
          tabIndex={-1}
          aria-labelledby="skills-heading"
        >
          <SectionLabel number="04">Technical toolkit</SectionLabel>
          <div className="section-content">
            <h3 id="skills-heading" className="section-intro">
              Across the data & AI lifecycle.
            </h3>
            <dl className="skills-list">
              {skills.map((skill) => (
                <div className="skill-row" key={skill.title}>
                  <dt>{skill.title}</dt>
                  <dd>{skill.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section
          id="education"
          className="section container split-section"
          tabIndex={-1}
          aria-labelledby="education-heading"
        >
          <SectionLabel number="05">Education</SectionLabel>
          <div className="section-content">
            <h3 id="education-heading" className="section-intro">
              An analytical foundation.
            </h3>
            <article className="education-row">
              <span className="eyebrow">Aug 2024 — May 2026</span>
              <h4>Florida Atlantic University</h4>
              <p className="degree">
                Master of Science in Data Science and Analytics
              </p>
              <p className="school-location">Boca Raton, Florida</p>
            </article>
            <div className="certifications">
              <p className="eyebrow">CONTINUED LEARNING</p>
              <h3>Certifications</h3>
              <ul>
                {certifications.map(([name, issuer], i) => (
                  <li key={name}>
                    <span className="cert-number">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <strong>{name}</strong>
                      <small>{issuer}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <footer className="container">
        <a className="footer-brand" href="#home">
          Sai Saketh Nagavalli
        </a>
        <p>© {new Date().getFullYear()} Sai Saketh Nagavalli</p>
        <a className="back-top" href="#home">
          Back to top
          <ArrowUp size={15} />
        </a>
      </footer>
    </>
  );
}
