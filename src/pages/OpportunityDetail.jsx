import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import fields from '../data/fields.js'
import opportunities from '../data/opportunities.js'
import './OpportunityDetail.css'

const fieldNameById = Object.fromEntries(fields.map((field) => [field.id, field.name]))

function OpportunityDetail() {
  const { id } = useParams()
  const opportunity = opportunities.find((item) => item.id === id)

  if (!opportunity) {
    return (
      <div className="page">
        <Navbar />
        <section className="detail-notfound">
          <h1>Opportunity not found</h1>
          <Link to="/opportunities" className="back-link">← Back to all opportunities</Link>
        </section>
      </div>
    )
  }

  return (
    <div className="page">
      <Navbar />

      <section className="detail">
        <Link to="/opportunities" className="back-link">← Back to all opportunities</Link>

        <div className="detail-badges">
          {opportunity.fieldIds.map((fieldId) => (
            <span key={fieldId} className="field-badge">
              {fieldNameById[fieldId]}
            </span>
          ))}
        </div>

        <h1 className="detail-title">{opportunity.name}</h1>
        <p className="detail-description">{opportunity.description}</p>

        <div className="detail-grid">
          <div className="detail-block">
            <h2>Why it matters</h2>
            <p>{opportunity.whyItMatters}</p>
          </div>
          <div className="detail-block">
            <h2>How to start</h2>
            <p>{opportunity.howToStart}</p>
          </div>
          <div className="detail-block">
            <h2>Where it leads</h2>
            <p>{opportunity.whereItLeads}</p>
          </div>
          <div className="detail-block">
            <h2>Time commitment</h2>
            <p>{opportunity.timeCommitment}</p>
          </div>
        </div>

        <a href={opportunity.link} target="_blank" rel="noopener noreferrer" className="btn-accent detail-link">
          Visit official site ↗
        </a>
      </section>
    </div>
  )
}

export default OpportunityDetail
