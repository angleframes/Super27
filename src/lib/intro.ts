/** Tiny gate so the hero intro waits for the preloader to finish. */
let resolveFn: () => void
export const introReady = new Promise<void>((r) => (resolveFn = r))
let done = false
export function releaseIntro() {
  if (done) return
  done = true
  resolveFn()
}
export const introDone = () => done
