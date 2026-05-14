import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { hideY, revealX, revealY, setHiddenX, setHiddenY } from '../utils/animation'

gsap.registerPlugin(useGSAP)

export const useInterfaceAnimations = ({ activeIndex, isLoaded, mode }) => {
  const previousActiveIndexRef = useRef(activeIndex)

  useGSAP(() => {
    if (!isLoaded) return

    const activeSlide = document.querySelector('.project-slide.is-active')
    const navLetters = gsap.utils.toArray('#n0 > span > span')
    const navAbout = '#n1-0'
    const navMeta = gsap.utils.toArray('#n2 .n2')
    const navSocial = gsap.utils.toArray('#n3 .n3')

    setHiddenX(navLetters, '-110%')
    setHiddenY([navAbout, ...navMeta, ...navSocial], '101%')

    revealX(navLetters, { delay: 0.12, duration: 1.1, stagger: 0.02, from: '-110%' })
    revealY([navAbout, ...navMeta, ...navSocial], { delay: 0.2, duration: 1.1, stagger: 0.025 })

    if (activeSlide) {
      const titleLetters = gsap.utils.toArray(activeSlide.querySelectorAll('.t > div > div'))
      setHiddenX(titleLetters, '-101%')
      revealX(titleLetters, { delay: 0.18, duration: 1.25, stagger: 0.018 })
    }
  }, [isLoaded])

  useGSAP(() => {
    if (!isLoaded) return

    const activeSlide = document.querySelector('.project-slide.is-active')
    if (!activeSlide) return

    const titleLetters = gsap.utils.toArray(activeSlide.querySelectorAll('.t > div > div'))
    const infoRows = gsap.utils.toArray(activeSlide.querySelectorAll('.i-l > div > div, .i-r > div > div'))
    const exploreParts = gsap.utils.toArray(activeSlide.querySelectorAll('.e-t > div, .e-l > div, .e-s > div'))
    const popupHeader = gsap.utils.toArray('.pagination-popup > span')
    const previousActiveIndex = previousActiveIndexRef.current
    const isSlideChange = mode === 'in' && previousActiveIndex !== activeIndex

    gsap.killTweensOf([titleLetters, infoRows, exploreParts, popupHeader, '#c2d'])
    setHiddenX(titleLetters, '-101%')
    if (mode === 'in') {
      setHiddenY(infoRows, '-101%')
      setHiddenY(exploreParts, '-101%')

      if (isSlideChange) {
        const direction = activeIndex > previousActiveIndex ? 1 : -1
        gsap.fromTo(
          popupHeader,
          { autoAlpha: 0, x: direction * 18, y: 0 },
          { autoAlpha: 1, x: 0, y: 0, duration: 0.45, ease: 'power3.out', stagger: 0.025, overwrite: true },
        )
      } else {
        setHiddenY(popupHeader, '-101%')
        gsap.fromTo('#c2d', { autoAlpha: 0 }, { autoAlpha: 1, delay: 0.18, duration: 0.9, ease: 'power4.out', overwrite: true })
        revealY(popupHeader, { delay: 0.12, duration: 0.95, from: '-101%', stagger: 0.05 })
      }

      revealX(titleLetters, { delay: 0.08, duration: 1.25, stagger: 0.018, from: '-101%' })
      revealY(infoRows, { delay: 0.42, duration: 1.05, from: '-101%', stagger: 0.025 })
      revealY(exploreParts, { delay: 0.55, duration: 1.05, from: '-101%', stagger: 0.08 })
    } else {
      revealX(titleLetters, { duration: 1.15, stagger: 0.018, from: '-101%' })
      hideY(infoRows, { duration: 0.25, to: '-101%' })
      hideY(exploreParts, { duration: 0.25, to: '-101%' })
      hideY(popupHeader, { duration: 0.25, to: '-101%' })
      gsap.to('#c2d', { autoAlpha: 1, duration: 0.25, overwrite: true })
    }

    previousActiveIndexRef.current = activeIndex
  }, [activeIndex, isLoaded, mode])

  useGSAP(() => {
    if (!isLoaded) return

    const aboutTargets = gsap.utils.toArray(
      '#a-nif-w .a-nif span span, #a-p > span > span, #a-social a, #a-list .a-li li > div, #a-design a, #a-rights > div > div',
    )
    const aboutClose = '#n1-1'

    gsap.killTweensOf([aboutTargets, aboutClose])

    if (mode === 'a') {
      const aboutCode = gsap.utils.toArray('#a-nif-w .a-nif span span')
      const aboutText = gsap.utils.toArray('#a-p > span > span')
      const aboutRest = gsap.utils.toArray('#a-social a, #a-list .a-li li > div, #a-design a, #a-rights > div > div')

      setHiddenX(aboutCode, '-101%')
      setHiddenY([...aboutText, ...aboutRest], '110%')
      setHiddenY(aboutClose, '101%')

      revealX(aboutCode, { delay: 0.1, duration: 1.15, stagger: 0.018 })
      revealY(aboutText, { delay: 0.25, duration: 1.05, stagger: 0.04 })
      revealY(aboutRest, { delay: 0.38, duration: 1.05, stagger: 0.018 })
      revealY(aboutClose, { delay: 0.18, duration: 1, from: '101%' })
    } else {
      gsap.set(aboutTargets, { clearProps: 'transform' })
      hideY(aboutClose, { duration: 0.25, to: '101%' })
    }
  }, [isLoaded, mode])

}
