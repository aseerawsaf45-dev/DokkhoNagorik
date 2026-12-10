"use client";

import { handleFor } from "@/lib/handle";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { mockStore } from "@/lib/mockStore";
import { EarnerProfile, User } from "@/types";
import { Search, Star, ExternalLink, MapPin } from "lucide-react";

export default function BrowseEarnersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [profiles, setProfiles] = useState<Record<string, EarnerProfile>>({});
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const allUsers = mockStore.getUsers();
    const earners = allUsers.filter((u) => u.hasEarnerProfile || u.role === "earner");
    setUsers(earners);
    const profileMap: Record<string, EarnerProfile> = {};
    earners.forEach((u) => {
      const p = mockStore.getEarnerProfile(u.id) || mockStore.getEarnerProfile("user-earner-1");
      if (p) profileMap[u.id] = p;
    });
    setProfiles(profileMap);
  }, []);

  return (
    <div className="text-ink space-y-8 pb-10">
      <div className="max-w-[680px]">
        <h1 className="font-display type-semicondensed text-[clamp(30px,3.6vw,44px)] leading-[1.04] font-semibold">
          Browse earners
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
          Earners who passed a skill check and published at least one case study
        </p>

        <div className="mt-6 max-w-md">
          <label htmlFor="earner-search" className="block text-[14px] font-medium text-ink-soft mb-1.5">
            Search earners
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2" aria-hidden />
            <input
              id="earner-search"
              type="search"
              placeholder="Skill, title or name"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-12 w-full rounded-xl bg-white pl-10 pr-4 text-[15px] ring-1 ring-inset ring-ink/15 placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-paddy"
            />
          </div>
        </div>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {users.map((u) => {
          const p = profiles[u.id] || profiles["user-earner-1"];
          if (!p) return null;

          return (
            <li
              key={u.id}
              className="rounded-2xl bg-white border border-ink/10 p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-paddy-wash flex items-center justify-center text-paddy-deep font-semibold overflow-hidden shrink-0">
                      {u.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={u.avatar} alt="" className="w-full h-full object-cover" />
                      ) : (
                        u.name.charAt(0)
                      )}
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-display type-semicondensed text-[20px] font-semibold leading-tight">{u.name}</h2>
                      <p className="text-[14px] text-ink-soft">{p.title}</p>
                      <p className="text-[13.5px] text-ink-muted flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5" aria-hidden /> {u.country}
                      </p>
                    </div>
                  </div>

                  <p className="inline-flex items-center gap-1 text-[14px] shrink-0">
                    <Star className="w-4 h-4 text-ink-muted" aria-hidden />
                    <span className="font-semibold tabular-nums">{p.rating}</span>
                    <span className="text-ink-muted tabular-nums">({p.reviewsCount} reviews)</span>
                  </p>
                </div>

                <p className="text-[14.5px] text-ink-soft mt-4 line-clamp-2 leading-relaxed">{p.bio}</p>

                <p className="mt-3 text-[14px] text-ink-muted">
                  {p.skills.slice(0, 4).map((s) => s.name).join(", ")}
                </p>
              </div>

              <div className="pt-4 border-t border-ink/10 flex items-center justify-between gap-4">
                <p className="text-[14px]">
                  <span className="text-ink-muted">Available: </span>
                  <span className="font-medium">{p.availability}</span>
                </p>

                <Link
                  href={`/u/${handleFor(u)}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-paddy hover:text-paddy-deep transition-colors"
                >
                  View portfolio
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden />
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
