import { supabase } from "../lib/supabase"
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Admin() {
  const [topic, setTopic] = useState('')
  const [numPapers, setNumPapers] = useState(3)
  const [numQuestions, setNumQuestions] = useState(4)
  const [loading, setLoading] = useState(false)
  const [papers, setPapers] = useState([])
  const navigate = useNavigate()

  const generatePapers = async () => {
    if (!topic.trim()) return alert('Please enter a topic')

    setLoading(true)
    setPapers([])

    const prompt = `You are an Indian school exam paper generator for Class XII covering: ${topic}.

Generate exactly ${numPapers} unique exam paper variants with exactly ${numQuestions} questions each.

Rules:
1. Each paper must cover the SAME topics and have EQUAL overall difficulty.
2. Questions must be DIFFERENT across papers — no repeated questions.
3. Shuffle answer options so the correct answer appears in different positions across papers.
4. Each question must have exactly 4 options and one correct answer.
5. Label each question difficulty: Easy, Medium, or Hard.
6. Make sure difficulty is balanced — mix of Easy, Medium, and Hard in every paper.

Respond ONLY with a valid JSON array. No markdown, no backticks, no explanation, no extra text before or after.

Format:
[
  {
    "id": "A",
    "questions": [
      {
        "question": "Full question text here",
        "options": ["opt1", "opt2", "opt3", "opt4"],
        "answer": "exact correct option text here",
        "difficulty": "Easy"
      }
    ]
  }
]`

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_GROQ_KEY}`
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          max_tokens: 4000,
          messages: [{ role: 'user', content: prompt }]
        })
      })

      const data = await response.json()

      if (!data.choices || !data.choices[0]) {
        alert('No response from AI. Check your API key.')
        setLoading(false)
        return
      }

      const raw = data.choices[0].message.content
      const match = raw.match(/\[[\s\S]*\]/)
      if (!match) {
        alert("AI returned a bad format. Please try again.")
        setLoading(false)
        return
      }

      let result
      try {
        result = JSON.parse(match[0])
      } catch {
        alert("AI returned a bad format. Please try again.")
        setLoading(false)
        return
      }

      if (!Array.isArray(result) || result.length === 0) {
        alert("AI returned unexpected data. Try again.")
        setLoading(false)
        return
      }

      // Save to Supabase
      for (const paper of result) {
        const { data: paperRow, error: paperError } = await supabase
          .from("papers")
          .insert({ topic, paper_label: paper.id })
          .select()
          .single()

        if (paperError) {
          console.error("Error saving paper:", paperError)
          continue
        }

        const questionsToInsert = paper.questions.map((q, idx) => ({
          paper_id: paperRow.id,
          question: q.question,
          options: q.options,
          answer: q.answer,
          difficulty: q.difficulty,
          order_index: idx
        }))

        const { error: qError } = await supabase
          .from("questions")
          .insert(questionsToInsert)

        if (qError) console.error("Error saving questions:", qError)
      }

      setPapers(result)
    } catch (err) {
      console.error('Fetch error:', err)
      alert('Network error. Check your connection and API key.')
    }

    setLoading(false)
  }

  const difficultyColor = (d) => {
    if (d === 'Easy') return '#4ade80'
    if (d === 'Medium') return '#facc15'
    if (d === 'Hard') return '#f87171'
    return '#aaa'
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f0f1a',
      fontFamily: "'Segoe UI', sans-serif",
      color: '#fff',
      padding: '2rem'
    }}>

      {/* Header */}
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: '700', margin: 0 }}>
          ProcterServer
        </h1>
        <p style={{ color: '#555', marginTop: '4px', fontSize: '0.9rem' }}>
          Admin — Generate exam papers
        </p>
      </div>

      {/* Form */}
      <div style={{
        background: '#1a1a2e',
        border: '1px solid #2a2a40',
        borderRadius: '12px',
        padding: '1.5rem',
        maxWidth: '520px'
      }}>

        <div style={{ marginBottom: '1.2rem' }}>
          <label style={{ display: 'block', marginBottom: '6px', color: '#888', fontSize: '0.85rem' }}>
            Topic / Chapter
          </label>
          <input
            type="text"
            value={topic}
            onChange={e => setTopic(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && generatePapers()}
            placeholder="e.g. Cell Biology, Thermodynamics, Electrochemistry"
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: '8px',
              border: '1px solid #2a2a40',
              background: '#0f0f1a',
              color: '#fff',
              fontSize: '0.95rem',
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '6px', color: '#888', fontSize: '0.85rem' }}>
              Number of Papers
            </label>
            <select
              value={numPapers}
              onChange={e => setNumPapers(Number(e.target.value))}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid #2a2a40',
                background: '#0f0f1a',
                color: '#fff',
                fontSize: '0.95rem'
              }}>
              <option value={2}>2 papers</option>
              <option value={3}>3 papers</option>
              <option value={4}>4 papers</option>
              <option value={5}>5 papers</option>
            </select>
          </div>

          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '6px', color: '#888', fontSize: '0.85rem' }}>
              Questions per Paper
            </label>
            <select
              value={numQuestions}
              onChange={e => setNumQuestions(Number(e.target.value))}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid #2a2a40',
                background: '#0f0f1a',
                color: '#fff',
                fontSize: '0.95rem'
              }}>
              <option value={3}>3 questions</option>
              <option value={4}>4 questions</option>
              <option value={5}>5 questions</option>
              <option value={10}>10 questions</option>
              <option value={15}>15 questions</option>
              <option value={20}>20 questions</option>
            </select>
          </div>
        </div>

        <button
          onClick={generatePapers}
          disabled={loading}
          style={{
            width: '100%',
            padding: '12px',
            background: loading ? '#2a2a40' : '#6366f1',
            color: loading ? '#555' : '#fff',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'background 0.2s'
          }}>
          {loading ? 'Generating papers...' : `Generate ${numPapers} Papers`}
        </button>
      </div>

      {/* Results */}
      {papers.length > 0 && (
        <div style={{ marginTop: '3rem', maxWidth: '1100px' }}>
          <h3 style={{ marginBottom: '1.2rem', color: '#aaa', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
            {papers.length} papers generated for "{topic}"
          </h3>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {papers.map((paper, idx) => (
              <div key={idx} style={{
                background: '#1a1a2e',
                border: '1px solid #2a2a40',
                borderRadius: '12px',
                padding: '1.5rem',
                width: '280px',
                flexShrink: 0
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1rem'
                }}>
                  <h4 style={{ margin: 0, fontSize: '1rem' }}>Paper {paper.id}</h4>
                  <span style={{
                    fontSize: '0.75rem',
                    color: '#555',
                    background: '#0f0f1a',
                    padding: '3px 8px',
                    borderRadius: '20px'
                  }}>
                    {paper.questions.length} Qs
                  </span>
                </div>

                {paper.questions.map((q, qi) => (
                  <div key={qi} style={{
                    marginBottom: '0.6rem',
                    fontSize: '0.82rem',
                    color: '#888',
                    display: 'flex',
                    gap: '6px',
                    alignItems: 'flex-start'
                  }}>
                    <span style={{ color: '#444', flexShrink: 0 }}>Q{qi + 1}.</span>
                    <span style={{ flex: 1 }}>
                      {q.question.length > 55 ? q.question.substring(0, 55) + '…' : q.question}
                    </span>
                    <span style={{
                      color: difficultyColor(q.difficulty),
                      fontSize: '0.7rem',
                      flexShrink: 0
                    }}>
                      {q.difficulty?.[0]}
                    </span>
                  </div>
                ))}

                <button
                  onClick={() => navigate('/student/' + paper.id, { state: { paper } })}
                  style={{
                    marginTop: '1rem',
                    width: '100%',
                    padding: '8px',
                    background: '#6366f1',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '0.85rem'
                  }}>
                  Preview as Student →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Admin