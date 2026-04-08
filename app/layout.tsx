import type { Metadata } from 'next'
import './globals.css'
import { MountainSnow } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Trip2Powder - Ski Trip Planning Made Easy',
  description: 'Plan your ski trip efficiently with cost estimation, checklists, and notes in one place.',
  keywords: 'ski, trip planning, budget, travel, checklist',
  authors: [{ name: 'Trip2Powder Team' }],
  openGraph: {
    title: 'Trip2Powder Beta',
    description: 'Simple, lightweight ski trip planning tool',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-snow-white text-gray-900 dark:bg-powder-dark dark:text-gray-100 min-h-screen flex flex-col">
        <nav className="bg-ski text-white shadow-md sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2 hover:opacity-90 transition">
              <MountainSnow className="w-8 h-8" />
              <h1 className="text-2xl font-bold tracking-tight">Trip2Powder Beta</h1>
            </a>
            <div className="hidden md:flex gap-6 text-sm font-medium">
              <a href="/planner" className="hover:text-ice-blue transition">Planner</a>
              <a href="/checklist" className="hover:text-ice-blue transition">Checklist</a>
              <a href="/patch-notes" className="hover:text-ice-blue transition">Patch Notes</a>
            </div>
          </div>
        </nav>
        <main className="container mx-auto px-4 py-8 flex-grow">
          {children}
        </main>
        <footer className="bg-gray-100 dark:bg-gray-900 text-center py-8 mt-12 text-gray-600 dark:text-gray-400 border-t dark:border-gray-800">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MountainSnow className="w-5 h-5 opacity-50" />
            <p>&copy; 2026 Trip2Powder. Open source & locally stored.</p>
          </div>
          <div className="flex justify-center gap-4 text-sm font-medium">
            <a href="/patch-notes" className="hover:text-ski dark:hover:text-blue-400 transition">Patch Notes</a>
            <span className="opacity-30">•</span>
            <a href="https://github.com/yourusername/Trip2Powder" className="hover:text-ski dark:hover:text-blue-400 transition">GitHub</a>
          </div>
        </footer>
      </body>
    </html>
  )
}
