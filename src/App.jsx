import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import AboutOverlay from './components/about/AboutOverlay'
import LoadingScreen from './components/layout/LoadingScreen'
import Navigation from './components/layout/Navigation'
import ProjectList from './components/projects/ProjectList'
import PaginationCanvas from './components/stage/PaginationCanvas'
import { useDampedValue } from './hooks/useAnimationFrame'
import { useInterfaceAnimations } from './hooks/useInterfaceAnimations'
import { useKeyboardControls } from './hooks/useKeyboardControls'
import { usePointerControls } from './hooks/usePointerControls'
import { projects, workLength } from './utils/projectData'
import { ABOUT_ROUTE, getPageType, getProjectRoute, getRouteTitle } from './utils/routes'

const WebGLStage = lazy(() => import(
  /* webpackChunkName: "webgl-stage" */
  './components/stage/WebGLStage'
))

const App = () => {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [homeIndex, setHomeIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [previewOpen, setPreviewOpen] = useState(false)

  const routeState = useMemo(() => {
    const page = getPageType(pathname)
    const project = getProjectRoute(pathname)
    const mode = pathname === ABOUT_ROUTE
      ? 'a'
      : page === 'work' || previewOpen
          ? 'in'
          : 'out'
    const activeIndex = project?.index ?? homeIndex

    return {
      activeIndex,
      mode,
      page,
      project: project ?? projects[activeIndex],
      title: getRouteTitle(pathname),
    }
  }, [homeIndex, pathname, previewOpen])

  const { activeIndex, mode, page } = routeState
  const activeProject = projects[activeIndex]
  const visualIndex = useDampedValue(activeIndex, {
    factor: mode === 'out' ? 0.085 : 0.12,
    immediate: mode === 'a',
  })

  const clampIndex = useCallback((index) => {
    if (index < 0) return 0
    if (index >= workLength) return workLength - 1
    return index
  }, [])

  const setActiveIndex = useCallback((nextIndex) => {
    const index = clampIndex(nextIndex)

    setHomeIndex(index)

    if (mode === 'in' && page === 'work') {
      navigate(projects[index].url)
    }
  }, [clampIndex, mode, navigate, page])

  const moveBy = useCallback((amount) => {
    setActiveIndex(activeIndex + amount)
  }, [activeIndex, setActiveIndex])

  const openActiveProject = useCallback(() => {
    setPreviewOpen(true)
  }, [])

  const openProjectAt = useCallback((index) => {
    setHomeIndex(index)
    setPreviewOpen(true)
  }, [])

  const selectPaginationProject = useCallback((index) => {
    setHomeIndex(index)

    if (mode === 'in' && page === 'work') {
      navigate(projects[index].url)
    }
  }, [mode, navigate, page])

  const openAbout = useCallback(() => {
    setPreviewOpen(false)
    navigate(ABOUT_ROUTE)
  }, [navigate])

  const closeToHome = useCallback((event) => {
    event?.preventDefault()

    if (previewOpen && pathname === '/') {
      setPreviewOpen(false)
      return
    }

    navigate('/')
  }, [navigate, pathname, previewOpen])

  const openProjectRoute = useCallback((event) => {
    event?.preventDefault()

    if (page !== 'work') {
      navigate(activeProject.url)
    }
  }, [activeProject.url, navigate, page])

  useEffect(() => {
    document.title = routeState.title
  }, [routeState.title])

  useEffect(() => {
    if (pathname !== '/') {
      setPreviewOpen(false)
    }
  }, [pathname])

  useEffect(() => {
    if (mode === 'in') {
      setHomeIndex(activeIndex)
    }
  }, [activeIndex, mode])

  const handleWheel = useCallback((event) => {
    if (mode === 'a') return

    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
    if (Math.abs(delta) < 8) return

    if (mode === 'in') {
      closeToHome()
      return
    }

    moveBy(delta > 0 ? 1 : -1)
  }, [closeToHome, mode, moveBy])

  const pointerHandlers = usePointerControls({
    mode,
    onDragNext: () => moveBy(1),
    onDragPrev: () => moveBy(-1),
  })

  useKeyboardControls({
    mode,
    onAbout: openAbout,
    onClose: closeToHome,
    onMoveNext: () => moveBy(1),
    onMovePrev: () => moveBy(-1),
    onOpenActive: mode === 'in' ? openProjectRoute : openActiveProject,
  })

  useInterfaceAnimations({ activeIndex, isLoaded: !isLoading, mode })

  return (
    <main
      id="app"
      className={`app-shell mode-${mode} page-${page}`}
      data-mode={mode}
      data-page={page}
      data-project-count={workLength}
      onWheel={handleWheel}
      style={{
        '--active-bg': `rgb(${activeProject.colors.backgroundRgb.join(',')})`,
        '--active-text': activeProject.colors.text,
      }}
      {...pointerHandlers}
    >
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <Suspense fallback={<div className="webgl-stage-fallback" aria-hidden="true" />}>
        <WebGLStage
          activeIndex={activeIndex}
          isHomePreview={previewOpen && pathname === '/'}
          mode={mode}
          onProjectClick={openProjectAt}
          projects={projects}
          visualIndex={visualIndex}
        />
      </Suspense>
      <ProjectList
        activeIndex={activeIndex}
        onExplore={openProjectRoute}
        projects={projects}
      />
      <PaginationCanvas
        activeIndex={activeIndex}
        mode={mode}
        onSelect={selectPaginationProject}
        projects={projects}
      />
      <AboutOverlay />
      <Navigation onAbout={openAbout} onClose={closeToHome} onHome={closeToHome} />
    </main>
  )
}

export default App
