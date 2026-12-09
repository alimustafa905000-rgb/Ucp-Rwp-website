import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useMemo, useState } from 'react';
import { useReveal } from '../../hooks/useScrollEffects';
import { downloadEventIcs } from '../../utils/calendar';
import './NoticeBoard.css';

const ANNOUNCEMENTS = [
  {
    day: '10', month: 'June', tag: 'Academic', tagClass: 'tag-academic',
    title: 'New AI & Ethics Institute launched with $4M grant from Horizon Foundation',
    desc: 'The institute will bring together researchers from computer science, philosophy, law and public policy to address ethical challenges in artificial intelligence.',
  },
  {
    day: '8', month: 'June', tag: 'Events', tagClass: 'tag-events',
    title: 'International Research Conclave 2026 — Call for Papers now open',
    desc: 'Researchers across all disciplines are invited to submit papers for the annual International Research Conclave, scheduled for September 12–14, 2026.',
  },
  {
    day: '3', month: 'June', tag: 'Student Life', tagClass: 'tag-student',
    title: 'Robotics Society wins Asia-Pacific Championship in Singapore',
    desc: 'The Crossroads Robotics Society team secured first place in the intercollegiate championship, beating 48 teams from across the region with their autonomous rescue robot.',
  },
  {
    day: '28', month: 'May', tag: 'Academic', tagClass: 'tag-academic',
    title: 'Final examinations schedule for Summer 2026 semester released',
    desc: 'All students are advised to check the updated examination timetable on the student portal. Examination period runs from August 1–14, 2026.',
  },
  {
    day: '22', month: 'May', tag: 'Campus', tagClass: 'tag-campus',
    title: 'Campus expansion — Phase 2 of the Innovation Hub is now complete',
    desc: 'The new wing adds 45,000 sq ft of dedicated maker space with 3D printers, VR labs, collaborative workstations and a 200-seat auditorium.',
  },
  {
    day: '18', month: 'May', tag: 'Events', tagClass: 'tag-events',
    title: "Annual Cultural Festival 'Crossroads Carnival' returns June 20–22",
    desc: 'Three days of music, dance, theater, food stalls and art exhibitions celebrating the diverse cultures represented on our campus. Open to the public.',
  },
];

const EVENTS = [
  { day: '20', month: 'Jun', color: '#E63946', title: 'Crossroads Carnival', time: '3:00 PM • Main Quad' },
  { day: '25', month: 'Jun', color: '#2563EB', title: 'Open House — Prospective Students', time: '10:00 AM • Admissions Hall' },
  { day: '10', month: 'Jul', color: '#1A3C6E', title: 'Faculty Development Workshop', time: '9:00 AM • Conference Room A' },
  { day: '15', month: 'Jul', color: '#D97706', title: 'Scholarship Application Deadline', time: '5:00 PM • Online' },
  { day: '28', month: 'Jul', color: '#059669', title: 'Alumni Homecoming Weekend', time: 'All Day • Campus Grounds' },
];

const EVENT_YEAR = 2026;

const CATEGORIES = ['All', ...new Set(ANNOUNCEMENTS.map((a) => a.tag))];

export default function NoticeBoard() {
  useDocumentTitle('Notice Board');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const visibleAnnouncements = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ANNOUNCEMENTS.filter((a) => {
      const matchesCategory = category === 'All' || a.tag === category;
      const matchesQuery =
        !q || a.title.toLowerCase().includes(q) || a.desc.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  useReveal([visibleAnnouncements.length]);

  return (
    <>
      <section className="hero">
        <div className="blob-1"></div>
        <div className="blob-2"></div>
        <div className="blob-3"></div>
        <div className="hero-inner">
          <div className="eyebrow"><span className="icon">📋</span> Stay Informed</div>
          <h1 className="hero-title">Notice Board</h1>
          <p className="hero-desc">Announcements, academic updates, events and news from across campus.</p>
        </div>
      </section>

      <div className="main-content">
        <div className="announcements-col">
          <h2 className="section-title reveal reveal-up">Latest Announcements</h2>

          <div className="nb-toolbar">
            <input
              type="search"
              className="nb-search"
              placeholder="Search announcements…"
              aria-label="Search announcements"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="nb-chips" role="group" aria-label="Filter by category">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`nb-chip${category === c ? ' nb-chip-active' : ''}`}
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {visibleAnnouncements.length === 0 && (
            <p className="nb-empty" role="status">
              No announcements match your search.
            </p>
          )}

          <div className="announcement-list">
            {visibleAnnouncements.map((a, idx) => (
              <div
                key={a.title}
                className="announcement-card reveal reveal-up"
                style={{ transitionDelay: `${idx * 0.08}s` }}
              >
                <div className="date-badge">
                  <div className="day">{a.day}</div>
                  <div className="month">{a.month}</div>
                </div>
                <div className="ann-body">
                  <span className={`ann-tag ${a.tagClass}`}>{a.tag}</span>
                  <div className="ann-title">{a.title}</div>
                  <div className="ann-desc">{a.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="sidebar">
          <div className="events-card reveal reveal-right">
            <div className="events-header">
              <div className="icon-wrap">📅</div>
              <h3>Upcoming Events</h3>
            </div>
            <div className="events-list">
              {EVENTS.map((e) => (
                <div key={e.title} className="event-item">
                  <div className="event-date-box" style={{ background: e.color }}>
                    <div className="e-day">{e.day}</div>
                    <div className="e-month">{e.month}</div>
                  </div>
                  <div className="event-info">
                    <div className="e-title">{e.title}</div>
                    <div className="e-time">{e.time}</div>
                    <button
                      type="button"
                      className="nb-cal-btn"
                      onClick={() => downloadEventIcs(e, EVENT_YEAR)}
                      aria-label={`Add ${e.title} to your calendar`}
                    >
                      📅 Add to calendar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}