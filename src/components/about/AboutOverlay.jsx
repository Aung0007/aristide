import { aboutContent } from '../../utils/projectData'
import './AboutOverlay.scss'

const listItemTops = [
  [44, 55, 77, 99, 110, 121, 132, 143, 176, 187, 198, 231, 242, 253, 286, 319],
  [66, 77, 374, 341, 110, 286, 44, 154, 264],
  [55, 66, 286, 44, 154, 264, 374],
  [55, 121, 165, 44, 154, 264, 374],
]

const AboutOverlay = () => (
  <section id="a" aria-hidden="true">
    <div id="a-left">
      <div id="a-nif-w">
        {aboutContent.code.map((line) => (
          <div className="a-nif" key={line}>
            {line.split('').map((letter, index) => (
              <span key={`${letter}-${index}`}><span>{letter}</span></span>
            ))}
          </div>
        ))}
      </div>
      <p id="a-p">
        {aboutContent.description.map((line) => (
          <span key={line}><span>{line}</span></span>
        ))}
      </p>
    </div>

    <div id="a-social">
      {aboutContent.socials.map((link) => (
        <div key={link.href}>
          <a href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noreferrer' : undefined}>
            {link.label}
          </a>
        </div>
      ))}
    </div>

    <ul id="a-list">
      {aboutContent.lists.map((list, listIndex) => (
        <li key={list.title}>
          <ul className="a-li">
            <li><div>{list.title}</div></li>
            {list.items.map((item, index) => (
              <li key={`${list.title}-${index}`} style={{ top: `${listItemTops[listIndex]?.[index] ?? 44 + index * 11}px` }}>
                <div>
                  {typeof item === 'string' ? item : (
                    <>
                      <span>{item.count}</span>
                      <span>{item.label}</span>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>

    <div id="a-design">
      <a href={aboutContent.designCredit.href} target="_blank" rel="noreferrer">{aboutContent.designCredit.label}</a>
    </div>
    <div id="a-rights">
      {aboutContent.rights.map((line) => (
        <div key={line}><div>{line}</div></div>
      ))}
    </div>
  </section>
)

export default AboutOverlay
