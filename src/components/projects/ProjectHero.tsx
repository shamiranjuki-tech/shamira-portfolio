import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import type { Project } from '../../data/projects'

interface ProjectHeroProps {
  project: Project
}

function ProjectHero({ project }: ProjectHeroProps) {
  const primaryLink = project.liveLink?.url
    ? project.liveLink
    : project.prototypeLink?.url
      ? project.prototypeLink
      : null

  return (
    <section className="project-hero">
      <div className="container">
        <motion.div
          className="project-hero-heading"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className="project-service">{project.service}</p>

          <h1>{project.title}</h1>

          {project.tagline && (
            <p className="project-tagline">{project.tagline}</p>
          )}

          <p className="project-hero-synopsis">{project.synopsis}</p>

          <div className="project-hero-actions">
            {primaryLink && (
              <a
                className="project-button project-button-primary"
                href={primaryLink.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {primaryLink.label}
                <ArrowUpRight size={18} />
              </a>
            )}

            {project.documentationLink?.url && (
              <a
                className="project-button project-button-secondary"
                href={project.documentationLink.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.documentationLink.label}
                <ArrowUpRight size={18} />
              </a>
            )}
          </div>
        </motion.div>

        <motion.div
          className="project-hero-visual"
          initial={{ opacity: 0, y: 35, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            delay: 0.12,
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {project.heroImage ? (
            <img
              src={project.heroImage}
              alt={`${project.title} project`}
              className="project-hero-image"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          ) : (
            <div className="project-hero-placeholder">
              <span>{project.shortTitle}</span>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

export default ProjectHero