'use client'

import { useState } from 'react'
import {
  Search, Filter, X, ChevronDown, Globe, Lightbulb, FolderOpen,
  Users, Sparkles, Tag, ArrowUpDown, LayoutGrid, List, Plus, Clock
} from 'lucide-react'
import { AnnotationBanner, Avatar, Badge, StatusDot, SentimentBar, MarvinLogo, NotifBell } from '@/components/shared'
import { teams, projects, insights } from '@/lib/data'

type ViewMode = 'insights' | 'projects'
type LayoutMode = 'list' | 'grid'

export default function A2V5() {
  const [viewMode, setViewMode] = useState<ViewMode>('insights')
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('list')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTeamFilters, setActiveTeamFilters] = useState<string[]>([])
  const [activePodFilters, setActivePodFilters] = useState<string[]>([])
  const [activeTagFilters, setActiveTagFilters] = useState<string[]>([])
  const [filterPanelOpen, setFilterPanelOpen] = useState(false)
  const [sentimentFilter, setSentimentFilter] = useState<string | null>(null)

  // All unique tags across all insights
  const allTags = Array.from(new Set(insights.flatMap(i => i.tags))).slice(0, 12)
  // All pods across all teams
  const allPods = teams.flatMap(t => t.pods.map(p => ({ ...p, teamId: t.id, teamName: t.name, team: t })))

  function toggleTeamFilter(teamId: string) {
    setActiveTeamFilters(prev =>
      prev.includes(teamId) ? prev.filter(id => id !== teamId) : [...prev, teamId]
    )
    // Clear pod filters for this team if deselecting
  }

  function togglePodFilter(podId: string) {
    setActivePodFilters(prev =>
      prev.includes(podId) ? prev.filter(id => id !== podId) : [...prev, podId]
    )
  }

  function toggleTagFilter(tag: string) {
    setActiveTagFilters(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )
  }

  function clearAll() {
    setActiveTeamFilters([])
    setActivePodFilters([])
    setActiveTagFilters([])
    setSentimentFilter(null)
    setSearchQuery('')
  }

  // Filtered insights
  const filteredInsights = insights.filter(i => {
    const matchesSearch = !searchQuery || i.quote.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTeam = activeTeamFilters.length === 0 || activeTeamFilters.includes(i.team)
    const matchesPod = activePodFilters.length === 0 || activePodFilters.includes(i.pod)
    const matchesTag = activeTagFilters.length === 0 || i.tags.some(t => activeTagFilters.includes(t))
    const matchesSentiment = !sentimentFilter || i.sentiment === sentimentFilter
    return matchesSearch && matchesTeam && matchesPod && matchesTag && matchesSentiment
  })

  // Filtered projects
  const filteredProjects = projects.filter(p => {
    const matchesSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTeam = activeTeamFilters.length === 0 || activeTeamFilters.includes(p.team)
    const matchesPod = activePodFilters.length === 0 || activePodFilters.includes(p.pod)
    return matchesSearch && matchesTeam && matchesPod
  })

  const hasFilters = activeTeamFilters.length > 0 || activePodFilters.length > 0 || activeTagFilters.length > 0 || sentimentFilter || searchQuery
  const filterCount = activeTeamFilters.length + activePodFilters.length + activeTagFilters.length + (sentimentFilter ? 1 : 0)

  const displayCount = viewMode === 'insights' ? filteredInsights.length : filteredProjects.length
  const totalCount = viewMode === 'insights' ? insights.length : projects.length

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AnnotationBanner
        approach={2}
        variationNum={5}
        variationName="Filter-First Cross-Pod Discovery (No Walls)"
        pattern="Default view is all org-wide content — all insights and projects from all pods and teams are visible together. Users filter down by team, pod, tag, or sentiment. No hard workspace walls. Navigation is filter-based, not hierarchy-based."
        justification="This is the most collaborative approach, breaking down pod and team silos by default. Instead of switching workspaces, users apply filters. HP Monitor researcher wanting to cross-reference HP Mouse ergonomics data just filters to HP Mouse. The mental model shifts from 'go to HP Mouse workspace' to 'filter for HP Mouse'. Matches how web search works — start broad, refine."
        bestFor="Orgs that value cross-team knowledge sharing as the default. Research democratization — any stakeholder can see all insights. Cross-functional teams (like a global HP product strategy team) who work across all 3 HP product lines."
        tradeoffs="No walls can feel overwhelming with lots of data. Users who want strict isolation (separate budgets, IP concerns) may dislike seeing all teams' data by default. Requires good filter UX and search to manage the volume."
      />

      <div className="flex flex-1 flex-col" style={{ height: 'calc(100vh - 58px)' }}>
        {/* App bar */}
        <div className="bg-white border-b border-gray-200 flex items-center px-4 h-12 gap-3 shrink-0">
          <MarvinLogo size="sm" />
          <span className="text-sm font-semibold text-gray-700">HP Enterprise Research</span>

          <div className="ml-auto flex items-center gap-2">
            <NotifBell />
            <Avatar initials="PQ" color="bg-indigo-500" size="sm" />
          </div>
        </div>

        {/* Filter bar */}
        <div className="bg-white border-b border-gray-200 px-5 py-2.5 shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Search */}
            <div className="relative">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search all research..."
                className="pl-8 pr-3 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-lg w-52 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
              />
            </div>

            <div className="w-px h-5 bg-gray-200" />

            {/* Team filter chips */}
            {teams.map(team => (
              <button
                key={team.id}
                onClick={() => toggleTeamFilter(team.id)}
                className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium border transition-all ${
                  activeTeamFilters.includes(team.id)
                    ? 'text-white border-transparent shadow-sm'
                    : `${team.lightBg} ${team.text} ${team.border} hover:opacity-80`
                }`}
                style={activeTeamFilters.includes(team.id) ? { backgroundColor: team.hex } : undefined}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{
                  backgroundColor: activeTeamFilters.includes(team.id) ? 'rgba(255,255,255,0.7)' : team.hex
                }} />
                {team.name}
                {activeTeamFilters.includes(team.id) && <X size={11} />}
              </button>
            ))}

            <div className="w-px h-5 bg-gray-200" />

            {/* Pod filter */}
            <div className="relative">
              <button
                onClick={() => setFilterPanelOpen(!filterPanelOpen)}
                className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border font-medium transition-all ${
                  filterCount > 0 ? 'bg-gray-900 text-white border-transparent' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                }`}
              >
                <Filter size={11} />
                More Filters
                {filterCount > 0 && (
                  <span className="bg-white/20 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {filterCount}
                  </span>
                )}
                <ChevronDown size={11} className={filterPanelOpen ? 'rotate-180' : ''} />
              </button>

              {filterPanelOpen && (
                <div className="absolute top-full left-0 mt-1 w-72 bg-white rounded-xl shadow-xl border border-gray-200 p-4 z-50">
                  {/* Pods */}
                  <div className="mb-4">
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Pods</div>
                    <div className="flex flex-wrap gap-1.5">
                      {allPods.map(pod => (
                        <button
                          key={pod.id}
                          onClick={() => togglePodFilter(pod.id)}
                          className={`text-xs px-2.5 py-1 rounded-full border font-medium transition-all ${
                            activePodFilters.includes(pod.id)
                              ? 'text-white border-transparent'
                              : `${pod.team.lightBg} ${pod.team.text} ${pod.team.border}`
                          }`}
                          style={activePodFilters.includes(pod.id) ? { backgroundColor: pod.team.hex } : undefined}
                        >
                          {pod.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="mb-4">
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Tags</div>
                    <div className="flex flex-wrap gap-1.5">
                      {allTags.map(tag => (
                        <button
                          key={tag}
                          onClick={() => toggleTagFilter(tag)}
                          className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border font-medium transition-all ${
                            activeTagFilters.includes(tag)
                              ? 'bg-gray-900 text-white border-transparent'
                              : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          <Tag size={9} />
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sentiment */}
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Sentiment</div>
                    <div className="flex gap-2">
                      {(['positive', 'neutral', 'negative'] as const).map(s => {
                        const colors = {
                          positive: 'bg-emerald-50 text-emerald-700 border-emerald-200',
                          neutral: 'bg-amber-50 text-amber-700 border-amber-200',
                          negative: 'bg-rose-50 text-rose-700 border-rose-200',
                        }
                        const activeColors = {
                          positive: 'bg-emerald-500',
                          neutral: 'bg-amber-500',
                          negative: 'bg-rose-500',
                        }
                        return (
                          <button
                            key={s}
                            onClick={() => setSentimentFilter(sentimentFilter === s ? null : s)}
                            className={`flex-1 text-xs py-1.5 rounded-full border font-medium capitalize transition-all ${
                              sentimentFilter === s ? 'text-white border-transparent' : colors[s]
                            }`}
                            style={sentimentFilter === s ? { backgroundColor: activeColors[s].replace('bg-', '').includes('emerald') ? '#10b981' : s === 'neutral' ? '#f59e0b' : '#f43f5e' } : undefined}
                          >
                            {s}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {hasFilters && (
              <button
                onClick={clearAll}
                className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-800 ml-1"
              >
                <X size={12} />
                Clear all
              </button>
            )}

            <div className="ml-auto flex items-center gap-2">
              {/* View mode */}
              <div className="flex bg-gray-100 rounded-lg p-0.5 gap-0.5">
                {(['insights', 'projects'] as const).map(mode => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    className={`px-3 py-1 text-xs font-medium rounded-md capitalize transition-all ${
                      viewMode === mode ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              {/* Layout mode */}
              <div className="flex bg-gray-100 rounded-lg p-0.5 gap-0.5">
                <button onClick={() => setLayoutMode('list')} className={`p-1.5 rounded-md transition-all ${layoutMode === 'list' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}>
                  <List size={13} />
                </button>
                <button onClick={() => setLayoutMode('grid')} className={`p-1.5 rounded-md transition-all ${layoutMode === 'grid' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}>
                  <LayoutGrid size={13} />
                </button>
              </div>
            </div>
          </div>

          {/* Active filter summary */}
          {hasFilters && (
            <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
              <Globe size={11} className="text-indigo-500" />
              Showing <span className="font-semibold text-gray-900">{displayCount}</span> of <span className="font-semibold">{totalCount}</span> {viewMode}
              {activeTeamFilters.length > 0 && <span>· Teams: <span className="font-medium text-gray-700">{activeTeamFilters.map(id => teams.find(t => t.id === id)?.name).join(', ')}</span></span>}
              {activePodFilters.length > 0 && <span>· Pods: <span className="font-medium text-gray-700">{activePodFilters.length} selected</span></span>}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {!hasFilters && (
            <div className="flex items-center gap-2 mb-4">
              <Globe size={14} className="text-indigo-500" />
              <span className="text-sm text-gray-600">
                Showing all <span className="font-semibold text-gray-900">{totalCount}</span> {viewMode} across HP Monitor, HP Mouse, and HP Inkjet
              </span>
              <span className="text-xs text-gray-400">· Use filters above to narrow down</span>
            </div>
          )}

          {viewMode === 'insights' ? (
            layoutMode === 'list' ? (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                {filteredInsights.length === 0 ? (
                  <div className="p-12 text-center text-gray-400">
                    <Search size={24} className="mx-auto mb-2 opacity-30" />
                    <div className="text-sm">No insights match your filters</div>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-50">
                    {filteredInsights.map(insight => {
                      const team = teams.find(t => t.id === insight.team)!
                      return (
                        <div key={insight.id} className="px-5 py-4 flex items-start gap-3 hover:bg-gray-50 cursor-pointer">
                          <SentimentBar sentiment={insight.sentiment} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-800 leading-relaxed">{insight.quote}</p>
                            <div className="flex items-center gap-2 mt-2 flex-wrap">
                              <Badge label={team.name} color={`${team.lightBg} ${team.text}`} size="xs" />
                              <Badge label={insight.podName} color={`${team.lightBg} ${team.text}`} size="xs" />
                              <span className="text-xs text-gray-400">{insight.source} · {insight.date}</span>
                              {insight.tags.slice(0, 2).map(tag => (
                                <button
                                  key={tag}
                                  onClick={e => { e.stopPropagation(); toggleTagFilter(tag) }}
                                  className={`text-[10px] px-1.5 py-0.5 rounded-full border transition-colors ${
                                    activeTagFilters.includes(tag) ? 'bg-gray-900 text-white border-transparent' : 'bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-100'
                                  }`}
                                >
                                  #{tag}
                                </button>
                              ))}
                            </div>
                          </div>
                          {insight.published && (
                            <Badge label="Published" color="bg-emerald-50 text-emerald-600" size="xs" />
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            ) : (
              // Grid layout
              <div className="grid grid-cols-2 gap-4">
                {filteredInsights.map(insight => {
                  const team = teams.find(t => t.id === insight.team)!
                  return (
                    <div key={insight.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 hover:border-gray-300 cursor-pointer">
                      <div className="flex items-start gap-2.5 mb-2">
                        <SentimentBar sentiment={insight.sentiment} />
                        <p className="text-sm text-gray-800 leading-relaxed line-clamp-3">{insight.quote}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge label={team.name} color={`${team.lightBg} ${team.text}`} size="xs" />
                        <Badge label={insight.podName} color={`${team.lightBg} ${team.text}`} size="xs" />
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          ) : (
            // Projects view
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              {filteredProjects.length === 0 ? (
                <div className="p-12 text-center text-gray-400">
                  <Search size={24} className="mx-auto mb-2 opacity-30" />
                  <div className="text-sm">No projects match your filters</div>
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {filteredProjects.map(project => {
                    const team = teams.find(t => t.id === project.team)!
                    return (
                      <div key={project.id} className="px-5 py-3.5 flex items-center justify-between hover:bg-gray-50 cursor-pointer">
                        <div className="flex items-center gap-3 min-w-0">
                          <StatusDot status={project.status as 'active' | 'completed'} />
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-gray-800 truncate">{project.name}</div>
                            <div className="flex items-center gap-2 mt-0.5">
                              <Badge label={team.name} color={`${team.lightBg} ${team.text}`} size="xs" />
                              <Badge label={project.podName} color={`${team.lightBg} ${team.text}`} size="xs" />
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0 text-xs text-gray-400">
                          <span className="flex items-center gap-1"><Lightbulb size={11} />{project.insights}</span>
                          <span className="flex items-center gap-1"><Clock size={11} />{project.updated}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
