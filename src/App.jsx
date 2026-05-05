import './App.css'

const offers = [
  {
    name: 'Shift-Proof Reset',
    tag: 'Starter',
    price: '$47',
    description: 'A low-friction entry offer for travel nurses who want a real reset without committing to full coaching yet.',
    includes: [
      '2-week travel nurse reset plan',
      'Hotel-gym and no-gym workout options',
      'Simple nutrition guide for 12-hour shifts',
      'Fast win and strong entry point into the funnel',
    ],
  },
  {
    name: 'Hybrid Coaching Membership',
    tag: 'Core offer',
    price: '$149/mo',
    description: 'The scalable recurring membership. Good support, realistic accountability, and enough structure to get results.',
    includes: [
      'App access and custom workout path',
      'Weekly accountability check-ins',
      'Monthly coaching call',
      'Travel, shift, and schedule-specific adjustments',
    ],
    featured: true,
  },
  {
    name: '1:1 Coaching',
    tag: 'Premium',
    price: '$299+/mo',
    description: 'For clients who want high-touch support, direct feedback, and a more customized plan.',
    includes: [
      'Customized training and nutrition support',
      'Direct messaging support',
      'More frequent adjustments',
      'Best fit for premium clients and strongest anchor price',
    ],
  },
]

const reasons = [
  {
    title: 'Built for 12-hour shifts',
    copy: 'Workouts and nutrition expectations need to fit exhaustion, rotating schedules, and weird recovery windows.',
  },
  {
    title: 'Travel-life friendly',
    copy: 'Hotel gyms, tiny kitchens, airports, and new assignments are part of the plan, not an afterthought.',
  },
  {
    title: 'Real accountability',
    copy: 'The goal is consistency without guilt, not another generic fitness program that falls apart after a hard week.',
  },
]

const testimonials = [
  {
    quote:
      'I stopped restarting every single week. The plan actually worked around my travel schedule instead of pretending I had a perfect routine.',
    person: 'Travel RN, nights',
  },
  {
    quote:
      'The hotel gym workouts and simple meal structure made this finally feel realistic. That was the difference.',
    person: 'ICU travel nurse',
  },
  {
    quote:
      'This felt like coaching for my real life, not fake fitness-influencer life. That made me stay with it.',
    person: 'ER travel nurse',
  },
]

const faqs = [
  {
    q: 'Do I need a full gym?',
    a: 'No. The concept should show hotel-gym, apartment-gym, and no-gym options clearly.',
  },
  {
    q: 'What if my schedule changes every week?',
    a: 'That is exactly the point. The offer should be built around schedule chaos, not broken by it.',
  },
  {
    q: 'Should the app be public?',
    a: 'No. The public site should sell the offer. The app should be what clients use after they join.',
  },
]

function App() {
  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">Fit <span>Little</span> Travel Nurse</div>
        <nav className="topnav">
          <a href="#how">How it works</a>
          <a href="#offers">Memberships</a>
          <a href="#results">Results</a>
          <a href="#faq">FAQ</a>
          <a className="topnav-cta" href="#consult">Book a consult</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Concept direction</p>
            <h1>Fitness coaching that actually fits travel nurse life</h1>
            <p className="hero-text">
              This concept fixes the current problem by making the public site a real sales page.
              It leads with the niche, the outcome, the offer, and the next step, instead of dumping
              cold traffic into a login screen.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#consult">Book a free consult</a>
              <a className="btn btn-secondary" href="#leadmagnet">Get the shift-proof guide</a>
            </div>
            <div className="hero-points">
              <span>Short workouts for 12s</span>
              <span>Hotel-gym + no-gym plans</span>
              <span>Nutrition for real assignments</span>
            </div>
          </div>

          <div className="hero-card">
            <h2>What this homepage should do</h2>
            <ul>
              <li>Say clearly who it is for within 5 seconds</li>
              <li>Offer one primary CTA, not “create account”</li>
              <li>Show pricing/offer logic instead of hiding it</li>
              <li>Use the app as fulfillment after purchase</li>
            </ul>
            <div className="note-box">
              <strong>Big correction:</strong> Fit Little Travel Nurse should feel like a niche coaching brand,
              not generic workout software.
            </div>
          </div>
        </section>

        <section className="section" id="how">
          <div className="section-heading">
            <p className="eyebrow">Why this can work</p>
            <h2>Lean harder into the travel nurse niche</h2>
            <p>
              The moat is the specificity. Long shifts, assignment changes, burnout, weird eating patterns,
              hotel gyms, and routine resets should be the center of the message.
            </p>
          </div>
          <div className="reason-grid">
            {reasons.map((reason) => (
              <article className="reason-card" key={reason.title}>
                <h3>{reason.title}</h3>
                <p>{reason.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section memberships-section" id="offers">
          <div className="section-heading">
            <p className="eyebrow">Membership structure</p>
            <h2>Show the offer ladder clearly</h2>
            <p>
              This is what the current public experience is missing. A visitor should understand the buy-in options
              immediately instead of being asked to create an account with no context.
            </p>
          </div>
          <div className="offer-grid">
            {offers.map((offer) => (
              <article className={`offer-card ${offer.featured ? 'featured' : ''}`} key={offer.name}>
                <div className="offer-tag">{offer.tag}</div>
                <h3>{offer.name}</h3>
                <div className="price">{offer.price}</div>
                <p>{offer.description}</p>
                <ul>
                  {offer.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a className={`btn ${offer.featured ? 'btn-primary' : 'btn-secondary'}`} href="#consult">
                  {offer.featured ? 'Start here' : 'Learn more'}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="results">
          <div className="section-heading">
            <p className="eyebrow">Proof</p>
            <h2>Make the result feel believable</h2>
            <p>
              The current public site has almost no trust-building. This section should hold testimonials,
              before/after stories, founder story, and relevant credentials.
            </p>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <article className="testimonial-card" key={testimonial.person}>
                <p className="quote">“{testimonial.quote}”</p>
                <p className="person">{testimonial.person}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section lead-section" id="leadmagnet">
          <div>
            <p className="eyebrow">Lead magnet</p>
            <h2>Give non-buyers a next step</h2>
            <p>
              A free guide or quiz should sit in front of the consult. This catches people who are interested
              but not ready to buy on first touch.
            </p>
          </div>
          <div className="lead-form-card">
            <h3>Suggested freebie</h3>
            <p>“How travel nurses stay fit during 12-hour shifts without living in the gym.”</p>
            <div className="fake-form">
              <input type="text" placeholder="First name" />
              <input type="email" placeholder="Email address" />
              <button className="btn btn-primary">Send me the guide</button>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="section-heading">
            <p className="eyebrow">FAQ</p>
            <h2>Questions the page should answer</h2>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <article className="faq-item" key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section consult-section" id="consult">
          <div>
            <p className="eyebrow">Primary CTA</p>
            <h2>Book the consult, then onboard into the app later</h2>
            <p>
              This is the core funnel recommendation. Public site sells. Consult or purchase happens next.
              App account creation happens after that.
            </p>
          </div>
          <div className="consult-actions">
            <a className="btn btn-primary" href="#">Book a free consult</a>
            <a className="btn btn-secondary" href="#offers">See memberships again</a>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
