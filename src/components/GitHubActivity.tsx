'use client';

import { useEffect, useState } from 'react';
import { FaGithub } from 'react-icons/fa6';
import { ArrowUpRight } from 'lucide-react';
import './github-activity.css';

const USER = 'Just-0ne-Guy';
const RECENT_WEEKS = 16;
type Day = { date: string; weekday: number; count: number; level: number };
type Activity = { total: number; weeks: Day[][] };

export default function GitHubActivity() {
  const [activity, setActivity] = useState<Activity | null>(null);
  const [failed, setFailed] = useState(false);
  const [fullYear, setFullYear] = useState(false);
  const [selected, setSelected] = useState<Day | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch('/api/github', { signal: controller.signal });
        if (!res.ok) throw new Error('GitHub unavailable');
        const data: Activity = await res.json();
        if (!Array.isArray(data.weeks) || !Number.isInteger(data.total)) throw new Error('Invalid calendar');
        if (!controller.signal.aborted) setActivity(data);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  const weeks = activity ? (fullYear ? activity.weeks : activity.weeks.slice(-RECENT_WEEKS)) : [];
  const columns = weeks.length || RECENT_WEEKS;
  const days = weeks.flat();
  const period = days.length ? `${days[0].date} – ${days[days.length - 1].date}` : '';
  const description = selected ? `${selected.date}: ${selected.count} contribution${selected.count === 1 ? '' : 's'}` : period;

  return (
    <>
      <div className="bento-card__top">
        <span className="bento-label"><FaGithub size={17} /> GITHUB / CONTRIBUTIONS</span>
        <a className="bento-icon-link" href={`https://github.com/${USER}`} target="_blank" rel="noreferrer" aria-label="View GitHub profile"><ArrowUpRight size={18} /></a>
      </div>
      <div className="activity-summary" aria-live="polite">
        <h3>{activity ? activity.total.toLocaleString('en-US') : '—'} <span>contributions</span></h3>
        <p>{failed ? 'GitHub activity is temporarily unavailable.' : activity ? 'Over the past year · GitHub calendar' : 'Loading GitHub contributions…'}</p>
      </div>
      <div className="github-calendar">
        <div className="github-calendar__toolbar">
          <span>{fullYear ? 'FULL YEAR' : 'LAST 16 WEEKS'}</span>
          <button type="button" disabled={!activity} className="github-calendar__toggle" aria-pressed={fullYear} onClick={() => { setSelected(null); setFullYear(value => !value); }}>{fullYear ? 'Recent' : 'Full year'}</button>
        </div>
        <div className="github-calendar__scroll" tabIndex={fullYear ? 0 : undefined} aria-label={fullYear ? 'Scrollable yearly contribution calendar' : undefined}>
          <div className={`github-calendar__grid${fullYear ? ' github-calendar__grid--year' : ''}`} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }} role="group" aria-label="Daily contribution counts">
            {activity ? weeks.flatMap((week, col) => week.map(day => (
              <button key={day.date} type="button" className={`activity-cell activity-cell--${day.level}`} style={{ gridColumn: col + 1, gridRow: day.weekday + 1 }} title={`${day.date}: ${day.count} contributions`} aria-label={`${day.date}: ${day.count} contributions`} tabIndex={-1} onMouseEnter={() => setSelected(day)} onMouseLeave={() => setSelected(null)} onClick={() => setSelected(day)} />
            ))) : Array.from({ length: RECENT_WEEKS * 7 }, (_, i) => <span key={i} className="activity-cell activity-cell--pending" aria-hidden="true" />)}
          </div>
        </div>
        <div className="github-calendar__detail">{description || (failed ? 'Check GitHub for your contributions.' : 'Waiting for contribution data…')}</div>
        <div className="github-calendar__legend"><span>Less</span>{[0,1,2,3,4].map(level => <span key={level} className={`activity-cell activity-cell--${level}`} aria-hidden="true" />)}<span>More</span></div>
      </div>
      <p className="activity-note">Public and shared private activity where available. <a className="github-calendar__link" href={`https://github.com/${USER}`} target="_blank" rel="noreferrer">View on GitHub ↗</a></p>
    </>
  );
}
