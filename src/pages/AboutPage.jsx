import PageHeader from '../components/PageHeader.jsx'
import CompanyProfile from '../components/sections/CompanyProfile.jsx'
import Leadership from '../components/sections/Leadership.jsx'
import Achievements from '../components/sections/Achievements.jsx'
import useSlideIn from '../hooks/useSlideIn.js'

// which elements slide in, and from which side
const animations = [
  ['.ab-collage', 'from-left'],
  ['.ab-title ~ p, .ab-facts', 'from-right'],
  ['.ab-title', 'from-bottom'],
  ['.ab-goal', 'from-bottom'],
  ['.ab-person', 'from-bottom'],
  ['.ab-timeline li', 'from-left'],
  ['.ab-award', 'from-right'],
]

export default function AboutPage() {
  useSlideIn(animations)

  return (
    <>
      <PageHeader title="About Us" crumb="About" />
      <CompanyProfile />
      <Leadership />
      <Achievements />
    </>
  )
}