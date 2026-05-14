import { useEffect } from 'react'

export const useKeyboardControls = ({
  mode,
  onAbout,
  onClose,
  onMoveNext,
  onMovePrev,
  onOpenActive,
}) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      const { key } = event

      if (key === 'Tab') {
        event.preventDefault()
        return
      }

      if (key.toLowerCase() === 'a') {
        event.preventDefault()
        onAbout()
        return
      }

      if (mode === 'a') {
        if (key === 'Escape' || key.toLowerCase() === 'c') {
          event.preventDefault()
          onClose()
        }
        return
      }

      if (mode === 'out') {
        if (key === 'ArrowRight' || key === ' ') {
          event.preventDefault()
          onMoveNext()
          return
        }

        if (key === 'ArrowLeft') {
          event.preventDefault()
          onMovePrev()
          return
        }

        if (key === 'Enter' || key === 'ArrowDown') {
          event.preventDefault()
          onOpenActive()
        }
        return
      }

      if (mode === 'in') {
        if (key === 'ArrowRight' || key === ' ') {
          event.preventDefault()
          onMoveNext()
          return
        }

        if (key === 'ArrowLeft') {
          event.preventDefault()
          onMovePrev()
          return
        }

        if (key === 'Escape' || key === 'ArrowUp') {
          event.preventDefault()
          onClose()
          return
        }

        if (key === 'Enter' || key === 'ArrowDown' || key.toLowerCase() === 'e') {
          event.preventDefault()
          onOpenActive()
        }
        return
      }

    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [mode, onAbout, onClose, onMoveNext, onMovePrev, onOpenActive])
}
