import PageHeader from '../components/PageHeader.jsx'
import Branches from '../components/sections/Branches.jsx'
import useSlideIn from '../hooks/useSlideIn.js'

const animations = [
  ['.branches-title-box', 'from-left'],
  ['.branches-map-svg .pin', 'from-bottom'],
  ['.branch-list-heading', 'from-right'],
  ['.branch-city', 'from-bottom'],
]

export default function BranchesPage() {
  useSlideIn(animations)

  return (
    <>
      <PageHeader title="Our Branches" crumb="Branches" />
      <Branches />
    </>
  )
}