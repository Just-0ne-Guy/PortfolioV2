"use client";

import { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";
import "./github-activity.css";

const USER = "Just-0ne-Guy";

type Day = {
  date: string;
  weekday: number;
  count: number;
  level: number;
};

type Activity = {
  total: number;
  days: Day[];
};

export default function GitHubActivity() {
  const [activity, setActivity] = useState<Activity | null>(null);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<Day | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch("/api/github", {
          signal: controller.signal,
        });

        if (!res.ok) throw new Error();

        const data: Activity = await res.json();

        if (!Array.isArray(data.days)) throw new Error();

        setActivity(data);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }

    void load();

    return () => controller.abort();
  }, []);

  const days = activity?.days ?? [];

  const period = days.length
    ? `${days[0].date} – ${days[days.length - 1].date}`
    : "";

  return (
    <>
      <div className="bento-card__top">
        <span className="bento-label">
          <FaGithub size={17} /> GITHUB / CONTRIBUTIONS
        </span>

        <a
          className="bento-icon-link"
          href={`https://github.com/${USER}`}
          target="_blank"
          rel="noreferrer"
          aria-label="View GitHub profile"
        >
          <ArrowUpRight size={18} />
        </a>
      </div>

      <div className="activity-summary">
        <h3>
          {activity?.total ?? "—"} <span>contributions</span>
        </h3>
        <p>
          {failed ? "GitHub activity unavailable." : "Over the past 30 days"}
        </p>
      </div>

      <div className="github-calendar">
        <div className="github-calendar__toolbar">LAST 30 DAYS</div>

        <div className="github-calendar__grid">
          {activity
            ? days.map((day) => (
                <button
                  key={day.date}
                  type="button"
                  className={`activity-cell activity-cell--${day.level}`}
                  title={`${day.date}: ${day.count} contributions`}
                  aria-label={`${day.date}: ${day.count} contributions`}
                  onMouseEnter={() => setSelected(day)}
                  onMouseLeave={() => setSelected(null)}
                  onFocus={() => setSelected(day)}
                  onBlur={() => setSelected(null)}
                  onClick={() => setSelected(day)}
                />
              ))
            : Array.from({ length: 30 }, (_, i) => (
                <span key={i} className="activity-cell" />
              ))}
        </div>

        <div className="github-calendar__detail">
          {selected
            ? `${selected.date}: ${selected.count} contributions`
            : period}
        </div>

        <div className="github-calendar__legend">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <span
              key={level}
              className={`activity-cell activity-cell--${level}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </>
  );
}
