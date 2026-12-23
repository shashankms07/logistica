import PageHeader from '../components/PageHeader.jsx'
import About from '../components/sections/About.jsx'
import Facts from '../components/sections/Facts.jsx'
import Features from '../components/sections/Features.jsx'
import Team, { teamMembers } from '../components/sections/Team.jsx'

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Us" crumb={'About'} />
      <About buttonTo="/service" className="py-5" />
      <Facts />
      <Features />
      <Team members={teamMembers.slice(0, 4)} />
    </>
  )
}
