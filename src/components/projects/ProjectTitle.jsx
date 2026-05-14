import './ProjectTitle.scss'

const ProjectTitle = ({ project }) => (
  <>
    {project.titleLines.map((line, lineIndex) => (
      <div className={`t t${project.index} ${lineIndex === 0 ? 'tt' : 'tb'}`} key={`${project.id}-${lineIndex}`}>
        {line.split('').map((letter, letterIndex) => {
          const x = project.titleAnimation.x.home[lineIndex]?.[letterIndex] ?? 0

          return (
            <div key={`${letter}-${letterIndex}`} style={{ '--letter-x': `${x}%` }}>
              <div style={{ color: project.colors.text }}>{letter}</div>
            </div>
          )
        })}
      </div>
    ))}
  </>
)

export default ProjectTitle
