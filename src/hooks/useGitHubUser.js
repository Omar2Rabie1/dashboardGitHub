"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { fetchGithubDashboardData } from "@/services/githubService";
import { buildLanguageData, buildRepoTimelineData, buildTopStarsData } from "@/utils/chartHelpers";
import { getRepoInsights } from "@/utils/repoHelpers";

export function useGitHubUser(initialUsername = "vercel") {
  const [username, setUsername] = useState("");
  const [query, setQuery] = useState(initialUsername);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const history = localStorage.getItem("recent-github-users");
      if (history) {
        try {
          setRecentSearches(JSON.parse(history));
        } catch {
          setRecentSearches([]);
        }
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const updateHistory = (value) => {
    setRecentSearches((prev) => {
      const next = [value, ...prev.filter((entry) => entry !== value)].slice(0, 5);
      localStorage.setItem("recent-github-users", JSON.stringify(next));
      return next;
    });
  };

  const runSearch = useCallback(async (value) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    setLoading(true);
    setError("");
    try {
      const data = await fetchGithubDashboardData(trimmed);
      setUser(data.user);
      setRepos(data.repos);
      setUsername(trimmed);
      updateHistory(trimmed);
    } catch (err) {
      const message =
        err.response?.status === 404
          ? "GitHub user not found. Try another username."
          : "Unable to fetch GitHub data right now.";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query !== username) runSearch(query);
    }, 500);
    return () => clearTimeout(timer);
  }, [query, username, runSearch]);

  const insights = useMemo(() => getRepoInsights(repos), [repos]);
  const chartData = useMemo(
    () => ({
      languages: buildLanguageData(repos),
      stars: buildTopStarsData(repos),
      timeline: buildRepoTimelineData(repos),
    }),
    [repos]
  );

  return {
    username,
    query,
    setQuery,
    loading,
    error,
    user,
    repos,
    insights,
    chartData,
    recentSearches,
    runSearch,
  };
}
