import { useState, useMemo } from 'react'
import './App.css'

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function generateQuestion() {
  const a = getRandomInt(2, 12)
  const b = getRandomInt(2, 12)
  const correct = a * b

  const wrongAnswers = new Set<number>()
  while (wrongAnswers.size < 3) {
    const offset = getRandomInt(-15, 15)
    if (offset === 0) continue
    const wrong = correct + offset
    if (wrong > 0 && wrong !== correct) wrongAnswers.add(wrong)
  }

  const options = [...wrongAnswers, correct].sort(() => Math.random() - 0.5)
  return { a, b, correct, options }
}

function App() {
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null)

  const question = useMemo(() => generateQuestion(), [score])

  const handleAnswer = (answer: number) => {
    if (answer === question.correct) {
      setScore((s) => s + 10)
      setFeedback('correct')
    } else {
      setFeedback('wrong')
    }
    setTimeout(() => {
      setFeedback(null)
    }, 600)
  }

  return (
    <div className="quiz-app">
      <header className="quiz-header">
        <h1>🧮 Математички квиз</h1>
        <div className="score-badge">
          <span className="score-label">Поени</span>
          <span className="score-value">{score}</span>
        </div>
      </header>

      <main className="quiz-main">
        <p className="question-text">
          Колку е <strong>{question.a}</strong> × <strong>{question.b}</strong>?
        </p>

        <div className={`feedback ${feedback ?? ''}`}>
          {feedback === 'correct' && '✅ Точно!'}
          {feedback === 'wrong' && '❌ Погрешно!'}
        </div>

        <div className="options">
          {question.options.map((opt) => (
            <button
              key={opt}
              type="button"
              className="option-btn"
              onClick={() => handleAnswer(opt)}
              disabled={feedback !== null}
            >
              {opt}
            </button>
          ))}
        </div>
      </main>
    </div>
  )
}

export default App
