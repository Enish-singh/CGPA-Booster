import { useState } from 'react'
import { clearDraft, loadDraft, saveDraft } from '../utils/storage'

export function useDraft(tool, defaults, isValid) {
  const [draft, setDraft] = useState(() => loadDraft(tool, defaults, isValid))

  function update(nextDraft) {
    setDraft(nextDraft)
    saveDraft(tool, nextDraft)
  }

  function reset() {
    setDraft(defaults)
    clearDraft(tool)
  }

  return [draft, update, reset]
}
