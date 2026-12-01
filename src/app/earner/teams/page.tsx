"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { mockStore } from "@/lib/mockStore";
import { Team } from "@/types";
import { Plus } from "lucide-react";
import confetti from "canvas-confetti";

const inputClass =
  "w-full rounded-[10px] border border-ink/15 bg-white px-3 py-2.5 text-[15px] text-ink focus:border-paddy focus:outline-none";

export default function TeamCollaborationPage() {
  const { currentUser, refreshData } = useApp();
  const [teams, setTeams] = useState<Team[]>([]);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // New Team Form
  const [teamName, setTeamName] = useState("");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState("UI/UX Design, Next.js, Content Writing");

  useEffect(() => {
    setTeams(mockStore.getTeams());
  }, []);

  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    mockStore.createTeam({
      creatorId: currentUser.id,
      name: teamName,
      tagline,
      description,
      skills: skills.split(",").map((s) => s.trim()),
      members: [
        {
          userId: currentUser.id,
          name: currentUser.name,
          role: "Team Leader",
          joinedDate: new Date().toISOString().split("T")[0]
        }
      ]
    });

    setTeams(mockStore.getTeams());
    setIsCreateOpen(false);
    refreshData();
    confetti({ particleCount: 70, spread: 60 });
  };

  const handleAddMember = (teamId: string) => {
    const name = prompt("Team member's name (for example, Nafisa Rahman)");
    if (!name) return;
    const roleInput = prompt("Role: Developer, Designer, Content Specialist or Project Manager");
    const role = (roleInput as any) || "Developer";

    mockStore.addTeamMember(teamId, {
      userId: `user-member-${Date.now()}`,
      name,
      role,
      joinedDate: new Date().toISOString().split("T")[0]
    });
    setTeams(mockStore.getTeams());
    refreshData();
  };

  return (
    <div className="text-ink space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="max-w-[640px]">
          <h1 className="font-display type-semicondensed text-[clamp(32px,4vw,44px)] leading-[1.04] font-semibold">
            Teams
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
            Work with designers, developers and writers whose skills complement yours, and apply together for larger
            projects
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          className="inline-flex h-11 shrink-0 items-center gap-2 self-start sm:self-auto rounded-full bg-paddy px-5 text-[14.5px] font-semibold text-white hover:bg-paddy-deep transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden />
          Create team
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {teams.map((team) => (
          <article
            key={team.id}
            className="rounded-2xl bg-white border border-ink/10 p-6 flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <h2 className="font-display type-semicondensed text-[20px] leading-snug font-semibold">{team.name}</h2>
                <span className="shrink-0 pt-1 text-[14px] text-ink-muted tabular-nums">
                  {team.projectsCompleted} project{team.projectsCompleted === 1 ? "" : "s"} delivered
                </span>
              </div>
              <p className="mt-1 text-[14.5px] font-medium text-paddy">{team.tagline}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{team.description}</p>

              <div className="mt-5 pt-4 border-t border-ink/10">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-[14px] font-medium">
                    Members <span className="text-ink-muted tabular-nums">({team.members.length})</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleAddMember(team.id)}
                    className="inline-flex items-center gap-1 text-[14px] font-semibold text-paddy hover:underline cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden />
                    Invite member
                  </button>
                </div>

                <ul className="divide-y divide-ink/10">
                  {team.members.map((m, idx) => (
                    <li key={idx} className="py-2.5 flex items-center justify-between gap-4 text-[14.5px]">
                      <div>
                        <p className="font-medium">{m.name}</p>
                        <p className="text-[13.5px] text-ink-muted">Joined {m.joinedDate}</p>
                      </div>
                      <span className="rounded-full bg-field px-2.5 py-0.5 text-[13px] text-ink-soft">{m.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="pt-4 border-t border-ink/10 text-[14px] text-ink-soft">
              Can apply for team projects with a shared portfolio
            </p>
          </article>
        ))}
      </div>

      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-team-title"
            className="w-full max-w-lg rounded-[20px] bg-white p-6 text-ink shadow-lg"
          >
            <h3 id="create-team-title" className="font-display type-semicondensed text-[22px] font-semibold">
              Create a team
            </h3>
            <p className="mt-1 text-[14.5px] text-ink-soft">
              For larger projects that need more than one kind of skill
            </p>

            <form onSubmit={handleCreateTeam} className="mt-5 space-y-4">
              <div>
                <label htmlFor="team-name" className="mb-1.5 block text-[14px] font-medium">
                  Team name
                </label>
                <input
                  id="team-name"
                  type="text"
                  required
                  placeholder="For example, Apex Studio"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="team-tagline" className="mb-1.5 block text-[14px] font-medium">
                  Tagline
                </label>
                <input
                  id="team-tagline"
                  type="text"
                  required
                  placeholder="For example, Next.js builds and UI design"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="team-description" className="mb-1.5 block text-[14px] font-medium">
                  Description
                </label>
                <textarea
                  id="team-description"
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="inline-flex h-10 items-center rounded-full px-4 text-[14px] font-semibold ring-1 ring-inset ring-ink/25 hover:ring-ink transition-shadow cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center rounded-full bg-paddy px-5 text-[14px] font-semibold text-white hover:bg-paddy-deep transition-colors cursor-pointer"
                >
                  Create team
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
