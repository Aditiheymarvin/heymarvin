'use client'

import { useState } from 'react'
import {
  ChevronDown, ChevronRight, Globe, FolderOpen, Lightbulb,
  Users, Settings, Plus, Search, ArrowRight, Building2,
  Layers, Home, Clock
} from 'lucide-react'
import { AnnotationBanner, Avatar, Badge, StatusDot, SentimentBar, MarvinLogo, NotifBell } from '@/components/shared'
import { teams, projects, insights } from '@/lib/data'

type NavSelection =
  | { type: 'discover' }
  | { type: 'account' }
  | { type: 'team'; teamId: string }
  | { type: 'pod'; teamId: string; podId: string }

export default function A2V4() {
  const [expandedNodes, setExpandedNodes] = useState<string[]>(['account', 'hp-monitor'])
  const [selection, setSelection] = useState<NavSelection>({ type: 'discover' })

  function toggleNode(id: string) {
    setExpandedNodes(prev =>
      prev.includes(id) ? prev.filter(n => n !== id) : [...prev, id]
    )
  }

  function select(s: NavSelection) {
    setSelection(s)
    if (s.type === 'team') toggleNode(s.teamId)
  }

  // Breadcrumb
  function getBreadcrumb(): string[] {
    if (selection.type === 'discover') return ['HP', 'Discover Research']
    if (selection.type === 'account') return ['HP']
    if (selection.type === 'team') {
      const t = teams.find(t => t.id === selection.teamId)!
      return ['HP', t.name]
    }
    if (selection.type === 'pod') {
      const t = teams.find(t => t.id === selection.teamId)!
      const p = t.pods.find(p => p.id === selection.podId)!
      return ['HP', t.name, p.name + ' Pod']
    }
    return []
  }

  const breadcrumb = getBreadcrumb()

  // Main panel content
  function renderMain() {
    if (selection.type === 'discover') {
      return (
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center">
              <Globe size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Discover Research</h1>
              <p className="text-sm text-gray-500">Org-wide repository · 579 insights across all HP teams</p>
            </div>
          </div>

          {/* Search */}
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-5 mb-6">
            <div className="text-white font-semibold text-sm mb-2 flex items-center gap-2">
              <Search size={14} />
              Search All HP Research or Ask AI
            </div>
            <div className="flex gap-2">
              <input
                placeholder="Ask anything: 'What are setup pain points across all teams?'"
                className="flex-1 px-4 py-2.5 bg-white/15 text-white placeholder-white/50 text-sm rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
              <button className="px-5 py-2.5 bg-white text-indigo-700 font-semibold text-sm rounded-xl hover:bg-gray-50">
                Search
              </button>
            </div>
          </div>

          {/* Insights across all teams */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <span className="font-semibold text-gray-900">All Published Insights</span>
              <div className="flex gap-2">
                {teams.map(team => (
                  <span key={team.id} className={`text-xs px-2 py-0.5 rounded-full ${team.lightBg} ${team.text} font-medium`}>
                    {team.abbr}
                  </span>
                ))}
              </div>
            </div>
            <div className="divide-y divide-gray-50">
              {insights.filter(i => i.published).map(insight => {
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
          </div>
        </div>
      )
    }

    if (selection.type === 'team') {
      const team = teams.find(t => t.id === selection.teamId)!
      const teamProjects = projects.filter(p => p.team === team.id)
      return (
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold" style={{ backgroundColor: team.hex }}>
              {team.abbr}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{team.name}</h1>
              <p className="text-sm text-gray-500">{team.pods.length} pods · {team.members} members · {team.projects} projects</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-5">
            {[{ l: 'Projects', v: team.projects }, { l: 'Insights', v: team.insights }, { l: 'Members', v: team.members }].map(({ l, v }) => (
              <div key={l} className={`${team.lightBg} rounded-xl p-4 border ${team.border}`}>
                <div className={`text-2xl font-bold ${team.text}`}>{v}</div>
                <div className="text-sm text-gray-600">{l}</div>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b border-gray-100 font-semibold text-gray-900 text-sm">Pods in {team.name}</div>
            <div className="divide-y divide-gray-50">
              {team.pods.map(pod => (
                <div
                  key={pod.id}
                  className="px-5 py-3.5 flex items-center justify-between hover:bg-gray-50 cursor-pointer"
                  onClick={() => select({ type: 'pod', teamId: team.id, podId: pod.id })}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: team.hex }} />
                    <span className="text-sm font-medium text-gray-800">{pod.name}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span>{pod.members} members</span>
                    <span>{pod.projects} projects</span>
                    <span>{pod.insights} insights</span>
                    <ArrowRight size={13} className="text-gray-300" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b border-gray-100 font-semibold text-gray-900 text-sm">Recent Projects</div>
            <div className="divide-y divide-gray-50">
              {teamProjects.slice(0, 3).map(p => (
                <div key={p.id} className="px-5 py-3 flex items-center justify-between hover:bg-gray-50">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <StatusDot status={p.status as 'active' | 'completed'} />
                    <span className="text-sm text-gray-800 truncate">{p.name}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge label={p.podName} color={`${team.lightBg} ${team.text}`} size="xs" />
                    <span className="text-xs text-gray-400">{p.updated}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    }

    if (selection.type === 'pod') {
      const team = teams.find(t => t.id === selection.teamId)!
      const pod = team.pods.find(p => p.id === selection.podId)!
      const podProjects = projects.filter(p => p.team === team.id && p.pod === pod.id)
      const podInsights = insights.filter(i => i.team === team.id && i.pod === pod.id)
      return (
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: team.hex }}>
              {pod.name[0]}
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">{pod.name} Pod</h1>
              <p className="text-sm text-gray-500">{team.name} · {pod.members} members · {pod.projects} projects</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-gray-100 font-semibold text-gray-900 text-sm">Projects</div>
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
                <div className="px-5 py-8 text-center text-sm text-gray-400">No projects yet</div>
              )}
            </div>
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-gray-100 font-semibold text-gray-900 text-sm">Insights</div>
              {podInsights.length > 0 ? (
                <div className="divide-y divide-gray-50">
                  {podInsights.map(i => (
                    <div key={i.id} className="px-4 py-3 flex items-start gap-2.5 hover:bg-gray-50 cursor-pointer">
                      <SentimentBar sentiment={i.sentiment} />
                      <p className="text-xs text-gray-700 leading-relaxed line-clamp-3">{i.quote}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="px-4 py-8 text-center text-sm text-gray-400">No insights yet</div>
              )}
            </div>
          </div>
        </div>
      )
    }

    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AnnotationBanner
        approach={2}
        variationNum={4}
        variationName="Hierarchical Tree Navigation"
        pattern="A fully-expanded left-nav tree shows the complete org hierarchy: HP Account → Teams → Pods → Projects. Discover Research is a special top-level node. Breadcrumbs show current location. Users expand/collapse nodes to navigate the tree."
        justification="Explicit hierarchy is essential for large enterprise orgs like HP where users need to know exactly where they are and what they're looking at. This pattern eliminates 'where am I?' confusion. Pedro described HP as a large enterprise with distinct teams and budgets — the tree makes that structure visible. Discover Research at top signals its org-wide importance."
        bestFor="Enterprise users with complex org structures who need clear spatial context. New Marvin users onboarding to HP's structure. Global admins managing multiple teams."
        tradeoffs="Tree navigation can feel hierarchically rigid. Deeply nested structures slow navigation. Works best with 2-3 levels of depth — HP's Account → Team → Pod → Project fits perfectly."
      />

      <div className="flex flex-1 overflow-hidden" style={{ height: 'calc(100vh - 58px)' }}>
        {/* App bar */}
        <div className="absolute top-[58px] left-0 right-0 h-12 bg-white border-b border-gray-200 flex items-center px-4 gap-3 z-10">
          <MarvinLogo size="sm" />
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-sm">
            {breadcrumb.map((crumb, i) => (
              <div key={i} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={13} className="text-gray-300" />}
                <span className={i === breadcrumb.length - 1 ? 'text-gray-900 font-semibold' : 'text-gray-400 hover:text-gray-600 cursor-pointer'}>
                  {crumb}
                </span>
              </div>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <NotifBell />
            <Avatar initials="PQ" color="bg-indigo-500" size="sm" />
          </div>
        </div>

        <div className="flex w-full mt-12">
          {/* Tree sidebar */}
          <div className="w-64 bg-white border-r border-gray-200 flex flex-col py-3 shrink-0 overflow-y-auto">
            {/* Discover Research — top-level special node */}
            <div className="px-2 mb-2">
              <button
                onClick={() => setSelection({ type: 'discover' })}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  selection.type === 'discover'
                    ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-sm'
                    : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <Globe size={16} className={selection.type === 'discover' ? 'text-white' : 'text-indigo-500'} />
                <span>Discover Research</span>
                <span className={`ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${selection.type === 'discover' ? 'bg-white/20 text-white' : 'bg-indigo-100 text-indigo-600'}`}>
                  Org-wide
                </span>
              </button>
            </div>

            <div className="border-t border-gray-100 pt-2 px-2">
              {/* Account root */}
              <button
                onClick={() => { toggleNode('account'); setSelection({ type: 'account' }) }}
                className={`w-full flex items-center gap-2 px-2 py-2 rounded-lg text-sm transition-colors ${
                  selection.type === 'account' ? 'bg-gray-100 text-gray-900 font-semibold' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <ChevronDown size={13} className={`text-gray-400 transition-transform shrink-0 ${expandedNodes.includes('account') ? '' : '-rotate-90'}`} />
                <Building2 size={14} className="text-gray-500 shrink-0" />
                <span className="font-semibold">HP</span>
                <span className="text-[10px] text-gray-400 ml-1">(Account)</span>
              </button>

              {/* Teams */}
              {expandedNodes.includes('account') && (
                <div className="ml-3 border-l-2 border-gray-200 pl-2 mt-0.5">
                  {teams.map(team => (
                    <div key={team.id}>
                      <button
                        onClick={() => { toggleNode(team.id); select({ type: 'team', teamId: team.id }) }}
                        className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm transition-colors mb-0.5 ${
                          selection.type === 'team' && selection.teamId === team.id
                            ? `${team.lightBg} ${team.text} font-semibold`
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <ChevronRight
                          size={12}
                          className={`text-gray-400 transition-transform shrink-0 ${expandedNodes.includes(team.id) ? 'rotate-90' : ''}`}
                        />
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: team.hex }} />
                        <span>{team.name}</span>
                        <span className="text-[10px] text-gray-400 ml-1 font-normal">(Team)</span>
                      </button>

                      {/* Pods */}
                      {expandedNodes.includes(team.id) && (
                        <div className="ml-4 border-l-2 pl-2 mt-0.5 mb-1" style={{ borderColor: team.hex + '50' }}>
                          {team.pods.map(pod => (
                            <button
                              key={pod.id}
                              onClick={() => select({ type: 'pod', teamId: team.id, podId: pod.id })}
                              className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-colors mb-0.5 ${
                                selection.type === 'pod' && selection.podId === pod.id
                                  ? `${team.lightBg} ${team.text} font-semibold`
                                  : 'text-gray-600 hover:bg-gray-50'
                              }`}
                            >
                              <Layers size={11} className="shrink-0 text-gray-400" />
                              <span>{pod.name}</span>
                              <span className="ml-auto text-[10px] text-gray-400">{pod.insights}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="px-3 mt-auto pt-3 border-t border-gray-100">
              <button className="w-full text-left px-3 py-2 text-sm text-gray-500 hover:text-gray-800 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                <Settings size={14} />Settings
              </button>
            </div>
          </div>

          {/* Main panel */}
          <div className="flex-1 overflow-y-auto p-6">
            {renderMain()}
          </div>
        </div>
      </div>
    </div>
  )
}
