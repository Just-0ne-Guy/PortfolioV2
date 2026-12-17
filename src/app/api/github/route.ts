import { connection } from "next/server";

const USER = "Just-0ne-Guy";
const query = `query PortfolioContributions($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays { date weekday contributionCount contributionLevel }
        }
      }
    }
  }
}`;

type GitHubDay = {
  date: string;
  weekday: number;
  contributionCount: number;
  contributionLevel: string;
};
type Calendar = {
  totalContributions: number;
  weeks: { contributionDays: GitHubDay[] }[];
};
type GitHubResponse = {
  data?: {
    user?: { contributionsCollection?: { contributionCalendar?: Calendar } };
  };
  errors?: unknown[];
};
const levels: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

function unavailable(status = 503) {
  return Response.json(
    { error: "GitHub contributions are temporarily unavailable." },
    {
      status,
      headers: { "Cache-Control": "no-store" },
    },
  );
}

export async function GET() {
  // Read the server-only secret at request time, not during prerendering.
  await connection();
  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token) return unavailable();
  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/vnd.github+json",
      },
      body: JSON.stringify({ query, variables: { login: USER } }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return unavailable(502);
    const result: GitHubResponse = await response.json();
    const calendar =
      result.data?.user?.contributionsCollection?.contributionCalendar;
    if (
      result.errors?.length ||
      !calendar ||
      !Array.isArray(calendar.weeks) ||
      !Number.isInteger(calendar.totalContributions)
    )
      return unavailable(502);
    // Only publish aggregate counts and dates, never repository details or credentials.
    const days = calendar.weeks
      .flatMap((week) => week.contributionDays)
      .slice(-30)
      .map((day) => ({
        date: day.date,
        weekday: day.weekday,
        count: day.contributionCount,
        level: levels[day.contributionLevel] ?? 0,
      }));

    const total = days.reduce((sum, day) => sum + day.count, 0);

    return Response.json(
      { total, days },
      {
        headers: {
          "Cache-Control":
            "public, max-age=60, s-maxage=900, stale-while-revalidate=3600",
        },
      },
    );
  } catch {
    return unavailable(502);
  }
}
