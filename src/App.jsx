import { Routes, Route, Navigate } from 'react-router-dom'
import { SurveyProvider } from './context/SurveyContext.jsx'
import Landing from './screens/Landing.jsx'
import Survey from './screens/Survey.jsx'
import Results from './screens/Results.jsx'

export default function App() {
  return (
    <SurveyProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/survey" element={<Survey />} />
        <Route path="/results" element={<Results />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SurveyProvider>
  )
}
