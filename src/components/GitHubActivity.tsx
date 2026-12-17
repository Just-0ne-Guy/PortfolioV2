'use client';

import { useEffect, useState } from 'react';
import { FaGithub } from 'react-icons/fa6';
import { ArrowUpRight } from 'lucide-react';

const USER = 'Just-0ne-Guy';
type Day = { date: string; count: number };
type Activity = { days: Day[]; total: number; truncated: boolean };
type PublicEvent = { id: string; created_at: string };

export default function GitHubActivity() {
  const [activity, setActivity] = useState<Activity | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const events = new Map<string, PublicEvent>();
        let next = true;
        for (let page = 1; page <= 3 && next; page++) {
          const res = await fetch(`https://api.github.com/users/${USER}/events/public?per_page=100&page=${page}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          });
          if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
          const data: PublicEvent[] = await res.json();
          data.forEach((event) => events.set(event.id, event));
          next = data.length === 100;
        }
        const counts = new Map<string, number>();
        // Dates are generated only after mount: safe for Next.js prerendering.
        const today = new Date();
        today.setUTCHours(0, 0, 0, 0);
        const days = Array.from({ length: 30 }, (_, i) => {
          const date = new Date(today.getTime() - (29 - i) * 86400000).toISOString().slice(0, 10);
          counts.set(date, 0);
          return date;
        });
        events.forEach(({ created_at }) => {
          const date = created_at.slice(0, 10);
          if (counts.has(date)) counts.set(date, (counts.get(date) ?? 0) + 1);
        });
        const result = days.map((date) => ({ date, count: counts.get(date) ?? 0 }));
        if (!controller.signal.aborted) setActivity({ days: result, total: result.reduce((sum, d) => sum + d.count, 0), truncated: next });
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  return (
    <>
      <div className="bento-card__top"><span className="bento-label"><FaGithub size={17} /> GITHUB / ACTIVITY</span><a className="bento-icon-link" href={`https://github.com/${USER}`} target="_blank" rel="noreferrer" aria-label="View GitHub profile"><ArrowUpRight size={18} /></a></div>
      <div className="activity-summary" aria-live="polite">
        <h3>{activity ? `${activity.total}${activity.truncated ? '+' : ''}` : '—'} <span>public events</span></h3>
        <p>{failed ? 'GitHub activity is temporarily unavailable.' : 'Recent public activity · 30 days (UTC)'}</p>
      </div>
      <div className="activity-chart" role="img" aria-label={activity ? `${activity.total} observed public events across 30 days, not a complete contribution count` : 'GitHub activity data not available yet'}>
        {(activity?.days ?? Array.from({ length: 30 }, () => null)).map((day, i) => {
          const level = !day?.count ? 0 : day.count === 1 ? 1 : day.count <= 3 ? 2 : day.count <= 6 ? 3 : 4;
          return <span key={day?.date ?? i} className={`activity-cell activity-cell--${level}${day ? '' : ' activity-cell--pending'}`} title={day ? `${day.date}: ${day.count} observed public events` : undefined} />;
        })}
      </div>
      <div className="activity-foot"><span>Older</span><span>Today</span></div>
      <p className="activity-note">Public events only. Private contributions are not shown.</p>
    </>
  );
}
