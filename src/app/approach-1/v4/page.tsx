'use client'

import { useState } from 'react'
import {
  LayoutDashboard, FolderOpen, Lightbulb, Search, Users,
  Settings, Plus, X, ChevronDown, Clock, BarChart2, Bell, ArrowRight
} from 'lucide-react'
import { AnnotationBanner, Avatar, Badge, StatusDot, SentimentBar, MarvinLogo, NotifBell } from '@/components/shared'
import { teams, getTeamProjects, getTeamInsights } from '@/lib/data'

export default function A1V4() {
  const [openTabs, setOpenTabs] = useState(['hp-monitor', 'hp-mouse'])
  const [activeTab, setActiveTab] = useState('hp-monitor')
  const [activeNav, setActiveNav] = useState('Dashboard')

  const activeTeam = teams.find(t => t.id === activeTab)!
  const teamProjects = getTeamProjects(activeTab)
  const teamInsights = getTeamInsights(activeTab)

  const openTeams = teams.filter(t => openTabs.includes(t.id))
  const closedTeams = teams.filter(t => !openTabs.includes(t.id))

  function closeTab(teamId: string) {
    const next = openTabs.filter(id => id !== teamId)
    setOpenTabs(next)
    if (activeTab === teamId && next.length > 0) setActiveTab(next[next.length - 1])
  }

  function addTab(teamId: string) {
    if (!openTabs.includes(teamId)) {
      setOpenTabs([...openTabs, teamId])
    }
    setActiveTab(teamId)
  }

  const [addMenuOpen, setAddMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AnnotationBanner
        approach={1}
        variationNum={4}
        variationName="Tabbed Workspace Interface"
        pattern="Workspaces open as persistent tabs at the top — like browser tabs or VS Code editor groups. Multiple workspaces can be live simultaneously. Clicking a tab switches context; × closes it. A + button opens more workspaces."
        justification="Power users who cross-reference research across HP Monitor and HP Mouse (e.g., looking for how monitor and mouse ergonomics research overlaps) can keep both workspaces open without context loss. Reduces the switching cost dramatically for comparative research workflows."
        bestFor="Senior researchers, global admins, and cross-functional stakeholders who regularly pull insights from 2+ workspaces in a single session."
        tradeoffs="Horizontal tab bar can get crowded with 3+ workspaces. Each tab needs to clearly indicate which workspace is active. Risk of users forgetting which tab they're in — color coding is critical."
      />

      <div className="flex flex-col flex-1" style={{ height: 'calc(100vh - 58px)' }}>
        {/* App bar */}
        <div className="bg-white border-b border-gray-200 flex items-center px-3 h-12 gap-2 shrink-0">
          <MarvinLogo size="sm" />
          <span className="text-xs font-semibold text-gray-500 ml-1 mr-2">HP</span>

          {/* Tabs */}
          <div className="flex items-end gap-0.5 h-full pt-2">
            {openTeams.map(team => (
              <div
                key={team.id}
                className={`relative flex items-center gap-2 px-4 py-1.5 rounded-t-lg cursor-pointer text-sm font-medium transition-all border-t border-l border-r h-full ${
                  activeTab === team.id
                    ? 'bg-white border-gray-200 text-gray-900 -mb-px z-10'
                    : 'bg-gray-100 border-gray-200/0 text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab(team.id)}
              >
                {activeTab === team.id && (
                  <span
                    className="absolute top-0 left-0 right-0 h-0.5 rounded-t-lg"
                    style={{ backgroundColor: team.hex }}
                  />
                )}
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: team.hex, opacity: activeTab === team.id ? 1 : 0.5 }}
                />
                {team.name}
                <button
                  onClick={e => { e.stopPropagation(); closeTab(team.id) }}
                  className="w-4 h-4 rounded hover:bg-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors ml-1"
                >
                  <X size={11} />
                </button>
              </div>
            ))}

            {/* Add tab */}
            <div className="relative">
              <button
                onClick={() => setAddMenuOpen(!addMenuOpen)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
              >
                <Plus size={15} />
              </button>

              {addMenuOpen && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-1.5 z-50">
                  {closedTeams.length === 0 ? (
                    <div className="px-3 py-2 text-xs text-gray-400">All workspaces are open</div>
                  ) : (
                    <>
                      <div className="px-3 py-1.5 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Open Workspace</div>
                      {closedTeams.map(team => (
                        <button
                          key={team.id}
                          onClick={() => { addTab(team.id); setAddMenuOpen(false) }}
                          className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-left"
                        >
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: team.hex }} />
                          <span className="text-sm text-gray-800">{team.name}</span>
                        </button>
                      ))}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <div className="relative">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                placeholder={`Search ${activeTeam.name}...`}
                className="pl-8 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg w-44 focus:outline-none"
              />
            </div>
            <NotifBell />
            <Avatar initials="PQ" color="bg-indigo-500" size="sm" />
          </div>
        </div>

        {/* Content area */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar (scoped to active tab's workspace) */}
          <div className="w-52 bg-white border-r border-gray-200 flex flex-col py-3 shrink-0">
            {/* Workspace identity */}
            <div className="px-3 mb-3">
              <div
                className="rounded-xl p-3 border"
                style={{
                  backgroundColor: activeTeam.hex + '10',
                  borderColor: activeTeam.hex + '40',
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-6 h-6 rounded-md flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                    style={{ backgroundColor: activeTeam.hex }}
                  >
                    {activeTeam.abbr}
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{activeTeam.name}</span>
                </div>
                <div className="flex gap-3 text-xs">
                  <span className="text-gray-500">{activeTeam.projects} projects</span>
                  <span className="text-gray-500">{activeTeam.members} members</span>
                </div>
              </div>
            </div>

            <nav className="px-2 flex-1">
              {['Dashboard', 'Projects', 'Insights', 'Discover Research', 'Members', 'Settings'].map(item => (
                <button
                  key={item}
                  onClick={() => setActiveNav(item)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors mb-0.5 text-left ${
                    activeNav === item
                      ? 'text-white'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                  style={activeNav === item ? { backgroundColor: activeTeam.hex } : undefined}
                >
                  {item}
                </button>
              ))}
            </nav>

            <div className="px-3 border-t border-gray-100 pt-3 mt-2">
              <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-1 mb-2">Pods</div>
              {activeTeam.pods.map(pod => (
                <button key={pod.id} className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors mb-0.5 text-left">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: activeTeam.hex }} />
                  {pod.name}
                </button>
              ))}
            </div>
          </div>

          {/* Main content */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{activeNav} — {activeTeam.name}</h1>
                <p className="text-sm text-gray-500 mt-0.5">
                  Viewing workspace tab for <span className="font-medium" style={{ color: activeTeam.hex }}>{activeTeam.name}</span>
                  {openTabs.length > 1 && (
                    <span className="ml-2 text-gray-400">· {openTabs.length} workspaces open</span>
                  )}
                </p>
              </div>
              <button
                className="flex items-center gap-2 px-4 py-2 text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
                style={{ backgroundColor: activeTeam.hex }}
              >
                <Plus size={15} />
                New Project
              </button>
            </div>

            {/* Tab context indicator */}
            <div
              className="flex items-center gap-3 p-3 rounded-xl mb-6 border text-sm"
              style={{
                backgroundColor: activeTeam.hex + '08',
                borderColor: activeTeam.hex + '30',
              }}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: activeTeam.hex }} />
              <span className="font-medium text-gray-700">Active workspace tab:</span>
              <span style={{ color: activeTeam.hex }} className="font-semibold">{activeTeam.name}</span>
              {openTabs.length > 1 && (
                <>
                  <span className="text-gray-400 mx-1">·</span>
                  <span className="text-gray-500">Also open: </span>
                  {openTabs
                    .filter(id => id !== activeTeam.id)
                    .map(id => {
                      const t = teams.find(t => t.id === id)!
                      return (
                        <button
                          key={id}
                          onClick={() => setActiveTab(id)}
                          className="font-semibold text-sm hover:underline"
                          style={{ color: t.hex }}
                        >
                          {t.name}
                        </button>
                      )
                    })}
                </>
              )}
            </div>

            <div className="grid grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Projects', value: activeTeam.projects },
                { label: 'Insights', value: activeTeam.insights },
                { label: 'Members', value: activeTeam.members },
                { label: 'Pods', value: activeTeam.pods.length },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="rounded-xl p-4 border"
                  style={{ backgroundColor: activeTeam.hex + '10', borderColor: activeTeam.hex + '30' }}
                >
                  <div className="text-2xl font-bold" style={{ color: activeTeam.hex }}>{value}</div>
                  <div className="text-sm text-gray-600 mt-0.5">{label}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100 font-semibold text-gray-900 text-sm">Projects</div>
                <div className="divide-y divide-gray-50">
                  {teamProjects.slice(0, 4).map(p => (
                    <div key={p.id} className="px-5 py-3 hover:bg-gray-50 cursor-pointer flex items-center justify-between">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <StatusDot status={p.status as 'active' | 'completed'} />
                        <span className="text-sm text-gray-800 truncate">{p.name}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs text-gray-400">{p.updated}</span>
                        <Badge label={p.podName} color={`${activeTeam.lightBg} ${activeTeam.text}`} size="xs" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100 font-semibold text-gray-900 text-sm">Insights</div>
                <div className="divide-y divide-gray-50">
                  {teamInsights.map(i => (
                    <div key={i.id} className="px-4 py-3 flex items-start gap-2.5 hover:bg-gray-50 cursor-pointer">
                      <SentimentBar sentiment={i.sentiment} />
                      <p className="text-xs text-gray-700 leading-relaxed line-clamp-3">{i.quote}</p>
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
