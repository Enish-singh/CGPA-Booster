import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Plus, Trash2 } from 'lucide-react'
import { useDraft } from '../hooks/useDraft'
import { calculateWeightedAverage } from '../utils/calculations'
import { validateNumber } from '../utils/validation'
import { focusFirstError, FormActions, FormField } from './FormControls'
import { ResultCard, ResultDetail, ResultNumber } from './ResultCard'

const emptyRow = { name: '', credits: '', grade: '' }
const initialRows = [emptyRow, emptyRow]

function isRowsDraft(value) {
  return Array.isArray(value) && value.length > 0 && value.every((row) =>
    row && ['name', 'credits', 'grade'].every((field) => typeof row[field] === 'string'),
  )
}

export default function WeightedCalculator({ tool }) {
  const [rows, updateDraft, resetDraft] = useDraft(tool, initialRows, isRowsDraft)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [formError, setFormError] = useState('')
  const addButton = useRef(null)
  const isSgpa = tool === 'sgpa'
  const measure = tool.toUpperCase()
  const rowName = isSgpa ? 'Subject' : 'Semester'
  const gradeLabel = isSgpa ? 'Grade point' : 'SGPA'
  const weightedLabel = isSgpa ? 'Weighted grade points' : 'Cumulative weighted grade points'

  function clearFeedback() {
    setResult(null)
    setErrors({})
    setFormError('')
  }

  function changeRows(nextRows) {
    updateDraft(nextRows)
    clearFeedback()
  }

  function changeField(index, field, value) {
    changeRows(rows.map((row, position) => position === index ? { ...row, [field]: value } : row))
  }

  function removeRow(index) {
    changeRows(rows.filter((_, position) => position !== index))
    addButton.current?.focus()
  }

  function calculate(event) {
    event.preventDefault()
    const nextErrors = {}
    rows.forEach(({ credits, grade }, index) => {
      const creditsError = validateNumber(credits, 'credits')
      const gradeError = validateNumber(grade, 'grade')
      if (creditsError) nextErrors[`credits-${index}`] = creditsError
      if (gradeError) nextErrors[`grade-${index}`] = gradeError
    })

    if (Object.keys(nextErrors).length) {
      flushSync(() => setErrors(nextErrors))
      focusFirstError(event.currentTarget, nextErrors)
      return
    }

    const calculation = calculateWeightedAverage(rows)
    setResult(calculation)
    setFormError(calculation ? '' : 'These values are too large to calculate. Enter smaller credit values.')
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
      <form noValidate onSubmit={calculate} className="panel min-w-0 p-4 sm:p-6">
        <h2 className="text-lg font-bold">{isSgpa ? 'Subjects' : 'Semesters'}</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          {isSgpa ? 'Enter credits and a grade point for each subject.' : 'Enter completed credits and SGPA for each semester.'}
        </p>

        <div className="mt-5 space-y-3">
          {rows.map((row, index) => {
            const label = `${rowName} ${index + 1}`
            return (
              <fieldset key={index} aria-label={label} className="min-w-0 rounded-xl border border-slate-200 bg-slate-50/80 p-3 sm:p-4">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-sm font-bold">{label}</span>
                  <button
                    type="button"
                    onClick={() => removeRow(index)}
                    disabled={rows.length === 1}
                    aria-label={`Remove ${label}`}
                    className="grid size-11 shrink-0 place-items-center rounded-lg text-slate-600 enabled:hover:bg-red-50 enabled:hover:text-red-700 disabled:opacity-45"
                  >
                    <Trash2 size={17} aria-hidden="true" />
                  </button>
                </div>
                <div className={`grid gap-3 sm:grid-cols-2 ${isSgpa ? 'xl:grid-cols-[1.25fr_1fr_1fr]' : ''}`}>
                  {isSgpa && (
                    <div className="sm:col-span-2 xl:col-span-1">
                      <FormField label={<>Name <span className="font-normal text-slate-600">(optional)</span></>} name={`name-${index}`} value={row.name} placeholder={label} onChange={(value) => changeField(index, 'name', value)} />
                    </div>
                  )}
                  <FormField label="Credits" name={`credits-${index}`} value={row.credits} error={errors[`credits-${index}`]} inputMode="numeric" placeholder="e.g. 4" required onChange={(value) => changeField(index, 'credits', value)} />
                  <FormField label={gradeLabel} name={`grade-${index}`} value={row.grade} error={errors[`grade-${index}`]} inputMode="decimal" placeholder="0–10" required onChange={(value) => changeField(index, 'grade', value)} />
                </div>
              </fieldset>
            )
          })}
        </div>

        <button ref={addButton} type="button" onClick={() => changeRows([...rows, emptyRow])} className="button button-secondary my-4 w-full text-blue-700 min-[450px]:w-auto">
          <Plus size={18} aria-hidden="true" /> Add {rowName}
        </button>
        <div role="alert">
          {formError && <p className="mb-3 text-sm text-red-700">{formError}</p>}
          {Object.keys(errors).length > 0 && <span className="sr-only">Check the highlighted fields.</span>}
        </div>
        <FormActions calculateLabel={`Calculate ${measure}`} onReset={() => { resetDraft(); clearFeedback() }} />
      </form>

      <div className="min-w-0 space-y-4">
        <ResultCard title={`${measure} result`} emptyMessage={`Enter your ${isSgpa ? 'subject' : 'semester'} details and calculate to see your result.`}>
          {result && (
            <dl>
              <ResultNumber label={measure} value={result.average.toFixed(2)} />
              <ResultDetail label="Total credits" value={result.totalCredits} />
              <ResultDetail label={weightedLabel} value={result.weightedPoints.toFixed(2)} />
            </dl>
          )}
        </ResultCard>
        <section className="rounded-xl border border-blue-100 bg-blue-50/70 p-4">
          <h2 className="text-sm font-bold text-blue-950">How {measure} is calculated</h2>
          <p className="mt-1.5 text-sm leading-6 text-slate-700">
            Multiply each {isSgpa ? 'grade point' : 'semester SGPA'} by its credits. Add those weighted points and divide by total credits.
          </p>
        </section>
      </div>
    </div>
  )
}
