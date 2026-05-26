import { format } from "date-fns";

export function buildLanguageData(repos) {
  const map = new Map();
  repos.forEach((repo) => {
    const language = repo.language || "Unknown";
    map.set(language, (map.get(language) || 0) + 1);
  });
  return Array.from(map.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function buildTopStarsData(repos, max = 6) {
  return [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, max)
    .map((repo) => ({ name: repo.name, stars: repo.stargazers_count }));
}

export function buildRepoTimelineData(repos) {
  const monthMap = new Map();
  repos.forEach((repo) => {
    const month = format(new Date(repo.created_at), "MMM yyyy");
    monthMap.set(month, (monthMap.get(month) || 0) + 1);
  });
  return Array.from(monthMap.entries()).map(([month, repos]) => ({ month, repos }));
}
