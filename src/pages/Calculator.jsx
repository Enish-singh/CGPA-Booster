import { useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Calculator as CalculatorIcon, Layers } from 'lucide-react'
import WeightedCalculator from '../components/WeightedCalculator'

const tabs = [
  { id: 'sgpa', label: 'SGPA Calculator', icon: CalculatorIcon },
  { id: 'cgpa', label: 'CGPA Calculator', icon: Layers },
]

export default function Calculator() {
  const [params, setParams] = useSearchParams()
  const active = params.get('tab') === 'cgpa' ? 1 : 0
  const buttons = useRef([])

  function selectTab(index) {
    if (index !== active) setParams({ tab: tabs[index].id })
  }

  function handleTabKey(event, index) {
    const nextTabs = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }
    if (!Object.hasOwn(nextTabs, event.key)) return

    event.preventDefault()
    const next = nextTabs[event.key]
    selectTab(next)
    buttons.current[next]?.focus()
  }

  return (
    <div className="shell py-8 sm:py-11">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Grade Calculator</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">Calculate your semester or cumulative average on a 10-point scale.</p>

      <div role="tablist" aria-label="Calculator type" className="my-6 grid max-w-md grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1">
        {tabs.map(({ id, label, icon: Icon }, index) => (
          <button
            key={id}
            ref={(button) => { buttons.current[index] = button }}
            type="button"
            id={`tab-${id}`}
            role="tab"
            aria-selected={active === index}
            aria-controls={`panel-${id}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => selectTab(index)}
            onKeyDown={(event) => handleTabKey(event, index)}
            className={`flex min-h-11 items-center justify-center gap-1.5 rounded-lg px-1.5 py-2 text-sm font-bold sm:px-3 ${
              active === index ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Icon size={16} className="hidden shrink-0 min-[370px]:block" aria-hidden="true" /> {label}
          </button>
        ))}
      </div>

      {tabs.map(({ id }, index) => (
        <div key={id} role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} hidden={active !== index}>
          <WeightedCalculator tool={id} />
        </div>
      ))}
    </div>
  )
}
