import { useEffect } from 'react'
import Hero from '../components/Hero'
import BookingBar from '../components/BookingBar'
import About from '../components/About'
import Properties from '../components/Properties'
import Experiences from '../components/Experiences'
import Culinary from '../components/Culinary'
import Events from '../components/Events'
import Offers from '../components/Offers'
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
      <About />
      <Properties />
      <Experiences />
      <Culinary />
      <Events />
      <Offers />
      <Gallery />
      <Feedback />
      <Contact />
    </>
  )
}
