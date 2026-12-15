import { writeFile, mkdir } from 'node:fs/promises';

const user = process.env.GH_USER;
const token = process.env.GH_TOKEN;
const API = process.env.GITHUB_GRAPHQL_URL || 'https://api.github.com/graphql';
if (!user || !token) throw new Error('GH_USER dan GH_TOKEN wajib diisi');

const query = `query($login:String!){
  user(login:$login){
    contributionsCollection{
      contributionCalendar{
        totalContributions
        weeks{ contributionDays{ date contributionCount contributionLevel } }
      }
    }
  }
}`;

const res = await fetch(API, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
    'User-Agent': 'portfolio-contributions'
  },
  body: JSON.stringify({ query, variables: { login: user } })
});
if (!res.ok) throw new Error(`GitHub API membalas HTTP ${res.status}`);
const json = await res.json();
if (json.errors) throw new Error(JSON.stringify(json.errors));
if (!json.data || !json.data.user) throw new Error(`User "${user}" tidak ditemukan`);

const cal = json.data.user.contributionsCollection.contributionCalendar;
const LEVEL = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
const contributions = cal.weeks
  .flatMap(w => w.contributionDays)
  .map(d => ({ date: d.date, count: d.contributionCount, level: LEVEL[d.contributionLevel] ?? 0 }));

await mkdir('data', { recursive: true });
await writeFile(
  'data/github-contributions.json',
  JSON.stringify({ user, total: { lastYear: cal.totalContributions }, contributions })
);
console.log(`OK: ${cal.totalContributions} kontribusi, ${contributions.length} hari`);
