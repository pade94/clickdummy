import { useNavigate } from 'react-router-dom'
import { QUESTIONS } from '../context/SurveyContext.jsx'
import { useSurvey } from '../context/SurveyContext.jsx'
import LikertQuestion from '../components/LikertQuestion.jsx'
import styles from './Survey.module.css'

export default function Survey() {
  const navigate = useNavigate()
  const { answers, setAnswer, allAnswered } = useSurvey()

  const answeredCount = Object.keys(answers).length
  const progress = Math.round((answeredCount / QUESTIONS.length) * 100)

  const sections = [
    { key: 'A', questions: QUESTIONS.filter(q => q.section === 'A') },
    { key: 'B', questions: QUESTIONS.filter(q => q.section === 'B') },
  ]

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoMark}>P</span>
          <span className={styles.logoText}>Prevenza</span>
        </div>
        <div className={styles.progressWrapper}>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${progress}%` }} />
          </div>
          <span className={styles.progressLabel}>{answeredCount} / {QUESTIONS.length}</span>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.intro}>
          <h1 className={styles.title}>Kurze Belastungseinschätzung</h1>
          <p className={styles.subtitle}>
            Die folgenden Aussagen helfen dabei, aktuelle Belastungsdynamiken im Arbeitsalltag besser einzuordnen.
          </p>
        </div>

        <div className={styles.sections}>
          {sections.map(section => (
            <div key={section.key} className={styles.section}>
              <div className={styles.sectionHeader}>
                <span className={styles.sectionBadge}>Abschnitt {section.key}</span>
                <span className={styles.sectionTitle}>{section.questions[0].sectionLabel}</span>
              </div>
              <div className={styles.questions}>
                {section.questions.map(q => (
                  <LikertQuestion
                    key={q.id}
                    question={q}
                    value={answers[q.id]}
                    onChange={setAnswer}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      <div className={styles.footer}>
        <div className={styles.footerInner}>
          {!allAnswered && (
            <p className={styles.footerHint}>
              Bitte beantworten Sie alle {QUESTIONS.length} Fragen, um die Analyse zu starten.
            </p>
          )}
          <button
            className={`${styles.cta} ${!allAnswered ? styles.ctaDisabled : ''}`}
            disabled={!allAnswered}
            onClick={() => navigate('/results')}
          >
            Analyse anzeigen
            <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
          </button>
        </div>
      </div>
    </div>
  )
}
