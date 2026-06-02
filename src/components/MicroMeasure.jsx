import styles from './MicroMeasure.module.css'

export default function MicroMeasure({ measure }) {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>{measure.icon}</div>
      <div>
        <h4 className={styles.title}>{measure.title}</h4>
        <p className={styles.desc}>{measure.description}</p>
      </div>
    </div>
  )
}
