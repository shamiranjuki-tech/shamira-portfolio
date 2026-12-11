import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import type { Project } from '../../data/projects'

interface ProjectDetailsProps {
  project: Project
}

function ProjectDetails({ project }: ProjectDetailsProps) {
  const hasChallenges = project.challenges.length > 0

  const primaryLink = project.liveLink?.url
    ? project.liveLink
    : project.prototypeLink?.url
      ? project.prototypeLink
      : null

  return (
    <section className="project-details project-section">
      <div className="container">
        {hasChallenges && (
          <motion.div
            className="project-detail-block"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="project-detail-heading">
              <p className="project-section-label">Challenges</p>
              <h2>Design Challenges</h2>
            </div>

            <div className="project-challenge-list">
              {project.challenges.map((challenge, index) => (
                <article className="project-challenge" key={challenge}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{challenge}</p>
                </article>
              ))}
            </div>
          </motion.div>
        )}

        <motion.div
          className="project-detail-block project-rationale"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="project-detail-heading">
            <p className="project-section-label">Rationale</p>
            <h2>Design Rationale</h2>
          </div>

          <p className="project-detail-copy">
            {project.rationale ||
              'The detailed design rationale for this project will live here.'}
          </p>
        </motion.div>

        {project.documentationLink?.url && (
          <motion.div
            className="project-documentation"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <p className="project-section-label">Process Documentation</p>
              <h2>Want to see how I got here?</h2>
            </div>

            <a
              className="project-button project-button-primary"
              href={project.documentationLink.url}
              target="_blank"
              rel="noreferrer"
            >
              {project.documentationLink.label}
              <ArrowUpRight size={18} />
            </a>
          </motion.div>
        )}

        {primaryLink && (
          <motion.div
            className="project-documentation"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <div>
            <p className="project-section-label">
  {project.videoUrl ? 'Live Experience' : 'Live Product'}
</p>
              <h2>Want to see it in action?</h2>
            </div>

            <a
              className="project-button project-button-primary"
              href={primaryLink.url}
              target="_blank"
              rel="noreferrer"
            >
              {primaryLink.label}
              <ArrowUpRight size={18} />
            </a>
          </motion.div>
        )}

        <motion.div
          className="project-impact"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <p className="project-section-label">Impact & Learning</p>

          <h2>What I Took Forward</h2>

          <p>
            {project.impact ||
              'The impact, outcomes and key learning from this project will live here.'}
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default ProjectDetails