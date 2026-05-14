import './ProjectInfo.scss'

const ProjectInfo = ({ project }) => (
  <>
    <div className="i-l">
      {project.metadata.map((row) => (
        <div key={`${project.id}-${row.marker}-${row.label}`}>
          <div style={{ color: project.colors.text, opacity: project.infoOpacity }}>{row.marker}</div>
          <div style={{ color: project.colors.text, opacity: project.infoOpacity }}>{row.label}</div>
          <div style={{ color: project.colors.text, opacity: project.infoOpacity }}>{row.value}</div>
        </div>
      ))}
    </div>

    <div className="i-r">
      {project.description.map((line) => (
        <div key={`${project.id}-${line}`}>
          <div style={{ color: project.colors.text, opacity: project.infoOpacity }}>{line}</div>
        </div>
      ))}
    </div>
  </>
)

export default ProjectInfo
