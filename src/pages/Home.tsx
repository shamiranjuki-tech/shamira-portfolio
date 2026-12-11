import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import SkillsSection from '../components/home/SkillsSection'
import CaseStudiesSection from '../components/home/CaseStudiesSection'
import {
  homepageFeaturedProjects,
  projectCount,
  type Project,
} from '../data/projects'
import odysseyProfile from '../assets/images/odyssey/profile.jpeg'
import odysseySea from '../assets/images/odyssey/sea.jpeg'
import odysseyBalloon from '../assets/images/odyssey/balloon.jpeg'
import odysseyTravel from '../assets/images/odyssey/travel.jpeg'

const odysseyCards = [
  {
    label: 'Completed Projects',
    value: `${projectCount}+`,
    className: 'home-odyssey-gold',
  },
  {
    label: 'Countries Travelled',
    value: '30+',
    className: 'home-odyssey-sand',
  },
  {
    label: 'Years of Experience',
    value: '3+',
    className: 'home-odyssey-navy',
  },
  {
    label: 'Solo Trips',
    value: '18+',
    className: 'home-odyssey-blush',
  },
]

type HeroPhase = 0 | 1 | 2 | 3

type HeroProjectCardProps = {
  project: Project
  index: number
  phase: HeroPhase
}

function HeroProjectCard({
  project,
  index,
  phase,
}: HeroProjectCardProps) {
  const firstPair = index < 2
  const leftCard = index % 2 === 0

  const isVisible =
    phase === 3 ||
    (firstPair && phase >= 1) ||
    (!firstPair && phase >= 2)

  const isSettled = phase === 3

  return (
    <motion.article
      className={`home-hero-card home-hero-card-${index + 1}`}
      initial={false}
      animate={{
        opacity: isVisible ? 1 : 0,
        x: isVisible ? 0 : leftCard ? -320 : 320,
        y: isVisible ? 0 : 180,
        rotate: isVisible ? 0 : leftCard ? -10 : 10,
        scale: isSettled ? 1 : 0.94,
      }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        pointerEvents: isVisible ? 'auto' : 'none',
      }}
    >
      <div className="home-hero-card-image">
        {project.cardImage ? (
          <img
            src={project.cardImage}
            alt={`${project.shortTitle} project`}
          />
        ) : (
          <div className="home-hero-card-placeholder">
            {project.shortTitle}
          </div>
        )}
      </div>

      <div className="home-hero-card-hover">
        <div className="home-hero-card-hover-copy">
          <h2>{project.shortTitle}</h2>

          <p>{project.synopsis}</p>

          <Link
            className="home-hero-card-cta"
            to={`/work/${project.slug}`}
            aria-label={`View ${project.shortTitle} project`}
          >
            View Project
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </motion.article>
  )
}

