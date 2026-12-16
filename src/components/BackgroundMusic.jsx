import { useEffect, useRef, useState } from 'react'

const MELODIES = {
  valentine: [
    { note: 60, duration: 460 },
    { note: 64, duration: 460 },
    { note: 67, duration: 760 },
    { note: 64, duration: 460 },
    { note: 69, duration: 460 },
    { note: 72, duration: 760 },
    { note: 71, duration: 460 },
    { note: 69, duration: 460 },
    { note: 67, duration: 760 },
    { note: 64, duration: 460 },
    { note: 62, duration: 460 },
    { note: 60, duration: 920 },
  ],
  holiday: [
    { note: 64, duration: 360 },
    { note: 64, duration: 360 },
    { note: 64, duration: 620 },
    { note: 64, duration: 360 },
    { note: 64, duration: 360 },
    { note: 64, duration: 620 },
    { note: 64, duration: 360 },
    { note: 67, duration: 360 },
    { note: 60, duration: 360 },
    { note: 62, duration: 360 },
    { note: 64, duration: 900 },
    { note: null, duration: 220 },
    { note: 65, duration: 360 },
    { note: 65, duration: 360 },
    { note: 65, duration: 360 },
    { note: 65, duration: 360 },
    { note: 65, duration: 360 },
    { note: 64, duration: 360 },
    { note: 64, duration: 360 },
    { note: 64, duration: 220 },
    { note: 64, duration: 220 },
    { note: 62, duration: 360 },
    { note: 62, duration: 360 },
    { note: 64, duration: 360 },
    { note: 62, duration: 360 },
    { note: 67, duration: 900 },
  ],
}

function frequencyFor(note) {
  return 440 * 2 ** ((note - 69) / 12)
}

