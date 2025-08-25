import React from 'react'
import { Amplify } from 'aws-amplify'
import { FaceLivenessDetector } from '@aws-amplify/ui-react-liveness'
import type { LivenessProps } from './type'

export function initAmplify(config: any) {
  Amplify.configure(config)
}

export function Liveness({ sessionId, region, onAnalysisComplete, onError }: LivenessProps) {
  if (!sessionId || !region) {
    return <div style={{ color: 'crimson' }}>Missing sessionId/region</div>
  }
  const handleComplete = () => Promise.resolve(onAnalysisComplete())
  const handleError = (e?: unknown) => Promise.resolve(onError?.(e))
  return (
    <FaceLivenessDetector
      sessionId={sessionId}
      region={region}
      onAnalysisComplete={handleComplete}
      //onError={handleError}
    />
  )
}