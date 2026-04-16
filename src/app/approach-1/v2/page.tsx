'use client'

import { useState } from 'react'
import {
  LayoutDashboard, FolderOpen, Lightbulb, Search, Users,
  Settings, Plus, Bell, Sparkles, BarChart2, Clock, ArrowRight,
  Lightbulb as LightbulbIcon
} from 'lucide-react'
import { AnnotationBanner, Avatar, Badge, StatusDot, SentimentBar, NotifBell } from '@/components/shared'
import { teams, getTeamProjects, getTeamInsights } from '@/lib/data'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: FolderOpen, label: 'Projects' },
  { icon: Lightbulb, label: 'Insights' },
  { icon: Search, label: 'Discover' },
  { icon: Users, label: 'Members' },
]

export default function A1V2() {
  const [activeTeamId, setActiveTeamId] = useState('hp-monitor')
  const [activeNav, setActiveNav] = useState('Dashboard')
  const [hoveredTeamId, setHoveredTeamId] = useState<string | null>(null)

  const activeTeam = teams.find(t => t.id === activeTeamId)!
  const teamProjects = getTeamProjects(activeTeamId)
  const teamInsights = getTeamInsights(activeTeamId)

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AnnotationBanner
        approach={1}
        variationNum={2}
        variationName="Persistent Workspace Icon Rail"
        pattern="A thin far-left icon rail shows all workspaces as colored circles. The second sidebar adapts to the selected workspace. Like Discord's server list or Figma's file browser — switching is always one click away."
        justification="This pattern gives users constant, passive awareness of all workspaces without taking up screen space. The color coding creates instant visual identity for each team. Switching feels effortless — no menus to open. Ideal for users who need to move between HP Monitor, HP Mouse, and HP Inkjet throughout their day."
        bestFor="Researchers and admins who actively work across 2–3 workspaces in a session. Users who benefit from visual workspace identity (color = team)."
        tradeoffs="The far-left rail consumes horizontal space on smaller screens. Tooltips are required for icon-only rail. Works best when workspace count stays manageable (< 8)."
      />

      <div className="flex flex-1" style={{ height: 'calc(100vh - 58px)' }}>
        {/* Workspace Icon Rail */}
        <div className="w-14 bg-gray-900 flex flex-col items-center py-3 gap-1 shrink-0 z-20">
          {/* Marvin Logo */}
          <div className="w-9 h-9 bg-indigo-500 rounded-xl flex items-center justify-center text-white font-bold text-sm mb-2">
            M
          </div>

          <div className="w-7 h-px bg-gray-700 mb-1" />

          {/* Team Icons */}
          {teams.map(team => {
            const isActive = team.id === activeTeamId
            const isHovered = team.id === hoveredTeamId
            return (
              <div key={team.id} className="relative group">
                <button
                  onClick={() => setActiveTeamId(team.id)}
                  onMouseEnter={() => setHoveredTeamId(team.id)}
                  onMouseLeave={() => setHoveredTeamId(null)}
                  className="relative"
                >
                  {/* Active indicator */}
                  {isActive && (
                    <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full" />
                  )}
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white text-xs font-bold transition-all duration-150 ${
                      isActive ? 'rounded-xl' : 'rounded-2xl hover:rounded-xl'
                    }`}
                    style={{ backgroundColor: team.hex, opacity: isActive || isHovered ? 1 : 0.55 }}
                  >
                    {team.abbr}
                  </div>
                </button>

                {/* Tooltip */}
                {isHovered && (
                  <div className="absolute left-14 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg shadow-lg whitespace-nowrap pointer-events-none z-50 border border-gray-700 ml-1">
                    {team.name}
                    <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900" />
                  </div>
                )}
              </div>
            )
          })}

          <div className="w-7 h-px bg-gray-700 mt-1" />

          {/* Add workspace */}
          <button className="w-10 h-10 rounded-2xl hover:rounded-xl bg-gray-700 hover:bg-gray-600 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-150">
            <Plus size={18} />
          </button>

          {/* Bottom: Settings */}
          <div className="mt-auto">
            <Avatar initials="PQ" color="bg-indigo-500" size="sm" />
          </div>
        </div>

        {/* Second Sidebar */}
        <div className="w-52 bg-white border-r border-gray-200 flex flex-col py-3 shrink-0">
          {/* Team name */}
          <div className="px-3 mb-3">
            <div className={`flex items-center gap-2.5 px-3 py-2 ${activeTeam.lightBg} rounded-xl`}>
              <span
                className="w-6 h-6 rounded-lg flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                style={{ backgroundColor: activeTeam.hex }}
              >
                {activeTeam.abbr}
              </span>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-gray-900 truncate">{activeTeam.name}</div>
                <div className="text-[10px] text-gray-500">Workspace</div>
              </div>
            </div>
          </div>

          {/* Nav items */}
          <nav className="flex-1 px-2">
            {navItems.map(({ icon: Icon, label }) => (
              <button
                key={label}
                onClick={() => setActiveNav(label)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors mb-0.5 ${
                  activeNav === label
                    ? `${activeTeam.lightBg} ${activeTeam.text}`
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </nav>

          {/* Pods section */}
          <div className="px-3 border-t border-gray-100 pt-3 mt-2">
            <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-1 mb-2">Pods</div>
            {activeTeam.pods.map(pod => (
              <button
                key={pod.id}
                className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors mb-0.5 text-left"
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: activeTeam.hex }}
                />
                <span className="truncate">{pod.name}</span>
              </button>
            ))}
          </div>

          <div className="px-3 mt-3">
            <button className={`w-full flex items-center justify-center gap-2 py-2 ${activeTeam.bg} text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity`}>
              <Plus size={14} />
              New Project
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Inner top bar */}
          <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-4 sticky top-0 z-10">
            <h2 className="text-sm font-semibold text-gray-900">{activeNav} — {activeTeam.name}</h2>
            <div className="ml-auto flex items-center gap-3">
              <div className="relative">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  placeholder={`Search ${activeTeam.name}...`}
                  className="pl-8 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg w-44 focus:outline-none"
                />
              </div>
              <NotifBell />
            </div>
          </div>

          <div className="p-6">
            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Projects', value: activeTeam.projects, color: activeTeam.lightBg, textColor: activeTeam.text },
                { label: 'Insights', value: activeTeam.insights, color: activeTeam.lightBg, textColor: activeTeam.text },
                { label: 'Members', value: activeTeam.members, color: activeTeam.lightBg, textColor: activeTeam.text },
                { label: 'Pods', value: activeTeam.pods.length, color: activeTeam.lightBg, textColor: activeTeam.text },
              ].map(({ label, value, color, textColor }) => (
                <div key={label} className={`${color} rounded-xl p-4 border ${activeTeam.border}`}>
                  <div className={`text-2xl font-bold ${textColor}`}>{value}</div>
                  <div className="text-sm text-gray-600 mt-0.5">{label}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-5 gap-5">
              {/* Projects list */}
              <div className="col-span-3 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
                  <span className="font-semibold text-gray-900 text-sm">Projects</span>
                  <Badge label={activeTeam.name} color={`${activeTeam.lightBg} ${activeTeam.text}`} size="xs" />
                </div>
                <div className="divide-y divide-gray-50">
                  {teamProjects.map(project => (
                    <div key={project.id} className="px-5 py-3 hover:bg-gray-50 cursor-pointer">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <StatusDot status={project.status as 'active' | 'completed'} />
                          <span className="text-sm font-medium text-gray-800 truncate">{project.name}</span>
                        </div>
                        <Badge label={project.podName} color={`${activeTeam.lightBg} ${activeTeam.text}`} size="xs" />
                      </div>
                      <div className="flex items-center gap-3 mt-1 ml-4 text-xs text-gray-400">
                        <span className="flex items-center gap-1"><LightbulbIcon size={10} />{project.insights} insights</span>
                        <span className="flex items-center gap-1"><Clock size={10} />{project.updated}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Insights */}
              <div className="col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100">
                  <span className="font-semibold text-gray-900 text-sm">Top Insights</span>
                </div>
                <div className="divide-y divide-gray-50">
                  {teamInsights.map(insight => (
                    <div key={insight.id} className="px-4 py-3 flex items-start gap-2.5 hover:bg-gray-50 cursor-pointer">
                      <SentimentBar sentiment={insight.sentiment} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-700 leading-relaxed line-clamp-3">{insight.quote}</p>
                        <Badge label={insight.podName} color={`${activeTeam.lightBg} ${activeTeam.text}`} size="xs" className="mt-1.5" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
