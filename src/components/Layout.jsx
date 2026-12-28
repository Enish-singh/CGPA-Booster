import { GraduationCap } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="shell flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:py-3.5">
        <Link to="/" className="inline-flex w-fit items-center gap-2.5 rounded-lg font-bold tracking-tight">
          <span className="grid size-9 place-items-center rounded-lg bg-blue-600 text-white">
            <GraduationCap size={21} aria-hidden="true" />
          </span>
          CGPA Booster
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap gap-1 sm:gap-2">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/calculator">Calculator</NavItem>
          <NavItem to="/booster">Booster</NavItem>
        </nav>
      </div>
    </header>
  )
}

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold sm:px-4 ${
          isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }`
      }
    >
      {children}
    </NavLink>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="shell flex flex-col gap-2 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <Link to="/" className="w-fit rounded font-bold text-slate-900">CGPA Booster</Link>
        <p className="text-slate-600">Based on a 10-point, credit-weighted grading scale. For planning only.</p>
      </div>
    </footer>
  )
}
