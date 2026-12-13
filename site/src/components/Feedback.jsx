import { allGuestVideos, welcomePhotos } from '../data/videos'
import { GuestStories } from './VideoStories'

// Real guest video reviews from all three properties.
export default function Feedback() {
  const list = allGuestVideos.map((v) => ({
    ...v,
    tag: { 'aqua-vista': 'Aqua Vista', 'balukona-beach-resort': 'Balukona', 'norling-retreat': 'Norling Retreat' }[v.slug],
  }))
  return (
    <GuestStories
      id="feedback"
      list={list}
      photos={welcomePhotos['norling-retreat']}
      lead="Unscripted video reviews from families who stayed with us in Digha, Mandarmani and Darjeeling. Tap to play with sound."
    />
  )
}
