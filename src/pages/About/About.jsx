import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import React from 'react';
import './about.css'; // Import the CSS for about page

export default function About() {
  useDocumentTitle('About');
  return (
    <>
      
      <section className="about-hero">
        <div className="about-hero-inner">
          <div className="about-eyebrow">
           <span>explore</span>
          </div>
          <h1 className="about-hero-title">
            Crafting <span className="gradient-text">Digital Excellence</span> Since 2002
          </h1>
          <p className="about-hero-desc">
            We're a team of passionate innovators dedicated to building solutions
            that empower businesses and transform industries.
          </p>
        </div>
      </section>

       
      <section className="about-intro">
        <div className="about-intro-text">
          <h2>
            A legacy of <span className="highlight">excellence</span> and innovation
          </h2>
          <p>
            For over two decades, we've been at the forefront of digital transformation.
            From our humble beginnings in 1999 to becoming a global leader, our journey
            has been defined by a relentless pursuit of quality and customer success.
          </p>
          <p>
            Today, we work with over 2,500 teams across 50+ cities, delivering
            solutions that make a real difference. Our commitment to innovation
            continues to drive everything we do.
          </p>

          <div className="about-stats-row">
            <div className="about-stat">
              <span className="stat-num">20+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="about-stat">
              <span className="stat-num">2,500+</span>
              <span className="stat-label">Teams Trust Us</span>
            </div>
            <div className="about-stat">
              <span className="stat-num">50+</span>
              <span className="stat-label">Cities Served</span>
            </div>
            <div className="about-stat">
              <span className="stat-num">99.9%</span>
              <span className="stat-label">Uptime Guaranteed</span>
            </div>
          </div>
        </div>

        <div className="about-intro-photo">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
            alt="Our team collaborating"
          />
          <div className="img-overlay">
            <span>Our team at work — building the future, together</span>
          </div>
        </div>
      </section>

     
      <section className="about-journey">
        <div className="about-section">
          <div className="about-section-label">
            <div className="about-eyebrow">Our Journey</div>
            <h2>Saliant <span className="highlight">Features</span></h2>
          </div>

          <div className="about-timeline">
            <div className="tl-item left">
              <div className="tl-card">
                <h3>HEC Recognized Degree Programs</h3>
                <p> Degree programs approved and accredited by the Higher Education Commission (HEC) of Pakistan.</p>
              </div>
              <div className="tl-center">
                <span className="tl-year"></span>
              </div>
              <div className="tl-empty"></div>
            </div>

            <div className="tl-item right">
              <div className="tl-empty"></div>
              <div className="tl-center">
                <span className="tl-year"></span>
              </div>
              <div className="tl-card">
                <h3>Outcome-Based Education</h3>
                <p> A teaching approach focused on achieving specific learning outcomes and practical skills.</p>
              </div>
            </div>

            <div className="tl-item left">
              <div className="tl-card">
                <h3>Industry-Aligned Curriculum</h3>
                <p>A curriculum designed to meet current industry needs and job market requirements.</p>
              </div>
              <div className="tl-center">
                <span className="tl-year"></span>
              </div>
              <div className="tl-empty"></div>
            </div>

            <div className="tl-item right">
              <div className="tl-empty"></div>
              <div className="tl-center">
                <span className="tl-year"></span>
              </div>
              <div className="tl-card">
                <h3>AI & Emerging Technologies Integration</h3>
                <p> Incorporating Artificial Intelligence and new technologies into teaching and learning.</p>
              </div>
            </div>

            <div className="tl-item left">
              <div className="tl-card">
                <h3>Modern Computer & Science Laboratories</h3>
                <p> Well-equipped labs that support practical learning in computing and science.</p>
              </div>
              <div className="tl-center">
                <span className="tl-year"></span>
              </div>
              <div className="tl-empty"></div>
            </div>

            {/* New Salient Feature Card 1 - Right */}
            <div className="tl-item right">
              <div className="tl-empty"></div>
              <div className="tl-center">
                <span className="tl-year"></span>
              </div>
              <div className="tl-card">
                <h3>Robotics, Automation & IoT Labs</h3>
                <p>Specialized labs for learning robotics, automation, and Internet of Things (IoT) technologies.</p>
              </div>
            </div>

            
            <div className="tl-item left">
              <div className="tl-card">
                <h3>Career Development Assistance</h3>
                <p> Services that help students prepare for careers through training and job support.</p>
              </div>
              <div className="tl-center">
                <span className="tl-year"></span>
              </div>
              <div className="tl-empty"></div>
            </div>

           
            <div className="tl-item right">
              <div className="tl-empty"></div>
              <div className="tl-center">
                <span className="tl-year"></span>
              </div>
              <div className="tl-card">
                <h3>Business & Leadership Development Programs</h3>
                <p> Programs that build management, leadership, and entrepreneurial skills.</p>
              </div>
            </div>

           
            <div className="tl-item left">
              <div className="tl-card">
                <h3> Alumni Networking & Mentorship Programs</h3>
                <p> Opportunities to connect with graduates for career guidance and professional networking.</p>
              </div>
              <div className="tl-center">
                <span className="tl-year"></span>
              </div>
              <div className="tl-empty"></div>
            </div>
          </div>
        </div>
      </section>

       
      <section className="about-leadership">
        <div className="about-section-label">
          <div className="about-eyebrow">Leadership</div>
          <h2>Meet the <span className="highlight">visionaries</span></h2>
        </div>

        <div className="leaders-grid">
          <div className="leader-card">
            <img
              src="/images/leaders/director-image.jpeg"
              alt="Director img"
              className="leader-banner"
            />
            <div className="leader-info">
              <div className="leader-role">Director PGC </div>
              <div className="leader-name">Ch Muhammad Akram</div>
              <div className="leader-org">Since 2010</div>
            </div>
            <div className="leader-body">
              <div className="leader-quote">
                "Innovation is not just about technology—it's about creating meaningful change."
              </div>
              <p className="leader-bio">
                With 25+ years of experience, Ch Muhammad Akram  has led the company from a small startup to a global force.
              </p>
            </div>
          </div>

          <div className="leader-card">
            <img
              src="/images/leaders/principal-image.jpeg"
              alt="Principal img"
              className="leader-banner"
            />
            <div className="leader-info">
              <div className="leader-role">Principal</div>
              <div className="leader-name">Asad khattak</div>
              <div className="leader-org">Since 2010</div>
            </div>
            <div className="leader-body">
              <div className="leader-quote">
                "Technology should serve people, not the other way around."
              </div>
              <p className="leader-bio">
                Sarah drives our technical vision and has been instrumental in our AI innovation journey.
              </p>
            </div>
          </div>
        </div>
      </section>

       
      <section className="about-values">
        <h2>Our <span className="highlight">Core Values</span></h2>
        <p className="values-subtitle">
          The principles that guide everything we do
        </p>

        <div className="values-grid">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <span className="value-icon">🎯</span>
                <h3>Innovation</h3>
                <p>Pushing boundaries and redefining what's possible</p>
              </div>
              <div className="flip-card-back">
                <span className="back-icon">🚀</span>
                <h3>Innovation</h3>
                <p>We embrace creativity and continuous improvement to deliver breakthrough solutions.</p>
              </div>
            </div>
          </div>

          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <span className="value-icon">🤝</span>
                <h3>Integrity</h3>
                <p>Honest, transparent, and ethical in everything</p>
              </div>
              <div className="flip-card-back">
                <span className="back-icon">⭐</span>
                <h3>Integrity</h3>
                <p>We build trust through transparency, honesty, and doing the right thing.</p>
              </div>
            </div>
          </div>

          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <span className="value-icon">👥</span>
                <h3>Collaboration</h3>
                <p>Stronger together through teamwork</p>
              </div>
              <div className="flip-card-back">
                <span className="back-icon">🤲</span>
                <h3>Collaboration</h3>
                <p>We believe the best solutions emerge from diverse perspectives working together.</p>
              </div>
            </div>
          </div>

          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <span className="value-icon">💡</span>
                <h3>Excellence</h3>
                <p>Setting and surpassing high standards</p>
              </div>
              <div className="flip-card-back">
                <span className="back-icon">🏆</span>
                <h3>Excellence</h3>
                <p>We strive for perfection in every project, exceeding expectations at every turn.</p>
              </div>
            </div>
          </div>

          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <span className="value-icon">🌍</span>
                <h3>Sustainability</h3>
                <p>Building a better future for everyone</p>
              </div>
              <div className="flip-card-back">
                <span className="back-icon">🌱</span>
                <h3>Sustainability</h3>
                <p>We're committed to creating solutions that benefit both business and the planet.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}