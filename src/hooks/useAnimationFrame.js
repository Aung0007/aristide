import { useEffect, useRef, useState } from 'react'

const DEFAULT_EPSILON = 0.001

export const damp = (current, target, factor) =>
  current + (target - current) * factor

export const useDampedValue = (target, options = {}) => {
  const {
    factor = 0.08,
    epsilon = DEFAULT_EPSILON,
    immediate = false,
  } = options

  const frameRef = useRef(null)
  const currentRef = useRef(target)
  const targetRef = useRef(target)
  const [current, setCurrent] = useState(target)

  useEffect(() => {
    targetRef.current = target

    if (immediate) {
      currentRef.current = target
      setCurrent(target)
    }
  }, [immediate, target])

  useEffect(() => {
    const tick = () => {
      const next = damp(currentRef.current, targetRef.current, factor)
      const settled = Math.abs(next - targetRef.current) < epsilon
      const value = settled ? targetRef.current : next

      currentRef.current = value
      setCurrent(value)

      frameRef.current = requestAnimationFrame(tick)
    }

    frameRef.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frameRef.current)
    }
  }, [epsilon, factor])

  return current
}
