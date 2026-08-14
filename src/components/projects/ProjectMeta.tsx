import { motion } from 'motion/react'
import type { Project } from '../../data/projects'

interface ProjectMetaProps {
  project: Project
}

function ProjectMeta({ project }: ProjectMetaProps) {
  return (
    <motion.section
      className="project-meta-section"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="container">
        <div className="project-meta-grid">
          <div className="project-meta-item">
            <p>Released</p>
            <span>{project.released ?? project.year}</span>
          </div>

          <div className="project-meta-item">
            <p>Industry</p>
            <span>{project.industry}</span>
          </div>

          <div className="project-meta-item">
            <p>Service</p>
            <span>{project.service}</span>
          </div>

          <div className="project-meta-item">
            <p>Tools</p>

            <div className="project-meta-tools">
              {project.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default ProjectMeta