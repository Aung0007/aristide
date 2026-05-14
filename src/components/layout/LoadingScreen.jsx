import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { getHomePreloadUrls } from '../../utils/projectData'
import './LoadingScreen.scss'

const formatProgress = (value) => String(value).padStart(3, '0').slice(-3).split('')

const LoadingScreen = ({ onComplete }) => {
  const [digits, setDigits] = useState(() => formatProgress(1))
  const progressRef = useRef({ current: 1, done: 0, target: 1 })
  const completeRef = useRef(false)
  const startedAtRef = useRef(Date.now())
  const preloadUrls = useMemo(() => getHomePreloadUrls(), [])

  useEffect(() => {
    const digitTargets = gsap.utils.toArray('#load > span > span')

    gsap.set('#load', { autoAlpha: 1 })
    gsap.fromTo(
      digitTargets,
      { x: '-110%' },
      {
        x: '0%',
        duration: 0.8,
        ease: 'power4.out',
        stagger: 0.03,
        overwrite: true,
      },
    )
  }, [])

  useEffect(() => {
    const total = Math.max(preloadUrls.length, 1)
    const loadedImages = []

    const markLoaded = () => {
      const state = progressRef.current
      state.done += 1
      state.target = Math.min(100, Math.round((99 / total) * state.done) + 1)
    }

    preloadUrls.forEach((src) => {
      const image = new Image()
      loadedImages.push(image)
      image.onload = markLoaded
      image.onerror = markLoaded
      image.src = src
    })

    if (!preloadUrls.length) {
      progressRef.current.target = 100
    }

    const timer = window.setInterval(() => {
      const state = progressRef.current
      const elapsed = Date.now() - startedAtRef.current
      const timedTarget = Math.min(99, Math.round((elapsed / 1400) * 99) + 1)
      const timedOut = elapsed > 2600

      state.target = Math.max(state.target, timedOut ? 100 : timedTarget)

      if (state.current < state.target) {
        state.current = Math.min(
          state.target,
          state.current + Math.max(1, Math.ceil((state.target - state.current) * 0.18)),
        )
        setDigits(formatProgress(state.current))
      }

      const isReady = state.done >= total || timedOut
      const minimumElapsed = elapsed > 1150
      if (!completeRef.current && state.current >= 100 && isReady && minimumElapsed) {
        completeRef.current = true
        window.clearInterval(timer)
        gsap.to('#load > span > span', {
          x: '110%',
          duration: 0.65,
          ease: 'power3.inOut',
          stagger: 0.03,
        })
        gsap.to('#load', {
          autoAlpha: 0,
          delay: 0.15,
          duration: 0.45,
          ease: 'power2.out',
          onComplete,
        })
      }
    }, 16)

    return () => {
      window.clearInterval(timer)
      loadedImages.forEach((image) => {
        image.onload = null
        image.onerror = null
      })
    }
  }, [onComplete, preloadUrls])

  return (
    <div id="load" aria-hidden="true">
      {digits.map((digit, index) => (
        <span key={index}>
          <span>{digit}</span>
        </span>
      ))}
    </div>
  )
}

export default LoadingScreen
