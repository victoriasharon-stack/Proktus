import { useLocation, useNavigate } from 'react-router-dom'

function Results() {
  const location = useLocation()
  const navigate = useNavigate()
  const { score, total, answers, paper, autoSubmit } = location.state || {}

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
      <p style={{ color: '#888' }}>No results found.</p>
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

  const percentage = Math.round((score / total) * 100)
  const passed = percentage >= 60

  const gradeInfo = () => {
    if (percentage >= 90) return { label: 'Outstanding', color: '#4ade80' }
    if (percentage >= 75) return { label: 'Distinction', color: '#4ade80' }
    if (percentage >= 60) return { label: 'Pass', color: '#facc15' }
    if (percentage >= 40) return { label: 'Needs Improvement', color: '#fb923c' }
    return { label: 'Fail', color: '#f87171' }
  }

  const { label, color } = gradeInfo()

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f0f1a',
      fontFamily: "'Segoe UI', sans-serif",
      color: '#fff',
      padding: '2rem'
    }}>
      <div style={{ maxWidth: '660px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ margin: 0 }}>Results</h2>
          <p style={{ color: '#555', marginTop: '4px', fontSize: '0.85rem' }}>
            Paper {paper?.id}
            {autoSubmit && (
              <span style={{ color: '#f87171', marginLeft: '8px' }}>· Auto-submitted (time up)</span>
            )}
          </p>
        </div>

        {/* Score card */}
        <div style={{
          background: '#1a1a2e',
          border: `1px solid ${color}33`,
          borderRadius: '16px',
          padding: '2rem',
          textAlign: 'center',
          marginBottom: '2rem'
        }}>
          <div style={{ fontSize: '4.5rem', fontWeight: '800', color, lineHeight: 1 }}>
            {score}<span style={{ fontSize: '2rem', color: '#444' }}>/{total}</span>
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: '600', color: '#888', margin: '0.5rem 0' }}>
            {percentage}%
          </div>
          <div style={{
            display: 'inline-block',
            background: color + '22',
            color,
            padding: '4px 16px',
            borderRadius: '20px',
            fontSize: '0.95rem',
            fontWeight: '600',
            marginTop: '0.5rem'
          }}>
            {label}
          </div>

          {/* Stats row */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            marginTop: '1.5rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid #2a2a40'
          }}>
            <div>
              <div style={{ fontSize: '1.4rem', fontWeight: '700', color: '#4ade80' }}>{score}</div>
              <div style={{ fontSize: '0.8rem', color: '#555' }}>Correct</div>
            </div>
            <div>
              <div style={{ fontSize: '1.4rem', fontWeight: '700', color: '#f87171' }}>{total - score}</div>
              <div style={{ fontSize: '0.8rem', color: '#555' }}>Wrong</div>
            </div>
            <div>
              <div style={{ fontSize: '1.4rem', fontWeight: '700', color: '#facc15' }}>
                {total - Object.keys(answers).length}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#555' }}>Skipped</div>
            </div>
          </div>
        </div>

        {/* Question review */}
        <h3 style={{ marginBottom: '1rem', color: '#aaa', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Question Review
        </h3>

        {paper?.questions.map((q, idx) => {
          const isCorrect = answers[idx] === q.answer
          const isSkipped = !answers[idx]

          return (
            <div key={idx} style={{
              background: '#1a1a2e',
              border: `1px solid ${isSkipped ? '#2a2a40' : isCorrect ? '#4ade8044' : '#f8717144'}`,
              borderRadius: '12px',
              padding: '1.25rem 1.5rem',
              marginBottom: '0.75rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <p style={{ margin: 0, fontWeight: '500', flex: 1, fontSize: '0.95rem' }}>
                  Q{idx + 1}. {q.question}
                </p>
                <span style={{
                  marginLeft: '1rem',
                  fontSize: '0.8rem',
                  fontWeight: '700',
                  color: isSkipped ? '#555' : isCorrect ? '#4ade80' : '#f87171',
                  flexShrink: 0
                }}>
                  {isSkipped ? 'Skipped' : isCorrect ? '✓ Correct' : '✗ Wrong'}
                </span>
              </div>

              {!isSkipped && (
                <p style={{ color: '#888', fontSize: '0.85rem', margin: '4px 0' }}>
                  Your answer:{' '}
                  <span style={{ color: isCorrect ? '#4ade80' : '#f87171' }}>
                    {answers[idx]}
                  </span>
                </p>
              )}

              {!isCorrect && (
                <p style={{ color: '#4ade80', fontSize: '0.85rem', margin: '4px 0' }}>
                  Correct answer: {q.answer}
                </p>
              )}
            </div>
          )
        })}

        <button
          onClick={() => navigate('/admin')}
          style={{
            width: '100%',
            padding: '14px',
            background: '#6366f1',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            marginTop: '1rem'
          }}>
          Back to Admin
        </button>
      </div>
    </div>
  )
}

export default Results