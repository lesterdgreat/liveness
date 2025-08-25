import React from 'react'
import { ThemeProvider, Loader } from '@aws-amplify/ui-react'
import '@aws-amplify/ui-react/styles.css'

// Your local package exposing Rekognition Face Liveness wrapper
import { Liveness, initAmplify } from '@app/liveness'

/**
 * =============================
 *  Au Pair — Standard UI Shell
 * =============================
 *  - Clean card on a soft brand gradient
 *  - Consistent spacing, radii, shadow
 *  - Amplify Theme tokens tuned to Au Pair palette
 *  - Robust session creation + error handling
 *  - Single place to toggle mock mode & credentials
 */

// --------- Environment ---------
const REGION = import.meta.env.VITE_REGION as string | undefined
const IDENTITY_POOL_ID = import.meta.env.VITE_IDENTITY_POOL_ID as string | undefined
const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined) || ''

// Toggle mock via env or ?mock=1
const isMock =
  import.meta.env.VITE_MOCK === '1' ||
  new URLSearchParams(window.location.search).get('mock') === '1'

// If your API sets cookies, flip this to 'include' and make sure your API returns
// Access-Control-Allow-Credentials: true and a non-wildcard Access-Control-Allow-Origin.
const FETCH_CREDENTIALS: RequestCredentials = 'omit' // or 'include'

// --------- Brand Theme for Amplify UI ---------
const auPairTheme: any = {
  name: 'aupair-standard',
  tokens: {
    colors: {
      brand: {
        primary: {
          10: { value: '#E9FBF9' },
          20: { value: '#D6F6F3' },
          40: { value: '#93E1DA' },
          60: { value: '#2AB3B1' }, // main teal
          80: { value: '#1A8E8B' },
          90: { value: '#166B69' },
          100: { value: '#0B3A39' }
        }
      },
      font: {
        primary: { value: '#0F172A' }, // slate-900
        secondary: { value: '#475569' } // slate-600
      },
      background: {
        primary: { value: '#FFFFFF' },
        secondary: { value: '#FFF6F2' } // warm peach wash
      },
      red: { 60: { value: '#FF7A90' } }, // coral accent
      border: { primary: { value: 'rgba(42,179,177,0.18)' } }
    },
    radii: {
      small: { value: '12px' },
      medium: { value: '16px' },
      large: { value: '20px' },
      xlarge: { value: '24px' }
    },
    shadows: {
      small: { value: '0 8px 16px rgba(22,107,105,0.10)' },
      medium: { value: '0 16px 32px rgba(22,107,105,0.15)' },
      large: { value: '0 24px 48px rgba(22,107,105,0.18)' }
    },
    space: {
      xs: { value: '6px' },
      sm: { value: '10px' },
      md: { value: '16px' },
      lg: { value: '24px' },
      xl: { value: '32px' }
    },
    fonts: {
      default: {
        variable: {
          value: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif'
        }
      }
    }
  }
}

// Configure Amplify once if not in mock mode
if (!isMock && REGION && IDENTITY_POOL_ID) {
  initAmplify({
    aws_cognito_region: REGION,
    aws_cognito_identity_pool_id: IDENTITY_POOL_ID
  })
}

