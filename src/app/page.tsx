'use client'

import Link from 'next/link'
import { ArrowRight, Layers, Globe, CheckCircle } from 'lucide-react'

const approach1Variations = [
  {
    num: 1,
    name: 'Top-Nav Workspace Dropdown',
    description: 'Familiar dropdown in the navbar switches workspace context. All content scopes to the selected workspace.',
    bestFor: 'Users who work in one workspace at a time',
    href: '/approach-1/v1',
  },
  {
    num: 2,
    name: 'Persistent Workspace Icon Rail',
    description: 'Always-visible icon rail on the left lets users see and switch workspaces at a glance, like Discord servers.',
    bestFor: 'Users who frequently juggle 2–3 workspaces',
    href: '/approach-1/v2',
  },
  {
    num: 3,
    name: 'Workspace Home Launchpad',
    description: 'Default landing page shows workspace cards with stats. Entering a workspace is an intentional choice.',
    bestFor: 'Managers/stakeholders surveying multiple teams',
    href: '/approach-1/v3',
  },
  {
    num: 4,
    name: 'Tabbed Workspace Interface',
    description: 'Workspaces open as persistent browser-like tabs. Multiple workspaces can be "live" simultaneously.',
    bestFor: 'Power users who cross-reference across workspaces',
    href: '/approach-1/v4',
  },
  {
    num: 5,
    name: 'Contextual Workspace + Scope Toggle',
    description: 'Single workspace view by default, with a prominent one-click toggle to expand to org-wide search.',
    bestFor: 'Researchers who mostly stay in one workspace but need occasional global access',
    href: '/approach-1/v5',
  },
]

