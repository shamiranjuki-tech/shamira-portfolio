import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { motion } from 'framer-motion'
import {
  Accessibility,
  Braces,
  Code2,
  Component,
  GitBranch,
  Layers3,
  MessageSquareText,
  MousePointer2,
  Network,
  Search,
  Sparkles,
  TestTube2,
  Users,
  Workflow,
} from 'lucide-react'

import uxResearchImage from '../../assets/images/skills/ux-fourth-trimester-research.jpg'
import uiDesignImage from '../../assets/images/skills/ui-totty-cakes.jpeg'
import frontendPrototypeImage from '../../assets/images/skills/frontend-amana-prototype.png'
import leadershipResearchImage from '../../assets/images/skills/leadership-research-synthesis.jpg'

type SkillKey = 'ux' | 'ui' | 'frontend' | 'leadership'

type SkillItem = {
  label: string
  icon: React.ComponentType<{
    size?: number
    strokeWidth?: number
    'aria-hidden'?: boolean
  }>
}

type Skill = {
  id: SkillKey
  title: string
  description: string
  services: SkillItem[]
  keywords: string
  image: string
  imageAlt: string
  imageRotation: number
  cardRotation: number
}

type SidebarMode = 'before' | 'fixed' | 'after'

const skills: Skill[] = [
  {
    id: 'ux',
    title: 'UX Design',
    description:
      'I design user-centred experiences grounded in research, accessibility and clear information architecture. I translate user needs into intuitive journeys, flows, wireframes and prototypes, then refine them through testing and iteration.',
    services: [
      {
        label: 'User Research & Interviews',
        icon: Search,
      },
      {
        label: 'User Flows & Information Architecture',
        icon: Network,
      },
      {
        label: 'Wireframing & Interactive Prototyping',
        icon: Workflow,
      },
      {
        label: 'Usability Testing & Iteration',
        icon: TestTube2,
      },
    ],
    keywords:
      'UX research, user-centred design, user journeys, information architecture, interaction design, usability testing, prototyping, accessibility',
    image: uxResearchImage,
    imageAlt:
      'Emotional research and visual exploration from The Fourth Trimester maternal wellbeing UX project',
    imageRotation: 2.6,
    cardRotation: -2.8,
  },
  {
    id: 'ui',
    title: 'UI Design',
    description:
      'I create polished, accessible interfaces that turn product strategy and UX thinking into clear visual systems. My work combines hierarchy, typography, colour, responsive behaviour and reusable components to create cohesive digital products.',
    services: [
      {
        label: 'Visual & Interaction Design',
        icon: MousePointer2,
      },
      {
        label: 'Design Systems & Components',
        icon: Component,
      },
      {
        label: 'Responsive Interface Design',
        icon: Layers3,
      },
      {
        label: 'Accessibility & Inclusive Design',
        icon: Accessibility,
      },
    ],
    keywords:
      'UI design, visual design, interaction design, responsive design, design systems, component libraries, accessibility, inclusive design',
    image: uiDesignImage,
    imageAlt:
      'Totty Cakes visual identity exploring bold typography, colour, branding and art direction',
    imageRotation: -2.6,
    cardRotation: 2.8,
  },
  {
    id: 'frontend',
    title: 'Front-End Development',
    description:
      'I bridge design and implementation by building responsive interfaces in React and TypeScript. Understanding front-end development helps me design practical systems, communicate effectively with engineers and carry interaction details from Figma into working products.',
    services: [
      {
        label: 'React & TypeScript Development',
        icon: Code2,
      },
      {
        label: 'HTML, CSS & JavaScript',
        icon: Braces,
      },
      {
        label: 'Design-to-Code Implementation',
        icon: GitBranch,
      },
      {
        label: 'Reusable Component Architecture',
        icon: Component,
      },
    ],
    keywords:
      'front-end development, React, TypeScript, JavaScript, HTML, CSS, responsive development, component architecture, design engineering',
    image: frontendPrototypeImage,
    imageAlt:
      'Working Amana physical and digital prototype showing a mobile interface interacting with the Trust Bear',
    imageRotation: 2.4,
    cardRotation: -2.6,
  },
  {
    id: 'leadership',
    title: 'Collaboration & Leadership',
    description:
      'I work across research, design and development while keeping user needs and project goals aligned. I am comfortable presenting design decisions, incorporating feedback, coordinating multidisciplinary work and guiding projects from early ambiguity towards a clear outcome.',
    services: [
      {
        label: 'Cross-Functional Collaboration',
        icon: Users,
      },
      {
        label: 'Design Communication & Presentation',
        icon: MessageSquareText,
      },
      {
        label: 'Feedback, Critique & Iteration',
        icon: Sparkles,
      },
      {
        label: 'Project Ownership & Delivery',
        icon: Workflow,
      },
    ],
    keywords:
      'cross-functional collaboration, design leadership, stakeholder communication, project ownership, multidisciplinary teamwork, design critique',
    image: leadershipResearchImage,
    imageAlt:
      'Research synthesis board organising user needs, emotional themes, opportunities and design priorities',
    imageRotation: -2.4,
    cardRotation: 2.6,
  },
]

