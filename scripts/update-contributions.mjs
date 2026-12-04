import fs from "node:fs";
import path from "node:path";

const username = process.env.GITHUB_USERNAME || "ARJUN-AIML";
const token = process.env.GITHUB_TOKEN;
const outFile = path.resolve("public/data/contributions.json");

function mapLevel(levelName) {
  switch (levelName) {
    case "FIRST_QUARTILE":
      return 1;
    case "SECOND_QUARTILE":
      return 2;
    case "THIRD_QUARTILE":
      return 3;
    case "FOURTH_QUARTILE":
      return 4;
    default:
      return 0;
  }
}

async function fetchViaGraphQL() {
  if (!token) return null;
  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "arjun-portfolio-actions",
    },
    body: JSON.stringify({ query, variables: { login: username } }),
  });

  if (!res.ok) {
    throw new Error(`GitHub GraphQL error: ${res.status}`);
  }
  const payload = await res.json();
  const cal = payload?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) return null;

  const contributions = [];
  for (const week of cal.weeks || []) {
    for (const day of week.contributionDays || []) {
      contributions.push({
        date: day.date,
        count: day.contributionCount,
        level: mapLevel(day.contributionLevel),
      });
    }
  }

  return {
    total: { lastYear: cal.totalContributions },
    contributions,
    updatedAt: new Date().toISOString(),
  };
}

async function fetchViaPublicApi() {
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Fallback API error: ${res.status}`);
  }
  const data = await res.json();
  return {
    total: { lastYear: data?.total?.lastYear || 0 },
    contributions: data?.contributions || [],
    updatedAt: new Date().toISOString(),
  };
}

const result = (await fetchViaGraphQL()) || (await fetchViaPublicApi());
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(result, null, 2) + "\n", "utf8");
console.log(`Updated ${outFile}: ${result.contributions.length} days, total=${result.total.lastYear}`);
