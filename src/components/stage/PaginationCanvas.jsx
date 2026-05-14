import { useEffect, useRef, useState } from 'react'
import './PaginationCanvas.scss'

const dpr = 2
const markerHeight = 18
const markerWidth = 1
const markerGap = 9
const popupSlotWidth = 126

const getPopupMetrics = (width, activeIndex, projectCount) => {
  const totalWidth = (projectCount - 1) * (markerWidth + markerGap) + popupSlotWidth
  const start = (width - totalWidth) / 2
  const activeX = start + activeIndex * (markerWidth + markerGap)

  return {
    activeX,
    labelLeft: activeX + (popupSlotWidth / 2),
  }
}

const PaginationCanvas = ({ projects, activeIndex, mode, onSelect }) => {
  const canvasRef = useRef(null)
  const activeProject = projects[activeIndex]
  const [popupLeft, setPopupLeft] = useState(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const draw = () => {
      const rect = canvas.getBoundingClientRect()
      const width = window.innerWidth
      const height = window.innerHeight
      const ctx = canvas.getContext('2d')
      const totalWidth = projects.reduce((sum, _project, index) => (
        sum + markerWidth + (index === projects.length - 1 ? 0 : markerGap)
      ), 0)
      const popupMetrics = getPopupMetrics(width, activeIndex, projects.length)
      let x = mode === 'in' ? (width - ((projects.length - 1) * (markerWidth + markerGap) + popupSlotWidth)) / 2 : (width - totalWidth) / 2
      const y = mode === 'in' ? 40 : 51
      const isHome = mode === 'out'

      if (mode === 'in') {
        setPopupLeft(popupMetrics.labelLeft)
      }

      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, width, height)

      projects.forEach((project, index) => {
        const isActive = index === activeIndex
        const color = isHome ? 'rgb(82,82,82)' : activeProject.colors.text

        if (mode === 'in' && isActive) {
          x += popupSlotWidth + markerGap
          return
        }

        ctx.globalAlpha = isHome ? 0.55 : mode === 'in' ? 0.18 : isActive ? 0.45 : 0.25
        ctx.strokeStyle = color
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x, y + markerHeight)
        ctx.stroke()
        x += markerWidth + markerGap
      })
    }

    draw()
    window.addEventListener('resize', draw)

    return () => {
      window.removeEventListener('resize', draw)
    }
  }, [activeIndex, activeProject.colors.text, mode, projects])

  return (
    <>
      <canvas id="c2d" ref={canvasRef} aria-hidden="true" />
      <div className="pagination-static" aria-hidden="true">
        {projects.map((project, index) => (
          <span
            className={`pagination-static__item ${index === activeIndex ? 'is-active' : ''}`}
            key={project.id}
            style={{ color: activeProject.colors.text }}
          >
            {index === activeIndex ? `${project.number}/${project.total}` : project.number}
          </span>
        ))}
      </div>
      <div
        className="pagination-popup"
        aria-hidden="true"
        style={{ color: activeProject.colors.text, '--pagination-left': `${popupLeft}px` }}
      >
        <span>{activeProject.number}</span>
        <span className="pagination-popup__box" />
        <span>{activeProject.total}</span>
      </div>
      <div className="pagination-hitarea" aria-label="Project pagination">
        {projects.map((project, index) => (
          <button
            aria-label={`Open ${project.title}`}
            className={`pagination-hitarea__button ${index === activeIndex ? 'is-active' : ''}`}
            key={project.id}
            onClick={() => onSelect(index)}
            type="button"
          />
        ))}
      </div>
    </>
  )
}

export default PaginationCanvas
