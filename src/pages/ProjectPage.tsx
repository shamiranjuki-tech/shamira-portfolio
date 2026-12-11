import { useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import NextProject from '../components/projects/NextProject'
import ProjectDetails from '../components/projects/ProjectDetails'
import ProjectGallery from '../components/projects/ProjectGallery'
import ProjectHero from '../components/projects/ProjectHero'
import ProjectMeta from '../components/projects/ProjectMeta'
import ProjectOverview from '../components/projects/ProjectOverview'
import { getNextProject, getProjectBySlug } from '../data/projects'

function ProjectPage() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  useEffect(() => {
    if (!project) {
      return
    }

    document.title = `${project.shortTitle} | Shamira Njuki`

    let description = document.querySelector(
      'meta[name="description"]',
    )

    if (!description) {
      description = document.createElement('meta')
      description.setAttribute('name', 'description')
      document.head.appendChild(description)
    }

    description.setAttribute('content', project.synopsis)

    const ogTitle = document.querySelector(
      'meta[property="og:title"]',
    )

    if (ogTitle) {
      ogTitle.setAttribute(
        'content',
        `${project.shortTitle} | Shamira Njuki`,
      )
    }

    const ogDescription = document.querySelector(
      'meta[property="og:description"]',
    )

    if (ogDescription) {
      ogDescription.setAttribute(
        'content',
        project.synopsis,
      )
    }

    const twitterTitle = document.querySelector(
      'meta[name="twitter:title"]',
    )

    if (twitterTitle) {
      twitterTitle.setAttribute(
        'content',
        `${project.shortTitle} | Shamira Njuki`,
      )
    }

    const twitterDescription = document.querySelector(
      'meta[name="twitter:description"]',
    )

    if (twitterDescription) {
      twitterDescription.setAttribute(
        'content',
        project.synopsis,
      )
    }
  }, [project])

  if (!project) {
    return <Navigate to="/404" replace />
  }

  const nextProject = getNextProject(project.slug)

  return (
    <main className="project-page">
      <ProjectHero project={project} />
      <ProjectMeta project={project} />
      <ProjectOverview project={project} />
      
      {project.videoUrl && (
        <section className="project-section">
          <div className="container">
            <p className="project-section-label">
              Final Outcome
            </p>

            <h2 style={{ marginBottom: '24px' }}>
              Experience the Project
            </h2>

            <video
              controls
              playsInline
              preload="metadata"
              poster={project.heroImage}
              aria-label={`${project.title} walkthrough`}
              style={{
                width: '100%',
                display: 'block',
                borderRadius: '12px',
                backgroundColor: '#000',
              }}
            >
              <source src={project.videoUrl} />
              Your browser does not support video playback.
            </video>
          </div>
        </section>
      )}

      <ProjectGallery project={project} />

      <ProjectDetails project={project} />

      {nextProject && <NextProject project={nextProject} />}
    </main>
  )
}

export default ProjectPage