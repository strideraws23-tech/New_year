import { useState } from 'react'
import { ArrowRight, Heart, Sparkles } from './Icons'

const MOODS = [
  {
    id: 'chai',
    label: 'Chai break',
    message: (recipient) => `Bring out the tea for ${recipient} — suddenly, every problem feels 7% more manageable.`,
  },
  {
    id: 'drama',
    label: 'Full drama',
    message: (recipient) => `${recipient}'s dramatic soundtrack is ready. All that is missing is a slow-motion entrance.`,
  },
  {
    id: 'foodie',
    label: 'Foodie mode',
    message: (recipient) => `${recipient}'s true love today: whoever shares the last samosa deserves a little extra love.`,
  },
  {
    id: 'nap',
    label: 'Nap please',
    message: (recipient) => `${recipient}'s current status: under a blanket and temporarily unavailable to the world.`,
  },
]

const QUIZ_QUESTIONS = [
  {
    prompt: '“Bas 5 minute mein ready hoon” ka asli matlab?',
    options: ['Shoes pehen liye', 'Outfit abhi decide ho raha hai', 'Agla episode khatam hone do'],
    answer: 2,
    reveal: 'Filmy timing mein 5 minute ka matlab: story mein ek chhota sa interval.',
  },
  {
    prompt: '“Mujhe bhook nahi hai” ke baad kya hota hai?',
    options: ['Sab apna khana khate hain', 'Bas ek bite maanga jaata hai', 'Fries gayab ho jaati hain'],
    answer: 2,
    reveal: 'Fries ka plate par aana aur gayab hona — dono ek hi scene mein.',
  },
  {
    prompt: '“Main bilkul theek hoon” ka best reply kya hai?',
    options: ['Chai banaun?', 'Okay, bye', 'Tum sure ho? Main sun raha hoon.'],
    answer: 2,
    reveal: 'Sahi jawab! Thoda pyaar se poochho — plot twist bhi ho sakta hai.',
  },
]

export default function FunnySection({ occasion, recipient }) {
  const isValentine = occasion === 'valentine'
  const [moodId, setMoodId] = useState('')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answerIndex, setAnswerIndex] = useState(null)
  const [score, setScore] = useState(0)
  const mood = MOODS.find((item) => item.id === moodId)
  const question = QUIZ_QUESTIONS[questionIndex]

  const answerQuestion = (index) => {
    if (answerIndex !== null) return
    setAnswerIndex(index)
    if (index === question.answer) setScore((currentScore) => currentScore + 1)
  }

  const nextQuestion = () => {
    setQuestionIndex((index) => (index + 1) % QUIZ_QUESTIONS.length)
    setAnswerIndex(null)
  }

  return (
    <section id="funny" className="funny section">
      <span className="funny-watermark" aria-hidden="true">
        masti
      </span>
      <div className="funny-confetti" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="container">
        <header className="section-head reveal">
          <p className="kicker kicker-red">
            <span className="kicker-no">{isValentine ? '02' : '01'}</span>
            Mini-game room
            <span className="kicker-dot">·</span>
            Thodi si masti
          </p>
          <h2 className="section-title">
            {isValentine ? <>Pyaar ke saath <em>thodi masti.</em></> : <>Chalo, <em>thoda khelte hain.</em></>}
          </h2>
          <p className="section-intro">
            Pehle apna mood chuno, phir filmy quiz mein apni kismat aazmao. Rules simple hain:
            overthinking allowed, serious hona bilkul zaroori nahi.
          </p>
        </header>

        <div className="funny-grid mini-game-grid">
          <article className="mini-game-card mini-game-card-vibe reveal" style={{ '--delay': '80ms' }}>
            <div className="mini-game-head">
              <div>
                <p className="mini-game-kicker">Game 01 · Mood meter</p>
                <h3 className="mini-game-title">Aaj ka mood kya hai?</h3>
              </div>
              <span className="mini-game-icon" aria-hidden="true"><Heart /></span>
            </div>

            <p className="mini-game-prompt">Choose your vibe and reveal a little prediction for {recipient}:</p>

            <div className="mood-options" role="group" aria-label="Choose today's mood">
              {MOODS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`mood-option ${moodId === item.id ? 'is-selected' : ''}`}
                  onClick={() => setMoodId(item.id)}
                  aria-pressed={moodId === item.id}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mood-result" aria-live="polite">
              {mood ? (
                <>
                  <span className="mood-result-label">Aaj ka forecast · {mood.label}</span>
                  <p>{mood.message(recipient)}</p>
                </>
              ) : (
                <p className="mood-placeholder">Mood select karo — dil ki weather report abhi aati hai.</p>
              )}
            </div>

            <p className="mini-game-footnote">100% scientific nahi. 100% dil se.</p>
          </article>

          <article className="mini-game-card mini-game-card-quiz reveal" style={{ '--delay': '170ms' }}>
            <div className="mini-game-head">
              <div>
                <p className="mini-game-kicker">Game 02 · Filmy quiz</p>
                <h3 className="mini-game-title">Dialogue samjho, dil jeeto.</h3>
              </div>
              <span className="quiz-score" aria-label={`Score: ${score}`}>
                <strong>{String(score).padStart(2, '0')}</strong>
                <span>score</span>
              </span>
            </div>

            <div className="quiz-question" aria-live="polite">
              <span className="quiz-round">Sawaal {String(questionIndex + 1).padStart(2, '0')}</span>
              <p>{question.prompt}</p>
            </div>

            <div className="quiz-options" role="group" aria-label="Choose your answer">
              {question.options.map((option, index) => (
                <button
                  key={option}
                  type="button"
                  className={`quiz-option ${answerIndex === index ? 'is-selected' : ''} ${answerIndex !== null && index === question.answer ? 'is-correct' : ''}`}
                  onClick={() => answerQuestion(index)}
                  disabled={answerIndex !== null}
                  aria-pressed={answerIndex === index}
                >
                  <span>{String.fromCharCode(65 + index)}</span>
                  {option}
                </button>
              ))}
            </div>

            {answerIndex !== null && (
              <p className="quiz-result" role="status">
                {answerIndex === question.answer ? 'Bilkul sahi! ' : 'Koi nahi! '}
                {question.reveal}
              </p>
            )}

            <div className="quiz-footer">
              <button type="button" className="btn btn-ink" onClick={nextQuestion}>
                {answerIndex === null ? 'Skip karo' : 'Agla sawaal'}
                <ArrowRight />
              </button>
              <span><Sparkles /> No pressure, bas masti</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
