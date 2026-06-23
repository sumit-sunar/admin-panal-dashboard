import Sidebar from './components/Layout/Sidebar'
import Header from './components/Layout/Header'
import { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard/Dashboard'

function App() {
  const [sideBarCollapsed, setSideBarCollapsed] = useState(false)
  const [currentPage, setCurrentPage] = useState("dashboard")
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem('theme')
      if (saved) return saved === 'dark'
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    } catch (e) {
      return false
    }
  })

  useEffect(() => {
    try {
      if (isDark) document.documentElement.classList.add('dark')
      else document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', isDark ? 'dark' : 'light')
    } catch (e) {
      // ignore
    }
  }, [isDark])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500">
      <div className="flex h-screen overflow-hidden">

        {/* Left — Sidebar */}
        <Sidebar
          collapsed={sideBarCollapsed}
          onToggle={() => setSideBarCollapsed(!sideBarCollapsed)}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />

        {/* Right — Header + Main stacked vertically */}
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          <Header
            onToggle={() => setSideBarCollapsed(!sideBarCollapsed)}
            isDark={isDark}
            onThemeToggle={() => setIsDark(d => !d)}
          />

          {/*  main is now INSIDE the right column, below Header */}
          <main className='flex-1 overflow-y-auto bg-transparent min-h-0'>
            <div className='p-6 space-y-6'>
              {currentPage === "dashboard" && <Dashboard />}
            </div>
          </main>

        </div>
      </div>
    </div>
  )
}

export default App