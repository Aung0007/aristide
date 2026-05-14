import { useRef } from 'react'

const DRAG_THRESHOLD = 36

export const usePointerControls = ({ mode, onDragNext, onDragPrev }) => {
  const startXRef = useRef(0)
  const draggingRef = useRef(false)

  const onPointerDown = (event) => {
    if (mode === 'a') return

    startXRef.current = event.clientX
    draggingRef.current = true
  }

  const onPointerUp = (event) => {
    if (!draggingRef.current) return

    draggingRef.current = false
    const delta = event.clientX - startXRef.current

    if (Math.abs(delta) < DRAG_THRESHOLD) return

    if (delta < 0) {
      onDragNext()
    } else {
      onDragPrev()
    }
  }

  const onPointerLeave = () => {
    draggingRef.current = false
  }

  return {
    onPointerDown,
    onPointerLeave,
    onPointerUp,
  }
}
