import axios from "axios";

const githubApi = axios.create({
  baseURL: "https://api.github.com",
});

export async function fetchGithubUser(username) {
  const { data } = await githubApi.get(`/users/${username}`);
  return data;
}

export async function fetchGithubRepos(username) {
  const { data } = await githubApi.get(`/users/${username}/repos`, {
    params: {
      per_page: 100,
      sort: "updated",
    },
  });
  return data;
}

export async function fetchGithubDashboardData(username) {
  const [user, repos] = await Promise.all([fetchGithubUser(username), fetchGithubRepos(username)]);
  return { user, repos };
}
