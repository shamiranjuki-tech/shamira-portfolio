import {
  motion,
  type MotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  homepageCaseStudies,
  type Project,
} from '../../data/projects'

import allereaseImage from '../../assets/images/case-studies/allerease.png'
import ramadanRhythmImage from '../../assets/images/case-studies/ramadan-rhythm.png'
import fortnumMasonImage from '../../assets/images/case-studies/fortnum-mason.png'
import touchBasedAdhanImage from '../../assets/images/case-studies/touch-based-adhan.png'
import tottyCakesImage from '../../assets/images/case-studies/totty-cakes.png'

import '../../styles/case-studies.css'

const caseStudyContent: Record<
  string,
  {
    description: string
    keywords: [string, string]
  }
> = {
  AllerEase: {
    description:
      'A food discovery and meal-planning experience designed to make allergy-safe choices clearer and easier for families.',
    keywords: ['Inclusive Design', 'Personalisation'],
  },

  'Ramadan Rhythm': {
    description:
      'A reflective digital experience exploring Ramadan through intention, ritual and rhythm.',
    keywords: ['Reflective Design', 'Creative Technology'],
  },

  'Fortnum & Mason': {
    description:
      'A physical-digital window experience connecting heritage, sustainability and interactive storytelling.',
    keywords: ['Experience Design', 'Sustainability'],
  },

  'Touch-Based Adhan': {
    description:
      'A tactile physical-computing experience exploring intentional interaction through touch and sound.',
    keywords: ['Physical UX', 'Interaction Design'],
  },

  'Totty Cakes': {
    description:
      'A bold brand and digital experience transforming nostalgic school cake into a distinctive Gen Z product world.',
    keywords: ['Brand Experience', 'Digital Design'],
  },
}

const imageMap: Record<string, string> = {
  AllerEase: allereaseImage,
  'Ramadan Rhythm': ramadanRhythmImage,
  'Fortnum & Mason': fortnumMasonImage,
  'Touch-Based Adhan': touchBasedAdhanImage,
  'Totty Cakes': tottyCakesImage,
}

const transitionPoints = [
  [0, 0],
  [0.05, 0.27],
  [0.30, 0.52],
  [0.55, 0.77],
] as const

function getProjectKey(project: Project) {
  if (imageMap[project.shortTitle]) {
    return project.shortTitle
  }

  if (imageMap[project.title]) {
    return project.title
  }

  const partialMatch = Object.keys(imageMap).find(
    (name) =>
      project.shortTitle
        .toLowerCase()
        .includes(name.toLowerCase()) ||
      project.title
        .toLowerCase()
        .includes(name.toLowerCase()),
  )

  return partialMatch ?? project.shortTitle
}

type StackedProjectImageProps = {
  project: Project
  index: number
  progress: MotionValue<number>
}

function StackedProjectImage({
  project,
  index,
  progress,
}: StackedProjectImageProps) {
  const key = getProjectKey(project)
  const image = imageMap[key] ?? project.cardImage

  const [start, end] = transitionPoints[index]

  const top = useTransform(
    progress,
    index === 0
      ? [0, 1]
      : [0, start, end, 1],
    index === 0
      ? ['0%', '0%']
      : ['105%', '105%', '0%', '0%'],
  )

  return (
    <motion.div
      className="caseStack__visual"
      style={{
        top,
        zIndex: index + 1,
      }}
    >
      {image ? (
        <img
          src={image}
          alt={`${project.shortTitle} design project`}
        />
      ) : (
        <div className="caseStack__placeholder">
          {project.shortTitle}
        </div>
      )}
    </motion.div>
  )
}

function CaseStudiesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const projects = homepageCaseStudies.slice(0, 4)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    let nextIndex = 0

    if (progress >= 0.63) {
      nextIndex = 3
    } else if (progress >= 0.38) {
      nextIndex = 2
    } else if (progress >= 0.13) {
      nextIndex = 1
    }

    setActiveIndex((currentIndex) =>
      currentIndex === nextIndex
        ? currentIndex
        : nextIndex,
    )
  })

  const activeProject = projects[activeIndex]
  const activeKey = getProjectKey(activeProject)

  const activeContent =
    caseStudyContent[activeKey] ?? {
      description: activeProject.synopsis,
      keywords: [
        activeProject.categories[0] ?? 'Product Design',
        activeProject.categories[1] ?? 'UX/UI Design',
      ] as [string, string],
    }

  return (
    <section
      className="caseStack"
      id="case-studies"
    >
      <div className="caseStack__heading">
        <h2>Case Studies</h2>

        <p>
          A collection of projects reflecting my journey across research,
          UX, UI and front-end development, from early concepts to
          functional digital products.
        </p>
      </div>

      <div
        ref={sectionRef}
        className="caseStack__scroll"
      >
        <div className="caseStack__sticky">
          <div className="caseStack__layout">
            <div className="caseStack__visualStage">
              {projects.map((project, index) => (
                <StackedProjectImage
                  key={project.slug}
                  project={project}
                  index={index}
                  progress={scrollYProgress}
                />
              ))}
            </div>

            <div className="caseStack__copyStage">
              <motion.div
                key={activeProject.slug}
                className="caseStack__copy"
                initial={{
                  opacity: 0,
                  y: 24,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 1.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <h3>{activeProject.shortTitle}</h3>

                <p className="caseStack__description">
                  {activeContent.description}
                </p>

                <div className="caseStack__divider" />

                <div className="caseStack__tags">
                  {activeContent.keywords.map((keyword) => (
                    <span key={keyword}>
                      {keyword}
                    </span>
                  ))}
                </div>

                <Link
  className="caseStack__button"
  to={`/work/${activeProject.slug}`}
  aria-label={`View ${activeProject.shortTitle} case study`}
>
  View Project
</Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CaseStudiesSection