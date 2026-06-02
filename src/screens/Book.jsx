import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Book.module.css'

const REQUIRED = ['vorname', 'nachname', 'unternehmen', 'email']

export default function Book() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    vorname: '', nachname: '', unternehmen: '', email: '', telefon: '', nachricht: ''
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: false }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const newErrors = {}
    REQUIRED.forEach(k => { if (!form[k].trim()) newErrors[k] = true })
    if (Object.keys(newErrors).length) { setErrors(newErrors); return }
    setSubmitted(true)
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoMark}>P</span>
          <span className={styles.logoText}>Prevenza</span>
        </div>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>
          <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
          Zurück
        </button>
      </header>

      <main className={styles.main}>
        <div className={styles.layout}>

          <div className={styles.valueProp}>
            <div className={styles.eyebrow}>Team-Detailanalyse</div>
            <h1 className={styles.headline}>
              Individuelle Analyse für<br />Ihr Team anfragen
            </h1>
            <p className={styles.subline}>
              Erhalten Sie eine tiefergehende Auswertung der Belastungsdynamiken in Ihrem Team — mit konkreten Handlungsempfehlungen für Führungskräfte und HR.
            </p>

            <ul className={styles.benefits}>
              <li className={styles.benefit}>
                <span className={styles.benefitIcon}>
                  <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" /></svg>
                </span>
                <span>60-minütiges Beratungsgespräch mit einem Präventionsexperten</span>
              </li>
              <li className={styles.benefit}>
                <span className={styles.benefitIcon}>
                  <svg viewBox="0 0 20 20" fill="currentColor"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /></svg>
                </span>
                <span>Anonymisierte Teamauswertung auf Basis Ihrer Analysedaten</span>
              </li>
              <li className={styles.benefit}>
                <span className={styles.benefitIcon}>
                  <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm2 10a1 1 0 10-2 0v3a1 1 0 102 0v-3zm2-3a1 1 0 011 1v5a1 1 0 11-2 0v-5a1 1 0 011-1zm4-1a1 1 0 10-2 0v7a1 1 0 102 0V8z" clipRule="evenodd" /></svg>
                </span>
                <span>Individueller Maßnahmenplan für Ihr Team</span>
              </li>
            </ul>

            <div className={styles.trustNote}>
              <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              Datenschutzkonform · Ihre Angaben werden vertraulich behandelt
            </div>
          </div>

          <div className={styles.formCard}>
            {submitted ? (
              <div className={styles.confirmation}>
                <div className={styles.confirmIcon}>
                  <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l3-3z" clipRule="evenodd" /></svg>
                </div>
                <h2 className={styles.confirmTitle}>Vielen Dank, {form.vorname}!</h2>
                <p className={styles.confirmText}>
                  Wir haben Ihre Anfrage erhalten und melden uns innerhalb von 24 Stunden bei Ihnen, um einen Termin zu vereinbaren.
                </p>
                <button className={styles.confirmBtn} onClick={() => navigate('/')}>
                  Zurück zur Startseite
                </button>
              </div>
            ) : (
              <>
                <div className={styles.formHeader}>
                  <h2 className={styles.formTitle}>Beratungsgespräch anfragen</h2>
                  <p className={styles.formSubtitle}>Kostenlos und unverbindlich</p>
                </div>

                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                  <div className={styles.fieldRow}>
                    <div className={styles.fieldGroup}>
                      <label className={styles.label} htmlFor="vorname">Vorname *</label>
                      <input
                        id="vorname"
                        name="vorname"
                        type="text"
                        className={`${styles.input} ${errors.vorname ? styles.inputError : ''}`}
                        value={form.vorname}
                        onChange={handleChange}
                        placeholder="Max"
                        autoComplete="given-name"
                      />
                    </div>
                    <div className={styles.fieldGroup}>
                      <label className={styles.label} htmlFor="nachname">Nachname *</label>
                      <input
                        id="nachname"
                        name="nachname"
                        type="text"
                        className={`${styles.input} ${errors.nachname ? styles.inputError : ''}`}
                        value={form.nachname}
                        onChange={handleChange}
                        placeholder="Mustermann"
                        autoComplete="family-name"
                      />
                    </div>
                  </div>

                  <div className={styles.fieldGroup}>
                    <label className={styles.label} htmlFor="unternehmen">Unternehmen *</label>
                    <input
                      id="unternehmen"
                      name="unternehmen"
                      type="text"
                      className={`${styles.input} ${errors.unternehmen ? styles.inputError : ''}`}
                      value={form.unternehmen}
                      onChange={handleChange}
                      placeholder="Sparkasse Musterstadt"
                      autoComplete="organization"
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label className={styles.label} htmlFor="email">E-Mail-Adresse *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                      value={form.email}
                      onChange={handleChange}
                      placeholder="max.mustermann@sparkasse.de"
                      autoComplete="email"
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label className={styles.label} htmlFor="telefon">
                      Telefon <span className={styles.optional}>(optional)</span>
                    </label>
                    <input
                      id="telefon"
                      name="telefon"
                      type="tel"
                      className={styles.input}
                      value={form.telefon}
                      onChange={handleChange}
                      placeholder="+49 89 123456"
                      autoComplete="tel"
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label className={styles.label} htmlFor="nachricht">
                      Was beschäftigt Ihr Team aktuell? <span className={styles.optional}>(optional)</span>
                    </label>
                    <textarea
                      id="nachricht"
                      name="nachricht"
                      className={styles.textarea}
                      value={form.nachricht}
                      onChange={handleChange}
                      placeholder="Z. B. Digitalisierungsdruck, hohe Fluktuation, steigende Krankenstände …"
                      rows={3}
                    />
                  </div>

                  {Object.values(errors).some(Boolean) && (
                    <p className={styles.errorHint}>Bitte füllen Sie alle Pflichtfelder aus.</p>
                  )}

                  <button type="submit" className={styles.submitBtn}>
                    Beratungsgespräch anfragen
                    <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                  </button>
                </form>
              </>
            )}
          </div>

        </div>
      </main>
    </div>
  )
}
