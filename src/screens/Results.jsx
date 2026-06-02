import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSurvey } from '../context/SurveyContext.jsx'
import ScoreRing from '../components/ScoreRing.jsx'
import ScoreBar from '../components/ScoreBar.jsx'
import MicroMeasure from '../components/MicroMeasure.jsx'
import SocialProofBanner from '../components/SocialProofBanner.jsx'
import styles from './Results.module.css'

const BOOKING_TARGET = 4

export default function Results() {
    const navigate = useNavigate()
    const { scores, allAnswered } = useSurvey()
    const [bookingCount, setBookingCount] = useState(1)

    useEffect(() => {
        if (!allAnswered) navigate('/survey', { replace: true })
    }, [allAnswered, navigate])

    useEffect(() => {
        if (bookingCount >= BOOKING_TARGET) return
        const timer = setTimeout(() => setBookingCount(c => c + 1), 50)
        return () => clearTimeout(timer)
    }, [bookingCount])

    if (!scores) return null

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.logo}>
                    <span className={styles.logoMark}>P</span>
                    <span className={styles.logoText}>Prevenza</span>
                </div>
                <div className={styles.privacyChip}>
                    <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    Ihre Daten sind privat und werden nicht gespeichert.
                </div>
            </header>

            <main className={styles.main}>
                <div className={styles.pageTitle}>
                    <h1>Ihre Belastungsanalyse</h1>
                    <p>Basierend auf Ihren Antworten haben wir folgende Belastungsdynamiken identifiziert.</p>
                </div>

                <div className={styles.grid}>

                    {/* Total score */}
                    <div className={`${styles.card} ${styles.cardWide}`}>
                        <div className={styles.cardLabel}>Gesamt-Belastungsrisiko</div>
                        <div className={styles.totalScoreLayout}>
                            <ScoreRing
                                score={scores.totalScore}
                                riskLabel={scores.totalRisk.label}
                                riskColor={scores.totalRisk.color}
                                size={160}
                            />
                            <div className={styles.totalScoreText}>
                                <div
                                    className={styles.riskPill}
                                    style={{ background: scores.totalRisk.color + '18', color: scores.totalRisk.color }}
                                >
                                    {scores.totalRisk.label}
                                </div>
                                <p className={styles.totalScoreDesc}>
                                    {descriptionForRisk(scores.totalRisk.label)}
                                </p>
                                <div className={styles.subscores}>
                                    <div className={styles.subscore}>
                                        <span className={styles.subscoreLabel}>Allgemeine Belastung</span>
                                        <span className={styles.subscoreValue} style={{ color: scores.generalRisk.color }}>
                                            {scores.generalScore}
                                        </span>
                                    </div>
                                    <div className={styles.subscore}>
                                        <span className={styles.subscoreLabel}>Digitale Belastung</span>
                                        <span className={styles.subscoreValue} style={{ color: scores.digitalRisk.color }}>
                                            {scores.digitalScore}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Digital score */}
                    <div className={styles.card}>
                        <div className={styles.cardLabel}>KI- & Transformationsbelastung</div>
                        <div className={styles.digitalScoreContent}>
                            <ScoreBar
                                score={scores.digitalScore}
                                riskLabel={scores.digitalRisk.label}
                                riskColor={scores.digitalRisk.color}
                            />
                            <p className={styles.digitalDesc}>
                                Insbesondere digitale Veränderungen, neue Systeme und Anpassungsdruck
                                scheinen aktuell eine relevante Rolle zu spielen.
                            </p>
                        </div>
                    </div>

                    {/* Stress drivers */}
                    <div className={styles.card}>
                        <div className={styles.cardLabel}>Hauptbelastungstreiber</div>
                        <div className={styles.tags}>
                            {scores.tags.map(tag => (
                                <span key={tag} className={styles.tag}>{tag}</span>
                            ))}
                        </div>
                    </div>

                    {/* Micro measures */}
                    <div className={`${styles.card} ${styles.cardWide}`}>
                        <div className={styles.cardLabel}>Individuelle Mikro-Maßnahmen</div>
                        <p className={styles.measuresIntro}>
                            Niedrigschwellige, arbeitsnahe Maßnahmen — kein therapeutischer Ansatz.
                        </p>
                        <div className={styles.measures}>
                            {scores.measures.map(m => (
                                <MicroMeasure key={m.id} measure={m} />
                            ))}
                        </div>
                    </div>

                    {/* Social proof */}
                    <div className={styles.cardWide}>
                        <SocialProofBanner size="large" />
                    </div>

                </div>

                <div className={styles.actions}>
                    <button className={styles.btnSecondary} disabled>
                        <svg viewBox="0 0 20 20" fill="currentColor"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /></svg>
                        Anonymisierte Team-Insights anzeigen
                        <span className={styles.comingSoon}>Demnächst</span>
                    </button>
                    <div className={styles.actionsRight}>
                        <div className={styles.bookingCtaGroup}>
                            <button className={styles.btnOutline} onClick={() => navigate('/book')}>
                                Team-Detailanalyse anfragen
                            </button>
                            <div className={styles.bookingCounter}>
                                <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l3-3z" clipRule="evenodd" /></svg>
                                <span><span className={styles.bookingNumber}>{bookingCount}</span> Beratungsgespräche bereits vereinbart</span>
                            </div>
                        </div>
                        <button className={styles.btnPrimary} onClick={() => navigate('/')}>
                            Neue Analyse starten
                        </button>
                    </div>
                </div>

                {/* Booking */}
                <div className={`${styles.card} ${styles.bookingCard} ${styles.bookingCardBottom}`}>
                    <div className={styles.cardLabel}>Weitere Maßnahmen</div>
                    <div className={styles.bookingGrid}>
                        {isElevated(scores.totalRisk.label) && (
                            <>
                                <a
                                    href="#kalender-einzelcoaching"
                                    className={styles.bookingBtn}
                                    onClick={e => e.preventDefault()}
                                >
                                    <span className={styles.bookingIcon}>
                                        <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
                                    </span>
                                    <span className={styles.bookingContent}>
                                        <span className={styles.bookingTitle}>Einzelcoaching buchen</span>
                                        <span className={styles.bookingDesc}>Persönlicher Termin zur individuellen Belastungsreduktion</span>
                                    </span>
                                    <span className={styles.bookingArrow}>
                                        <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                                    </span>
                                </a>

                                <a
                                    href="#kalender-workshop"
                                    className={styles.bookingBtn}
                                    onClick={e => e.preventDefault()}
                                >
                                    <span className={styles.bookingIcon}>
                                        <svg viewBox="0 0 20 20" fill="currentColor"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /></svg>
                                    </span>
                                    <span className={styles.bookingContent}>
                                        <span className={styles.bookingTitle}>
                                            Workshop: {workshopArea(scores)} buchen
                                        </span>
                                        <span className={styles.bookingDesc}>Gruppenformat für den kritischsten Belastungsbereich Ihres Teams</span>
                                    </span>
                                    <span className={styles.bookingArrow}>
                                        <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                                    </span>
                                </a>
                            </>
                        )}

                        <a
                            href="#kalender-ki-workshop"
                            className={`${styles.bookingBtn} ${styles.bookingBtnAi}`}
                            onClick={e => e.preventDefault()}
                        >
                            <span className={styles.bookingIcon}>
                                <svg viewBox="0 0 20 20" fill="currentColor"><path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" /></svg>
                            </span>
                            <span className={styles.bookingContent}>
                                <span className={styles.bookingTitle}>KI-Workshop buchen</span>
                                <span className={styles.bookingDesc}>Kompaktes Format: Umgang mit KI, Automatisierung und digitalem Wandel</span>
                            </span>
                            <span className={styles.bookingArrow}>
                                <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                            </span>
                        </a>
                    </div>
                </div>
            </main>
        </div>
    )
}

function isElevated(label) {
    return label === 'Erhöht' || label === 'Hoch'
}

function workshopArea(scores) {
    return scores.digitalScore >= scores.generalScore
        ? 'KI & Transformation'
        : 'Allgemeine Belastungsreduktion'
}

function descriptionForRisk(label) {
    switch (label) {
        case 'Gering':
            return 'Ihre Antworten deuten auf eine aktuell geringe Belastungssituation hin. Vorsorgende Maßnahmen können helfen, diesen Stand zu erhalten.'
        case 'Moderat':
            return 'Ihre Antworten weisen auf eine moderate Belastung hin. Einzelne Bereiche verdienen erhöhte Aufmerksamkeit.'
        case 'Erhöht':
            return 'Ihre Antworten weisen aktuell auf eine erhöhte arbeitsbedingte Belastung hin. Gezielte Maßnahmen sind empfehlenswert.'
        case 'Hoch':
            return 'Ihre Antworten signalisieren eine aktuell hohe Belastungssituation. Wir empfehlen, zeitnah Entlastungsstrategien zu aktivieren.'
        default:
            return ''
    }
}
