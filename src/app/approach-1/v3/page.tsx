'use client'

import { useState } from 'react'
import {
  ArrowRight, FolderOpen, Lightbulb, Users, BarChart2,
  Clock, Plus, ChevronRight, Star, Activity
} from 'lucide-react'
import { AnnotationBanner, Avatar, Badge, StatusDot, MarvinLogo, NotifBell } from '@/components/shared'
import { teams, projects, insights } from '@/lib/data'

const recentActivity = [
  { team: 'hp-monitor', text: 'Sarah K. added 3 insights to "Gaming Monitor Preferences Q1"', time: '2h ago' },
  { team: 'hp-inkjet', text: 'Lisa M. published "Home Office Print Workflows" session', time: '4h ago' },
  { team: 'hp-mouse', text: 'James P. completed "Enterprise Mouse Buyer Journey"', time: '6h ago' },
  { team: 'hp-monitor', text: 'Tom R. started new project: "Monitor Accessibility Study"', time: '1d ago' },
  { team: 'hp-inkjet', text: 'Carlos N. invited 2 members to Ink Innovation Pod', time: '1d ago' },
]

export default function A1V3() {
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null)
  const [hoveredTeam, setHoveredTeam] = useState<string | null>(null)

  const selectedTeam = teams.find(t => t.id === selectedTeamId)

  // If a team is selected, show workspace interior
  if (selectedTeam) {
    const teamProjects = projects.filter(p => p.team === selectedTeam.id)
    const teamInsights = insights.filter(i => i.team === selectedTeam.id)

    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <AnnotationBanner
          approach={1}
          variationNum={3}
          variationName="Workspace Home Launchpad"
          pattern="A full-page workspace picker is the default landing. Each workspace is a large card showing stats, pods, and recent activity. Clicking 'Enter Workspace' takes you inside. Exiting brings you back to the launchpad."
          justification="Entry into a workspace is intentional — you choose your context before starting work. This reduces accidental cross-contamination. The launchpad gives managers/global admins a bird's eye view before diving in. Each visit reinforces workspace identity."
          bestFor="Global admins, research managers, and stakeholders who need to survey multiple HP teams before deciding where to focus."
          tradeoffs="Adds one extra click to access workspace content (the launchpad step). Power users who always start in the same workspace may find the launchpad unnecessary — though it can be bypassed."
        />

        {/* Workspace interior */}
        <div className="flex flex-1" style={{ height: 'calc(100vh - 58px)' }}>
          {/* Sidebar */}
          <div className="w-52 bg-white border-r border-gray-200 flex flex-col py-3 shrink-0">
            <div className="px-3 mb-3">
              <button
                onClick={() => setSelectedTeamId(null)}
                className="w-full flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-3 transition-colors"
              >
                <span className="text-xs">← All Workspaces</span>
              </button>
              <div className={`flex items-center gap-2.5 px-3 py-2 ${selectedTeam.lightBg} rounded-xl border ${selectedTeam.border}`}>
                <span
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
                  style={{ backgroundColor: selectedTeam.hex }}
                >
                  {selectedTeam.abbr}
                </span>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{selectedTeam.name}</div>
                  <div className="text-[10px] text-gray-500">Active Workspace</div>
                </div>
              </div>
            </div>
            <nav className="px-2 flex-1">
              {['Dashboard', 'Projects', 'Insights', 'Discover', 'Members', 'Settings'].map(item => (
                <button key={item} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors mb-0.5 text-left">
                  {item}
                </button>
              ))}
            </nav>
            <div className="px-3 border-t border-gray-100 pt-3 mt-2">
              <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-1 mb-2">Pods</div>
              {selectedTeam.pods.map(pod => (
                <button key={pod.id} className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors mb-0.5 text-left">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: selectedTeam.hex }} />
                  {pod.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{selectedTeam.name} Dashboard</h1>
                <p className="text-sm text-gray-500 mt-0.5">{selectedTeam.pods.length} pods · {selectedTeam.members} members</p>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setSelectedTeamId(null)} className="text-sm text-gray-500 hover:text-gray-800 border border-gray-200 rounded-lg px-4 py-2 hover:bg-gray-50">
                  ← Switch Workspace
                </button>
                <button className={`flex items-center gap-2 px-4 py-2 ${selectedTeam.bg} text-white text-sm font-medium rounded-lg hover:opacity-90`}>
                  <Plus size={15} />New Project
                </button>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Projects', value: selectedTeam.projects },
                { label: 'Insights', value: selectedTeam.insights },
                { label: 'Members', value: selectedTeam.members },
                { label: 'Pods', value: selectedTeam.pods.length },
              ].map(({ label, value }) => (
                <div key={label} className={`${selectedTeam.lightBg} rounded-xl p-4 border ${selectedTeam.border}`}>
                  <div className={`text-2xl font-bold ${selectedTeam.text}`}>{value}</div>
                  <div className="text-sm text-gray-600 mt-0.5">{label}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100 font-semibold text-gray-900 text-sm">Projects</div>
                <div className="divide-y divide-gray-50">
                  {teamProjects.map(p => (
                    <div key={p.id} className="px-5 py-3 hover:bg-gray-50 cursor-pointer flex items-center justify-between">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <StatusDot status={p.status as 'active' | 'completed'} />
                        <span className="text-sm text-gray-800 truncate">{p.name}</span>
                      </div>
                      <span className="text-xs text-gray-400 shrink-0 ml-2">{p.insights} insights</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100 font-semibold text-gray-900 text-sm">Recent Insights</div>
                <div className="divide-y divide-gray-50">
                  {teamInsights.map(i => (
                    <div key={i.id} className="px-4 py-3 hover:bg-gray-50 cursor-pointer">
                      <p className="text-xs text-gray-700 leading-relaxed line-clamp-2">{i.quote}</p>
                      <Badge label={i.podName} color={`${selectedTeam.lightBg} ${selectedTeam.text}`} size="xs" className="mt-1.5" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Launchpad (no workspace selected)
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AnnotationBanner
        approach={1}
        variationNum={3}
        variationName="Workspace Home Launchpad"
        pattern="A full-page workspace picker is the default landing. Each workspace is a large card showing stats, pods, and recent activity. Clicking 'Enter Workspace' takes you inside. Exiting brings you back to the launchpad."
        justification="Entry into a workspace is intentional — you choose your context before starting work. This reduces accidental cross-contamination. The launchpad gives managers/global admins a bird's eye view before diving in. Each visit reinforces workspace identity."
        bestFor="Global admins, research managers, and stakeholders who need to survey multiple HP teams before deciding where to focus."
        tradeoffs="Adds one extra click to access workspace content (the launchpad step). Power users who always start in the same workspace may find the launchpad unnecessary — though it can be bypassed."
      />

      <div className="flex-1 overflow-y-auto" style={{ height: 'calc(100vh - 58px)' }}>
        {/* App header */}
        <div className="bg-white border-b border-gray-200 px-6 py-3.5 flex items-center gap-3">
          <MarvinLogo />
          <div>
            <div className="text-sm font-semibold text-gray-900">HP Enterprise</div>
            <div className="text-xs text-gray-400">Select a workspace to continue</div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <NotifBell />
            <Avatar initials="PQ" color="bg-indigo-500" size="sm" />
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 py-10">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Your Workspaces</h1>
            <p className="text-sm text-gray-500 mt-1">Select a workspace to access its projects, insights, and research.</p>
          </div>

          {/* Workspace Cards */}
          <div className="grid grid-cols-3 gap-6 mb-10">
            {teams.map(team => (
              <div
                key={team.id}
                className={`bg-white rounded-2xl border-2 shadow-sm overflow-hidden transition-all duration-200 cursor-pointer ${
                  hoveredTeam === team.id ? `${team.border} shadow-lg -translate-y-0.5` : 'border-gray-200 hover:border-gray-300'
                }`}
                onMouseEnter={() => setHoveredTeam(team.id)}
                onMouseLeave={() => setHoveredTeam(null)}
              >
                {/* Card header */}
                <div
                  className="h-2 w-full"
                  style={{ backgroundColor: team.hex }}
                />
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0"
                      style={{ backgroundColor: team.hex }}
                    >
                      {team.abbr}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">{team.name}</div>
                      <div className="text-xs text-gray-400">{team.pods.length} pods · Last active {team.recentActivity}</div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {[
                      { value: team.projects, label: 'Projects', icon: FolderOpen },
                      { value: team.insights, label: 'Insights', icon: Lightbulb },
                      { value: team.members, label: 'Members', icon: Users },
                    ].map(({ value, label, icon: Icon }) => (
                      <div key={label} className={`${team.lightBg} rounded-lg p-2.5 text-center`}>
                        <div className={`text-lg font-bold ${team.text}`}>{value}</div>
                        <div className="text-[10px] text-gray-500">{label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Pods */}
                  <div className="mb-4">
                    <div className="text-xs text-gray-400 mb-1.5">Pods</div>
                    <div className="flex flex-wrap gap-1.5">
                      {team.pods.map(pod => (
                        <span
                          key={pod.id}
                          className={`text-[11px] px-2 py-0.5 rounded-full ${team.lightBg} ${team.text} font-medium border ${team.border}`}
                        >
                          {pod.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => setSelectedTeamId(team.id)}
                    className={`w-full flex items-center justify-center gap-2 py-2.5 ${team.bg} text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity`}
                  >
                    Enter Workspace
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity (all workspaces) */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
              <Activity size={16} className="text-gray-400" />
              <span className="font-semibold text-gray-900">Recent Activity Across Workspaces</span>
            </div>
            <div className="divide-y divide-gray-50">
              {recentActivity.map((item, i) => {
                const team = teams.find(t => t.id === item.team)!
                return (
                  <div key={i} className="px-6 py-3.5 flex items-center gap-4 hover:bg-gray-50 cursor-pointer">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: team.hex }}
                    />
                    <span className="text-sm text-gray-700 flex-1">{item.text}</span>
                    <span className="text-xs text-gray-400 shrink-0 flex items-center gap-1">
                      <Clock size={11} />{item.time}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
