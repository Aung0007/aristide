import { getProjectByPath, projects, routeMap, routes } from './projectData'

export const HOME_ROUTE = '/'
export const ABOUT_ROUTE = '/about'

export const pageRoutes = routes
export const projectRoutes = projects.map((project) => project.url)

export const getPageType = (path) => routeMap[path] ?? 'home'

export const getRouteTitle = (path) =>
  pageRoutes.find((route) => route.path === path)?.title ?? pageRoutes.find((route) => route.path === HOME_ROUTE)?.title

export const getProjectRoute = (path) => getProjectByPath(path)
