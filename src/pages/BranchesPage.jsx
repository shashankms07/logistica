import PageHeader from '../components/PageHeader.jsx'
import Branches from '../components/sections/Branches.jsx'

export default function BranchesPage() {
  return (
    <>
      <PageHeader title="Our Branches" crumb={'Branches'} />
      <Branches />
    </>
  )
}
