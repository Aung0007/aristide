import './ExploreButton.scss'

const ExploreButton = ({ project, onExplore }) => (
  <a
    aria-label={`Explore ${project.title}`}
    className="e line-w"
    href={project.url}
    onClick={onExplore}
  >
    <div className="e-t">
      <div style={{ color: project.colors.text }}>
        EXPLORE
        <span className="line">
          <span style={{ backgroundColor: project.colors.text }} />
          <span style={{ backgroundColor: project.colors.text }} />
        </span>
      </div>
    </div>
    <div className="e-l"><div style={{ borderRightColor: project.colors.text }} /></div>
    <div className="e-s">
      <div>
        <svg viewBox="0 0 14 14" aria-hidden="true">
          <polygon className="e-s-p" style={{ fill: project.colors.text }} points="7,11.042 6.08,11.042 6.08,7.889 2.958,7.889 2.958,6.096 6.08,6.096 6.08,2.958 7.921,2.958 7.921,6.096 11.042,6.096 11.042,7.889 7.921,7.889 7.921,11.042" />
        </svg>
      </div>
    </div>
  </a>
)

export default ExploreButton
