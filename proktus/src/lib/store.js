const KEY = 'proktus.demo.v1';

const empty = {
  config: null,
  generatedAt: null,
  paperSize: 20,
  variantCount: 5,
  lastAttempt: null,
  attempts: []
};

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...empty, ...JSON.parse(raw) } : { ...empty };
  } catch {
    return { ...empty };
  }
}

export function saveState(patch) {
  const next = { ...loadState(), ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable — the demo still runs from memory */
  }
  return next;
}

export function resetState() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* nothing to clear */
  }
  return { ...empty };
}
