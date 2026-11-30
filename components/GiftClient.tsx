'use client'

import { useEffect, useRef, useState } from 'react'
import type { GiftData } from '@/lib/giftData'

interface Props {
  data: GiftData
}

interface Countdown {
  hours: number
  minutes: number
  seconds: number
  complete: boolean
}

export default function GiftClient({ data }: Props) {
  const [countdown, setCountdown] = useState<Countdown | null>(null)
  const [showMessage, setShowMessage] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const now = new Date()
    const target = new Date(now.getFullYear(), 11, 1)

    const updateCountdown = () => {
      const remainingSeconds = Math.max(0, Math.floor((target.getTime() - Date.now()) / 1000))
      setCountdown({
        hours: Math.floor(remainingSeconds / 3600),
        minutes: Math.floor((remainingSeconds % 3600) / 60),
        seconds: remainingSeconds % 60,
        complete: remainingSeconds === 0,
      })
    }

    updateCountdown()
    const timer = window.setInterval(updateCountdown, 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const tryPlay = () => {
      void audio.play().catch(() => {
        // Browsers may block autoplay until the visitor interacts with the page.
      })
    }

    const retryOnInteraction = () => {
      tryPlay()
      window.removeEventListener('pointerdown', retryOnInteraction)
      window.removeEventListener('keydown', retryOnInteraction)
    }

    tryPlay()
    window.addEventListener('pointerdown', retryOnInteraction, { once: true })
    window.addEventListener('keydown', retryOnInteraction, { once: true })

    return () => {
      window.removeEventListener('pointerdown', retryOnInteraction)
      window.removeEventListener('keydown', retryOnInteraction)
      audio.pause()
    }
  }, [])

  return (
    <main className="gift-page">
      <div className="corners-overlay" aria-hidden="true">
        <div className="corner tl" />
        <div className="corner tr" />
        <div className="corner bl" />
        <div className="corner br" />
      </div>

      <audio ref={audioRef} src="/audio/song.mp3" autoPlay loop preload="auto" />

      {!showMessage ? (
        <section className="screen visible" aria-label="Countdown">
          <div className="content-wrapper">
            <h1 className="gift-title">
              Your special day <span>is coming</span>
            </h1>
            <p className="subtitle">✦ Just a little more... ✦</p>

            {countdown?.complete ? (
              <p className="description">Your special day is finally here ❤️</p>
            ) : countdown ? (
              <div className="countdown" aria-live="polite">
                <CountdownUnit value={countdown.hours} label="Hours" />
                <CountdownUnit value={countdown.minutes} label="Minutes" />
                <CountdownUnit value={countdown.seconds} label="Seconds" />
              </div>
            ) : (
              <p className="description">Getting your countdown ready...</p>
            )}
            <button className="btn-primary" onClick={() => setShowMessage(true)}>
              Next →
            </button>
          </div>
        </section>
      ) : (
        <section className="screen visible" aria-label="Your message">
          <div className="content-wrapper">
            <article className="letter-card">
              <div className="top-accent-sq" />
              <h2 className="letter-title">To my favorite person,</h2>
              <div className="letter-scroll-area">
                <div className="letter-body">{data.message}</div>
                <div className="letter-divider"><span>✦</span></div>
                <div className="signature">
                  <p>With all my love,</p>
                  <p>{data.senderName || 'Youssef'} ✨</p>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}
    </main>
  )
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="countdown-unit">
      <span className="countdown-value">{String(value).padStart(2, '0')}</span>
      <span className="countdown-label">{label}</span>
    </div>
  )
}
