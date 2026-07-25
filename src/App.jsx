import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import { Sparkle } from './components/Icons.jsx'
import './App.css'

function ScatteredSparkles() {
  return (
    <>
      <Sparkle x={70} y={230} size={0.9} color="#4B44C7" opacity={0.55} />
      <Sparkle x={150} y={370} size={0.6} color="#F26B4B" opacity={0.7} />
      <Sparkle x={390} y={70} size={0.7} color="#4B44C7" opacity={0.5} />
      <Sparkle x={430} y={250} size={1.1} color="#F26B4B" opacity={0.6} />
      <Sparkle x={340} y={330} size={0.5} color="#4B44C7" opacity={0.6} />
      <Sparkle x={40} y={130} size={0.5} color="#F26B4B" opacity={0.55} />
      <Sparkle x={210} y={70} size={0.55} color="#4B44C7" opacity={0.5} />
    </>
  )
}

function CosmicIllustration() {
  return (
    <svg viewBox="0 0 480 480" fill="none" role="img" aria-label="Illustration of a wireframe planet, a moon, a star-shaped paper airplane trailing coral light, and scattered stars">
      <defs>
        <linearGradient id="planetGradient" x1="10" y1="290" x2="470" y2="480" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8B84E8" />
          <stop offset="1" stopColor="#4B44C7" />
        </linearGradient>
        <radialGradient id="moonGradient" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#F8F5FF" />
          <stop offset="55%" stopColor="#CFC8F5" />
          <stop offset="100%" stopColor="#E7AECB" />
        </radialGradient>
        <clipPath id="planetClip">
          <circle cx="240" cy="520" r="230" />
        </clipPath>
      </defs>

      <ScatteredSparkles />

      {/* moon */}
      <circle cx="91" cy="81" r="32" fill="url(#moonGradient)" opacity="0.92" />

      {/* coral dotted trail behind the paper airplane */}
      <path
        d="M150 356 C 188 306, 208 264, 232 224 C 252 190, 272 160, 296 130"
        stroke="#F26B4B"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="1 9"
        fill="none"
        opacity="0.85"
      />

      {/* star-shaped paper airplane */}
      <g transform="translate(300 126) rotate(-40)">
        <path d="M0 0 L56 10 L14 26 L8 58 L0 0Z" fill="#2E2878" />
        <path d="M0 0 L14 26 L8 58 L0 0Z" fill="#4B44C7" />
      </g>

      {/* planet dome with wireframe grid, clipped to the sphere */}
      <g clipPath="url(#planetClip)">
        <circle cx="240" cy="520" r="230" fill="url(#planetGradient)" />
        <path d="M40 400 Q240 430 440 400" stroke="#ADA6EE" strokeWidth="2" opacity="0.55" fill="none" />
        <path d="M60 340 Q240 365 420 340" stroke="#ADA6EE" strokeWidth="2" opacity="0.55" fill="none" />
        <path d="M95 300 Q240 320 385 300" stroke="#ADA6EE" strokeWidth="2" opacity="0.5" fill="none" />
        <path d="M110 480 Q165 380 240 290 Q315 380 370 480" stroke="#ADA6EE" strokeWidth="2" opacity="0.5" fill="none" />
        <path d="M20 480 Q120 360 240 290" stroke="#ADA6EE" strokeWidth="2" opacity="0.4" fill="none" />
        <path d="M460 480 Q360 360 240 290" stroke="#ADA6EE" strokeWidth="2" opacity="0.4" fill="none" />
      </g>
      <ellipse cx="240" cy="290" rx="230" ry="18" stroke="#C9C4F5" strokeWidth="2" opacity="0.6" fill="none" />
    </svg>
  )
}

function App() {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setJoined(true)
  }

  return (
    <div className="page">
      <Navbar />

      <section className="hero">
        <div className="hero-left">
          <h1 className="headline">
            Discover
            <br />
            your path.
          </h1>
          <p className="subheading">
            Find the extracurriculars that actually fit you — and know why they matter.
          </p>

          {joined ? (
            <p className="success-msg">Thanks — you're on the list!</p>
          ) : (
            <form className="waitlist-form" onSubmit={handleSubmit}>
              <input
                type="email"
                required
                placeholder="you@school.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
              />
              <button type="submit" className="btn-accent">Join the waitlist</button>
            </form>
          )}

          <p className="fine-print">
            <svg width="12" height="12" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <Sparkle x={10} y={10} size={1} color="#F26B4B" opacity={1} />
            </svg>
            First 100 students get early access.
          </p>
        </div>

        <div className="hero-right">
          <div className="illustration">
            <CosmicIllustration />
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
