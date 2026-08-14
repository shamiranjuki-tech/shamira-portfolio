import { motion } from 'motion/react'
import type { Project } from '../../data/projects'

interface ProjectOverviewProps {
  project: Project
}

function ProjectOverview({ project }: ProjectOverviewProps) {
  return (
    <section className="project-overview project-section">
      <div className="container">
        <motion.div
          className="project-copy-block"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className="project-section-label">Overview</p>

          <h2>Project Overview</h2>

          {project.overview ? (
            <p className="project-large-copy">{project.overview}</p>
          ) : (
            <p className="project-large-copy">{project.synopsis}</p>
          )}
        </motion.div>

        <div className="project-problem-goal">
          <motion.article
            className="project-text-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="project-section-label">01</p>
            <h3>Problem</h3>
            <p>
              {project.problem ||
                'The full problem statement for this case study will live here.'}
            </p>
          </motion.article>

          <motion.article
            className="project-text-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.55,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="project-section-label">02</p>
            <h3>Solution</h3>
            <p>
              {project.goal ||
                'The solution developed in response to this problem will live here.'}
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  )
}

export default ProjectOverview