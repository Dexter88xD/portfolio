import { useState } from "react";
import Architecture from "./components/Architecture";
import { profile, projects, skillGroups } from "./data/portfolio";

function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul className="tag-list" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function App() {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <a
            href="#top"
            className="wordmark"
            aria-label="Soulaiman Hamdan, home"
          >
            <span className="monogram">
              SH<span>.</span>
            </span>
            <span className="wordmark-label">Soulaiman Hamdan</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#projects">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main" className="shell">
        <section id="top" className="hero">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot"></span> Open to data engineering
              internships
            </p>
            <h1>
              Soulaiman
              <br />
              Hamdan<span className="accent">.</span>
            </h1>
            <p className="hero-subtitle">{profile.headline}</p>
            <p className="intro">
              I enjoy building reliable software, working with data and
              understanding how systems fit together. Currently studying at
              1337, part of the 42 Network.
            </p>
            <div className="actions">
              <a className="button button-primary" href="#projects">
                Explore my work
              </a>
              {profile.cvUrl && (
                <a
                  className="button button-secondary"
                  href={profile.cvUrl}
                  download
                >
                  Download CV
                </a>
              )}
              <a
                className="button button-secondary"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                Get in touch
              </a>
            </div>
          </div>
          <aside className="hero-aside" aria-label="At a glance">
            <div className="aside-top">
              <span className="aside-rule"></span>
              <span>At a glance</span>
            </div>
            <dl>
              <div>
                <dt>Based in</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>1337 / 42 Network</dd>
              </div>
              <div>
                <dt>Interests</dt>
                <dd>Data engineering, backend & infrastructure</dd>
              </div>
              <div>
                <dt>Find me on</dt>
                <dd className="social">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </section>

        <section id="projects" className="section">
          <div className="section-heading">
            <h2>Selected work</h2>
            <p>Projects and technical challenges</p>
          </div>
          <article className="featured-project">
            <div className="feature-copy">
              <p className="eyebrow">Featured project · Team of five</p>
              <h3>HackSpace</h3>
              <p className="feature-lead">
                A full-stack platform for organising and participating in
                hackathons.
              </p>
              <p>
                I contributed as Scrum Master and developer, working on access
                control, hackathon lifecycle views, jury evaluation and
                rankings, administration, and integration.
              </p>
              <TagList
                items={[
                  "React",
                  "TypeScript",
                  "NestJS",
                  "PostgreSQL",
                  "MinIO",
                  "Caddy",
                  "Socket.IO",
                  "Docker",
                ]}
              />
              <div className="actions">
                <a
                  href="https://github.com/Dexter88xD/HackSpace"
                  className="text-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  View repository
                </a>
                <button
                  className="text-link detail-toggle"
                  type="button"
                  aria-expanded={detailsOpen}
                  aria-controls="hackspace-details"
                  onClick={() => setDetailsOpen(!detailsOpen)}
                >
                  {detailsOpen ? "Hide case study" : "Read case study"}{" "}
                  <span aria-hidden="true">{detailsOpen ? "−" : "+"}</span>
                </button>
              </div>
            </div>
            <Architecture />
            {detailsOpen && (
              <div id="hackspace-details" className="case-study">
                <h4>My contributions</h4>
                <div className="case-grid">
                  <div>
                    <strong>Access & lifecycle</strong>
                    <p>
                      Role-based permissions and views tailored to different
                      phases of a hackathon.
                    </p>
                  </div>
                  <div>
                    <strong>Evaluation</strong>
                    <p>
                      Jury scoring, criteria management and rankings, with
                      phase-specific business rules.
                    </p>
                  </div>
                  <div>
                    <strong>Administration</strong>
                    <p>
                      Administrative user management, including protection
                      against removing the last administrator.
                    </p>
                  </div>
                  <div>
                    <strong>Team delivery</strong>
                    <p>
                      Sprint coordination, pull request reviews, integration and
                      evaluation preparation.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </article>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <TagList items={project.stack} />
                {project.repository && (
                  <a
                    className="text-link project-repository"
                    href={project.repository}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} repository`}
                  >
                    View repository
                  </a>
                )}
              </article>
            ))}
          </div>
          <a
            className="text-link more-link"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            Explore my GitHub profile
          </a>
        </section>

        <section id="about" className="section about-section">
          <div className="section-heading">
            <h2>About me</h2>
            <p>Background and technical interests</p>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <h3>From systems programming to data engineering.</h3>
              <p>
                My journey at 1337 has taken me from low-level C and C++
                projects to full-stack applications and containerised services.
                Working in a team on HackSpace helped me connect those
                foundations with real software delivery.
              </p>
              <p>
                I'm particularly interested in building dependable data
                pipelines, understanding databases and improving the systems
                that move and process data.
              </p>
              <div className="education">
                <span className="eyebrow">Education</span>
                <strong>1337 Coding School · 42 Network</strong>
                <span>Rabat, Morocco · 2024–present</span>
              </div>
            </div>
            <div className="skills">
              <h3>Technical skills</h3>
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h4>{group.title}</h4>
                  <TagList items={group.skills} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2>Let's connect.</h2>
            <p>
              I'm interested in data engineering internship opportunities and
              engineering teams where I can learn and contribute.
            </p>
          </div>
          <div className="contact-actions">
            <a
              className="button button-primary"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn
            </a>
            <a
              className="button button-secondary"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub profile
            </a>
            {profile.email && (
              <a
                className="button button-secondary"
                href={`mailto:${profile.email}`}
              >
                Email me
              </a>
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}

export default App;