// --------- Reusable Inline Styles (design system-ish) ---------
const ui = {
  page: {
    minHeight: '100dvh',
    display: 'grid',
    placeItems: 'center',
    padding: 24,
    background:
      'linear-gradient(135deg, #FFF6F2 0%, #FFFFFF 40%, #E9FBF9 100%)'
  } as React.CSSProperties,
  card: {
    width: '100%',
    maxWidth: 520,
    borderRadius: 20,
    boxShadow: '0 20px 40px rgba(22,107,105,0.15)',
    background: '#fff',
    border: '1px solid rgba(42,179,177,0.18)',
    padding: 20
  } as React.CSSProperties,
  header: {
    display: 'grid',
    gridTemplateColumns: '56px 1fr',
    gap: 14,
    alignItems: 'center',
    marginBottom: 16
  } as React.CSSProperties,
  logo: {
    width: 56,
    height: 56,
    borderRadius: 14,
    background:
      'conic-gradient(from 230deg, #2AB3B1, #93E1DA, #FFF6F2, #FF7A90, #2AB3B1)'
  } as React.CSSProperties,
  title: {
    margin: 0,
    fontSize: 22,
    lineHeight: 1.25,
    color: '#0F172A',
    fontWeight: 800
  } as React.CSSProperties,
  subtitle: {
    margin: 0,
    marginTop: 6,
    fontSize: 14,
    color: '#475569'
  } as React.CSSProperties,
  panel: {
    marginTop: 12,
    padding: 14,
    borderRadius: 16,
    background: '#F8FEFD',
    border: '1px solid rgba(42,179,177,0.18)'
  } as React.CSSProperties,
  footer: {
    marginTop: 16,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    fontSize: 12,
    color: '#475569'
  } as React.CSSProperties,
  badge: {
    display: 'inline-block',
    padding: '4px 10px',
    borderRadius: 999,
    background: '#E9FBF9',
    color: '#166B69',
    border: '1px solid rgba(42,179,177,0.18)',
    fontWeight: 700
  } as React.CSSProperties,
  error: {
    padding: 12,
    borderRadius: 12,
    background: '#FFF2F0',
    border: '1px solid rgba(255,122,144,0.35)',
    color: '#9A3412',
    fontSize: 13,
    marginBottom: 8
  } as React.CSSProperties,
  button: {
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 14px',
    borderRadius: 12,
    background: '#2AB3B1',
    color: '#fff',
    border: '1px solid rgba(42,179,177,0.18)',
    fontWeight: 700
  } as React.CSSProperties,
  buttonGhost: {
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 14px',
    borderRadius: 12,
    background: '#FFFFFF',
    color: '#166B69',
    border: '1px solid rgba(42,179,177,0.35)',
    fontWeight: 700
  } as React.CSSProperties,
  help: {
    marginTop: 10,
    fontSize: 12,
    color: '#475569'
  } as React.CSSProperties
}

// --------- Small UI bits ---------
function Badge({ children }: { children: React.ReactNode }) {
  return <span role="status" aria-live="polite" style={ui.badge}>{children}</span>
}

function Button(
  props: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'solid' | 'ghost' }
) {
  const { variant = 'solid', style, ...rest } = props
  return (
    <button
      style={{ ...(variant === 'solid' ? ui.button : ui.buttonGhost), ...style }}
      {...rest}
    />
  )
}

function ErrorAlert({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div style={ui.error} role="alert">
      <strong style={{ display: 'block', marginBottom: 6 }}>Something went wrong</strong>
      <span style={{ opacity: 0.9 }}>{message}</span>
      {onRetry && (
        <div style={{ marginTop: 10 }}>
          <Button variant="ghost" onClick={onRetry}>Try again</Button>
        </div>
      )}
    </div>
  )
}

// --------- API helpers ---------
function joinUrl(base: string, path: string) {
  const b = base.replace(/\/$/, '')
  const p = path.startsWith('/') ? path : `/${path}`
  return `${b}${p}`
}

async function postJson<T>(url: string, body?: unknown): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: FETCH_CREDENTIALS,
    mode: 'cors',
    body: body ? JSON.stringify(body) : undefined
  })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  return res.json()
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    credentials: FETCH_CREDENTIALS,
    mode: 'cors'
  })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  return res.json()
}

async function createSessionWithFallback(): Promise<{ sessionId: string }> {
  // Primary route
  const primary = joinUrl(API_BASE, '/createLivenessSession')
  try {
    return await postJson(primary)
  } catch (e) {
    // Fallback route
    const fallback = joinUrl(API_BASE, '/liveness/create')
    return postJson(fallback)
  }
}

