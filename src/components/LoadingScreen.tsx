import { useState, useEffect, useRef } from 'react'
import { NaosButton } from '@dtsl/react/dist/components/NaosButton'
import { TextArea } from '@dtsl/react/dist/components/Input'
import SvgAura from '@dtsl/icons/dist/icons/react/Aura'
import './LoadingScreen.css'

interface Props {
  prompt: string
}

const STEPS = [
  'Understanding your campaign goals',
  'Generating a subject line',
  'Creating email structure',
  "Designing a layout to [summary of email's goal]",
  "Writing [summary of copy's goal]",
  'Finalizing CTAs and details',
]

// Each step takes 20 seconds
const STEP_DURATION = 20000

// Brevo green logo
function BrevoLogo() {
  return (
    <div className="brevo-logo">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="12" fill="#0B996E" />
        <path
          d="M7 9.5C7 8.12 8.12 7 9.5 7H13C14.66 7 16 8.34 16 10c0 .93-.43 1.76-1.1 2.3.97.5 1.6 1.5 1.6 2.7C16.5 16.76 15.26 18 13.5 18H9.5C8.12 18 7 16.88 7 15.5V9.5zm2.5-.5v3h3c.83 0 1.5-.67 1.5-1.5S13.33 9 12.5 9H9.5zm0 5v3H13c.83 0 1.5-.67 1.5-1.5S13.83 14 13 14H9.5z"
          fill="white"
        />
      </svg>
    </div>
  )
}

// Spinner icon for current step
function SpinnerIcon() {
  return (
    <svg className="step-spinner" width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6" stroke="var(--sib-color_surface-mid-grey-background)" strokeWidth="2" />
      <path
        d="M8 2a6 6 0 0 1 6 6"
        stroke="var(--sib-color_content-secondary)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

// Check icon for completed step
function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M3.5 8.5L6.5 11.5L12.5 5"
        stroke="var(--sib-color_content-secondary)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}


export default function LoadingScreen({ prompt }: Props) {
  const [currentStep, setCurrentStep] = useState(0) // index of step currently loading
  const [completedSteps, setCompletedSteps] = useState<number[]>([])
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [dotsCount, setDotsCount] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const stepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const dotsTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Global elapsed timer
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setElapsedSeconds(s => s + 1)
    }, 1000)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  // Dots typewriter animation
  useEffect(() => {
    dotsTimerRef.current = setInterval(() => {
      setDotsCount(d => (d + 1) % 4)
    }, 500)
    return () => {
      if (dotsTimerRef.current) clearInterval(dotsTimerRef.current)
    }
  }, [])

  // Step progression: each step completes after STEP_DURATION ms
  useEffect(() => {
    if (currentStep >= STEPS.length) return

    stepTimerRef.current = setTimeout(() => {
      setCompletedSteps(prev => [...prev, currentStep])
      setCurrentStep(prev => prev + 1)
    }, STEP_DURATION)

    return () => {
      if (stepTimerRef.current) clearTimeout(stepTimerRef.current)
    }
  }, [currentStep])

  const allDone = currentStep >= STEPS.length
  const estimatedMinutes = Math.ceil((STEPS.length * STEP_DURATION) / 60000)

  return (
    <div className="loading-root">
      {/* Header */}
      <header className="loading-header">
        <BrevoLogo />
        <span className="loading-header-title">The title of my newest email campaign</span>
        <NaosButton
          variant="primary"
          color="primary"
          size="small"
          label="Proceed to design mode"
          disabled={!allDone}
        />
      </header>

      {/* Body */}
      <div className="loading-body">
        {/* Left panel */}
        <div className="loading-left">
          {/* Prompt box */}
          <div className="loading-prompt-box">
            <p className="loading-prompt-text">{prompt}</p>
          </div>

          {/* Thinking section */}
          <div className="loading-steps-section">
            <div className="loading-thinking-row">
              <SvgAura isAnimate={true} width={16} height={16} />
              <span className="loading-thinking-label">
                <span className="thinking-word">Thinking</span><span className="thinking-dots">{'.'.repeat(dotsCount)}</span> {elapsedSeconds}s
              </span>
              {!allDone && (
                <span className="loading-time">~{estimatedMinutes} min</span>
              )}
            </div>

            <ul className="loading-steps">
              {STEPS.map((step, i) => {
                const isDone = completedSteps.includes(i)
                const isActive = currentStep === i
                if (!isDone && !isActive) return null
                return (
                  <li key={i} className={`loading-step${isDone ? ' done' : ''}${isActive ? ' active' : ''}`}>
                    <span className="step-icon">
                      {isDone ? <CheckIcon /> : <SpinnerIcon />}
                    </span>
                    <span className={isDone ? 'step-label-done' : undefined}>{step}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Stop textarea */}
          <TextArea
            id="loading-input"
            placeholder=""
            primaryAction={{
              label: 'Stop',
              onClick: () => {},
              size: 'small',
            }}
          />
        </div>

        {/* Right panel */}
        <div className="loading-right">
          <div className="loading-spinner-container">
            <SvgAura isAnimate={true} width={80} height={80} />
            <p className="loading-label">Generating your email...</p>
          </div>
        </div>
      </div>
    </div>
  )
}
