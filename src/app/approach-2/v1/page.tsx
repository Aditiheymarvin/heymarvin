'use client'

import { useState } from 'react'
import {
  LayoutDashboard, FolderOpen, Lightbulb, Search, Users,
  Settings, Plus, X, ChevronDown, ChevronRight, Sparkles,
  Globe, Filter, Clock, ArrowRight, Eye
} from 'lucide-react'
import { AnnotationBanner, Avatar, Badge, StatusDot, SentimentBar, MarvinLogo, NotifBell, SearchInput } from '@/components/shared'
import { teams, projects, insights, getTeamProjects, getTeamInsights } from '@/lib/data'

export default function A2V1() {
  const [activeTeam] = useState(teams[0])
  const [expandedPods, setExpandedPods] = useState<string[]>(['ux-research'])
  const [activePod, setActivePod] = useState('ux-research')
  const [discoverOpen, setDiscoverOpen] = useState(false)
  const [discoverSearch, setDiscoverSearch] = useState('')
  const [discoverTeamFilter, setDiscoverTeamFilter] = useState<string | null>(null)
  const [askQuery, setAskQuery] = useState('')

  function togglePod(podId: string) {
    setExpandedPods(prev =>
      prev.includes(podId) ? prev.filter(p => p !== podId) : [...prev, podId]
    )
  }

  const filteredInsights = insights.filter(i => {
    const matchesSearch = !discoverSearch || i.quote.toLowerCase().includes(discoverSearch.toLowerCase())
    const matchesTeam = !discoverTeamFilter || i.team === discoverTeamFilter
    return matchesSearch && matchesTeam
  })

  const activePodData = activeTeam.pods.find(p => p.id === activePod)
  const podProjects = projects.filter(p => p.team === activeTeam.id && p.pod === activePod)
  const podInsights = insights.filter(i => i.team === activeTeam.id && i.pod === activePod)

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AnnotationBanner
        approach={2}
        variationNum={1}
        variationName="Pod Sidebar + Global Discovery Overlay"
        pattern="Left nav is organized around pods (teams' sub-groups). A persistent 'Discover Research' button in the top nav triggers a full-screen modal overlay for cross-pod, org-wide search and Ask AI. Closing the overlay returns to pod context."
        justification="Clear mode separation: working mode (in a pod, focused) vs. discovery mode (exploring globally). The overlay model signals to users that they're entering a different context — deliberate discovery vs. working on specific research. HP Pedro described wanting global Discover Research — this makes it powerful without disrupting the pod-based workflow."
        bestFor="Researchers and contributors who primarily work within their pod but periodically need to reference cross-team insights. The overlay makes global discovery an intentional, focused act."
        tradeoffs="Discover Research feels slightly less accessible (requires opening overlay). The overlay approach may feel jarring on first use. Bookmark frequently-visited insights to reduce overlay trips."
      />

      {/* Discover Research Overlay */}
      {discoverOpen && (
        <div className="fixed inset-0 z-50 flex flex-col" style={{ top: '58px' }}>
          <div className="bg-white/95 backdrop-blur-sm flex-1 flex flex-col border-b border-gray-200 shadow-2xl">
            {/* Overlay Header */}
            <div className="bg-gradient-to-r from-gray-900 to-indigo-900 px-6 py-4 flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-500/30 rounded-xl flex items-center justify-center">
                  <Globe size={16} className="text-indigo-300" />
                </div>
                <div>
                  <div className="text-white font-bold">Discover Research</div>
                  <div className="text-indigo-300 text-xs">Searching across all HP research · 579 insights · 3 teams · 8 pods</div>
                </div>
              </div>

              <div className="flex-1 mx-6">
                <div className="relative">
                  <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={discoverSearch}
                    onChange={e => setDiscoverSearch(e.target.value)}
                    placeholder="Search all research across HP Monitor, HP Mouse, HP Inkjet..."
                    autoFocus
                    className="w-full pl-10 pr-4 py-3 bg-white text-gray-900 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 shadow-md"
                  />
                </div>
              </div>

              <button
                onClick={() => setDiscoverOpen(false)}
                className="w-9 h-9 rounded-xl hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Ask AI */}
            <div className="bg-gray-50 border-b border-gray-200 px-6 py-3 flex items-center gap-3">
              <Sparkles size={14} className="text-indigo-500 shrink-0" />
              <input
                type="text"
                value={askQuery}
                onChange={e => setAskQuery(e.target.value)}
                placeholder="Ask AI anything about HP research... (e.g. 'What are the top pain points across all teams?')"
                className="flex-1 text-sm bg-transparent text-gray-700 focus:outline-none placeholder-gray-400"
              />
              <button className="px-4 py-1.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                Ask
              </button>
            </div>

            {/* Team filter */}
            <div className="border-b border-gray-200 px-6 py-2.5 flex items-center gap-2">
              <span className="text-xs text-gray-500 mr-1">Filter by team:</span>
              <button
                onClick={() => setDiscoverTeamFilter(null)}
                className={`text-xs px-3 py-1 rounded-full font-medium transition-colors ${!discoverTeamFilter ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                All HP
              </button>
              {teams.map(team => (
                <button
                  key={team.id}
                  onClick={() => setDiscoverTeamFilter(discoverTeamFilter === team.id ? null : team.id)}
                  className={`text-xs px-3 py-1 rounded-full font-medium transition-colors ${
                    discoverTeamFilter === team.id ? `text-white` : `${team.lightBg} ${team.text} hover:opacity-80`
                  }`}
                  style={discoverTeamFilter === team.id ? { backgroundColor: team.hex } : undefined}
                >
                  {team.name}
                </button>
              ))}
              <span className="ml-auto text-xs text-gray-400">{filteredInsights.length} results</span>
            </div>

            {/* Results */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <div className="max-w-4xl">
                {discoverSearch && (
                  <div className="text-sm text-gray-500 mb-4">
                    Showing results for <span className="font-semibold text-gray-900">"{discoverSearch}"</span>
                  </div>
                )}
                <div className="space-y-3">
                  {filteredInsights.map(insight => {
                    const team = teams.find(t => t.id === insight.team)!
                    return (
                      <div key={insight.id} className="bg-white rounded-xl border border-gray-200 p-4 hover:border-gray-300 transition-colors cursor-pointer shadow-sm">
                        <div className="flex items-start gap-3">
                          <SentimentBar sentiment={insight.sentiment} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-800 leading-relaxed">{insight.quote}</p>
                            <div className="flex items-center gap-2 mt-2 flex-wrap">
                              <Badge label={team.name} color={`${team.lightBg} ${team.text}`} size="xs" />
                              <Badge label={insight.podName} color={`${team.lightBg} ${team.text}`} size="xs" />
                              <span className="text-xs text-gray-400">from: {insight.source}</span>
                              <span className="text-xs text-gray-400">{insight.date}</span>
                            </div>
                          </div>
                          {insight.published && (
                            <Badge label="Published" color="bg-emerald-50 text-emerald-600" size="xs" />
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-1 overflow-hidden" style={{ height: 'calc(100vh - 58px)' }}>
        {/* Top app bar */}
        <div className="absolute top-[58px] left-0 right-0 h-13 bg-white border-b border-gray-200 flex items-center px-4 gap-3 z-10 shadow-sm h-12">
          <MarvinLogo size="sm" />
          <span className="text-sm font-semibold text-gray-700">{activeTeam.name}</span>

          <div className="ml-auto flex items-center gap-2">
            {/* Discover Research CTA — primary action */}
            <button
              onClick={() => setDiscoverOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-semibold rounded-lg hover:from-indigo-700 hover:to-violet-700 transition-all shadow-sm"
            >
              <Globe size={14} />
              Discover Research
              <span className="text-indigo-300 text-xs">579 insights</span>
            </button>
            <NotifBell />
            <Avatar initials="PQ" color="bg-indigo-500" size="sm" />
          </div>
        </div>

        {/* Layout */}
        <div className="flex w-full mt-12">
          {/* Left sidebar: Pod navigation */}
          <div className="w-56 bg-white border-r border-gray-200 flex flex-col py-3 shrink-0">
            {/* Team */}
            <div className="px-3 mb-2">
              <div className={`flex items-center gap-2.5 px-3 py-2 ${activeTeam.lightBg} rounded-xl border ${activeTeam.border}`}>
                <span className="w-6 h-6 rounded-lg flex items-center justify-center text-white text-[10px] font-bold shrink-0" style={{ backgroundColor: activeTeam.hex }}>{activeTeam.abbr}</span>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{activeTeam.name}</div>
                  <div className="text-[10px] text-gray-400">{activeTeam.members} members</div>
                </div>
              </div>
            </div>

            <nav className="px-2 mb-2">
              {[
                { label: 'Dashboard', icon: LayoutDashboard },
                { label: 'All Projects', icon: FolderOpen },
                { label: 'All Insights', icon: Lightbulb },
                { label: 'Members', icon: Users },
              ].map(({ label, icon: Icon }) => (
                <button key={label} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors mb-0.5 text-left">
                  <Icon size={15} className="shrink-0" />
                  {label}
                </button>
              ))}
            </nav>

            <div className="border-t border-gray-100 pt-2 px-2">
              <div className="px-3 py-1.5 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Pods</span>
                <button className={`w-5 h-5 rounded ${activeTeam.bg} flex items-center justify-center text-white hover:opacity-80`}>
                  <Plus size={11} />
                </button>
              </div>

              {activeTeam.pods.map(pod => (
                <div key={pod.id}>
                  <button
                    onClick={() => { togglePod(pod.id); setActivePod(pod.id) }}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors mb-0.5 text-left ${
                      activePod === pod.id
                        ? `${activeTeam.lightBg} ${activeTeam.text} font-semibold`
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: activeTeam.hex }} />
                    <span className="flex-1 truncate">{pod.name}</span>
                    <ChevronRight
                      size={12}
                      className={`transition-transform shrink-0 ${expandedPods.includes(pod.id) ? 'rotate-90' : ''}`}
                    />
                  </button>
                  {expandedPods.includes(pod.id) && (
                    <div className="ml-5 space-y-0.5 mb-1">
                      {['Projects', 'Insights', 'Sessions'].map(sub => (
                        <button key={sub} className="w-full text-left px-3 py-1 text-xs text-gray-500 hover:text-gray-800 rounded hover:bg-gray-50 transition-colors">
                          {sub}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="px-3 mt-auto pt-3 border-t border-gray-100">
              <button className="w-full text-left px-3 py-2 text-sm text-gray-500 hover:text-gray-800 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                <Settings size={14} />Settings
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${activeTeam.lightBg} ${activeTeam.text}`}>{activeTeam.name}</span>
                  <ChevronRight size={12} className="text-gray-400" />
                  <span className={`text-xs font-semibold ${activeTeam.text}`}>{activePodData?.name} Pod</span>
                </div>
                <h1 className="text-xl font-bold text-gray-900">{activePodData?.name} Pod</h1>
                <p className="text-sm text-gray-500 mt-0.5">{activePodData?.members} members · {activePodData?.projects} projects · {activePodData?.insights} insights</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setDiscoverOpen(true)}
                  className="flex items-center gap-1.5 text-sm text-indigo-600 border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 rounded-lg px-3 py-2 font-medium transition-colors"
                >
                  <Globe size={14} />
                  Discover All HP
                </button>
                <button className={`flex items-center gap-2 px-4 py-2 ${activeTeam.bg} text-white text-sm font-medium rounded-lg hover:opacity-90`}>
                  <Plus size={15} />New Project
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-5">
              {[
                { label: 'Projects', value: activePodData?.projects ?? 0 },
                { label: 'Insights', value: activePodData?.insights ?? 0 },
                { label: 'Members', value: activePodData?.members ?? 0 },
              ].map(({ label, value }) => (
                <div key={label} className={`${activeTeam.lightBg} rounded-xl p-4 border ${activeTeam.border}`}>
                  <div className={`text-2xl font-bold ${activeTeam.text}`}>{value}</div>
                  <div className="text-sm text-gray-600 mt-0.5">{label}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100 font-semibold text-gray-900 text-sm">Pod Projects</div>
                {podProjects.length > 0 ? (
                  <div className="divide-y divide-gray-50">
                    {podProjects.map(p => (
                      <div key={p.id} className="px-5 py-3 hover:bg-gray-50 cursor-pointer flex items-center justify-between">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <StatusDot status={p.status as 'active' | 'completed'} />
                          <span className="text-sm text-gray-800 truncate">{p.name}</span>
                        </div>
                        <span className="text-xs text-gray-400 shrink-0">{p.insights} insights</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="px-5 py-8 text-center text-sm text-gray-400">No projects in this pod yet</div>
                )}
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
                  <span className="font-semibold text-gray-900 text-sm">Pod Insights</span>
                  <button className="text-xs text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
                    <Globe size={11} />
                    Publish to Discovery
                  </button>
                </div>
                <div className="divide-y divide-gray-50">
                  {podInsights.map(i => (
                    <div key={i.id} className="px-4 py-3 flex items-start gap-2.5 hover:bg-gray-50 cursor-pointer">
                      <SentimentBar sentiment={i.sentiment} />
                      <div className="flex-1">
                        <p className="text-xs text-gray-700 leading-relaxed line-clamp-3">{i.quote}</p>
                        {i.published && (
                          <Badge label="Published globally" color="bg-emerald-50 text-emerald-600" size="xs" className="mt-1.5" />
                        )}
                      </div>
                    </div>
                  ))}
                  {podInsights.length === 0 && (
                    <div className="px-4 py-8 text-center text-sm text-gray-400">No insights in this pod yet</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
