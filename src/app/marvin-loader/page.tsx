'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { FloatingMarvin } from '@/components/FloatingMarvin'

export default function MarvinLoaderPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-8 p-6">
      <Link
        href="/"
        className="fixed top-4 left-4 flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors"
      >
        <ArrowLeft size={14} />
        All Prototypes
      </Link>

      <div className="flex flex-col sm:flex-row gap-6">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-16 flex flex-col items-center gap-3">
          <FloatingMarvin size={220} />
          <span className="text-xs text-gray-400">Live component</span>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-16 flex flex-col items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/marvin-floating.gif" alt="Floating Marvin loading animation" width={220} height={220} />
          <span className="text-xs text-gray-400">GIF export</span>
        </div>
      </div>

      <div className="text-center max-w-md">
        <h1 className="text-lg font-semibold text-gray-900">Floating Marvin</h1>
        <p className="text-sm text-gray-500 mt-1">
          Figma: Workspaces — node 1021:1791. Grab the looping GIF at{' '}
          <a href="/marvin-floating.gif" className="text-indigo-600 hover:underline" download>
            /marvin-floating.gif
          </a>{' '}
          for use in docs, Slack, and READMEs.
        </p>
      </div>
    </div>
  )
}
