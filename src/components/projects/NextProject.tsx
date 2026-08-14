import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import type { Project } from '../../data/projects'

interface NextProjectProps {
  project: Project
}

function NextProject({ project }: NextProjectProps) {
  return (
    <section className="next-project">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="project-section-label">Next Project</p>

          <Link
            className="next-project-link"
            to={`/work/${project.slug}`}
          >
            <span>{project.shortTitle}</span>
            <ArrowRight strokeWidth={1.4} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default NextProject