export default function BackgroundMusic({ occasion }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [playbackError, setPlaybackError] = useState('')
  const [instrument, setInstrument] = useState('guitar')
  const audioContextRef = useRef(null)
  const masterGainRef = useRef(null)
  const intervalRef = useRef(null)
  const startingRef = useRef(false)
  const noteIndexRef = useRef(0)
  const instrumentRef = useRef(instrument)
  const isValentine = occasion === 'valentine'

  const playTone = (context, masterGain, note, peak, duration, waveform = 'sine', attack = 0.035) => {
    const startTime = context.currentTime
    const oscillator = context.createOscillator()
    const envelope = context.createGain()

    oscillator.type = waveform
    oscillator.frequency.setValueAtTime(frequencyFor(note), startTime)
    envelope.gain.setValueAtTime(0.0001, startTime)
    envelope.gain.exponentialRampToValueAtTime(peak, startTime + attack)
    envelope.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)
    oscillator.connect(envelope)
    envelope.connect(masterGain)
    oscillator.start(startTime)
    oscillator.stop(startTime + duration + 0.02)
  }

  const playViolinNote = (context, masterGain, note, duration) => {
    const startTime = context.currentTime
    const endTime = startTime + duration
    const oscillator = context.createOscillator()
    const filter = context.createBiquadFilter()
    const envelope = context.createGain()
    const vibrato = context.createOscillator()
    const vibratoDepth = context.createGain()
    const release = Math.min(0.18, duration * 0.25)
    const sustainEnd = Math.max(startTime + 0.12, endTime - release)

    oscillator.type = 'sawtooth'
    oscillator.frequency.setValueAtTime(frequencyFor(note), startTime)
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1500, startTime)
    envelope.gain.setValueAtTime(0.0001, startTime)
    envelope.gain.exponentialRampToValueAtTime(0.055, startTime + 0.12)
    envelope.gain.setValueAtTime(0.055, sustainEnd)
    envelope.gain.exponentialRampToValueAtTime(0.0001, endTime)
    vibrato.frequency.setValueAtTime(5, startTime)
    vibratoDepth.gain.setValueAtTime(5, startTime)

    oscillator.connect(filter)
    filter.connect(envelope)
    envelope.connect(masterGain)
    vibrato.connect(vibratoDepth)
    vibratoDepth.connect(oscillator.detune)
    oscillator.start(startTime)
    vibrato.start(startTime + 0.12)
    oscillator.stop(endTime + 0.02)
    vibrato.stop(endTime + 0.02)
  }

  const playNote = () => {
    const context = audioContextRef.current
    const masterGain = masterGainRef.current
    if (!context || !masterGain || context.state !== 'running') return

    const melody = isValentine ? MELODIES.valentine : MELODIES.holiday
    noteIndexRef.current %= melody.length
    const step = melody[noteIndexRef.current]

    if (step.note !== null) {
      if (isValentine) {
        const duration = step.duration / 1000
        if (instrumentRef.current === 'violin') {
          playViolinNote(context, masterGain, step.note, duration)
        } else {
          const pluck = Math.min(0.55, duration * 0.9)
          playTone(context, masterGain, step.note, 0.12, pluck, 'triangle', 0.008)
          playTone(context, masterGain, step.note + 12, 0.035, pluck * 0.48, 'sine', 0.008)
          playTone(context, masterGain, step.note + 19, 0.015, pluck * 0.28, 'sine', 0.008)
        }
      } else {
        const duration = Math.min(0.58, step.duration / 1000)
        playTone(context, masterGain, step.note, 0.11, duration, 'sine')
        playTone(context, masterGain, step.note + 19, 0.045, duration * 0.55, 'sine')
        playTone(context, masterGain, step.note + 28, 0.022, duration * 0.35, 'sine')
      }
    }

    noteIndexRef.current = (noteIndexRef.current + 1) % melody.length
    intervalRef.current = window.setTimeout(playNote, step.duration)
  }

  const pauseMusic = () => {
    if (intervalRef.current) {
      window.clearTimeout(intervalRef.current)
      intervalRef.current = null
    }

    const context = audioContextRef.current
    const masterGain = masterGainRef.current
    if (context && masterGain && context.state === 'running') {
      masterGain.gain.cancelScheduledValues(context.currentTime)
      masterGain.gain.setTargetAtTime(0, context.currentTime, 0.06)
    }
    setIsPlaying(false)
  }

  const startMusic = async () => {
    if (startingRef.current || intervalRef.current) return
    startingRef.current = true
    setPlaybackError('')

    try {
      if (!audioContextRef.current) {
        const AudioContextConstructor = window.AudioContext
        if (!AudioContextConstructor) {
          setPlaybackError('Background music is not supported by this browser.')
          return
        }

        const context = new AudioContextConstructor()
        const masterGain = context.createGain()
        masterGain.gain.value = 0
        masterGain.connect(context.destination)
        audioContextRef.current = context
        masterGainRef.current = masterGain
      }

      const context = audioContextRef.current
      await context.resume()
      const masterGain = masterGainRef.current
      masterGain.gain.cancelScheduledValues(context.currentTime)
      masterGain.gain.setTargetAtTime(0.65, context.currentTime, 0.08)
      playNote()
      setIsPlaying(true)
    } catch (error) {
      console.error('Could not start background music:', error)
      setPlaybackError('Could not start music. Check your browser audio settings and try again.')
    } finally {
      startingRef.current = false
    }
  }

  const toggleMusic = () => {
    if (isPlaying) {
      pauseMusic()
    } else {
      startMusic()
    }
  }

  const musicName = isValentine ? `Valentine ${instrument} music` : 'Jingle Bells'

  useEffect(() => {
    instrumentRef.current = instrument
  }, [instrument])

  useEffect(() => {
    return () => {
      if (intervalRef.current) window.clearTimeout(intervalRef.current)
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close()
      }
    }
  }, [])

  return (
    <div className="music-control">
      <button
        type="button"
        className={`music-button ${isPlaying ? 'is-playing' : ''}`}
        onClick={toggleMusic}
        aria-label={`${isPlaying ? 'Pause' : 'Play'} ${musicName}`}
        aria-pressed={isPlaying}
      >
        <span className="music-symbol" aria-hidden="true">
          ♫
        </span>
        <span>
          {isPlaying ? 'Pause music' : `Play ${isValentine ? `${instrument} music` : 'Jingle Bells'}`}
        </span>
      </button>
      {isValentine && (
        <div className="music-instruments" role="group" aria-label="Choose Valentine music instrument">
          {['guitar', 'violin'].map((option) => (
            <button
              type="button"
              key={option}
              className={`music-instrument ${instrument === option ? 'is-selected' : ''}`}
              onClick={() => setInstrument(option)}
              aria-pressed={instrument === option}
            >
              {option}
            </button>
          ))}
        </div>
      )}
      {playbackError && (
        <p className="music-error" role="status">
          {playbackError}
        </p>
      )}
    </div>
  )
}
