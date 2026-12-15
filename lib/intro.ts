let introDone = false
const listeners = new Set<() => void>()

export function isIntroDone() {
  return introDone
}

export function markIntroDone() {
  if (introDone) return
  introDone = true
  listeners.forEach((listener) => listener())
}

export function subscribeIntro(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
