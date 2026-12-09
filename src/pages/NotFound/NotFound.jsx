import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './NotFound.css';

const SUGGESTIONS = [
  { to: '/', label: 'Home' },
  { to: '/notice-board', label: 'Notice Board' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact Us' },
];

export default function NotFound() {
  useDocumentTitle('Page not found');

  return (
    <section className="nf-page">
      <div className="nf-card">
        <div className="nf-code">404</div>
        <h1 className="nf-title">We couldn't find that page</h1>
        <p className="nf-desc">
          The link may be broken or the page may have moved. Try one of these instead.
        </p>
        <div className="nf-links">
          {SUGGESTIONS.map((s) => (
            <Link key={s.to} to={s.to} className="nf-link">
              {s.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
