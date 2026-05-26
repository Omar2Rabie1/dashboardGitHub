"use client";

import { Building2, Link2, MapPin, Users } from "lucide-react";
import Image from "next/image";
import { formatDate, formatNumber } from "@/utils/formatters";

export default function ProfileCard({ user }) {
  if (!user) return null;

  return (
    <article className="glass-card rounded-3xl p-5 md:p-6">
      <div className="flex flex-col gap-4 md:flex-row">
        <Image
          src={user.avatar_url}
          alt={user.login}
          width={96}
          height={96}
          className="h-24 w-24 rounded-2xl border border-white/50 object-cover"
        />
        <div className="space-y-1">
          <h3 className="text-2xl font-semibold">{user.name || user.login}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">@{user.login}</p>
          <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-300">{user.bio || "No bio available."}</p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300 md:grid-cols-2">
        <p className="flex items-center gap-2"><MapPin size={14} /> {user.location || "Unknown"}</p>
        <p className="flex items-center gap-2"><Building2 size={14} /> {user.company || "Independent"}</p>
        <a href={user.blog || user.html_url} className="flex items-center gap-2 truncate hover:underline">
          <Link2 size={14} /> {user.blog || "GitHub Profile"}
        </a>
        <p className="flex items-center gap-2"><Users size={14} /> {formatNumber(user.followers)} followers · {formatNumber(user.following)} following</p>
      </div>

      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
        Joined GitHub on {formatDate(user.created_at)}
      </p>
    </article>
  );
}
