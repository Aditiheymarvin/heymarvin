'use client'

import { useState } from 'react'
import {
  Home, FolderOpen, Lightbulb, Search, Users, Settings, Plus,
  ChevronDown, ChevronRight, Globe, Sparkles, ArrowRight,
  BarChart2, TrendingUp, Clock
} from 'lucide-react'
import { AnnotationBanner, Avatar, Badge, StatusDot, SentimentBar, MarvinLogo, NotifBell } from '@/components/shared'
import { teams, projects, insights } from '@/lib/data'

type NavItem = 'discovery-hub' | string

const researchAreas = ['Gaming & Immersion', 'Home Office', 'Enterprise B2B', 'Ergonomics', 'Onboarding UX', 'Subscription Services', 'Color & Display', 'Print Quality']

export default function A2V2() {
  const [activeNav, setActiveNav] = useState<NavItem>('discovery-hub')
  const [expandedTeams, setExpandedTeams] = useState<string[]>(['hp-monitor'])
  const [searchQuery, setSearchQuery] = useState('')
  const [publishedInsights, setPublishedInsights] = useState<number[]>([2, 3, 5, 6])

  function toggleTeam(teamId: string) {
    setExpandedTeams(prev =>
      prev.includes(teamId) ? prev.filter(id => id !== teamId) : [...prev, teamId]
    )
  }

  function togglePublish(id: number) {
    setPublishedInsights(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  const hubInsights = insights.filter(i => publishedInsights.includes(i.id))
  const filteredHubInsights = searchQuery
    ? hubInsights.filter(i => i.quote.toLowerCase().includes(searchQuery.toLowerCase()))
    : hubInsights

  // Determine what to show in main panel
  const isHub = activeNav === 'discovery-hub'
  const activePodTeam = isHub ? null : teams.find(t => t.pods.some(p => p.id === activeNav)) ?? teams.find(t => t.id === activeNav) ?? null
  const activePod = isHub ? null : activePodTeam?.pods.find(p => p.id === activeNav)

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AnnotationBanner
        approach={2}
        variationNum={2}
        variationName="Hub-and-Spoke: Discovery Hub as Home"
        pattern="The Discovery Hub is always the home screen and top of the navigation tree. All teams and pods are branches below it. Insights from pods can be 'published' to the hub. The hub is the org-wide knowledge commons — always accessible."
        justification="Centers the organization's mental model around knowledge sharing. When a researcher returns to 'home', they land in the global knowledge base — not their pod silo. Pedro's HP team wanted a single unified knowledge hub. This makes the hub primary, not secondary. Individual pods are where work is done; the hub is where insights live."
        bestFor="Organizations where cross-team knowledge sharing is the primary value. Global stakeholders and executives who start their day checking what new research has been published across all teams."
        tradeoffs="Researchers may feel disconnected from their pod's work when the hub is always 'home'. The publish-to-hub workflow adds friction for pods that want to keep research private. The hub can feel overwhelming if too much is published."
      />

      <div className="flex flex-1 overflow-hidden" style={{ height: 'calc(100vh - 58px)' }}>
        {/* App bar */}
        <div className="absolute top-[58px] left-0 right-0 h-12 bg-white border-b border-gray-200 flex items-center px-4 gap-3 z-10">
          <MarvinLogo size="sm" />
          <span className="text-sm font-semibold text-gray-900">HP Enterprise</span>
          <div className="ml-auto flex items-center gap-2">
            <NotifBell />
            <Avatar initials="PQ" color="bg-indigo-500" size="sm" />
          </div>
        </div>

        <div className="flex w-full mt-12">
          {/* Left nav */}
          <div className="w-60 bg-white border-r border-gray-200 flex flex-col py-3 shrink-0">
            {/* Discovery Hub — primary item */}
            <div className="px-2 mb-2">
              <button
                onClick={() => setActiveNav('discovery-hub')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeNav === 'discovery-hub'
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm'
                    : 'text-gray-700 hover:bg-gray-50 bg-gray-50'
                }`}
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${activeNav === 'discovery-hub' ? 'bg-white/20' : 'bg-indigo-100'}`}>
                  <Globe size={14} className={activeNav === 'discovery-hub' ? 'text-white' : 'text-indigo-600'} />
                </div>
                <span>Discovery Hub</span>
                {activeNav !== 'discovery-hub' && (
                  <span className="ml-auto text-[10px] font-medium bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded-full">
                    {hubInsights.length}
                  </span>
                )}
              </button>
            </div>

            <div className="px-3 py-1.5">
              <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Teams & Pods</div>
            </div>

            {/* Teams tree */}
            <div className="px-2 flex-1 overflow-y-auto">
              {teams.map(team => (
                <div key={team.id}>
                  <button
                    onClick={() => { toggleTeam(team.id); setActiveNav(team.id) }}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors mb-0.5 text-left ${
                      activeNav === team.id ? `${team.lightBg} ${team.text}` : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: team.hex }} />
                    <span className="flex-1">{team.name}</span>
                    <ChevronDown
                      size={13}
                      className={`text-gray-400 transition-transform shrink-0 ${expandedTeams.includes(team.id) ? '' : '-rotate-90'}`}
                    />
                  </button>

                  {expandedTeams.includes(team.id) && (
                    <div className="ml-3 border-l-2 pl-3 mb-1" style={{ borderColor: team.hex + '40' }}>
                      {team.pods.map(pod => (
                        <button
                          key={pod.id}
                          onClick={() => setActiveNav(pod.id)}
                          className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-colors mb-0.5 text-left ${
                            activeNav === pod.id ? `${team.lightBg} ${team.text} font-semibold` : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: team.hex }} />
                          {pod.name}
                          <span className="ml-auto text-[10px] text-gray-400">{pod.insights}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="px-3 mt-2 border-t border-gray-100 pt-3">
              <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-800 text-left">
                <Settings size={14} />Settings
              </button>
            </div>
          </div>

          {/* Main content */}
          <div className="flex-1 overflow-y-auto p-6">
            {isHub ? (
              // Discovery Hub View
              <>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Globe size={18} className="text-indigo-600" />
                      <h1 className="text-2xl font-bold text-gray-900">Discovery Hub</h1>
                    </div>
                    <p className="text-sm text-gray-500">
                      Org-wide knowledge repository · {hubInsights.length} published insights · Search across all HP research
                    </p>
                  </div>
                </div>

                {/* Search & Ask AI */}
                <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 mb-6 text-white">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles size={16} />
                    <span className="font-semibold">Ask AI or Search All HP Research</span>
                    <Badge label={`${insights.length} total insights`} color="bg-white/20 text-white" />
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder="Ask anything about HP research across all teams... or search for keywords"
                      className="flex-1 px-4 py-3 bg-white/10 text-white placeholder-white/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-white/30 border border-white/20"
                    />
                    <button className="px-6 py-3 bg-white text-indigo-700 font-semibold text-sm rounded-xl hover:bg-gray-50 transition-colors">
                      Ask AI
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {['Setup pain points', 'Gaming preferences', 'Enterprise buying', 'Subscription cancellation'].map(q => (
                      <button
                        key={q}
                        onClick={() => setSearchQuery(q)}
                        className="text-xs px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-white/80 border border-white/20 transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                  {[
                    { label: 'Published Insights', value: hubInsights.length, icon: Lightbulb },
                    { label: 'Total Insights (all pods)', value: 579, icon: Globe },
                    { label: 'Teams Contributing', value: 3, icon: Users },
                    { label: 'Pods Contributing', value: 8, icon: FolderOpen },
                  ].map(({ label, value, icon: Icon }) => (
                    <div key={label} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-500">{label}</span>
                        <Icon size={14} className="text-indigo-400" />
                      </div>
                      <div className="text-2xl font-bold text-gray-900">{value}</div>
                    </div>
                  ))}
                </div>

                {/* Research Areas */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 mb-6">
                  <div className="font-semibold text-gray-900 text-sm mb-3">Research Areas</div>
                  <div className="flex flex-wrap gap-2">
                    {researchAreas.map(area => (
                      <button
                        key={area}
                        className="text-xs px-3 py-1.5 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-700 border border-gray-200 hover:border-indigo-200 rounded-full text-gray-600 transition-colors"
                      >
                        {area}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Published Insights */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                    <span className="font-semibold text-gray-900">Published Insights</span>
                    <span className="text-xs text-gray-400">Insights pushed to the hub by pod teams</span>
                  </div>
                  {filteredHubInsights.length === 0 ? (
                    <div className="px-5 py-12 text-center text-gray-400">
                      <Globe size={32} className="mx-auto mb-2 opacity-30" />
                      <div className="text-sm">No insights published to the hub yet.</div>
                      <div className="text-xs mt-1">Teams can publish insights from their pod view.</div>
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-50">
                      {filteredHubInsights.map(insight => {
                        const team = teams.find(t => t.id === insight.team)!
                        return (
                          <div key={insight.id} className="px-5 py-4 flex items-start gap-3 hover:bg-gray-50 cursor-pointer">
                            <SentimentBar sentiment={insight.sentiment} />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-gray-800 leading-relaxed">{insight.quote}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge label={team.name} color={`${team.lightBg} ${team.text}`} size="xs" />
                                <Badge label={insight.podName} color={`${team.lightBg} ${team.text}`} size="xs" />
                                <span className="text-xs text-gray-400">{insight.source}</span>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              </>
            ) : activePod ? (
              // Pod view
              <>
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                      <Globe size={13} className="text-indigo-500" />
                      <button onClick={() => setActiveNav('discovery-hub')} className="hover:text-indigo-600 transition-colors">Discovery Hub</button>
                      <ChevronRight size={12} />
                      <span style={{ color: activePodTeam?.hex }}>{activePodTeam?.name}</span>
                      <ChevronRight size={12} />
                      <span className="text-gray-800 font-medium">{activePod.name}</span>
                    </div>
                    <h1 className="text-xl font-bold text-gray-900">{activePod.name} Pod</h1>
                    <p className="text-sm text-gray-500 mt-0.5">{activePod.members} members · {activePod.projects} projects · {activePod.insights} insights</p>
                  </div>
                  <button
                    onClick={() => setActiveNav('discovery-hub')}
                    className="flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-800 bg-indigo-50 border border-indigo-100 px-3 py-2 rounded-lg hover:bg-indigo-100 transition-colors"
                  >
                    <Globe size={13} />
                    Go to Discovery Hub
                  </button>
                </div>

                {/* Pod insights with publish toggle */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                    <span className="font-semibold text-gray-900 text-sm">Pod Insights</span>
                    <span className="text-xs text-gray-400">Toggle to publish to Discovery Hub</span>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {insights
                      .filter(i => i.team === activePodTeam?.id && i.pod === activePod.id)
                      .map(insight => {
                        const isPublished = publishedInsights.includes(insight.id)
                        return (
                          <div key={insight.id} className="px-5 py-4 flex items-start gap-3 hover:bg-gray-50">
                            <SentimentBar sentiment={insight.sentiment} />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-gray-800 leading-relaxed">{insight.quote}</p>
                              <span className="text-xs text-gray-400 mt-1 block">{insight.source}</span>
                            </div>
                            <button
                              onClick={() => togglePublish(insight.id)}
                              className={`shrink-0 flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium border transition-all ${
                                isPublished
                                  ? 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100'
                                  : 'bg-gray-50 text-gray-500 border-gray-200 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200'
                              }`}
                            >
                              <Globe size={11} />
                              {isPublished ? 'Published' : 'Publish to Hub'}
                            </button>
                          </div>
                        )
                      })}
                    {insights.filter(i => i.team === activePodTeam?.id && i.pod === activePod.id).length === 0 && (
                      <div className="px-5 py-10 text-center text-gray-400 text-sm">No insights in this pod yet</div>
                    )}
                  </div>
                </div>
              </>
            ) : (
              // Team view
              <div className="text-gray-400 text-sm p-5">Select a pod from the sidebar.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
