import { Link } from 'react-router-dom'

export default function PageHeader({ title, crumb = title }) {
  return (
    <div className="container-fluid page-header py-5" style={{ marginBottom: '6rem' }}>
      <div className="container py-5">
        <h1 className="display-3 text-white mb-3 animated slideInDown">{title}</h1>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link className="text-white" to="/">Home</Link></li>
            {crumb && <li className="breadcrumb-item text-white">Company</li>}
            <li className="breadcrumb-item text-white active" aria-current="page">{crumb || title}</li>
          </ol>
        </nav>
      </div>
    </div>
  )
}
