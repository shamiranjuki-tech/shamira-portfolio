import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { orderedProjects } from '../../data/projects'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-intro">
            <Link className="footer-logo" to="/">
              sn.
            </Link>

            <div>
              <p className="footer-eyebrow">Let's Connect</p>

              <h2 className="footer-heading">Let's Connect</h2>
            </div>

            <a
              className="footer-cta"
              href="https://calendly.com/shamiranjuki/new-meeting"
              target="_blank"
              rel="noreferrer"
            >
              <span>Schedule Consultation</span>
              <ArrowUpRight size={20} strokeWidth={1.7} />
            </a>
          </div>

          <div className="footer-navigation">
            <div className="footer-column">
              <p className="footer-column-title">Case Studies</p>

              <div className="footer-links">
                {orderedProjects.map((project) => (
                  <Link
                    key={project.slug}
                    className="footer-link"
                    to={`/work/${project.slug}`}
                  >
                    {project.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            <div className="footer-column">
              <p className="footer-column-title">Links</p>

              <div className="footer-links">
                <a
                  className="footer-link"
                  href="https://www.linkedin.com/in/shamira-n-874696144"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>

                <span className="footer-link footer-email">
                  Email
                </span>

                <a
                  className="footer-link"
                  href="https://www.canva.com/design/DAGx1pe6f1E/rgSSFxqtBkSL8gmO_FobGA/view"
                  target="_blank"
                  rel="noreferrer"
                >
                  CV
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© Shamira Njuki - 2026</p>
          <p>Designed & built by Shamira Njuki</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer