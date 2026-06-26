import { useMemo, useState } from 'react'
import heroImg from './assets/shreya-photo.png'
import './App.css'

function App() {
  const wishes = useMemo(
    () => [
      'May you get a new job with amazing opportunities and huge money.',
      'May every dream you whisper turn into a story you live.',
      'God bless you with strength and courage to take care of makku and mumma',
      'Next year, will celebrate your birthday with new job in hand and a big fat salary.',
    ],
    [],
  )
  const [isMagicOn, setIsMagicOn] = useState(true)
  const [isGrandMode, setIsGrandMode] = useState(false)
  const [wishIndex, setWishIndex] = useState(0)
  const [tapCount, setTapCount] = useState(0)
  const [bursts, setBursts] = useState([])

  const photoMoments = useMemo(
    () => [
      {
        title: 'Golden Evening Glow',
        note: 'The smile that can make every room feel warm.',
      },
      {
        title: 'Pure Joy Frame',
        note: 'The kind of happiness this birthday deserves.',
      },
      {
        title: 'Main Character Energy',
        note: 'Confident, graceful, unforgettable.',
      },
    ],
    [],
  )

  const triggerMagic = () => {
    setIsMagicOn((current) => !current)
    setWishIndex((current) => (current + 1) % wishes.length)
  }

  const triggerGrandMode = () => {
    setIsGrandMode((current) => !current)
  }

  const createBurst = (x, y) => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
    const burst = { id, x, y, hue: 12 + Math.floor(Math.random() * 52) }
    setBursts((current) => [...current, burst])
  }

  const handleSceneClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    createBurst(x, y)
    setTapCount((current) => {
      const nextCount = current + 1
      if (nextCount >= 7) {
        setIsGrandMode(true)
      }
      return nextCount
    })
  }

  const removeBurst = (id) => {
    setBursts((current) => current.filter((burst) => burst.id !== id))
  }

  return (
    <main
      className={`birthday-page ${isMagicOn ? 'magic-on' : ''} ${isGrandMode ? 'grand-mode' : ''}`}
      onClick={handleSceneClick}
    >
      <div className="aurora" aria-hidden="true"></div>

      <div className="sparkle-layer" aria-hidden="true">
        {Array.from({ length: 22 }).map((_, index) => (
          <span
            key={index}
            className="spark"
            style={{
              '--x': `${(index * 13) % 100}%`,
              '--delay': `${(index % 9) * 0.35}s`,
              '--size': `${6 + (index % 4) * 2}px`,
            }}
          ></span>
        ))}
      </div>

      <section className="hero-card">
        <p className="eyebrow">A little magic, crafted with love</p>
        <h1>
          Happy Birthday <span>Shreya</span>
        </h1>
        <p className="lead">
          To the one who makes ordinary days feel golden. Today is all about your
          laughter, your dreams, and your beautiful heart.
        </p>

        <div className="wish-box" aria-live="polite">
          <p>{wishes[wishIndex]}</p>
        </div>

        <div className="actions">
          <button type="button" onClick={triggerMagic}>
            {isMagicOn ? 'Refresh Birthday Magic' : 'Turn On Birthday Magic'}
          </button>
          <button type="button" className="grand-toggle" onClick={triggerGrandMode}>
            {isGrandMode ? 'Calm The Starlight' : 'Start Starlight Show'}
          </button>
          <a href="#message-wall">See Your Birthday Notes</a>
        </div>

        <p className="tap-hint">
          Keep tapping the page. At 7 taps, a surprise starlight mode unlocks.
        </p>
      </section>

      <section className="photo-stage" id="photo-gallery">
        <figure className="photo-frame">
          <img src={heroImg} alt="Shreya portrait" />
          <figcaption>Birthday Muse - Shreya</figcaption>
        </figure>

        <div className="photo-moments">
          {photoMoments.map((moment) => (
            <article key={moment.title}>
              <h2>{moment.title}</h2>
              <p>{moment.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="message-wall" className="message-wall">
        <article>
          <h2>For Your Brightest Chapters</h2>
          <p>
            May your path be filled with kind people, brave choices, and sunsets
            that make you stop and smile.
          </p>
        </article>
        <article>
          <h2>For Your Peace</h2>
          <p>
            May your days feel light, your nights restful, and your heart always
            certain that you are deeply cherished.
          </p>
        </article>
        <article>
          <h2>For Your Wildest Dreams</h2>
          <p>
            May every goal you hold close unfold at the right moment and in ways
            even better than imagined.
          </p>
        </article>
      </section>

      <section className="final-note">
        <p>
          Dear Shreya, your presence is a gift. Keep shining in your own beautiful
          way, today and always.
        </p>
        {isGrandMode ? (
          <p className="mode-note">Starlight Mode is live. This moment is yours.</p>
        ) : null}
      </section>

      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 28 }).map((_, index) => (
          <i
            key={index}
            style={{
              '--x': `${(index * 17) % 100}%`,
              '--t': `${5 + (index % 5)}s`,
              '--d': `${(index % 7) * 0.4}s`,
            }}
          ></i>
        ))}
      </div>

      <div className="burst-layer" aria-hidden="true">
        {bursts.map((burst) => (
          <span
            key={burst.id}
            className="click-burst"
            style={{ '--x': `${burst.x}px`, '--y': `${burst.y}px`, '--hue': burst.hue }}
            onAnimationEnd={() => removeBurst(burst.id)}
          >
            {Array.from({ length: 6 }).map((_, rayIndex) => (
              <i key={rayIndex} style={{ '--r': rayIndex }}></i>
            ))}
          </span>
        ))}
      </div>

      <div className="tap-counter" aria-live="polite">
        <span>{tapCount} taps</span>
      </div>
    </main>
  )
}

export default App
