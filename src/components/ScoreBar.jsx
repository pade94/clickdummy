import styles from './ScoreBar.module.css'

export default function ScoreBar({ score, riskLabel, riskColor }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span className={styles.riskLabel} style={{ color: riskColor }}>{riskLabel}</span>
        <span className={styles.score}>{score} / 100</span>
      </div>
      <div className={styles.track}>
        <div
          className={styles.fill}
          style={{ width: `${score}%`, background: riskColor }}
        />
      </div>
    </div>
  )
}
