'use client'

import { useState } from 'react'
import {
  Search, Users, FolderOpen, Lightbulb, Plus, ArrowRight,
  Sparkles, Globe, ChevronDown, Settings, Bell, Clock, Filter
} from 'lucide-react'
import { AnnotationBanner, Avatar, Badge, StatusDot, SentimentBar, MarvinLogo, NotifBell } from '@/components/shared'
import { teams, projects, insights } from '@/lib/data'

export default function A2V3() {
  const [activeTeamId, setActiveTeamId] = useState('hp-monitor')
  const [activePodId, setActivePodId] = useState<string | null>(null)
  const [discoverQuery, setDiscoverQuery] = useState('')
  const [discoverActive, setDiscoverActive] = useState(false)
  const [activeTab, setActiveTab] = useState<'projects' | 'insights' | 'members'>('projects')

  const activeTeam = teams.find(t => t.id === activeTeamId)!
  const activePod = activePodId ? activeTeam.pods.find(p => p.id === activePodId) : null

  const displayProjects = activePodId
    ? projects.filter(p => p.team === activeTeamId && p.pod === activePodId)
    : projects.filter(p => p.team === activeTeamId)

  const displayInsights = activePodId
    ? insights.filter(i => i.team === activeTeamId && i.pod === activePodId)
    : insights.filter(i => i.team === activeTeamId)

  const discoverResults = discoverQuery
    ? insights.filter(i => i.quote.toLowerCase().includes(discoverQuery.toLowerCase()))
    : insights

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AnnotationBanner
        approach={2}
        variationNum={3}
        variationName="Pod Cards Dashboard + Persistent Discovery Banner"
        pattern="The top of every screen has a persistent global discovery/Ask AI search bar. Below the banner, a team-scoped pod grid shows all pods as cards. Clicking a pod drills into it. Discover Research is always one interaction away regardless of where you are."
        justification="Pedro from HP said they want Discover Research to be 'always global'. This design makes the search bar omnipresent — never buried. The pod grid gives team leads visibility of all pod activity. The dual structure (global bar + local pod grid) mirrors how many users actually work: mostly in their team, but always wanting global search."
        bestFor="Team leads and research managers who split their time between overseeing pod work and searching for cross-team insights. Stakeholders who use Discover frequently."
        tradeoffs="The persistent banner uses screen real estate. If the search bar is always there, it may tempt users to rely on it instead of organized navigation. Banner placement needs to stay small and non-intrusive."
      />

      <div className="flex flex-1 flex-col" style={{ height: 'calc(100vh - 58px)' }}>
        {/* App bar */}
        <div className="bg-white border-b border-gray-200 flex items-center px-4 h-12 gap-3 shrink-0">
          <MarvinLogo size="sm" />
          {/* Team switcher */}
          <div className="flex items-center gap-1">
            {teams.map(team => (
              <button
                key={team.id}
                onClick={() => { setActiveTeamId(team.id); setActivePodId(null) }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTeamId === team.id ? 'text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'
                }`}
                style={activeTeamId === team.id ? { backgroundColor: team.hex } : undefined}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: activeTeamId === team.id ? 'white' : team.hex, opacity: activeTeamId === team.id ? 0.8 : 1 }} />
                {team.name}
              </button>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <NotifBell />
            <Avatar initials="PQ" color="bg-indigo-500" size="sm" />
          </div>
        </div>

        {/* ★ Persistent Discovery Banner */}
        <div className={`border-b transition-all ${discoverActive ? 'bg-indigo-900 border-indigo-700' : 'bg-gradient-to-r from-gray-900 to-indigo-900 border-gray-700'}`}>
          <div className="px-5 py-2.5 flex items-center gap-3">
            <div className="flex items-center gap-2 shrink-0">
              <Globe size={14} className="text-indigo-400" />
              <span className="text-xs font-semibold text-white">Discover Research</span>
              <span className="text-[10px] text-indigo-400 bg-indigo-800 px-1.5 py-0.5 rounded-full">579 insights · All HP</span>
            </div>

            <div className="flex-1 relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={discoverQuery}
                onChange={e => { setDiscoverQuery(e.target.value); setDiscoverActive(!!e.target.value) }}
                onFocus={() => setDiscoverActive(true)}
                onBlur={() => !discoverQuery && setDiscoverActive(false)}
                placeholder="Search all HP research... or Ask AI 'What are the top pain points across HP Monitor?'"
                className="w-full pl-9 pr-4 py-2 bg-white/10 text-white placeholder-white/40 text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400/40 border border-white/10 focus:border-indigo-400/40"
              />
            </div>

            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-semibold rounded-lg transition-colors shrink-0">
              <Sparkles size={12} />
              Ask AI
            </button>

            {discoverActive && discoverQuery && (
              <button
                onClick={() => { setDiscoverQuery(''); setDiscoverActive(false) }}
                className="text-xs text-indigo-400 hover:text-white shrink-0"
              >
                Clear
              </button>
            )}
          </div>

          {/* Discover Results (when active) */}
          {discoverActive && discoverQuery && (
            <div className="border-t border-white/10 max-h-64 overflow-y-auto bg-gray-900">
              {discoverResults.map(insight => {
                const team = teams.find(t => t.id === insight.team)!
                return (
                  <div key={insight.id} className="px-5 py-3 flex items-start gap-3 hover:bg-white/5 cursor-pointer border-b border-white/5 last:border-0">
                    <SentimentBar sentiment={insight.sentiment} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-white/90 leading-relaxed line-clamp-2">{insight.quote}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium" style={{ backgroundColor: team.hex + '30', color: team.hex === '#0891B2' ? '#22D3EE' : team.hex === '#7C3AED' ? '#C4B5FD' : '#A5B4FC' }}>
                          {team.name}
                        </span>
                        <span className="text-[10px] text-white/40">{insight.podName}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Main content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activePod ? (
            // Pod detail view
            <>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <button
                    onClick={() => setActivePodId(null)}
                    className="text-sm text-gray-500 hover:text-gray-800 mb-2 flex items-center gap-1 transition-colors"
                  >
                    ← Back to {activeTeam.name} pods
                  </button>
                  <h1 className="text-2xl font-bold text-gray-900">{activePod.name} Pod</h1>
                  <p className="text-sm text-gray-500 mt-0.5">{activePod.members} members · {activePod.projects} projects · {activePod.insights} insights</p>
                </div>
                <button className={`flex items-center gap-2 px-4 py-2 ${activeTeam.bg} text-white text-sm font-medium rounded-lg hover:opacity-90`}>
                  <Plus size={15} />New Project
                </button>
              </div>

              <div className="flex gap-2 mb-4 border-b border-gray-200">
                {(['projects', 'insights', 'members'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2.5 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${
                      activeTab === tab
                        ? `border-current ${activeTeam.text}`
                        : 'border-transparent text-gray-500 hover:text-gray-800'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {activeTab === 'projects' && (
                <div className="space-y-2">
                  {displayProjects.map(p => (
                    <div key={p.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex items-center justify-between hover:border-gray-300 cursor-pointer">
                      <div className="flex items-center gap-3 min-w-0">
                        <StatusDot status={p.status as 'active' | 'completed'} />
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-gray-900 truncate">{p.name}</div>
                          <div className="text-xs text-gray-400 mt-0.5">{p.insights} insights · {p.sessions} sessions · {p.updated}</div>
                        </div>
                      </div>
                      <ArrowRight size={15} className="text-gray-400 shrink-0" />
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'insights' && (
                <div className="space-y-3">
                  {displayInsights.map(i => (
                    <div key={i.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex items-start gap-3 hover:border-gray-300 cursor-pointer">
                      <SentimentBar sentiment={i.sentiment} />
                      <div className="flex-1">
                        <p className="text-sm text-gray-800 leading-relaxed">{i.quote}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs text-gray-400">{i.source} · {i.date}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            // Pod cards grid
            <>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{activeTeam.name}</h1>
                  <p className="text-sm text-gray-500 mt-0.5">{activeTeam.pods.length} pods · {activeTeam.members} members · {activeTeam.projects} projects</p>
                </div>
                <button className={`flex items-center gap-2 px-4 py-2 ${activeTeam.bg} text-white text-sm font-medium rounded-lg hover:opacity-90`}>
                  <Plus size={15} />New Pod
                </button>
              </div>

              {/* Team stats */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Pods', value: activeTeam.pods.length },
                  { label: 'Projects', value: activeTeam.projects },
                  { label: 'Insights', value: activeTeam.insights },
                  { label: 'Members', value: activeTeam.members },
                ].map(({ label, value }) => (
                  <div key={label} className={`${activeTeam.lightBg} rounded-xl p-4 border ${activeTeam.border}`}>
                    <div className={`text-2xl font-bold ${activeTeam.text}`}>{value}</div>
                    <div className="text-sm text-gray-600 mt-0.5">{label}</div>
                  </div>
                ))}
              </div>

              {/* Pod cards */}
              <div className="grid grid-cols-3 gap-5">
                {activeTeam.pods.map(pod => (
                  <div
                    key={pod.id}
                    onClick={() => setActivePodId(pod.id)}
                    className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 cursor-pointer transition-all group overflow-hidden"
                  >
                    <div className="h-1.5 w-full" style={{ backgroundColor: activeTeam.hex }} />
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                            style={{ backgroundColor: activeTeam.hex }}
                          >
                            {pod.name[0]}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900 text-sm">{pod.name}</div>
                            <div className="text-[10px] text-gray-400">{pod.members} members</div>
                          </div>
                        </div>
                        <ArrowRight size={14} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
                      </div>

                      <div className="grid grid-cols-2 gap-2 mb-3">
                        <div className={`${activeTeam.lightBg} rounded-lg p-2 text-center`}>
                          <div className={`text-lg font-bold ${activeTeam.text}`}>{pod.projects}</div>
                          <div className="text-[10px] text-gray-500">Projects</div>
                        </div>
                        <div className={`${activeTeam.lightBg} rounded-lg p-2 text-center`}>
                          <div className={`text-lg font-bold ${activeTeam.text}`}>{pod.insights}</div>
                          <div className="text-[10px] text-gray-500">Insights</div>
                        </div>
                      </div>

                      <button
                        onClick={e => { e.stopPropagation(); setActivePodId(pod.id) }}
                        className={`w-full py-2 text-sm font-medium rounded-lg text-center ${activeTeam.lightBg} ${activeTeam.text} hover:opacity-80 transition-opacity`}
                      >
                        View Pod →
                      </button>
                    </div>
                  </div>
                ))}

                {/* Add pod card */}
                <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 hover:border-gray-300 cursor-pointer transition-colors flex flex-col items-center justify-center p-8 group">
                  <div className="w-10 h-10 rounded-xl bg-gray-100 group-hover:bg-gray-200 flex items-center justify-center mb-2 transition-colors">
                    <Plus size={18} className="text-gray-400" />
                  </div>
                  <div className="text-sm font-medium text-gray-500 group-hover:text-gray-700 transition-colors">Create Pod</div>
                  <div className="text-xs text-gray-400 mt-0.5">Add a new sub-team</div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
