import { createContext, useContext, useState } from 'react'

export const QUESTIONS = [
  {
    id: 1,
    section: 'A',
    sectionLabel: 'Allgemeine arbeitsbedingte Belastung',
    text: 'Ich fühle mich nach der Arbeit häufig erschöpft.',
  },
  {
    id: 2,
    section: 'A',
    sectionLabel: 'Allgemeine arbeitsbedingte Belastung',
    text: 'Es fällt mir schwer, nach der Arbeit mental abzuschalten.',
  },
  {
    id: 3,
    section: 'A',
    sectionLabel: 'Allgemeine arbeitsbedingte Belastung',
    text: 'Meine Arbeitsmenge ist langfristig schwer bewältigbar.',
  },
  {
    id: 4,
    section: 'A',
    sectionLabel: 'Allgemeine arbeitsbedingte Belastung',
    text: 'Ich habe das Gefühl, dauerhaft unter Zeitdruck zu stehen.',
  },
  {
    id: 5,
    section: 'A',
    sectionLabel: 'Allgemeine arbeitsbedingte Belastung',
    text: 'Ich merke, dass meine Motivation oder Energie im Arbeitsalltag abnimmt.',
  },
  {
    id: 6,
    section: 'B',
    sectionLabel: 'KI-, Digitalisierungs- und Transformationsbelastung',
    text: 'Neue digitale Systeme erhöhen meinen Arbeitsdruck.',
  },
  {
    id: 7,
    section: 'B',
    sectionLabel: 'KI-, Digitalisierungs- und Transformationsbelastung',
    text: 'Die Geschwindigkeit von Veränderungen im Arbeitsalltag empfinde ich als belastend.',
  },
  {
    id: 8,
    section: 'B',
    sectionLabel: 'KI-, Digitalisierungs- und Transformationsbelastung',
    text: 'Ich habe das Gefühl, mich ständig an neue Prozesse oder Technologien anpassen zu müssen.',
  },
  {
    id: 9,
    section: 'B',
    sectionLabel: 'KI-, Digitalisierungs- und Transformationsbelastung',
    text: 'Der Einsatz von KI oder Automatisierung erzeugt bei mir Unsicherheit oder zusätzlichen Druck.',
  },
  {
    id: 10,
    section: 'B',
    sectionLabel: 'KI-, Digitalisierungs- und Transformationsbelastung',
    text: 'Digitalisierung vereinfacht meine Arbeit nicht immer, sondern macht sie teilweise komplexer.',
  },
]

export const LIKERT_OPTIONS = [
  { value: 1, label: 'Stimme überhaupt nicht zu' },
  { value: 2, label: 'Stimme eher nicht zu' },
  { value: 3, label: 'Neutral' },
  { value: 4, label: 'Stimme eher zu' },
  { value: 5, label: 'Stimme voll zu' },
]

function toScore(avg) {
  return Math.round(((avg - 1) / 4) * 100)
}

function getRiskBand(score) {
  if (score < 40) return { label: 'Gering', color: '#2E7D32' }
  if (score < 60) return { label: 'Moderat', color: '#F59E0B' }
  if (score < 80) return { label: 'Erhöht', color: '#E65100' }
  return { label: 'Hoch', color: '#B71C1C' }
}

function deriveTags(answers) {
  const tags = []
  if ((answers[4] || 0) >= 4) tags.push('Zeitdruck')
  if ((answers[2] || 0) >= 4) tags.push('Schwierigkeit beim Abschalten')
  if ((answers[7] || 0) >= 4) tags.push('Hohe Veränderungsgeschwindigkeit')
  if ((answers[6] || 0) >= 4 || (answers[10] || 0) >= 4) tags.push('Digitale Arbeitsverdichtung')
  if ((answers[8] || 0) >= 4 || (answers[9] || 0) >= 4) tags.push('Anpassungsdruck')
  return tags.length > 0 ? tags : ['Leichte Belastungszeichen']
}

const MEASURES = [
  {
    id: 'M1',
    trigger: (g, d) => d >= 60,
    title: 'Fokuszeiten blocken',
    description: 'Plane täglich kurze Zeitfenster ohne Meetings oder Toolwechsel ein, um kognitive Überlastung zu reduzieren.',
    icon: '🎯',
  },
  {
    id: 'M2',
    trigger: (g, d) => d >= 40,
    title: 'Digitale Priorisierung vereinfachen',
    description: 'Priorisiere maximal drei zentrale Aufgaben pro Tag, um parallele Belastung zu reduzieren.',
    icon: '📋',
  },
  {
    id: 'M3',
    trigger: (g, d) => d >= 60,
    title: 'Bewusste Lernzeiten schaffen',
    description: 'Plane feste Zeitfenster für neue Systeme oder digitale Prozesse ein, statt Anpassung ausschließlich neben dem Tagesgeschäft vorzunehmen.',
    icon: '📚',
  },
  {
    id: 'M4',
    trigger: (g, d) => g >= 60,
    title: 'Mentale Abschaltrituale einführen',
    description: 'Etabliere kurze Übergangsrituale nach der Arbeit (z. B. Spaziergang, Notiz abschließen), um das gedankliche Loslassen zu erleichtern.',
    icon: '🌿',
  },
  {
    id: 'M5',
    trigger: (g, d) => g >= 40,
    title: 'Arbeitsmenge sichtbar machen',
    description: 'Halte deine tatsächliche Aufgabenlast schriftlich fest und teile sie regelmäßig mit deiner Führungskraft.',
    icon: '📊',
  },
]

function computeScores(answers) {
  const sectionA = [1, 2, 3, 4, 5]
  const sectionB = [6, 7, 8, 9, 10]

  const avgA = sectionA.reduce((s, id) => s + (answers[id] || 3), 0) / sectionA.length
  const avgB = sectionB.reduce((s, id) => s + (answers[id] || 3), 0) / sectionB.length

  const generalScore = toScore(avgA)
  const digitalScore = toScore(avgB)
  const totalScore = Math.round((generalScore + digitalScore) / 2)

  const measures = MEASURES.filter(m => m.trigger(generalScore, digitalScore)).slice(0, 3)
  const tags = deriveTags(answers)

  return {
    generalScore,
    digitalScore,
    totalScore,
    generalRisk: getRiskBand(generalScore),
    digitalRisk: getRiskBand(digitalScore),
    totalRisk: getRiskBand(totalScore),
    measures,
    tags,
  }
}

const SurveyContext = createContext(null)

export function SurveyProvider({ children }) {
  const [answers, setAnswers] = useState({})

  function setAnswer(questionId, value) {
    setAnswers(prev => ({ ...prev, [questionId]: value }))
  }

  const allAnswered = QUESTIONS.every(q => answers[q.id] !== undefined)
  const scores = allAnswered ? computeScores(answers) : null

  return (
    <SurveyContext.Provider value={{ answers, setAnswer, allAnswered, scores }}>
      {children}
    </SurveyContext.Provider>
  )
}

export function useSurvey() {
  return useContext(SurveyContext)
}
