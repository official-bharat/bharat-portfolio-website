import './App.css'
import { Star, Download } from 'lucide-react'

function App() {
  const profileImage = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
  const heroImage = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop'

  const services = [
    { icon: '💻', title: 'Web Development', desc: 'Blog, E-Commerce' },
    { icon: '🎨', title: 'UI/UX Design', desc: 'Mobile App, Website Design' },
    { icon: '🎵', title: 'Sound Design', desc: 'Voice Over, Beat Making' },
    { icon: '🎮', title: 'Game Design', desc: 'Character Design, Pixel Art' },
    { icon: '📷', title: 'Photography', desc: 'Portrait, Product Photography' },
    { icon: '📢', title: 'Advertising', desc: 'Lorem Ipsum is simply dummy text' }
  ]

  return (
    <div className="portfolio-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="profile-card">
          <img src={profileImage} alt="Rayan Adlirard" className="profile-image" />
          <h2 className="profile-name">Rayan Adlirard</h2>
          <p className="profile-title">Front-end Developer</p>
          
          <div className="rating">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="star-icon" />
            ))}
          </div>

          <div className="job-stats">
            <div className="stat-item">
              <span className="stat-label">Avid</span>
              <span className="stat-value">24</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">internship</span>
              <span className="stat-value">60</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Freelance</span>
              <span className="stat-value">Available</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Architect</span>
              <span className="stat-value">Dhaka,Bangladesh</span>
            </div>
          </div>
        </div>

        {/* Languages Section */}
        <div className="section">
          <h3 className="section-title">Languages</h3>
          <div className="progress-items">
            <div className="progress-item">
              <span className="progress-label">Bangla</span>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '100%' }}></div>
              </div>
              <span className="progress-value">100%</span>
            </div>
            <div className="progress-item">
              <span className="progress-label">English</span>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '80%' }}></div>
              </div>
              <span className="progress-value">80%</span>
            </div>
            <div className="progress-item">
              <span className="progress-label">Spanish</span>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '60%' }}></div>
              </div>
              <span className="progress-value">60%</span>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="section">
          <h3 className="section-title">Skills</h3>
          <div className="progress-items">
            <div className="progress-item">
              <span className="progress-label">HTML</span>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '90%' }}></div>
              </div>
              <span className="progress-value">90%</span>
            </div>
            <div className="progress-item">
              <span className="progress-label">CSS</span>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '85%' }}></div>
              </div>
              <span className="progress-value">85%</span>
            </div>
            <div className="progress-item">
              <span className="progress-label">JavaScript</span>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '90%' }}></div>
              </div>
              <span className="progress-value">90%</span>
            </div>
            <div className="progress-item">
              <span className="progress-label">PHP</span>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '75%' }}></div>
              </div>
              <span className="progress-value">75%</span>
            </div>
            <div className="progress-item">
              <span className="progress-label">WordPress</span>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '85%' }}></div>
              </div>
              <span className="progress-value">85%</span>
            </div>
          </div>
        </div>

        {/* Extra Skills */}
        <div className="section">
          <h3 className="section-title">Extra Skills</h3>
          <div className="extra-skills">
            <span className="skill-tag">Adobe XD</span>
            <span className="skill-tag">Figma</span>
            <span className="skill-tag">Styles, Sass, Less</span>
            <span className="skill-tag">Gulp, Webpack, Grunt</span>
            <span className="skill-tag">Git Knowledge</span>
          </div>
        </div>

        <button className="download-cv-btn">
          <Download size={18} />
          DOWNLOAD CV
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-text">
            <h1 className="hero-title">
              I'm Rayan Adlirard
            </h1>
            <p className="hero-subtitle">
              <span className="highlight">Front-end</span> Developer
            </p>
            <p className="hero-description">
              Lorem Dolor Sit Amet, Consectetur Adipiscing Elit, Et, Vehicula Feugiat Liberat, Adipisque Rutrum Semper Sit Amet Consectetur Hac Duis Lorem.
            </p>
            <button className="hire-btn">HIRE ME →</button>
          </div>
          <div className="hero-image">
            <img src={heroImage} alt="Rayan Adlirard" />
          </div>
        </section>

        {/* Services Section */}
        <section className="services-section">
          <div className="section-header">
            <h2 className="section-heading">My Services</h2>
            <p className="section-description">
              Amet Minim Mollit Non Deserunt Ullamco Diam Est Do Amet Sint. Velit Officia Consequat Duis Enim Vellum Mollit.
            </p>
          </div>
          
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Price Plans Section */}
        <section className="price-section">
          <h2 className="section-heading">Price Plans</h2>
          <p className="section-description">
            Choose the perfect plan for your project
          </p>
        </section>
      </main>
    </div>
  )
}

export default App