function Home() {
  const heroRef = useRef<HTMLElement>(null)
  const [heroPhase, setHeroPhase] = useState<HeroPhase>(0)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  })

  useEffect(() => {
    const title = 'Shamira Njuki | UX/UI & Product Designer'
    const description =
      'Portfolio of Shamira Njuki, a UX/UI and Product Designer creating thoughtful digital products, interactive experiences and creative technology.'

    document.title = title

    const metaDescription = document.querySelector(
      'meta[name="description"]',
    )

    if (metaDescription) {
      metaDescription.setAttribute('content', description)
    }

    const ogTitle = document.querySelector(
      'meta[property="og:title"]',
    )

    if (ogTitle) {
      ogTitle.setAttribute('content', title)
    }

    const ogDescription = document.querySelector(
      'meta[property="og:description"]',
    )

    if (ogDescription) {
      ogDescription.setAttribute('content', description)
    }

    const twitterTitle = document.querySelector(
      'meta[name="twitter:title"]',
    )

    if (twitterTitle) {
      twitterTitle.setAttribute('content', title)
    }

    const twitterDescription = document.querySelector(
      'meta[name="twitter:description"]',
    )

    if (twitterDescription) {
      twitterDescription.setAttribute('content', description)
    }
  }, [])

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    let nextPhase: HeroPhase = 0

    if (progress >= 0.66) {
      nextPhase = 3
    } else if (progress >= 0.42) {
      nextPhase = 2
    } else if (progress >= 0.2) {
      nextPhase = 1
    }

    setHeroPhase((currentPhase) =>
      currentPhase === nextPhase ? currentPhase : nextPhase,
    )
  })

  return (
    <main className="home-page">
      <section
        className="home-hero-section"
        ref={heroRef}
      >
        <div className="home-hero-sticky">
          <div className="container home-hero-stage">
            <motion.div
              className="home-hero-copy"
              initial={false}
              animate={{
                opacity: heroPhase >= 2 ? 0 : 1,
                scale: heroPhase >= 2 ? 0.96 : 1,
                y: heroPhase >= 2 ? -35 : 0,
              }}
              transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                pointerEvents: heroPhase >= 2 ? 'none' : 'auto',
              }}
            >
              <h1>Shamira Njuki</h1>

              <p className="home-hero-role">
                UX/UI &amp; Product Designer
              </p>

              <p className="home-hero-description">
              From insight to interface, I design thoughtful, user-centred products, immersive worlds and interactive experiences that blend research, storytelling, creativity and front-end craft.              </p>

              <a
                className="home-primary-button"
                href="https://calendly.com/shamiranjuki/new-meeting"
                target="_blank"
                rel="noopener noreferrer"
              >
                Schedule Consultation
                <span aria-hidden="true">↗</span>
              </a>
            </motion.div>

            <motion.div
              className="home-hero-projects"
              initial={false}
              animate={{
                scale: heroPhase === 3 ? 1 : 0.94,
                y: heroPhase === 3 ? 0 : 45,
              }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {homepageFeaturedProjects
                .slice(0, 4)
                .map((project, index) => (
                  <HeroProjectCard
                    key={project.slug}
                    project={project}
                    index={index}
                    phase={heroPhase}
                  />
                ))}
            </motion.div>
          </div>
        </div>
      </section>

      <SkillsSection />

      <CaseStudiesSection />

      <section
        className="home-odyssey-section"
        id="odyssey"
      >
        <div className="container">
          <header className="home-odyssey-heading">
            <h2>Discover My Design Odyssey</h2>

            <p>My path in pixels - lessons learned, ideas refined.</p>

            <a
              className="home-primary-button"
              href="https://calendly.com/shamiranjuki/new-meeting"
              target="_blank"
              rel="noopener noreferrer"
            >
              Start a Project
              <span aria-hidden="true">↗</span>
            </a>
          </header>

          <div className="home-odyssey-grid">
            <div className="home-odyssey-card home-odyssey-image-card">
            <img
  src={odysseyProfile}
  alt="Shamira Njuki"
  loading="lazy"
/>
            </div>

            {odysseyCards.slice(0, 2).map((card) => (
              <article
                className={`home-odyssey-card home-odyssey-stat-card ${card.className}`}
                key={card.label}
              >
                <p>{card.label}</p>
                <strong>{card.value}</strong>
              </article>
            ))}

            <div className="home-odyssey-card home-odyssey-image-card">
            <img
  src={odysseySea}
  alt="Sea view from a journey"
  loading="lazy"
/>
            </div>

            {odysseyCards.slice(2, 3).map((card) => (
              <article
                className={`home-odyssey-card home-odyssey-stat-card ${card.className}`}
                key={card.label}
              >
                <p>{card.label}</p>
                <strong>{card.value}</strong>
              </article>
            ))}

            <div className="home-odyssey-card home-odyssey-image-card">
            <img
  src={odysseyBalloon}
  alt="Hot air balloons"
  loading="lazy"
/>
            </div>

            {odysseyCards.slice(3).map((card) => (
              <article
                className={`home-odyssey-card home-odyssey-stat-card ${card.className}`}
                key={card.label}
              >
                <p>{card.label}</p>
                <strong>{card.value}</strong>
              </article>
            ))}

            <div className="home-odyssey-card home-odyssey-image-card">
            <img
  src={odysseyTravel}
  alt="Travel landscape"
  loading="lazy"
/>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home