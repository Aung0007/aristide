import { Link } from 'react-router-dom'
import './Navigation.scss'

const logoLetters = 'ARISTIDE'.split('')

const Navigation = ({ onAbout, onClose, onHome }) => (
  <nav id="nav">
    <Link id="n0" to="/" aria-label="Aristide Benoist home" onClick={onHome}>
      {logoLetters.map((letter, index) => (
        <span key={`${letter}-${index}`}>
          <span>{letter}</span>
        </span>
      ))}
    </Link>

    <div className="n1">
      <Link id="n1-0" className="line-w" to="/about" onClick={onAbout}>
        ABOUT
        <span className="line"><span /><span /></span>
      </Link>
    </div>

    <div className="n1 n1-close">
      <Link id="n1-1" className="line-w" to="/" onClick={onClose}>
        CLOSE
        <span className="line"><span /><span /></span>
      </Link>
    </div>

    <a id="n2" href="mailto:aristide.benoist@gmail.com">
      <span><span className="n2">INDEPENDENT DEVELOPER</span></span>
      <span><span className="n2">AVAILABLE APR. 2023</span></span>
    </a>

    <div id="n3">
      <div><a className="n3" href="mailto:aristide.benoist@gmail.com">EMAIL</a></div>
      <div><a className="n3" href="https://www.instagram.com/aristidebenoist" target="_blank" rel="noreferrer">INSTAGRAM</a></div>
      <div><a className="n3" href="https://twitter.com/AristideBenoist" target="_blank" rel="noreferrer">TWITTER</a></div>
    </div>
  </nav>
)

export default Navigation
