export type LivenessProps = {
  sessionId?: string;
  region?: string;
  onAnalysisComplete: () => void | Promise<void>;
  onError?: (err?: unknown) => void | Promise<void>;
};