const approach2Variations = [
  {
    num: 1,
    name: 'Pod Sidebar + Global Discovery Overlay',
    description: 'Left nav organized by pods. "Discover" button opens a full-screen research overlay for cross-pod search.',
    bestFor: 'Researchers who alternate between deep pod work and global exploration',
    href: '/approach-2/v1',
  },
  {
    num: 2,
    name: 'Hub-and-Spoke: Discovery as Home',
    description: 'Discovery Hub is the persistent homepage. Pods branch as sub-sections. Insights flow up to the hub.',
    bestFor: 'Orgs that want cross-team knowledge sharing as the primary value',
    href: '/approach-2/v2',
  },
  {
    num: 3,
    name: 'Pod Cards Dashboard + Discovery Banner',
    description: 'Cards grid for pods with a persistent global search/Ask AI banner always visible at the top.',
    bestFor: 'Team leads who oversee multiple pods and need constant global access',
    href: '/approach-2/v3',
  },
  {
    num: 4,
    name: 'Hierarchical Tree Navigation',
    description: 'Clear left-nav tree: Account → Teams → Pods → Projects. Discovery is a special top-level node.',
    bestFor: 'Enterprise users who need explicit hierarchy to navigate complex org structures',
    href: '/approach-2/v4',
  },
  {
    num: 5,
    name: 'Filter-First Cross-Pod Discovery',
    description: 'Default is all-content view. Users narrow by pod/team/tag filters. No hard workspace walls.',
    bestFor: 'Orgs that prioritize cross-team collaboration and knowledge sharing over strict separation',
    href: '/approach-2/v5',
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">M</div>
            <div>
              <div className="text-white font-semibold text-sm">Marvin × HP</div>
              <div className="text-indigo-300 text-xs">Org Structure Prototypes</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/marvin-loader"
              className="text-indigo-300 text-xs font-medium hover:text-white transition-colors"
            >
              Floating Marvin →
            </Link>
            <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white/80 text-xs font-medium">10 Interactive Prototypes</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-500/20 border border-indigo-400/30 rounded-full px-4 py-1.5 mb-6">
          <span className="text-indigo-300 text-sm font-medium">HP Enterprise Research Platform</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
          Two Approaches,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
            Five Variations Each
          </span>
        </h1>
        <p className="text-lg text-indigo-200/80 max-w-2xl mx-auto leading-relaxed">
          Prototypes exploring how HP's research teams — HP Monitor, HP Mouse, and HP Inkjet —
          can organize, discover, and collaborate within Marvin.
        </p>

        {/* Context strip */}
        <div className="mt-8 inline-flex flex-wrap justify-center gap-4 text-sm text-indigo-300/70">
          <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-emerald-400" /> Account: HP</span>
          <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-emerald-400" /> 3 Teams (Monitor, Mouse, Inkjet)</span>
          <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-emerald-400" /> 8 Pods across teams</span>
          <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-emerald-400" /> Shared Discover Research & Ask AI</span>
        </div>
      </div>

      {/* Approaches */}
      <div className="max-w-7xl mx-auto px-6 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Approach 1 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-indigo-400/40 transition-colors">
          <div className="p-6 border-b border-white/10">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center shrink-0">
                <Globe size={22} className="text-indigo-400" />
              </div>
              <div>
                <div className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1">Approach 1</div>
                <h2 className="text-xl font-bold text-white mb-2">Workspace-Level</h2>
                <p className="text-indigo-200/70 text-sm leading-relaxed">
                  Each team (HP Monitor, HP Mouse, HP Inkjet) operates as an independent workspace. Users switch between workspaces. All content — projects, insights, Discover Research, Ask AI — is scoped to the active workspace.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { label: 'Data Isolation', value: 'Per workspace' },
                { label: 'Switching', value: 'Workspace toggle' },
                { label: 'Discover', value: 'Per workspace' },
              ].map(item => (
                <div key={item.label} className="bg-white/5 rounded-lg p-2.5">
                  <div className="text-xs text-indigo-300/60 mb-0.5">{item.label}</div>
                  <div className="text-xs font-semibold text-white">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="divide-y divide-white/5">
            {approach1Variations.map(v => (
              <Link
                key={v.num}
                href={v.href}
                className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-white/5 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-indigo-500/20 border border-indigo-400/20 flex items-center justify-center text-indigo-400 text-xs font-bold shrink-0">
                    {v.num}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">{v.name}</div>
                    <div className="text-xs text-indigo-300/60 mt-0.5 leading-snug">{v.description}</div>
                    <div className="text-xs text-emerald-400/70 mt-1">Best for: {v.bestFor}</div>
                  </div>
                </div>
                <ArrowRight size={16} className="text-indigo-400/40 group-hover:text-indigo-400 transition-colors shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        {/* Approach 2 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-400/40 transition-colors">
          <div className="p-6 border-b border-white/10">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center shrink-0">
                <Layers size={22} className="text-cyan-400" />
              </div>
              <div>
                <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-1">Approach 2</div>
                <h2 className="text-xl font-bold text-white mb-2">Pod-Level + Global Discovery</h2>
                <p className="text-indigo-200/70 text-sm leading-relaxed">
                  Teams work within Pods as their primary unit. Discover Research is a global hub that aggregates insights across all pods and teams. Users navigate by pod but discover globally.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { label: 'Data Isolation', value: 'Per pod' },
                { label: 'Switching', value: 'Pod navigation' },
                { label: 'Discover', value: 'Org-wide global' },
              ].map(item => (
                <div key={item.label} className="bg-white/5 rounded-lg p-2.5">
                  <div className="text-xs text-cyan-300/60 mb-0.5">{item.label}</div>
                  <div className="text-xs font-semibold text-white">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="divide-y divide-white/5">
            {approach2Variations.map(v => (
              <Link
                key={v.num}
                href={v.href}
                className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-white/5 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-400/20 flex items-center justify-center text-cyan-400 text-xs font-bold shrink-0">
                    {v.num}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">{v.name}</div>
                    <div className="text-xs text-indigo-300/60 mt-0.5 leading-snug">{v.description}</div>
                    <div className="text-xs text-emerald-400/70 mt-1">Best for: {v.bestFor}</div>
                  </div>
                </div>
                <ArrowRight size={16} className="text-cyan-400/40 group-hover:text-cyan-400 transition-colors shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 py-8 text-center">
        <p className="text-indigo-300/40 text-sm">Marvin × HP — Internal Prototype Review · April 2025</p>
      </div>
    </div>
  )
}
