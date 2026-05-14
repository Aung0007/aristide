import ProjectSlide from './ProjectSlide'
import './ProjectList.scss'

const ProjectList = ({ projects, activeIndex, onExplore }) => (
  <ul id="li">
    {projects.map((project, index) => (
      <ProjectSlide
        active={index === activeIndex}
        key={project.id}
        onExplore={onExplore}
        project={project}
      />
    ))}
  </ul>
)

export default ProjectList
