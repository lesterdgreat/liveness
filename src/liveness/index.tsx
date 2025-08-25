import React from 'react'
import type { LivenessProps } from './type'
import { Liveness as MockLiveness, initAmplify as initAmplifyMock } from './mock'

const isMock = () =>
  (typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('mock') === '1') ||
  import.meta.env.VITE_MOCK === '1'

// initAmplify: no-op in mock; dynamic in real so we don't load Amplify in mock builds
export async function initAmplify(config: any) {
  if (isMock()) return
  const mod = await import('./liveness_check')
  return mod.initAmplify(config)
}

// Liveness: render mock immediately; lazy-load real only when needed
export function Liveness(props: LivenessProps) {
  if (isMock()) {
    return <MockLiveness {...props} />
  }
  const [Real, setReal] = React.useState<React.ComponentType<LivenessProps> | null>(null)

  React.useEffect(() => {
    import('./liveness_check').then(m => setReal(() => m.Liveness))
  }, [])

  if (!Real) return <div style={{opacity:.7}}>Loading liveness…</div>
  return <Real {...props} />
}
