import { motion } from 'motion/react'
import type { Project } from '../../data/projects'

import adventurePassport from '../../assets/images/projects/globetots/adventure-passport.png'
import childProfiles from '../../assets/images/projects/globetots/child-profiles.png'
import dailyItinerary from '../../assets/images/projects/globetots/daily-itinerary.png'
import emergencyEnglish from '../../assets/images/projects/globetots/emergency-english.png'
import emergencyFilipino from '../../assets/images/projects/globetots/emergency-filipino.png'
import liveAdventure from '../../assets/images/projects/globetots/live-adventure.png'
import myTrips from '../../assets/images/projects/globetots/my-trips.png'
import packingList from '../../assets/images/projects/globetots/packing-list.png'
import travelInspiration from '../../assets/images/projects/globetots/travel-inspiration.png'

interface ProjectGalleryProps {
  project: Project
}

const globeTotsGallery = [
  {
    src: myTrips,
    alt: 'GlobeTots My Trips interface showing upcoming, draft and completed family journeys',
    type: 'final-ui',
  },
  {
    src: childProfiles,
    alt: 'GlobeTots child profile showing allergies, interests and travel preferences',
    type: 'final-ui',
  },
  {
    src: packingList,
    alt: 'GlobeTots personalised packing list for parent and child',
    type: 'final-ui',
  },
  {
    src: emergencyEnglish,
    alt: 'GlobeTots Emergency Hub with emergency contacts and an English food allergy safety card',
    type: 'final-ui',
  },
  {
    src: emergencyFilipino,
    alt: 'GlobeTots Emergency Hub with a translated Filipino food allergy safety card',
    type: 'final-ui',
  },
  {
    src: dailyItinerary,
    alt: 'GlobeTots daily itinerary showing timed activities and journey progress',
    type: 'final-ui',
  },
  {
    src: liveAdventure,
    alt: 'GlobeTots Live Adventure Mode adapting a family itinerary when plans change',
    type: 'final-ui',
  },
  {
    src: adventurePassport,
    alt: 'GlobeTots Adventure Passport recording completed family journeys',
    type: 'final-ui',
  },
  {
    src: travelInspiration,
    alt: 'GlobeTots Travel Inspiration interface showing seasonal family destinations',
    type: 'final-ui',
  },
]

function ProjectGallery({ project }: ProjectGalleryProps) {
  const gallery =
    project.slug === 'globetots'
      ? globeTotsGallery
      : project.gallery.map((image) => ({
          src: image.src,
          alt: image.alt,
          type: image.type,
        }))

  if (gallery.length === 0) {
    return null
  }

  const isCuratedTwoColumn =
    project.slug === 'amana' ||
    project.slug === 'fourth-trimester' ||
    project.slug === 'totty-cakes' 

  const getImageClass = (index: number, type?: string) => {
    if (project.slug === 'karat-souq') {
      return index === 4
        ? 'project-gallery-image swahili-gallery-image swahili-gallery-full'
        : 'project-gallery-image swahili-gallery-image'
    }
    if (project.slug === 'swahili-heritage-museum') {
      return index === 4
        ? 'project-gallery-image swahili-gallery-image swahili-gallery-full'
        : 'project-gallery-image swahili-gallery-image'
    }
    if (project.slug === 'totty-cakes') {
      if (type === 'moodboard') {
        return 'project-gallery-image project-gallery-image-full project-gallery-image-moodboard'
      }

      return 'project-gallery-image'
    }

    if (type === 'moodboard') {
      return 'project-gallery-image project-gallery-image-full project-gallery-image-moodboard'
    }

    if (project.slug === 'amana') {
      if (index === gallery.length - 1) {
        return 'project-gallery-image project-gallery-image-full'
      }

      return 'project-gallery-image'
    }

    if (project.slug === 'fourth-trimester') {
      if (index === gallery.length - 1) {
        return 'project-gallery-image project-gallery-image-full'
      }

      return 'project-gallery-image'
    }

    if (project.slug === 'ramadan-rhythm' && index === 2) {
      return 'project-gallery-image project-gallery-image-ritual-crop'
    }

    if (
      project.slug === 'linguadeen' &&
      index === gallery.length - 1
    ) {
      return 'project-gallery-image project-gallery-image-wide'
    }

    return `project-gallery-image ${
      index % 3 === 0 ? 'project-gallery-image-wide' : ''
    }`
  }

  return (
    <section className="project-gallery-section project-section">
      <div className="container">
        <div
          className={`project-gallery-grid ${
            isCuratedTwoColumn ? 'project-gallery-grid-curated' : ''
          }`}
        >
          {gallery.map((image, index) => (
            <motion.div
              key={`${project.slug}-${index}`}
              className={getImageClass(index, image.type)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: Math.min(index * 0.06, 0.18),
                ease: [0.22, 1, 0.36, 1],
              }}
            >
             <img
  src={image.src}
  alt={image.alt}
  loading="lazy"
  decoding="async"
/>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectGallery