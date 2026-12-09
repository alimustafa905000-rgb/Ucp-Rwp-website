const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

const pad = (n) => String(n).padStart(2, '0');

function escapeText(value) {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

/** "3:00 PM" -> { hours: 15, minutes: 0 }, or null when it is not a clock time. */
function parseClock(text) {
  const match = /(\d{1,2}):(\d{2})\s*(AM|PM)/i.exec(text || '');
  if (!match) return null;
  let hours = parseInt(match[1], 10) % 12;
  if (match[3].toUpperCase() === 'PM') hours += 12;
  return { hours, minutes: parseInt(match[2], 10) };
}

/**
 * Builds an iCalendar (.ics) file for one event.
 * `event` looks like { title, day: '20', month: 'Jun', time: '3:00 PM • Main Quad' }.
 */
export function buildEventIcs(event, year) {
  const monthIndex = MONTHS.indexOf(String(event.month).slice(0, 3).toLowerCase());
  const day = parseInt(event.day, 10);
  if (monthIndex < 0 || Number.isNaN(day)) return null;

  const [timePart, ...rest] = String(event.time || '').split('•');
  const location = rest.join('•').trim();
  const clock = parseClock(timePart);
  const date = `${year}${pad(monthIndex + 1)}${pad(day)}`;
  const now = new Date();
  const stamp =
    `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}` +
    `T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//UCP Rawalpindi//Notice Board//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${date}-${escapeText(event.title).replace(/\s+/g, '-').toLowerCase()}@ucp-rawalpindi`,
    `DTSTAMP:${stamp}`,
  ];

  if (clock) {
    const start = `${date}T${pad(clock.hours)}${pad(clock.minutes)}00`;
    const endHour = Math.min(clock.hours + 1, 23);
    const end = `${date}T${pad(endHour)}${pad(clock.minutes)}00`;
    lines.push(`DTSTART:${start}`, `DTEND:${end}`);
  } else {
    // All-day events: the end date is exclusive in iCalendar
    const next = new Date(year, monthIndex, day + 1);
    const nextDate = `${next.getFullYear()}${pad(next.getMonth() + 1)}${pad(next.getDate())}`;
    lines.push(`DTSTART;VALUE=DATE:${date}`, `DTEND;VALUE=DATE:${nextDate}`);
  }

  lines.push(`SUMMARY:${escapeText(event.title)}`);
  if (location) lines.push(`LOCATION:${escapeText(location)}`);
  lines.push('END:VEVENT', 'END:VCALENDAR');

  return lines.join('\r\n');
}

/** Triggers a browser download of an .ics file for the event. */
export function downloadEventIcs(event, year) {
  const ics = buildEventIcs(event, year);
  if (!ics) return false;

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  return true;
}
