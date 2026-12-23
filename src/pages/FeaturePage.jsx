import PageHeader from '../components/PageHeader.jsx'
import Facts from '../components/sections/Facts.jsx'
import Features from '../components/sections/Features.jsx'

export default function FeaturePage() {
  return (
    <>
      <PageHeader title="Features" crumb={'Features'} />
      <Facts />
      <Features />
    </>
  )
}
