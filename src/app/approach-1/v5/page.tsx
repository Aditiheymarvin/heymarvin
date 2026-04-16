'use client'

import { useState } from 'react'
import {
  LayoutDashboard, FolderOpen, Lightbulb, Search, Users,
  Settings, Plus, Globe, ChevronDown, Sparkles, ArrowRight,
  Filter, Clock, X
} from 'lucide-react'
import { AnnotationBanner, Avatar, Badge, StatusDot, SentimentBar, MarvinLogo, NotifBell } from '@/components/shared'
import { teams, projects, insights, getTeamProjects, getTeamInsights } from '@/lib/data'

type Scope = 'workspace' | 'org'

export default function A1V5() {
  const [activeTeam] = useState(teams[0])
  const [scope, setScope] = useState<Scope>('workspace')
  const [activeNav, setActiveNav] = useState('Dashboard')
  const [searchQuery, setSearchQuery] = useState('')
  const [askQuery, setAskQuery] = useState('')
  const [askAnswer, setAskAnswer] = useState<string | null>(null)

  const scopedProjects = scope === 'workspace' ? getTeamProjects(activeTeam.id) : projects
  const scopedInsights = scope === 'workspace' ? getTeamInsights(activeTeam.id) : insights

  const filteredInsights = searchQuery
    ? scopedInsights.filter(i => i.quote.toLowerCase().includes(searchQuery.toLowerCase()))
    : scopedInsights

  function handleAsk() {
    if (!askQuery.trim()) return
    const answers: Record<string, string> = {
      default: `Based on ${scope === 'workspace' ? activeTeam.name : 'all HP'} research, here are the key findings related to your question. ${scope === 'workspace' ? `Searching ${activeTeam.insights} insights across ${activeTeam.pods.length} pods.` : `Searching 579 insights across all 3 HP workspaces.`}`,
    }
    setAskAnswer(answers.default)
  }

  const scopeLabel = scope === 'workspace' ? activeTeam.name : 'All HP'
  const scopeInsightCount = scope === 'workspace' ? activeTeam.insights : 579
  const scopeProjectCount = scope === 'workspace' ? activeTeam.projects : projects.length

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AnnotationBanner
        approach={1}
        variationNum={5}
        variationName="Contextual Workspace + Scope Toggle"
        pattern="Single workspace view by default. A prominent scope toggle in the header switches between 'HP Monitor' (workspace-scoped) and 'All HP' (org-wide). Search, Discover Research, and Ask AI all respect the active scope."
        justification="Best of both worlds: users stay focused in their workspace by default (HP Monitor, 234 insights), but can expand to all HP data (579 insights) with a single click. The scope toggle makes the boundary explicit and reversible. No workspace confusion — you're always clearly in one mode or the other."
        bestFor="Researchers who primarily work in one team but occasionally need cross-team insights (e.g., HP Monitor researcher wanting to see how HP Mouse handled similar ergonomics questions)."
        tradeoffs="Users must remember to switch scope before searching — they might search only their workspace when they intended org-wide. The toggle needs to be highly visible and clearly labeled to avoid confusion."
      />

      <div className="flex flex-1" style={{ height: 'calc(100vh - 58px)' }}>
        {/* Sidebar */}
        <div className="w-52 bg-white border-r border-gray-200 flex flex-col py-3 shrink-0">
          <div className="px-3 mb-3">
            <div className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border ${activeTeam.border} ${activeTeam.lightBg}`}>
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
                style={{ backgroundColor: activeTeam.hex }}
              >
                {activeTeam.abbr}
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-900">{activeTeam.name}</div>
                <div className="text-[10px] text-gray-400">Active workspace</div>
              </div>
            </div>
          </div>

          <nav className="px-2 flex-1">
            {['Dashboard', 'Projects', 'Insights', 'Discover Research', 'Members', 'Settings'].map(item => (
              <button
                key={item}
                onClick={() => setActiveNav(item)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors mb-0.5 text-left ${
                  activeNav === item ? `${activeTeam.lightBg} ${activeTeam.text}` : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="px-3 border-t border-gray-100 pt-3 mt-2">
            <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-1 mb-2">Pods</div>
            {activeTeam.pods.map(pod => (
              <button key={pod.id} className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors mb-0.5 text-left">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: activeTeam.hex }} />
                {pod.name}
              </button>
            ))}
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top bar with scope toggle */}
          <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-4 shrink-0 shadow-sm">
            <MarvinLogo size="sm" />
            <div className="text-sm font-semibold text-gray-700">{activeNav}</div>

            {/* Scope Toggle — the hero element of this variation */}
            <div className="mx-3 flex items-center bg-gray-100 rounded-xl p-1 gap-1">
              <button
                onClick={() => setScope('workspace')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                  scope === 'workspace'
                    ? 'bg-white shadow-sm text-gray-900'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${activeTeam.dot}`} />
                {activeTeam.name}
              </button>
              <button
                onClick={() => setScope('org')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                  scope === 'org'
                    ? 'bg-white shadow-sm text-gray-900'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Globe size={13} />
                All HP
              </button>
            </div>

            {/* Scope indicator */}
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
              scope === 'workspace' ? `${activeTeam.lightBg} ${activeTeam.text}` : 'bg-gray-100 text-gray-600'
            }`}>
              {scope === 'workspace' ? `${activeTeam.insights} insights` : '579 insights'}
            </span>

            {/* Search */}
            <div className="ml-auto relative">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={`Search ${scopeLabel}...`}
                className="pl-8 pr-3 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
              />
            </div>
            <NotifBell />
            <Avatar initials="PQ" color="bg-indigo-500" size="sm" />
          </div>

          {/* Scope transition banner */}
          {scope === 'org' && (
            <div className="bg-gradient-to-r from-gray-900 to-indigo-900 border-b border-gray-700 px-6 py-2.5 flex items-center gap-3">
              <Globe size={14} className="text-indigo-400" />
              <span className="text-sm text-white font-medium">Org-wide view active</span>
              <span className="text-xs text-gray-400">Showing data from HP Monitor, HP Mouse, and HP Inkjet · 579 total insights</span>
              <button
                onClick={() => setScope('workspace')}
                className="ml-auto text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
              >
                Back to {activeTeam.name} <X size={12} />
              </button>
            </div>
          )}

          <div className="flex-1 overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {scope === 'workspace' ? `${activeTeam.name} Dashboard` : 'HP Enterprise — All Workspaces'}
                </h1>
                <p className="text-sm text-gray-500 mt-0.5">
                  {scope === 'workspace'
                    ? `Scoped to ${activeTeam.name} · ${activeTeam.pods.length} pods`
                    : `Aggregated view across all 3 HP workspaces · 8 pods total`}
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Projects', value: scopeProjectCount },
                { label: 'Insights', value: scopeInsightCount },
                { label: 'Members', value: scope === 'workspace' ? activeTeam.members : 28 },
                { label: 'Pods', value: scope === 'workspace' ? activeTeam.pods.length : 8 },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className={`rounded-xl p-4 border ${
                    scope === 'workspace'
                      ? `${activeTeam.lightBg} ${activeTeam.border}`
                      : 'bg-gray-100 border-gray-200'
                  }`}
                >
                  <div className={`text-2xl font-bold ${scope === 'workspace' ? activeTeam.text : 'text-gray-900'}`}>
                    {value}
                  </div>
                  <div className="text-sm text-gray-600 mt-0.5">{label}</div>
                  {scope === 'org' && (
                    <div className="text-[10px] text-gray-400 mt-0.5">All HP</div>
                  )}
                </div>
              ))}
            </div>

            {/* Ask AI */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={16} className={scope === 'workspace' ? activeTeam.text : 'text-gray-600'} />
                <span className="font-semibold text-gray-900 text-sm">Ask AI</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  scope === 'workspace'
                    ? `${activeTeam.lightBg} ${activeTeam.text}`
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  Searching: {scopeLabel}
                </span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={askQuery}
                  onChange={e => setAskQuery(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAsk()}
                  placeholder={`Ask anything about ${scopeLabel} research...`}
                  className="flex-1 px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
                />
                <button
                  onClick={handleAsk}
                  className={`px-4 py-2.5 text-white text-sm font-medium rounded-xl hover:opacity-90 transition-opacity ${
                    scope === 'workspace' ? activeTeam.bg : 'bg-gray-800'
                  }`}
                >
                  Ask
                </button>
              </div>
              {askAnswer && (
                <div className="mt-3 p-3 bg-gray-50 rounded-xl text-sm text-gray-700 leading-relaxed border border-gray-200">
                  {askAnswer}
                </div>
              )}
            </div>

            {/* Projects */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-5">
              <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
                <span className="font-semibold text-gray-900 text-sm">
                  {scope === 'workspace' ? 'Projects' : 'All Projects'}
                  <span className="ml-2 text-xs text-gray-400 font-normal">({scopedProjects.length})</span>
                </span>
              </div>
              <div className="divide-y divide-gray-50">
                {scopedProjects.slice(0, 5).map(p => {
                  const team = teams.find(t => t.id === p.team)!
                  return (
                    <div key={p.id} className="px-5 py-3 hover:bg-gray-50 cursor-pointer flex items-center justify-between">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <StatusDot status={p.status as 'active' | 'completed'} />
                        <span className="text-sm text-gray-800 truncate">{p.name}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {scope === 'org' && (
                          <Badge label={team.name} color={`${team.lightBg} ${team.text}`} size="xs" />
                        )}
                        <Badge label={p.podName} color={`${team.lightBg} ${team.text}`} size="xs" />
                        <span className="text-xs text-gray-400">{p.updated}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Insights */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
                <span className="font-semibold text-gray-900 text-sm">
                  Insights
                  {searchQuery && <span className="ml-2 text-xs text-gray-400 font-normal">"{searchQuery}"</span>}
                  <span className="ml-2 text-xs text-gray-400 font-normal">({filteredInsights.length})</span>
                </span>
              </div>
              <div className="divide-y divide-gray-50">
                {filteredInsights.map(i => {
                  const team = teams.find(t => t.id === i.team)!
                  return (
                    <div key={i.id} className="px-5 py-4 flex items-start gap-3 hover:bg-gray-50 cursor-pointer">
                      <SentimentBar sentiment={i.sentiment} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-700 leading-relaxed">{i.quote}</p>
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                          {scope === 'org' && (
                            <Badge label={team.name} color={`${team.lightBg} ${team.text}`} size="xs" />
                          )}
                          <Badge label={i.podName} color={`${team.lightBg} ${team.text}`} size="xs" />
                          <span className="text-xs text-gray-400">{i.source}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
