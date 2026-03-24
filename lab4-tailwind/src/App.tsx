import { useState, useEffect } from 'react'
import UIKit from './UIKit'
import Portfolio from './Portfolio'
import { fetchProjects } from './services/projectService'
import type { Project } from './types/project'

type Page = 'portfolio' | 'uikit'

function App() {
  const [dark, setDark] = useState<boolean>(false)
  const [page, setPage] = useState<Page>('portfolio')
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchProjects()
      .then(setProjects)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const toggleDark = () => {
    setDark((prev) => !prev)
    document.documentElement.classList.toggle('dark')
  }

  return (
    <div>
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        <button
          onClick={() => setPage(page === 'portfolio' ? 'uikit' : 'portfolio')}
          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-2 rounded-full shadow-lg text-sm hover:scale-110 transition-transform"
        >
          {page === 'portfolio' ? 'UI Kit' : 'Portföy'}
        </button>
        <button
          onClick={toggleDark}
          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
          aria-label="Tema değiştir"
        >
          {dark ? '☀️' : '🌙'}
        </button>
      </div>

      {page === 'portfolio' ? (
        <Portfolio projects={projects} loading={loading} error={error} />
      ) : (
        <UIKit />
      )}
    </div>
  )
}

export default App
