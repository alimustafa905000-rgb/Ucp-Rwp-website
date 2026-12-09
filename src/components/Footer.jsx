import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { localDb } from '../admin/services/localDb';
import { NAV_LINKS } from './Navbar';
import './Footer.css';

const SUBSCRIBERS_KEY = 'uni_newsletterSubscribers';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Footer() {
  const [email, setEmail] = useState('');

  function handleSubscribe(e) {
    e.preventDefault();
    const value = email.trim().toLowerCase();

    if (!EMAIL_PATTERN.test(value)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    const subscribers = localDb.read(SUBSCRIBERS_KEY, []);
    if (subscribers.some((s) => s.email === value)) {
      toast('You are already subscribed.', { icon: 'ℹ️' });
      return;
    }

    localDb.write(SUBSCRIBERS_KEY, [...subscribers, { email: value, subscribedAt: new Date().toISOString() }]);
    setEmail('');
    toast.success('Thanks for subscribing!');
  }

  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-brand">
         
          <div className="footer-logos">
            <img
              src="/images/team/logo-1.png"
              alt="UCP Logo"
              onError={(e) => { e.target.style.background = 'rgba(255,255,255,0.1)'; }}
            />
            <div className="footer-logo-divider" />
            <img
              src="/images/team/logo-2.jpeg"
              alt="Punjab College Logo"
              onError={(e) => { e.target.style.background = 'rgba(255,255,255,0.1)'; }}
            />
          </div>
          <div className="brand-name">Punjab College</div>
          <div className="brand-sub">UCP Campus Rawalpindi</div>
          <p>
            A premier institution shaping bright minds for tomorrow's challenges through
            world-class education, research, and a vibrant campus community.
          </p>
          <div className="social-links">
            <a href="https://www.facebook.com/PunjabCollegeUCPCampus" className="social-link" title="Facebook">f</a>
            <a href="#" className="social-link" title="Instagram">📷</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Information</h4>
          <ul className="contact-list">
            <li><span className="icon">📍</span> UCP Rawalpindi, 6th Road, 46000</li>
            <li><span className="icon">📞</span> (051) 4421672</li>
            <li><span className="icon">✉️</span> Principal.rawalpindi@ucp.edu.pk</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Stay Connected</h4>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, marginBottom: '16px' }}>
            Get the latest announcements, scholarship news, and campus stories right in your inbox.
          </p>
          <form className="newsletter-form" onSubmit={handleSubscribe} noValidate>
            <input
              type="email"
              placeholder="Your email"
              aria-label="Email address for the newsletter"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit">Subscribe</button>
          </form>
          <div className="footer-sub">No spam, unsubscribe anytime.</div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Punjab College UCP Campus Rawalpindi. All Rights Reserved.</span>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Use</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  );
}