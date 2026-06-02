import { useState, useEffect } from 'react'
import styles from './SocialProofBanner.module.css'

const TARGET_LANDING = 8
const TARGET_RESULTS = 9

export default function SocialProofBanner({ size = 'small' }) {
  const target = size === 'large' ? TARGET_RESULTS : TARGET_LANDING
  const [count, setCount] = useState(Math.max(1, target - 4))

  useEffect(() => {
    if (count >= target) return
    const timer = setTimeout(() => setCount(c => c + 1), 30)
    return () => clearTimeout(timer)
  }, [count, target])

  if (size === 'large') {
    return (
      <div className={styles.large}>
        <div className={styles.largeInner}>
          <svg className={styles.icon} viewBox="0 0 20 20" fill="currentColor">
            <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
          </svg>
          <div>
            <div className={styles.largeCount}>
              <span className={styles.number}>{count}</span>
              {' '}Führungskräfte managen Burnout-Risiken aktiv
            </div>
            <div className={styles.largeSub}>Sie zählen jetzt dazu.</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.small}>
      <svg className={styles.icon} viewBox="0 0 20 20" fill="currentColor">
        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
      </svg>
      <span>
        <span className={styles.number}>{count}</span>
        {' '}Führungskräfte analysieren bereits ihr Burnout-Risiko
      </span>
    </div>
  )
}
