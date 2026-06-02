import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import SocialProofBanner from '../components/SocialProofBanner.jsx'
import styles from './Landing.module.css'

const BOOKING_TARGET = 4

export default function Landing() {
  const navigate = useNavigate()
  const [bookingCount, setBookingCount] = useState(1)

  useEffect(() => {
    if (bookingCount >= BOOKING_TARGET) return
    const timer = setTimeout(() => setBookingCount(c => c + 1), 50)
    return () => clearTimeout(timer)
  }, [bookingCount])

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoMark}>P</span>
          <span className={styles.logoText}>Prevenza</span>
        </div>
        <span className={styles.badge}>Beta</span>
      </header>

      <main className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.eyebrow}>Digitale Präventionsdiagnostik</div>
          <h1 className={styles.headline}>
            Belastungsdynamiken<br />
            frühzeitig sichtbar machen.
          </h1>
          <p className={styles.subline}>
            Prevenza unterstützt Mitarbeitende und Führungskräfte dabei,
            arbeitsbedingte Belastung frühzeitig zu erkennen — insbesondere in Zeiten
            von Digitalisierung, KI und organisationaler Transformation.
          </p>

          <div className={styles.trustBadges}>
            <div className={styles.trustItem}>
              <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              Datenschutzkonform
            </div>
            <div className={styles.trustItem}>
              <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
              Ergebnisse bleiben privat
            </div>
            <div className={styles.trustItem}>
              <svg viewBox="0 0 20 20" fill="currentColor"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /></svg>
              Team-Insights nur anonymisiert
            </div>
          </div>

          <button className={styles.cta} onClick={() => navigate('/survey')}>
            Belastungsanalyse starten
            <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
          </button>

          <SocialProofBanner size="small" />

          <div className={styles.ctaDivider}>
            <span>oder</span>
          </div>

          <button className={styles.bookingCta} onClick={() => navigate('/book')}>
            <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" /></svg>
            Team-Detailanalyse buchen
          </button>

          <div className={styles.bookingCounter}>
            <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l3-3z" clipRule="evenodd" /></svg>
            <span><span className={styles.bookingNumber}>{bookingCount}</span> Beratungsgespräche bereits vereinbart</span>
          </div>

          <p className={styles.disclaimer}>
            Kein medizinisches oder therapeutisches Produkt · Keine Diagnosestellung
          </p>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.dashboardPreview}>
            <div className={styles.previewHeader}>
              <span className={styles.previewDot} style={{ background: '#ef4444' }} />
              <span className={styles.previewDot} style={{ background: '#f59e0b' }} />
              <span className={styles.previewDot} style={{ background: '#22c55e' }} />
            </div>
            <div className={styles.previewBody}>
              <div className={styles.previewCard}>
                <div className={styles.previewLabel}>Gesamt-Belastungsrisiko</div>
                <div className={styles.previewScore} style={{ color: '#E65100' }}>Erhöht</div>
                <div className={styles.previewBar}>
                  <div className={styles.previewBarFill} style={{ width: '68%', background: '#E65100' }} />
                </div>
              </div>
              <div className={styles.previewCard}>
                <div className={styles.previewLabel}>KI & Transformation</div>
                <div className={styles.previewScore} style={{ color: '#B71C1C' }}>Hoch</div>
                <div className={styles.previewBar}>
                  <div className={styles.previewBarFill} style={{ width: '81%', background: '#B71C1C' }} />
                </div>
              </div>
              <div className={styles.previewTags}>
                <span className={styles.previewTag}>Zeitdruck</span>
                <span className={styles.previewTag}>Veränderungsdruck</span>
                <span className={styles.previewTag}>Digitale Verdichtung</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
