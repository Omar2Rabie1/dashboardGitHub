"use client";

import { motion } from "framer-motion";
import { Activity, Database, FolderGit2, Star } from "lucide-react";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import ProfileCard from "@/components/profile/ProfileCard";
import RepoFilters from "@/components/repos/RepoFilters";
import RepoList from "@/components/repos/RepoList";
import LanguagesPieChart from "@/components/charts/LanguagesPieChart";
import StarsBarChart from "@/components/charts/StarsBarChart";
import RepoTimelineChart from "@/components/charts/RepoTimelineChart";
import StatCard from "@/components/ui/StatCard";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { useGitHubUser } from "@/hooks/useGitHubUser";
import { filterAndSortRepos } from "@/utils/repoHelpers";
import { formatCompactNumber } from "@/utils/formatters";
import { useMemo, useState } from "react";

export default function DashboardPage() {
  const [repoSearch, setRepoSearch] = useState("");
  const [sortBy, setSortBy] = useState("updated");
  const [viewMode, setViewMode] = useState("grid");

  const {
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
  } = useGitHubUser();

  const filteredRepos = useMemo(
    () => filterAndSortRepos(repos, repoSearch, sortBy),
    [repos, repoSearch, sortBy]
  );

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1600px] gap-5 p-4 md:p-5">
      <Sidebar />

      <main className="w-full space-y-5 pb-8">
        <Header query={query} setQuery={setQuery} runSearch={runSearch} recentSearches={recentSearches} />

        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="glass-card rounded-2xl p-8 text-center">
            <h3 className="text-xl font-semibold">Unable to load data</h3>
            <p className="mt-2 text-slate-500 dark:text-slate-400">{error}</p>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
            <ProfileCard user={user} />

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard title="Public Repositories" value={formatCompactNumber(user.public_repos)} icon={FolderGit2} />
              <StatCard title="Total Stars" value={formatCompactNumber(insights.totalStars)} icon={Star} />
              <StatCard title="Active Repositories" value={formatCompactNumber(insights.activeRepos)} icon={Activity} />
              <StatCard title="Average Repo Size (KB)" value={formatCompactNumber(insights.averageSize)} icon={Database} />
            </section>

            <section className="grid gap-4 xl:grid-cols-3">
              <LanguagesPieChart data={chartData.languages} />
              <StarsBarChart data={chartData.stars} />
              <RepoTimelineChart data={chartData.timeline} />
            </section>

            <section className="space-y-4">
              <RepoFilters
                search={repoSearch}
                onSearchChange={setRepoSearch}
                sortBy={sortBy}
                onSortChange={setSortBy}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
              />
              <RepoList repos={filteredRepos} viewMode={viewMode} />
            </section>
          </motion.div>
        )}
      </main>
    </div>
  );
}
