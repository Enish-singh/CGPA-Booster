import { useState } from 'react'
import { flushSync } from 'react-dom'
import { CircleAlert, CircleCheck, Info } from 'lucide-react'
import { focusFirstError, FormActions, FormField } from '../components/FormControls'
import { ResultCard, ResultDetail, ResultNumber } from '../components/ResultCard'
import { useDraft } from '../hooks/useDraft'
import { calculateBooster, formatRequiredAverage } from '../utils/calculations'
import { validateNumber } from '../utils/validation'

const fields = [
  { name: 'current', label: 'Current CGPA', placeholder: 'e.g. 7.70', type: 'grade' },
  { name: 'target', label: 'Target CGPA', placeholder: 'e.g. 8.50', type: 'grade' },
  { name: 'completed', label: 'Completed credits', placeholder: 'e.g. 40', type: 'credits' },
  { name: 'remaining', label: 'Remaining credits', placeholder: 'e.g. 40', type: 'remainingCredits' },
]

const initialDraft = { current: '', target: '', completed: '', remaining: '' }

function isBoosterDraft(value) {
  return Boolean(value && fields.every(({ name }) => typeof value[name] === 'string'))
}

export default function Booster() {
  const [draft, updateDraft, resetDraft] = useDraft('booster', initialDraft, isBoosterDraft)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [formError, setFormError] = useState('')

  function clearFeedback() {
    setResult(null)
    setErrors({})
    setFormError('')
  }

  function calculate(event) {
    event.preventDefault()
    const nextErrors = {}
    for (const { name, type } of fields) {
      const error = validateNumber(draft[name], type)
      if (error) nextErrors[name] = error
    }

    if (Object.keys(nextErrors).length) {
      flushSync(() => setErrors(nextErrors))
      focusFirstError(event.currentTarget, nextErrors)
      return
    }

    const calculation = calculateBooster(draft)
    setResult(calculation)
    setFormError(calculation ? '' : 'These values are too large to calculate. Enter smaller credit values.')
  }

  return (
    <div className="shell py-8 sm:py-11">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">CGPA Booster</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">Find the average you need over your remaining credits to reach your target CGPA.</p>

      <div className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">
          <form noValidate onSubmit={calculate} className="panel p-4 sm:p-6">
            <h2 className="text-lg font-bold">Your academic details</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">Use CGPAs on a 10-point scale and enter credits as whole numbers.</p>
            <div className="my-5 grid gap-4 sm:grid-cols-2">
              {fields.map(({ name, label, placeholder, type }) => (
                <FormField
                  key={name}
                  name={name}
                  label={label}
                  placeholder={placeholder}
                  inputMode={type === 'grade' ? 'decimal' : 'numeric'}
                  value={draft[name]}
                  error={errors[name]}
                  onChange={(value) => { updateDraft({ ...draft, [name]: value }); clearFeedback() }}
                  required
                />
              ))}
            </div>
            <div role="alert">
              {formError && <p className="mb-3 text-sm text-red-700">{formError}</p>}
              {Object.keys(errors).length > 0 && <span className="sr-only">Check the highlighted fields.</span>}
            </div>
            <FormActions calculateLabel="Calculate Required SGPA" onReset={() => { resetDraft(); clearFeedback() }} />
          </form>

          <aside className="flex gap-2.5 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
            <Info size={18} className="mt-0.5 shrink-0 text-blue-700" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-blue-950">About this estimate</h2>
              <p className="mt-1 text-sm leading-6 text-slate-700">
                Credit weights, institutional grading policies, and the precision of your reported CGPA affect this estimate. Reaching your target depends on your future grades.
              </p>
            </div>
          </aside>
        </div>

        <ResultCard title="Target projection" emptyMessage="Enter your CGPAs and credits to see the required average and your maximum possible final CGPA.">
          {result && <BoosterResult result={result} />}
        </ResultCard>
      </div>
    </div>
  )
}

function BoosterResult({ result }) {
  const StatusIcon = result.feasible ? CircleCheck : CircleAlert

  return (
    <>
      <dl>
        <ResultNumber
          label="Minimum future average SGPA"
          value={formatRequiredAverage(result.requiredAverage)}
          note="Estimated minimum, rounded up to two decimals."
        />
        <ResultDetail label="Maximum possible final CGPA" value={result.maximumCgpa.toFixed(2)} />
        <ResultDetail label="Current CGPA" value={result.currentCgpa.toFixed(2)} />
        <ResultDetail label="Target CGPA" value={result.targetCgpa.toFixed(2)} />
      </dl>
      <div className={`mt-4 flex gap-2 rounded-lg p-3 text-sm font-semibold ${
        result.feasible ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
      }`}>
        <StatusIcon size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
        <p>{result.feasible ? 'Target is mathematically achievable' : 'Target exceeds the maximum achievable CGPA.'}</p>
      </div>
      {result.requiredAverage < 0 && (
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Under these assumptions, you can reach your target even with a future average of zero.
        </p>
      )}
      <p className="mt-3 text-sm leading-6 text-slate-600">
        The maximum assumes a future average of 10.00.
      </p>
    </>
  )
}
