import { PatchNote } from '@/lib/types'
import { Megaphone, Map, Calendar, Sparkles, TrendingUp, Bug } from 'lucide-react'

const patchNotes: PatchNote[] = [
  {
    version: '0.1.0',
    releaseDate: '2026-04-08',
    features: [
      'Trip Planner Form with core inputs (destination, dates, ski days)',
      'Cost Estimator with automatic calculation',
      'Results Summary with cost breakdown',
      'Preparation Checklist with 25+ items',
      'Notes Section for personal trip details',
      'Local Storage for browser-based trip saving',
      'Responsive design for mobile and desktop',
    ],
    improvements: [
      'Clean and intuitive user interface',
      'Dark mode support',
      'Fast page load times',
      'Tailwind CSS for styling',
    ],
    bugFixes: [],
  },
]

export default function PatchNotesPage() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
        <Megaphone className="w-8 h-8 text-ski" />
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">Patch Notes</h2>
      </div>
      
      <p className="text-lg text-gray-600 dark:text-gray-400 mb-12">
        Track all updates, improvements, and new features as Trip2Powder grows. We continuously deploy changes to make your trip planning better!
      </p>

      <div className="space-y-10">
        {patchNotes.map((patch) => (
          <div key={patch.version} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-6 border-b border-gray-100 dark:border-gray-700/50">
              <div className="flex items-center gap-4">
                <span className="bg-ski text-white font-mono font-bold text-sm px-3 py-1 rounded-full uppercase tracking-widest text-lg">
                  v{patch.version}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 font-medium mt-4 sm:mt-0">
                <Calendar className="w-4 h-4 opacity-70" />
                Released {new Date(patch.releaseDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>

            {patch.features.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-emerald-500" />
                  <h4 className="font-bold text-lg text-gray-900 dark:text-gray-100 tracking-wide">New Features</h4>
                </div>
                <ul className="space-y-3">
                  {patch.features.map((feature, idx) => (
                    <li key={idx} className="flex gap-3 text-gray-700 dark:text-gray-300">
                      <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2.5" />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {patch.improvements.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-blue-500" />
                  <h4 className="font-bold text-lg text-gray-900 dark:text-gray-100 tracking-wide">Improvements</h4>
                </div>
                <ul className="space-y-3">
                  {patch.improvements.map((improvement, idx) => (
                    <li key={idx} className="flex gap-3 text-gray-700 dark:text-gray-300">
                      <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-blue-500 mt-2.5" />
                      <span className="leading-relaxed">{improvement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {patch.bugFixes.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Bug className="w-5 h-5 text-amber-500" />
                  <h4 className="font-bold text-lg text-gray-900 dark:text-gray-100 tracking-wide">Bug Fixes</h4>
                </div>
                <ul className="space-y-3">
                  {patch.bugFixes.map((bugFix, idx) => (
                    <li key={idx} className="flex gap-3 text-gray-700 dark:text-gray-300">
                      <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-amber-500 mt-2.5" />
                      <span className="leading-relaxed">{bugFix}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-16 p-10 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/10 dark:to-blue-900/10 border border-indigo-100 dark:border-indigo-800/30 rounded-3xl">
        <div className="flex items-center gap-3 mb-8">
          <Map className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">Future Roadmap</h3>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/60 dark:bg-gray-800/40 p-6 rounded-2xl border border-white/80 dark:border-gray-700/50 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-2">Phase 2</div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Enhanced Beta</h4>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">Mobile optimization, resort presets, dark mode improvements, trip comparison, PDF export</p>
          </div>
          
          <div className="bg-white/60 dark:bg-gray-800/40 p-6 rounded-2xl border border-white/80 dark:border-gray-700/50 shadow-sm relative overflow-hidden">
            <div className="text-xs font-bold uppercase tracking-widest text-blue-500 mb-2">Phase 3</div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Advanced Features</h4>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">Cloud save, weather integration, maps, shareable links, collaborative planning, cost splitting</p>
          </div>
          
          <div className="bg-white/60 dark:bg-gray-800/40 p-6 rounded-2xl border border-white/80 dark:border-gray-700/50 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-widest text-purple-500 mb-2">Phase 4</div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Platform Expansion</h4>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">Native mobile apps, hotel booking, flight search, payments integration</p>
          </div>
        </div>
      </div>
    </div>
  )
}
