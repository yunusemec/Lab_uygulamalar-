import { useState } from 'react'
import UIKit from './UIKit'
import Portfolio from './Portfolio'

function App() {
  const [dark, setDark] = useState(false)
  const [page, setPage] = useState('portfolio')

  const toggleDark = () => {
    setDark(!dark)
    document.documentElement.classList.toggle('dark')
  }

  return (
    <div>
      {/* Tema ve sayfa geçiş butonları */}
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

      {page === 'portfolio' ? <Portfolio /> : <UIKit />}
    </div>
  )
}

export default App