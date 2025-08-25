import React from 'react'
import type { LivenessProps } from './type'

export function initAmplify(_: any) { /* no-op in mock */ }

export function Liveness({ onAnalysisComplete }: LivenessProps) {
  const [count, setCount] = React.useState(3)
  React.useEffect(() => {
    const t1 = setInterval(() => setCount(c => c - 1), 1000)
    const t2 = setTimeout(() => { void Promise.resolve(onAnalysisComplete()) }, 3000)
    return () => { clearInterval(t1); clearTimeout(t2) }
  }, [onAnalysisComplete])

  return (
    <div style={{display:'grid',gap:12,placeItems:'center'}}>
      <div style={{width:320,height:420,background:'#111',borderRadius:12,display:'grid',placeItems:'center',color:'#fff'}}>
        <div>
          <div style={{textAlign:'center',fontSize:24, marginBottom:8}}>Mock Liveness</div>
          <div style={{textAlign:'center',opacity:.8}}>Pretending to scan... {count}</div>
        </div>
      </div>
      <p style={{opacity:.7,fontSize:12}}>This is a dummy flow. No AWS used.</p>
    </div>
  )
}