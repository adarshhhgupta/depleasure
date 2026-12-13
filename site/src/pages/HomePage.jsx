import { useEffect } from 'react'
import Hero from '../components/Hero'
import BookingBar from '../components/BookingBar'
import Showcase from '../components/Showcase'
import { AmenitiesOverview } from '../components/Amenities'
import { showcases } from '../data/videos'
import About from '../components/About'
import Properties from '../components/Properties'
import Experiences from '../components/Experiences'
import Culinary from '../components/Culinary'
import Events from '../components/Events'
import { Locations } from '../components/PropertyMap'
import Gallery from '../components/Gallery'
import Feedback from '../components/Feedback'
import Contact from '../components/Contact'

export default function HomePage() {
  useEffect(() => {
    document.title = 'Depleasure Hotels & Hospitality — New Digha, Mandarmani & Darjeeling'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        'content',
        'Depleasure Hotels & Hospitality: Aqua Vista (New Digha), Balukona Beach Resort (Mandarmani), and Norling Retreat (Darjeeling).'
      )
    }
  }, [])

  return (
    <>
      <Hero />
      <BookingBar />
      <Showcase
        {...showcases['aqua-vista']}
        eyebrow="Property film · Aqua Vista, New Digha"
        title={<>A first look <em>inside.</em></>}
        text="Rooms, the pool, the buffet and the people who look after you. Turn the sound on to hear it as our guests do."
        link="/aqua-vista"
        linkLabel="Explore Aqua Vista"
      />
      <About />
      <Properties />
      <AmenitiesOverview />
      <Experiences />
      <Culinary />
      <Events />
      <Gallery />
      <Feedback />
      <Locations />
      <Contact />
    </>
  )
}