function SkillsSection() {
  const [activeSkill, setActiveSkill] = useState<SkillKey>('ux')
  const sectionRef = useRef<HTMLElement>(null)
  const sidebarTrackRef = useRef<HTMLDivElement>(null)
  const sidebarRef = useRef<HTMLElement>(null)

  const [sidebarMode, setSidebarMode] =
    useState<SidebarMode>('before')

  const [fixedPosition, setFixedPosition] = useState({
    left: 0,
    width: 0,
  })

  useEffect(() => {
    const updateSidebar = () => {
      const section = sectionRef.current
      const track = sidebarTrackRef.current
      const sidebar = sidebarRef.current

      if (!section || !track || !sidebar) {
        return
      }

      if (window.innerWidth <= 800) {
        setSidebarMode('before')
        return
      }

      const sectionRect = section.getBoundingClientRect()
      const trackRect = track.getBoundingClientRect()
      const sidebarHeight = sidebar.offsetHeight
      const topOffset = 90

      setFixedPosition({
        left: trackRect.left,
        width: trackRect.width,
      })

      if (sectionRect.top > topOffset) {
        setSidebarMode('before')
        return
      }

      if (sectionRect.bottom <= sidebarHeight + topOffset) {
        setSidebarMode('after')
        return
      }

      setSidebarMode('fixed')
    }

    updateSidebar()

    window.addEventListener('scroll', updateSidebar, {
      passive: true,
    })
    window.addEventListener('resize', updateSidebar)

    return () => {
      window.removeEventListener('scroll', updateSidebar)
      window.removeEventListener('resize', updateSidebar)
    }
  }, [])

  const sidebarStyle: CSSProperties =
    sidebarMode === 'fixed'
      ? {
          position: 'fixed',
          top: 90,
          left: fixedPosition.left,
          width: fixedPosition.width,
          zIndex: 20,
        }
      : sidebarMode === 'after'
        ? {
            position: 'absolute',
            bottom: 0,
            left: 10,
            right: 0,
            zIndex: 20,
          }
        : {
            position: 'relative',
            zIndex: 20,
          }

  return (
    <section
      ref={sectionRef}
      className="home-skills-section"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="home-skills-inner">
        <p className="home-skills-eyebrow">SKILLS</p>

        <h2 id="skills-heading" className="sr-only">
          UX, UI, product design and front-end development skills
        </h2>

        <div className="home-skills-layout">
          <div
            ref={sidebarTrackRef}
            className="home-skills-sidebar-track"
            style={{
              position: 'relative',
              alignSelf: 'stretch',
              minWidth: 0,
              paddingLeft: 10,
            }}
          >
            <aside
              ref={sidebarRef}
              className="home-skills-sticky-column"
              style={sidebarStyle}
            >
              <nav
                className="home-skills-nav"
                aria-label="Design and development skill areas"
              >
                <div className="home-skills-nav-list">
                  {skills.map((skill) => {
                    const isActive = activeSkill === skill.id

                    return (
                      <a
                        key={skill.id}
                        className={`home-skill-nav-button ${
                          isActive
                            ? 'home-skill-nav-button-active'
                            : ''
                        }`}
                        href={`#skill-panel-${skill.id}`}
                        aria-current={
                          isActive ? 'true' : undefined
                        }
                      >
                        <span>{skill.title}</span>

                        <span
                          className="home-skill-nav-underline"
                          aria-hidden="true"
                        />
                      </a>
                    )
                  })}
                </div>
              </nav>
            </aside>
          </div>

          <div className="home-skills-scroll-column">
            {skills.map((skill) => (
              <motion.article
                key={skill.id}
                className="home-skill-panel"
                id={`skill-panel-${skill.id}`}
                onViewportEnter={() => {
                  setActiveSkill(skill.id)
                }}
                viewport={{
                  amount: 0.42,
                }}
              >
                <div className="home-skill-copy">
                  <p className="home-skill-description">
                    {skill.description}
                  </p>

                  <p className="home-skill-services-label">
                    Services include:
                  </p>

                  <ul className="home-skill-services">
                    {skill.services.map((service) => {
                      const Icon = service.icon

                      return (
                        <li key={service.label}>
                          <Icon
                            size={21}
                            strokeWidth={1.7}
                            aria-hidden={true}
                          />
                          <span>{service.label}</span>
                        </li>
                      )
                    })}
                  </ul>

                  <p className="sr-only">
                    Relevant skills and technologies:{' '}
                    {skill.keywords}
                  </p>
                </div>

                <div className="home-skill-visual">
                  <motion.div
                    className="home-skill-gold-card"
                    initial={{
                      opacity: 0,
                      rotate: 0,
                      scale: 0.97,
                    }}
                    whileInView={{
                      opacity: 1,
                      rotate: skill.cardRotation,
                      scale: 1,
                    }}
                    viewport={{
                      once: false,
                      amount: 0.35,
                    }}
                    transition={{
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    aria-hidden="true"
                  />

                  <motion.div
                    className="home-skill-visual-frame"
                    initial={{
                      opacity: 0,
                      y: 24,
                      rotate: 0,
                      scale: 0.97,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      rotate: skill.imageRotation,
                      scale: 1,
                    }}
                    viewport={{
                      once: false,
                      amount: 0.35,
                    }}
                    transition={{
                      duration: 0.75,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <img
                      src={skill.image}
                      alt={skill.imageAlt}
                      loading="lazy"
                    />
                  </motion.div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SkillsSection