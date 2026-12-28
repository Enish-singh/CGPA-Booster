import { ArrowRight, BookOpen, Calculator, Layers, Target } from 'lucide-react'
import { Link } from 'react-router-dom'

const tools = [
  {
    title: 'SGPA Calculator',
    description: 'Find your semester average using each subject’s credits and grade points.',
    to: '/calculator?tab=sgpa',
    icon: Calculator,
  },
  {
    title: 'CGPA Calculator',
    description: 'Combine your semester SGPAs into a single credit-weighted average.',
    to: '/calculator?tab=cgpa',
    icon: Layers,
  },
  {
    title: 'CGPA Booster',
    description: 'See the average you’ll need over your remaining credits to reach your target.',
    to: '/booster',
    icon: Target,
  },
]

const steps = [
  { title: 'Enter credits and grades', text: 'Add your subjects or completed semesters.', icon: BookOpen },
  { title: 'Calculate your average', text: 'See your result and total credits.', icon: Calculator },
  { title: 'Plan your target', text: 'Check what grades you’ll need going forward.', icon: Target },
]

export default function Home() {
  return (
    <>
      <section className="border-b border-blue-100 bg-blue-50/80">
        <div className="shell grid items-center gap-8 py-11 sm:py-15 md:grid-cols-[1.12fr_1fr] lg:gap-16 lg:py-[76px]">
          <div>
            <h1 className="max-w-xl text-[2.6rem] leading-[1.08] font-bold tracking-[-0.05em] sm:text-5xl lg:text-[3.65rem]">
              Calculate your grades. <span className="block text-blue-700">Plan your goals.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-slate-600 lg:text-lg">
              Calculate your SGPA and CGPA, then find the average you need to reach your target.
            </p>
            <div className="mt-7 grid gap-3 min-[430px]:flex min-[430px]:flex-wrap">
              <Link to="/calculator" className="button button-primary px-5">
                Get Started <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/booster" className="button button-secondary px-5">
                <Target size={17} aria-hidden="true" /> Plan My Target
              </Link>
            </div>
          </div>
          <Example />
        </div>
      </section>

      <section className="shell py-10 sm:py-12" aria-labelledby="tools-heading">
        <h2 id="tools-heading" className="text-2xl font-bold tracking-tight">Choose a tool</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {tools.map(({ title, description, to, icon: Icon }) => (
            <Link key={title} to={to} className="panel group flex flex-col p-5 hover:border-blue-300 hover:shadow-md">
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-blue-50 text-blue-700">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <ArrowRight size={19} className="text-slate-500 group-hover:text-blue-700" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-lg font-bold">{title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-slate-600">{description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="shell pb-11" aria-labelledby="steps-heading">
        <div className="border-t border-slate-200 pt-7">
          <h2 id="steps-heading" className="text-xl font-bold tracking-tight">How it works</h2>
          <ol className="mt-5 grid gap-5 md:grid-cols-3">
            {steps.map(({ title, text, icon: Icon }) => (
              <li key={title} className="flex gap-3">
                <Icon size={19} className="mt-0.5 shrink-0 text-blue-700" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold">{title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}

function Example() {
  return (
    <figure className="panel min-w-0 p-5 shadow-blue-950/5 sm:p-6">
      <figcaption className="flex items-center gap-2.5 text-sm font-bold">
        <Target size={19} className="text-blue-700" aria-hidden="true" /> Target planning example
      </figcaption>
      <dl className="mt-5 grid grid-cols-2 divide-x divide-slate-200 rounded-xl bg-slate-50 py-3.5">
        <div className="min-w-0 px-3 sm:px-4">
          <dt className="text-xs font-semibold text-slate-600">Current CGPA</dt>
          <dd className="mt-1 text-2xl font-bold tracking-tight tabular-nums">7.70</dd>
        </div>
        <div className="min-w-0 px-3 sm:px-4">
          <dt className="text-xs font-semibold text-slate-600">Target CGPA</dt>
          <dd className="mt-1 text-2xl font-bold tracking-tight text-blue-700 tabular-nums">8.50</dd>
        </div>
      </dl>
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
        <p className="text-sm font-semibold">Required future average</p>
        <p className="text-lg font-bold text-blue-700 tabular-nums">9.30 <span className="text-xs font-medium text-slate-600">/ 10</span></p>
      </div>
      <div className="mt-2 h-2 rounded-full bg-blue-100" aria-hidden="true">
        <div className="h-full w-[93%] rounded-full bg-blue-600" />
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-600">Example with 40 completed credits and 40 remaining.</p>
    </figure>
  )
}
