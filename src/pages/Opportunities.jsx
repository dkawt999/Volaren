import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import fields from '../data/fields.js'
import opportunities from '../data/opportunities.js'
import './Opportunities.css'

const fieldNameById = Object.fromEntries(fields.map((field) => [field.id, field.name]))

function Opportunities() {
  const [query, setQuery] = useState('')
  const [fieldId, setFieldId] = useState('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return opportunities.filter((opportunity) => {
      const matchesField = fieldId === 'all' || opportunity.fieldIds.includes(fieldId)
      const matchesQuery =
        !q ||
        opportunity.name.toLowerCase().includes(q) ||
        opportunity.description.toLowerCase().includes(q)
      return matchesField && matchesQuery
    })
  }, [query, fieldId])

  return (
    <div className="page">
      <Navbar />

      <section className="opps-header">
        <h1 className="opps-title">Explore opportunities.</h1>
        <p className="opps-subtitle">
          Extracurriculars, competitions, and programs — filtered by what actually fits your field.
        </p>

        <div className="opps-controls">
          <input
            type="text"
            className="opps-search"
            placeholder="Search opportunities…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search opportunities"
          />
          <select
            className="opps-filter"
            value={fieldId}
            onChange={(e) => setFieldId(e.target.value)}
            aria-label="Filter by field"
          >
            <option value="all">All fields</option>
            {fields.map((field) => (
              <option key={field.id} value={field.id}>
                {field.name}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="opps-grid">
        {filtered.length === 0 ? (
          <p className="opps-empty">No opportunities match your search yet.</p>
        ) : (
          filtered.map((opportunity) => (
            <Link key={opportunity.id} to={`/opportunities/${opportunity.id}`} className="opp-card">
              <div className="opp-card-badges">
                {opportunity.fieldIds.map((id) => (
                  <span key={id} className="field-badge">
                    {fieldNameById[id]}
                  </span>
                ))}
              </div>
              <h2 className="opp-card-title">{opportunity.name}</h2>
              <p className="opp-card-description">{opportunity.description}</p>
              <span className="opp-card-cta">View details →</span>
            </Link>
          ))
        )}
      </section>
    </div>
  )
}

export default Opportunities
