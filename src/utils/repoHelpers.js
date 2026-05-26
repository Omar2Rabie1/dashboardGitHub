export function filterAndSortRepos(repos, search, sortBy) {
  const normalizedSearch = search.trim().toLowerCase();
  const filtered = repos.filter((repo) => repo.name.toLowerCase().includes(normalizedSearch));

  return [...filtered].sort((a, b) => {
    if (sortBy === "stars") return b.stargazers_count - a.stargazers_count;
    if (sortBy === "updated")
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    return a.name.localeCompare(b.name);
  });
}

export function getRepoInsights(repos) {
  const totalStars = repos.reduce((acc, repo) => acc + repo.stargazers_count, 0);
  const totalForks = repos.reduce((acc, repo) => acc + repo.forks_count, 0);
  const averageSize = repos.length
    ? Math.round(repos.reduce((acc, repo) => acc + repo.size, 0) / repos.length)
    : 0;
  const activeRepos = repos.filter((repo) => !repo.archived).length;

  return { totalStars, totalForks, averageSize, activeRepos };
}
