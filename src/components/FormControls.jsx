import { useId } from 'react'
import { Calculator, RotateCcw } from 'lucide-react'

export function FormField({ label, name, value, onChange, error, inputMode, placeholder, required = false }) {
  const id = useId()

  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-800">{label}</label>
      <input
        id={id}
        name={name}
        type="text"
        inputMode={inputMode}
        autoComplete="off"
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`min-h-11 w-full rounded-lg border bg-white px-3 py-2 text-base placeholder:text-slate-500 sm:text-sm ${
          error ? 'border-red-600' : 'border-slate-300'
        }`}
      />
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  )
}

export function FormActions({ calculateLabel, onReset }) {
  return (
    <div className="flex flex-col gap-2.5 border-t border-slate-200 pt-4 min-[450px]:flex-row min-[450px]:flex-wrap">
      <button type="submit" className="button button-primary">
        <Calculator size={17} aria-hidden="true" /> {calculateLabel}
      </button>
      <button type="button" onClick={onReset} className="button button-secondary">
        <RotateCcw size={16} aria-hidden="true" /> Reset
      </button>
    </div>
  )
}

export function focusFirstError(form, errors) {
  const firstInvalid = Object.keys(errors)[0]
  if (firstInvalid) form.elements.namedItem(firstInvalid)?.focus()
}
