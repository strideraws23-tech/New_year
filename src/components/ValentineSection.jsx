import { useState } from 'react'
import { Heart, Refresh, Sparkles } from './Icons'

const MOODS = [
  {
    label: 'Tea break',
    prediction: 'A slow cup of tea and a good conversation are exactly what your heart ordered.',
  },
  {
    label: 'Full drama',
    prediction: 'Big feelings, a dramatic soundtrack, and a starring role are heading your way.',
  },
  {
    label: 'Foodie mode',
    prediction: 'A delicious treat is in your future. Sharing is optional; happiness is not.',
  },
  {
    label: 'Nap, please',
    prediction: 'Your forecast: a cosy blanket, uninterrupted rest, and absolutely no alarms.',
  },
]

const ANSWERS = [
  'Shoes are already on.',
  'Still deciding what to wear.',
  'Let me finish the next episode.',
]

export default function ValentineSection({ recipient }) {
  const [mood, setMood] = useState('')
  const [answer, setAnswer] = useState(null)
  const [skipped, setSkipped] = useState(false)

  const resetQuiz = () => {
    setAnswer(null)
    setSkipped(false)
  }

  const pickAnswer = (index) => {
    if (answer !== null || skipped) return
    setAnswer(index)
  }

  const skipQuiz = () => {
    setSkipped(true)
  }

  const quizFinished = answer !== null || skipped
  const selectedMood = MOODS.find((option) => option.label === mood)

  return (
    <section id="valentine" className="valentine section">
      <div className="valentine-glow valentine-glow-a" aria-hidden="true" />
      <div className="valentine-glow valentine-glow-b" aria-hidden="true" />

      <div className="container">
        <header className="section-head is-center reveal">
          <p className="kicker kicker-red">
            <span className="kicker-no">01</span>
            Valentine games
            <span className="kicker-dot">·</span>
            Just for fun
          </p>
          <h2 className="section-title">
            A little play, <em>a lot of heart.</em>
          </h2>
          <p className="section-intro">
            Two tiny games to make {recipient} smile.
          </p>
        </header>

        <div className="valentine-grid">
          <article className="game-card mood-game reveal">
            <div className="game-heading">
              <span className="game-number">Game 01 · Mood Meter</span>
              <Heart aria-hidden="true" />
            </div>
            <h3>What&apos;s your mood today?</h3>
            <p className="game-intro">
              Choose your vibe to reveal a little heart forecast:
            </p>

            <div className="mood-options" role="group" aria-label="Choose your mood">
              {MOODS.map((option) => (
                <button
                  type="button"
                  key={option.label}
                  className={`mood-option ${mood === option.label ? 'is-selected' : ''}`}
                  onClick={() => setMood(option.label)}
                  aria-pressed={mood === option.label}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="mood-result" role="status" aria-live="polite">
              {selectedMood ? (
                <>
                  <Sparkles />
                  <p>{selectedMood.prediction}</p>
                </>
              ) : (
                <p>Pick a mood to reveal your heart forecast.</p>
              )}
            </div>
            <p className="game-footnote">Not 100% scientific. 100% from the heart.</p>
          </article>

          <article className="game-card quiz-game reveal" style={{ '--delay': '100ms' }}>
            <div className="game-heading">
              <span className="game-number">Game 02 · Filmy Quiz</span>
              <span className="quiz-score" aria-live="polite">
                <strong>{answer === 1 ? '01' : '00'}</strong>
                <small>score</small>
              </span>
            </div>
            <h3>Know the dialogue, win the heart.</h3>

            <div className="quiz-question">
              <span className="question-count">Question 01</span>
              <p>“I&apos;ll be ready in five minutes” really means…</p>
            </div>

            <div className="quiz-answers" role="group" aria-label="Choose your answer">
              {ANSWERS.map((option, index) => (
                <button
                  type="button"
                  key={option}
                  className={`quiz-answer ${
                    answer === index ? (index === 1 ? 'is-correct' : 'is-incorrect') : ''
                  }`}
                  onClick={() => pickAnswer(index)}
                  disabled={quizFinished}
                >
                  <span>{String.fromCharCode(65 + index)}</span>
                  {option}
                </button>
              ))}
            </div>

            {quizFinished ? (
              <div className="quiz-feedback" role="status" aria-live="polite">
                <p>
                  {skipped
                    ? 'Skipped — no penalty. The correct answer was “Still deciding what to wear.”'
                    : answer === 1
                      ? 'Correct! You know your favourite person a little too well.'
                      : 'Close! The correct answer was “Still deciding what to wear.”'}
                </p>
                <button type="button" className="quiz-retry" onClick={resetQuiz}>
                  <Refresh />
                  Play again
                </button>
              </div>
            ) : (
              <button type="button" className="quiz-skip" onClick={skipQuiz}>
                Skip
              </button>
            )}
          </article>
        </div>
      </div>
    </section>
  )
}
