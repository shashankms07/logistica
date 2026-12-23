import PageHeader from '../components/PageHeader.jsx'
import Team from '../components/sections/Team.jsx'
import useSlideIn from '../hooks/useSlideIn.js'

const animations = [
  ['.team-item', 'from-bottom'],
]

export default function TeamPage() {
  useSlideIn(animations)

  return (
    <>
      <PageHeader title="Our Team" crumb={null} />
      <Team />
    </>
  )
}