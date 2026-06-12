import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const EXAM_DURATION = 600 // 10 minutes in seconds

function Student() {
  const location = useLocation()
  const navigate = useNavigate()
  const paper = location.state?.paper
  const [answers, setAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION)
  const submittedRef = useRef(false)

  const handleSubmit = (auto = false) => {
    if (submittedRef.current) return
    submittedRef.current = true

    const score = paper.questions.reduce((acc, q, idx) => {
      return answers[idx] === q.answer ? acc + 1 : acc
    }, 0)

    navigate('/results', {
      state: { score, total: paper.questions.length, answers, paper, autoSubmit: auto }
    })
  }

  useEffect(() => {
    if (!paper) return

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          handleSubmit(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [paper])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const answeredCount = Object.keys(answers).length
  const totalQuestions = paper?.questions?.length || 0

  if (!paper) return (
    <div style={{
      minHeight: '100vh',
      background: '#0f0f1a',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Segoe UI', sans-serif",
      gap: '1rem'
    }}>
      <p style={{ color: '#888' }}>No paper found.</p>
      <button
        onClick={() => navigate('/admin')}
        style={{
          padding: '10px 24px',
          background: '#6366f1',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: '600'
        }}>
        Back to Admin
      </button>
    </div>
  )

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f0f1a',
      fontFamily: "'Segoe UI', sans-serif",
      color: '#fff',
      padding: '2rem'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem',
        maxWidth: '700px',
        margin: '0 auto 2rem auto'
      }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.2rem' }}>Paper {paper.id}</h2>
          <p style={{ margin: '4px 0 0', color: '#555', fontSize: '0.85rem' }}>
            {answeredCount} of {totalQuestions} answered
          </p>
        </div>
        <div style={{
          background: timeLeft < 60 ? '#450a0a' : '#1a1a2e',
          border: `1px solid ${timeLeft < 60 ? '#f87171' : '#2a2a40'}`,
          padding: '8px 20px',
          borderRadius: '8px',
          fontSize: '1.2rem',
          fontWeight: '700',
          color: timeLeft < 60 ? '#f87171' : '#fff',
          fontVariantNumeric: 'tabular-nums'
        }}>
          {minutes}:{seconds.toString().padStart(2, '0')}
        </div>
      </div>

      {/* Questions */}
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        {paper.questions.map((q, idx) => (
          <div key={idx} style={{
            background: '#1a1a2e',
            border: '1px solid #2a2a40',
            borderRadius: '12px',
            padding: '1.5rem',
            marginBottom: '1rem'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '1rem'
            }}>
              <p style={{ margin: 0, fontWeight: '500', flex: 1 }}>
                Q{idx + 1}. {q.question}
              </p>
              <span style={{
                fontSize: '0.72rem',
                color: q.difficulty === 'Easy' ? '#4ade80' : q.difficulty === 'Medium' ? '#facc15' : '#f87171',
                background: '#0f0f1a',
                padding: '2px 8px',
                borderRadius: '20px',
                marginLeft: '1rem',
                flexShrink: 0
              }}>
                {q.difficulty}
              </span>
            </div>

            {q.options.map((opt, oi) => (
              <div
                key={oi}
                onClick={() => setAnswers(prev => ({ ...prev, [idx]: opt }))}
                style={{
                  padding: '10px 16px',
                  borderRadius: '8px',
                  marginBottom: '8px',
                  cursor: 'pointer',
                  border: answers[idx] === opt ? '1px solid #6366f1' : '1px solid #2a2a40',
                  background: answers[idx] === opt ? '#1e1e4e' : 'transparent',
                  transition: 'all 0.15s',
                  fontSize: '0.95rem'
                }}>
                {String.fromCharCode(65 + oi)}. {opt}
              </div>
            ))}
          </div>
        ))}

        <button
          onClick={() => handleSubmit(false)}
          style={{
            width: '100%',
            padding: '14px',
            background: answeredCount === totalQuestions ? '#6366f1' : '#2a2a40',
            color: answeredCount === totalQuestions ? '#fff' : '#555',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            marginTop: '1rem',
            transition: 'background 0.2s'
          }}>
          {answeredCount === totalQuestions
            ? 'Submit Paper'
            : `Submit (${answeredCount}/${totalQuestions} answered)`}
        </button>
      </div>
    </div>
  )
}

export default Student 