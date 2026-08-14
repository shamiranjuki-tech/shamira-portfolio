import { AnimatePresence, MotionConfig } from 'motion/react'
import { Outlet, useLocation } from 'react-router-dom'
import PageTransition from '../motion/PageTransition'
import ScrollToTop from '../motion/ScrollToTop'
import Header from '../navigation/Header'
import Footer from './Footer'

function SiteLayout() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <MotionConfig reducedMotion="user">
      <div className={`site ${isHome ? 'site-home' : 'site-project'}`}>
        <ScrollToTop />
        <Header />

        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>

        <Footer />
      </div>
    </MotionConfig>
  )
}

export default SiteLayout