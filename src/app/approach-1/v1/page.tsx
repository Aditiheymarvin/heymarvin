'use client'

import { useState } from 'react'
import {
  ChevronDown, LayoutDashboard, FolderOpen, Lightbulb,
  Search, Users, Settings, Bell, Plus, ArrowRight, Globe,
  BarChart2, Clock, CheckCircle2, Sparkles, X
} from 'lucide-react'
import { AnnotationBanner, Avatar, Badge, StatusDot, SentimentBar, MarvinLogo, NotifBell } from '@/components/shared'
import { teams, getTeamProjects, getTeamInsights } from '@/lib/data'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: FolderOpen, label: 'Projects' },
  { icon: Lightbulb, label: 'Insights' },
  { icon: Search, label: 'Discover Research' },
  { icon: Users, label: 'Members' },
  { icon: Settings, label: 'Settings' },
]

export default function A1V1() {
  const [activeTeam, setActiveTeam] = useState(teams[0])
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('Dashboard')

  const teamProjects = getTeamProjects(activeTeam.id)
  const teamInsights = getTeamInsights(activeTeam.id)

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AnnotationBanner
        approach={1}
        variationNum={1}
        variationName="Top-Nav Workspace Dropdown"
        pattern="Workspace name in the top-left nav with a dropdown — click to see all workspaces and switch. All sidebar content, projects, insights, and Discover Research scope to the active workspace."
        justification="This is the most familiar pattern in enterprise SaaS (GitHub org switcher, Slack workspace picker). Low cognitive friction — users know how it works. Works best when people spend most of their time in one workspace at a time."
        bestFor="Researchers and contributors who primarily work within one team workspace. Global admins who need to inspect any workspace without context-switching constantly."
        tradeoffs="Users have no passive awareness of other workspaces. Discovering cross-workspace insights requires intentional switching. No persistent multi-workspace view."
      />

      <div className="flex flex-1 overflow-hidden" style={{ height: 'calc(100vh - 58px)' }}>
        {/* Top Nav */}
        <div className="absolute top-[58px] left-0 right-0 h-14 bg-white border-b border-gray-200 flex items-center px-4 gap-3 z-10 shadow-sm">
          <MarvinLogo />

          {/* Workspace Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all text-sm font-semibold ${
                dropdownOpen ? 'bg-gray-100 border-gray-300 text-gray-900' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span className={`w-2.5 h-2.5 rounded-full ${activeTeam.dot}`} />
              {activeTeam.name}
              <ChevronDown size={14} className={`text-gray-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {dropdownOpen && (
              <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-1.5 z-50">
                <div className="px-3 py-1.5 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Workspaces</div>
                {teams.map(team => (
                  <button
                    key={team.id}
                    onClick={() => { setActiveTeam(team); setDropdownOpen(false) }}
                    className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50 transition-colors text-left"
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${team.dot}`} />
                    <span className="text-sm text-gray-800 flex-1">{team.name}</span>
                    {team.id === activeTeam.id && <CheckCircle2 size={14} className="text-indigo-500" />}
                  </button>
                ))}
                <div className="border-t border-gray-100 mt-1 pt-1">
                  <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50 text-left text-sm text-gray-500">
                    <Plus size={14} className="text-gray-400" />
                    Create workspace
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-5 ml-4 text-sm text-gray-500">
            {['Projects', 'Insights', 'Discover Research', 'Members'].map(item => (
              <button
                key={item}
                onClick={() => setActiveNav(item)}
                className={`transition-colors font-medium ${activeNav === item ? `${activeTeam.text} border-b-2 ${activeTeam.border} pb-0.5` : 'hover:text-gray-800'}`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <div className="relative">
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={`Search ${activeTeam.name}...`}
                className="pl-8 pr-3 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-lg w-48 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
              />
            </div>
            <NotifBell />
            <Avatar initials="PQ" color="bg-indigo-500" size="sm" />
          </div>
        </div>

        {/* Layout below top nav */}
        <div className="flex w-full mt-14">
          {/* Left Sidebar */}
          <div className="w-52 bg-white border-r border-gray-200 flex flex-col py-3 shrink-0">
            {/* Workspace stat pill */}
            <div className={`mx-3 mb-3 p-2.5 ${activeTeam.lightBg} rounded-xl border ${activeTeam.border}`}>
              <div className="text-xs font-semibold text-gray-700 mb-2">This Workspace</div>
              <div className="grid grid-cols-3 gap-1 text-center">
                <div>
                  <div className={`text-base font-bold ${activeTeam.text}`}>{activeTeam.projects}</div>
                  <div className="text-[10px] text-gray-500">Projects</div>
                </div>
                <div>
                  <div className={`text-base font-bold ${activeTeam.text}`}>{activeTeam.insights}</div>
                  <div className="text-[10px] text-gray-500">Insights</div>
                </div>
                <div>
                  <div className={`text-base font-bold ${activeTeam.text}`}>{activeTeam.members}</div>
                  <div className="text-[10px] text-gray-500">Members</div>
                </div>
              </div>
            </div>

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

            {/* Pods */}
            <div className="px-3 mt-2 border-t border-gray-100 pt-3">
              <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2 px-1">Pods</div>
              {activeTeam.pods.map(pod => (
                <button
                  key={pod.id}
                  className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors mb-0.5"
                >
                  <span className={`w-2 h-2 rounded-full ${activeTeam.dot}`} />
                  {pod.name}
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{activeTeam.name}</h1>
                <p className="text-sm text-gray-500 mt-0.5">Workspace Dashboard · {activeTeam.pods.length} pods active</p>
              </div>
              <button className={`flex items-center gap-2 px-4 py-2 ${activeTeam.bg} text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity`}>
                <Plus size={15} />
                New Project
              </button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Active Projects', value: teamProjects.filter(p => p.status === 'active').length, icon: FolderOpen, sub: 'in progress' },
                { label: 'Total Insights', value: activeTeam.insights, icon: Lightbulb, sub: 'captured' },
                { label: 'Research Sessions', value: teamProjects.reduce((a, p) => a + p.sessions, 0), icon: Users, sub: 'conducted' },
                { label: 'Published Insights', value: teamInsights.filter(i => i.published).length, icon: Globe, sub: 'to Discover' },
              ].map(({ label, value, icon: Icon, sub }) => (
                <div key={label} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500">{label}</span>
                    <div className={`w-7 h-7 ${activeTeam.lightBg} rounded-lg flex items-center justify-center`}>
                      <Icon size={14} className={activeTeam.text} />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{value}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-5">
              {/* Projects */}
              <div className="col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                  <span className="font-semibold text-gray-900">Recent Projects</span>
                  <button className={`text-xs ${activeTeam.text} font-medium hover:underline`}>View all</button>
                </div>
                <div className="divide-y divide-gray-50">
                  {teamProjects.slice(0, 4).map(project => (
                    <div key={project.id} className="px-5 py-3.5 hover:bg-gray-50 transition-colors cursor-pointer">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <StatusDot status={project.status as 'active' | 'completed'} />
                          <span className="text-sm font-medium text-gray-800 truncate">{project.name}</span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <Badge label={project.podName} color={`${activeTeam.lightBg} ${activeTeam.text}`} size="xs" />
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mt-1.5 ml-4">
                        <span className="text-xs text-gray-400 flex items-center gap-1"><Lightbulb size={11} />{project.insights} insights</span>
                        <span className="text-xs text-gray-400 flex items-center gap-1"><Users size={11} />{project.sessions} sessions</span>
                        <span className="text-xs text-gray-400 flex items-center gap-1"><Clock size={11} />{project.updated}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pods */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-100">
                  <span className="font-semibold text-gray-900">Pods</span>
                </div>
                <div className="p-4 space-y-3">
                  {activeTeam.pods.map(pod => (
                    <div key={pod.id} className={`p-3 rounded-lg ${activeTeam.lightBg} border ${activeTeam.border}`}>
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-sm font-semibold ${activeTeam.text}`}>{pod.name}</span>
                        <ArrowRight size={13} className={activeTeam.text} />
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span>{pod.members} members</span>
                        <span>{pod.projects} projects</span>
                        <span>{pod.insights} insights</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Insights */}
            <div className="mt-5 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900">Recent Insights</span>
                  <Badge label={`${activeTeam.name} only`} color={`${activeTeam.lightBg} ${activeTeam.text}`} />
                </div>
                <button className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800">
                  <Globe size={12} />
                  View all HP insights
                </button>
              </div>
              <div className="divide-y divide-gray-50">
                {teamInsights.slice(0, 3).map(insight => (
                  <div key={insight.id} className="px-5 py-4 flex items-start gap-3 hover:bg-gray-50 transition-colors cursor-pointer">
                    <SentimentBar sentiment={insight.sentiment} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-700 leading-relaxed">{insight.quote}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge label={insight.podName} color={`${activeTeam.lightBg} ${activeTeam.text}`} size="xs" />
                        <span className="text-xs text-gray-400">{insight.source}</span>
                      </div>
                    </div>
                    {insight.published && (
                      <Badge label="Published" color="bg-emerald-50 text-emerald-600" size="xs" />
                    )}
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
