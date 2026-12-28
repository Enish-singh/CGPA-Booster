import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Footer, Navbar } from './components/Layout'
import Home from './pages/Home'
import Calculator from './pages/Calculator'
import Booster from './pages/Booster'

const titles = {
  '/': 'CGPA Booster',
  '/calculator': 'Calculator | CGPA Booster',
  '/booster': 'Target Planner | CGPA Booster',
}

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = titles[pathname] ?? titles['/']
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:m-2 focus:rounded-lg focus:bg-white focus:p-3">
        Skip to main content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/booster" element={<Booster />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
