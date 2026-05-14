import ExploreButton from './ExploreButton'
import ProjectInfo from './ProjectInfo'
import ProjectTitle from './ProjectTitle'
import './ProjectSlide.scss'

const ProjectSlide = ({ project, active, onExplore }) => (
  <li className={`project-slide ${active ? 'is-active' : ''}`}>
    <ProjectTitle project={project} />
    <ProjectInfo project={project} />
    <ExploreButton onExplore={onExplore} project={project} />
  </li>
)

export default ProjectSlide