async function getResult(sessionId: string) {
  const url = joinUrl(API_BASE, `/getLivenessResult?sessionId=${encodeURIComponent(sessionId)}`)
  return getJson(url)
}

// --------- App ---------
export default function App() {
  const [sid, setSid] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(!isMock)
  const [error, setError] = React.useState<string | null>(null)

  // Sanity-check required envs
  const missingEnv = !REGION || !API_BASE || (!IDENTITY_POOL_ID && !isMock)

  React.useEffect(() => {
    if (isMock || missingEnv) return

    const controller = new AbortController()
    const run = async () => {
      try {
        const urlSid = new URLSearchParams(window.location.search).get('sid')
        if (urlSid) {
          setSid(urlSid)
          setLoading(false)
          return
        }
        const d = await createSessionWithFallback()
        if (!d?.sessionId) throw new Error('No sessionId returned by API')
        if (controller.signal.aborted) return
        setSid(d.sessionId)
        setLoading(false)
      } catch (e: any) {
        if (controller.signal.aborted) return
        setError(e?.message || String(e))
        setLoading(false)
      }
    }
    run()
    return () => controller.abort()
  }, [missingEnv])

  const handleComplete = async () => {
    if (!sid) return
    try {
      const data = await getResult(sid)
      window.opener?.postMessage({ type: 'liveness:result', data }, '*')
      window.close()
    } catch (e) {
      // Keep the window open on error so user can retry
      setError((e as Error).message)
    }
  }

  const handleError = async () => {
    if (isMock) return
    setLoading(true)
    setError(null)
    try {
      const d = await createSessionWithFallback()
      setSid(d.sessionId)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ThemeProvider theme={auPairTheme}>
      <div style={ui.page}>
        <main style={ui.card} aria-label="Au Pair Identity Check">
          {/* Header */}
          <header style={ui.header}>
            <div style={ui.logo} aria-hidden />
            <div>
              <h1 style={ui.title}>Au Pair Identity Check</h1>
              <p style={ui.subtitle}>
                Quick liveness verification to keep families and au pairs safe.
              </p>
            </div>
          </header>

          {/* Content */}
          <section style={ui.panel}>
            {missingEnv && (
              <ErrorAlert
                message={
                  'Missing environment variables. Please set VITE_REGION, VITE_API_BASE_URL ' +
                  (isMock ? '' : 'and VITE_IDENTITY_POOL_ID')
                }
              />
            )}

            {!!error && <ErrorAlert message={error} onRetry={handleError} />}

            {loading && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Loader size="small" />
                <span style={{ fontSize: 13, color: '#475569' }}>Preparing session…</span>
              </div>
            )}

            {!loading && !missingEnv && (
              <Liveness
                sessionId={sid ?? undefined}
                region={REGION!}
                onAnalysisComplete={handleComplete}
                onError={handleError}
              />
            )}

            {/* Helpful hint for CORS/setup */}
            <p style={ui.help}>
              Having trouble starting the session? Ensure your API returns
              <code style={{ marginLeft: 4 }}>Access-Control-Allow-Origin</code>
              {' '}for <code>http://localhost:5173</code> on both <strong>OPTIONS</strong> and
              <strong> POST</strong> responses.
            </p>
          </section>

          {/* Footer */}
          <footer style={ui.footer}>
            <Badge>{isMock ? 'Mock Mode' : 'Live Check'}</Badge>
            <span aria-label="Powered By">Powered by Amazon Rekognition</span>
          </footer>

          {/* Actions (optional) */}
          <div style={{ marginTop: 12, display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            {!isMock && (
              <Button variant="ghost" onClick={handleError}>
                New session
              </Button>
            )}
            <Button onClick={() => window.close()}>Close</Button>
          </div>
        </main>
      </div>
    </ThemeProvider>
  )
}

export { auPairTheme }