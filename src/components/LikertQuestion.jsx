import { LIKERT_OPTIONS } from '../context/SurveyContext.jsx'
import styles from './LikertQuestion.module.css'

export default function LikertQuestion({ question, value, onChange }) {
  return (
    <div className={styles.wrapper}>
      <p className={styles.questionText}>{question.text}</p>
      <div className={styles.scale}>
        {LIKERT_OPTIONS.map(opt => (
          <label
            key={opt.value}
            className={`${styles.option} ${value === opt.value ? styles.selected : ''}`}
          >
            <input
              type="radio"
              name={`q${question.id}`}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(question.id, opt.value)}
            />
            <span className={styles.dot} />
            <span className={styles.label}>{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
