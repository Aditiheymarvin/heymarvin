'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ChevronDown, ChevronUp, Info, ArrowLeft, ExternalLink } from 'lucide-react'

// ─── Annotation Banner ────────────────────────────────────────────────────────

interface AnnotationProps {
  approach: 1 | 2
  variationNum: number
  variationName: string
  pattern: string
  justification: string
  bestFor: string
  tradeoffs: string
}

export function AnnotationBanner({
  approach,
  variationNum,
  variationName,
  pattern,
  justification,
  bestFor,
  tradeoffs,
}: AnnotationProps) {
  const [expanded, setExpanded] = useState(false)
  const approachLabel = approach === 1 ? 'Workspace-Level' : 'Pod-Level + Global Discovery'
  const approachColor = approach === 1 ? 'from-indigo-600 to-violet-600' : 'from-cyan-600 to-teal-600'
  const badgeColor = approach === 1 ? 'bg-indigo-100 text-indigo-700' : 'bg-cyan-100 text-cyan-700'

  return (
    <div className="bg-white border-b border-gray-200 shadow-sm print:hidden">
      <div className="max-w-screen-2xl mx-auto px-4 py-3 flex items-center gap-4">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors shrink-0"
        >
          <ArrowLeft size={14} />
          All Prototypes
        </Link>

        <div className="w-px h-5 bg-gray-200" />

        <div className="flex items-center gap-2 min-w-0">
          <span className={`shrink-0 text-xs font-semibold px-2 py-0.5 rounded-full ${badgeColor}`}>
            Approach {approach}: {approachLabel}
          </span>
          <span className="text-gray-400 text-sm hidden sm:block">·</span>
          <span className="text-sm font-semibold text-gray-900 truncate hidden sm:block">
            V{variationNum} — {variationName}
          </span>
        </div>

        <div className="ml-auto flex items-center gap-2 shrink-0">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg px-3 py-1.5 transition-colors"
          >
            <Info size={13} />
            {expanded ? 'Hide' : 'Why this pattern'}
            {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-gray-100 bg-gradient-to-r from-gray-50 to-white">
          <div className="max-w-screen-2xl mx-auto px-4 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Pattern</div>
              <div className="text-gray-700">{pattern}</div>
            </div>
            <div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Justification</div>
              <div className="text-gray-700">{justification}</div>
            </div>
            <div className="space-y-2">
              <div>
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Best For</div>
                <div className="text-gray-700">{bestFor}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Trade-offs</div>
                <div className="text-gray-700">{tradeoffs}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Avatar ───────────────────────────────────────────────────────────────────

interface AvatarProps {
  initials: string
  color?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  className?: string
}

export function Avatar({ initials, color = 'bg-indigo-500', size = 'md', className = '' }: AvatarProps) {
  const sizes = { xs: 'w-5 h-5 text-[9px]', sm: 'w-7 h-7 text-xs', md: 'w-8 h-8 text-sm', lg: 'w-10 h-10 text-base' }
  return (
    <div className={`${sizes[size]} ${color} rounded-full flex items-center justify-center text-white font-semibold shrink-0 ${className}`}>
      {initials}
    </div>
  )
}

// ─── Badge ────────────────────────────────────────────────────────────────────

interface BadgeProps {
  label: string
  color?: string
  size?: 'xs' | 'sm'
  className?: string
}

export function Badge({ label, color = 'bg-gray-100 text-gray-600', size = 'sm', className = '' }: BadgeProps) {
  const sizes = { xs: 'text-[10px] px-1.5 py-0.5', sm: 'text-xs px-2 py-0.5' }
  return (
    <span className={`inline-flex items-center font-medium rounded-full ${color} ${sizes[size]} ${className}`}>
      {label}
    </span>
  )
}

// ─── StatusDot ────────────────────────────────────────────────────────────────

export function StatusDot({ status }: { status: 'active' | 'completed' | 'paused' }) {
  const colors = {
    active: 'bg-emerald-500',
    completed: 'bg-gray-400',
    paused: 'bg-amber-400',
  }
  return <span className={`inline-block w-1.5 h-1.5 rounded-full ${colors[status]} shrink-0`} />
}

// ─── SentimentDot ─────────────────────────────────────────────────────────────

export function SentimentBar({ sentiment }: { sentiment: 'positive' | 'negative' | 'neutral' }) {
  const colors = {
    positive: 'bg-emerald-500',
    negative: 'bg-rose-500',
    neutral: 'bg-amber-400',
  }
  return <span className={`inline-block w-1 h-8 rounded-full ${colors[sentiment]} shrink-0`} />
}

// ─── SearchInput ──────────────────────────────────────────────────────────────

import { Search } from 'lucide-react'

interface SearchInputProps {
  placeholder?: string
  value?: string
  onChange?: (v: string) => void
  className?: string
}

export function SearchInput({ placeholder = 'Search...', value = '', onChange, className = '' }: SearchInputProps) {
  return (
    <div className={`relative ${className}`}>
      <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
      <input
        type="text"
        value={value}
        onChange={e => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-8 pr-3 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 placeholder-gray-400"
      />
    </div>
  )
}

// ─── MarvinLogo ───────────────────────────────────────────────────────────────

export function MarvinLogo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const sizes = { sm: 'w-6 h-6 text-xs', md: 'w-8 h-8 text-sm' }
  return (
    <div className={`${sizes[size]} bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shrink-0`}>
      M
    </div>
  )
}

// ─── NotifBell ────────────────────────────────────────────────────────────────

import { Bell } from 'lucide-react'

export function NotifBell() {
  return (
    <button className="relative w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors">
      <Bell size={16} className="text-gray-500" />
      <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
    </button>
  )
}
