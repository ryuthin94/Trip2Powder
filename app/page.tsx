import { ClipboardList, CheckSquare, Megaphone, Info, DollarSign, Save } from 'lucide-react'

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto">
      <section className="text-center py-16 px-4">
        <h2 className="text-5xl font-extrabold mb-6 tracking-tight text-gray-900 dark:text-white">
          Welcome to <span className="text-ski">Trip2Powder Beta</span>
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Plan your ski trip with confidence. Estimate costs, manage packing essentials, and stay organized entirely in your browser.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 mb-16">
          <a href="/planner" className="group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:border-ski transition-all duration-300 flex flex-col items-center">
            <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-full mb-6 group-hover:scale-110 transition-transform">
              <ClipboardList className="w-8 h-8 text-ski" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Trip Planner</h3>
            <p className="text-gray-600 dark:text-gray-400 text-center">Start charting your next ski adventure and see estimated costs.</p>
          </a>
          
          <a href="/checklist" className="group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:border-blue-500 transition-all duration-300 flex flex-col items-center">
            <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-full mb-6 group-hover:scale-110 transition-transform">
              <CheckSquare className="w-8 h-8 text-blue-500" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Checklist</h3>
            <p className="text-gray-600 dark:text-gray-400 text-center">Track your gear to ensure you don't forget the essentials.</p>
          </a>
          
          <a href="/patch-notes" className="group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:border-purple-500 transition-all duration-300 flex flex-col items-center">
            <div className="bg-purple-50 dark:bg-purple-900/30 p-4 rounded-full mb-6 group-hover:scale-110 transition-transform">
              <Megaphone className="w-8 h-8 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Patch Notes</h3>
            <p className="text-gray-600 dark:text-gray-400 text-center">Stay up to date with new features and fixes.</p>
          </a>
        </div>

        <section className="text-left bg-gradient-to-br from-ice-blue to-white dark:from-gray-800 dark:to-gray-900 p-10 rounded-2xl border border-blue-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Info className="w-8 h-8 text-ski" />
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">About Trip2Powder Beta</h3>
          </div>
          
          <p className="text-lg mb-6 leading-relaxed text-gray-700 dark:text-gray-300">
            Trip2Powder is a modern, lightweight web-based ski trip planning tool designed for students, beginner skiers, and casual travelers. It combines trip planning, cost estimation, preparation checklists, and notes in one unified interface.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="flex items-start gap-3">
              <DollarSign className="w-6 h-6 text-green-600 shrink-0 mt-1" />
              <div>
                <strong className="block text-gray-900 dark:text-white">Smart Cost Breakdown</strong>
                <span className="text-gray-600 dark:text-gray-400">Automatic cost distribution based on your trip details.</span>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <CheckSquare className="w-6 h-6 text-blue-500 shrink-0 mt-1" />
              <div>
                <strong className="block text-gray-900 dark:text-white">Pre-built Packing Checklist</strong>
                <span className="text-gray-600 dark:text-gray-400">Essential ski gear lists to keep you fully prepared.</span>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Save className="w-6 h-6 text-indigo-500 shrink-0 mt-1" />
              <div>
                <strong className="block text-gray-900 dark:text-white">Local Convenience</strong>
                <span className="text-gray-600 dark:text-gray-400">No login required. Plans are saved safely in your browser.</span>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Megaphone className="w-6 h-6 text-purple-500 shrink-0 mt-1" />
              <div>
                <strong className="block text-gray-900 dark:text-white">Transparent Updates</strong>
                <span className="text-gray-600 dark:text-gray-400">Clear patch notes to track our active development cycle.</span>
              </div>
            </div>
          </div>
          
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700/50 p-4 rounded-lg inline-block">
            <p className="text-sm text-yellow-800 dark:text-yellow-200 font-medium">
              <span className="mr-2 uppercase tracking-wide text-xs bg-yellow-200 dark:bg-yellow-800 text-yellow-900 dark:text-yellow-100 px-2 py-1 rounded-sm">Beta Status</span>
              This is version 0.1.0. Check the Patch Notes to see what's new!
            </p>
          </div>
        </section>
      </section>
    </div>
  )
}
