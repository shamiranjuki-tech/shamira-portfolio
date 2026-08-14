import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { orderedProjects } from '../../data/projects'

function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [projectsOpen, setProjectsOpen] = useState(true)

  const location = useLocation()

  const menuTriggerRef = useRef<HTMLButtonElement>(null)
  const menuCloseRef = useRef<HTMLButtonElement>(null)
  const menuPanelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const focusCloseButton = window.requestAnimationFrame(() => {
      menuCloseRef.current?.focus()
    })

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setIsOpen(false)

        window.requestAnimationFrame(() => {
          menuTriggerRef.current?.focus()
        })

        return
      }

      if (event.key !== 'Tab' || !menuPanelRef.current) {
        return
      }

      const focusableElements = Array.from(
        menuPanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ),
      ).filter(
        (element) =>
          element.offsetWidth > 0 &&
          element.offsetHeight > 0,
      )

      if (focusableElements.length === 0) {
        return
      }

      event.preventDefault()

      const activeElement = document.activeElement as HTMLElement | null
      const currentIndex = focusableElements.indexOf(activeElement!)

      let nextIndex: number

      if (event.shiftKey) {
        nextIndex =
          currentIndex <= 0
            ? focusableElements.length - 1
            : currentIndex - 1
      } else {
        nextIndex =
          currentIndex === -1 ||
          currentIndex === focusableElements.length - 1
            ? 0
            : currentIndex + 1
      }

      focusableElements[nextIndex].focus()
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.cancelAnimationFrame(focusCloseButton)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, projectsOpen])

  const closeMenu = () => {
    setIsOpen(false)

    window.requestAnimationFrame(() => {
      menuTriggerRef.current?.focus()
    })
  }

  return (
    <>
      <header className="site-header">
        <div className="container site-header-inner">
          <Link
            className="site-logo"
            to="/"
            aria-label="Shamira Njuki homepage"
          >
            sn.
          </Link>

          <button
            ref={menuTriggerRef}
            className="menu-trigger"
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            aria-expanded={isOpen}
            aria-controls="site-menu-dialog"
            aria-haspopup="dialog"
          >
            <span>Menu</span>
            <Menu
              size={22}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <motion.div
              ref={menuPanelRef}
              id="site-menu-dialog"
              className="menu-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{
                duration: 0.55,
                ease: [0.76, 0, 0.24, 1],
              }}
            >
              <div className="container menu-panel-inner">
                <div className="menu-top">
                  <Link
                    className="menu-logo"
                    to="/"
                    aria-label="Shamira Njuki homepage"
                    onClick={() => setIsOpen(false)}
                  >
                    sn.
                  </Link>

                  <button
                    ref={menuCloseRef}
                    className="menu-close"
                    type="button"
                    onClick={closeMenu}
                    aria-label="Close menu"
                  >
                    <span>Close</span>
                    <X
                      size={22}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <nav
                  className="menu-navigation"
                  aria-label="Main navigation"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.18,
                      duration: 0.45,
                    }}
                  >
                    <Link
                      className="menu-main-link"
                      to="/"
                      aria-current={
                        location.pathname === '/'
                          ? 'page'
                          : undefined
                      }
                      onClick={() => setIsOpen(false)}
                    >
                      Home
                    </Link>
                  </motion.div>

                  <motion.div
                    className="menu-projects"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.24,
                      duration: 0.45,
                    }}
                  >
                    <button
                      className="menu-main-link menu-project-toggle"
                      type="button"
                      onClick={() =>
                        setProjectsOpen((current) => !current)
                      }
                      aria-expanded={projectsOpen}
                      aria-controls="case-study-menu"
                    >
                      <span>Case Studies</span>

                      <motion.span
                        className="menu-toggle-symbol"
                        aria-hidden="true"
                        animate={{
                          rotate: projectsOpen ? 45 : 0,
                        }}
                        transition={{ duration: 0.25 }}
                      >
                        +
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {projectsOpen && (
                        <motion.div
                          id="case-study-menu"
                          className="project-menu-list"
                          initial={{
                            height: 0,
                            opacity: 0,
                          }}
                          animate={{
                            height: 'auto',
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          transition={{
                            height: { duration: 0.4 },
                            opacity: { duration: 0.25 },
                          }}
                        >
                          {orderedProjects.map(
                            (project, index) => {
                              const projectPath =
                                `/work/${project.slug}`

                              return (
                                <motion.div
                                  key={project.slug}
                                  initial={{
                                    opacity: 0,
                                    x: -18,
                                  }}
                                  animate={{
                                    opacity: 1,
                                    x: 0,
                                  }}
                                  transition={{
                                    delay:
                                      0.3 + index * 0.035,
                                    duration: 0.35,
                                  }}
                                >
                                  <Link
                                    className="project-menu-link"
                                    to={projectPath}
                                    aria-current={
                                      location.pathname ===
                                      projectPath
                                        ? 'page'
                                        : undefined
                                    }
                                    onClick={() =>
                                      setIsOpen(false)
                                    }
                                  >
                                    <span
                                      className="project-menu-number"
                                      aria-hidden="true"
                                    >
                                      {String(index + 1).padStart(
                                        2,
                                        '0',
                                      )}
                                    </span>

                                    <span>
                                      {project.shortTitle}
                                    </span>
                                  </Link>
                                </motion.div>
                              )
                            },
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </nav>

                <motion.div
                  className="menu-bottom"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: 0.5,
                    duration: 0.4,
                  }}
                >
                  <p>Shamira Njuki</p>
                  <p>UX/UI &amp; Product Designer</p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Header