function draftKey(tool) {
  return `cgpa-booster:v1:${tool}`
}

export function loadDraft(tool, defaults, isValid) {
  try {
    const draft = JSON.parse(localStorage.getItem(draftKey(tool)))
    if (isValid(draft)) return draft
  } catch {
    // Storage can be unavailable or contain malformed JSON.
  }

  return defaults
}

export function saveDraft(tool, draft) {
  try {
    localStorage.setItem(draftKey(tool), JSON.stringify(draft))
  } catch {
    // The form remains usable when a browser blocks storage or reaches its quota.
  }
}

export function clearDraft(tool) {
  try {
    localStorage.removeItem(draftKey(tool))
  } catch {
    // The in-memory form still resets if storage is unavailable.
  }
}
