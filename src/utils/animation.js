import gsap from 'gsap'

export const easeShow = 'power4.out'
export const easeHide = 'power3.inOut'

export const setHiddenX = (targets, x = '-101%') => {
  gsap.set(targets, { x, opacity: 1 })
}

export const setHiddenY = (targets, y = '101%') => {
  gsap.set(targets, { y, opacity: 1 })
}

export const revealX = (targets, options = {}) => {
  const {
    delay = 0,
    duration = 1.2,
    from = '-101%',
    stagger = 0.02,
  } = options

  return gsap.fromTo(
    targets,
    { x: from },
    {
      x: '0%',
      delay,
      duration,
      ease: easeShow,
      stagger,
      overwrite: true,
    },
  )
}

export const hideX = (targets, options = {}) => {
  const {
    delay = 0,
    duration = 0.45,
    to = '101%',
    stagger = 0.01,
  } = options

  return gsap.to(targets, {
    x: to,
    delay,
    duration,
    ease: easeHide,
    stagger,
    overwrite: true,
  })
}

export const revealY = (targets, options = {}) => {
  const {
    delay = 0,
    duration = 1.15,
    from = '101%',
    stagger = 0.035,
  } = options

  return gsap.fromTo(
    targets,
    { y: from },
    {
      y: '0%',
      delay,
      duration,
      ease: easeShow,
      stagger,
      overwrite: true,
    },
  )
}

export const hideY = (targets, options = {}) => {
  const {
    delay = 0,
    duration = 0.45,
    to = '101%',
    stagger = 0.01,
  } = options

  return gsap.to(targets, {
    y: to,
    delay,
    duration,
    ease: easeHide,
    stagger,
    overwrite: true,
  })
}
