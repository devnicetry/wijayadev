import { marqueeItems, site } from '../content'
import { Star } from './Icons'
import './Marquee.css'

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-label">
        <Star className="marquee-label-star" />
        <span>Capabilities</span>
      </div>
      <div className="marquee-window">
        <div className="marquee-track">
          {Array.from({ length: 4 }).map((_, copy) => (
            <div className="marquee-group" key={copy}>
              {marqueeItems.map((item) => (
                <span
                  className={`marquee-item ${item.serif ? 'is-serif' : ''}`}
                  key={`${copy}-${item.text}`}
                >
                  {item.text}
                  <span className="marquee-separator">
                    <Star />
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <span className="marquee-index">{site.locationShort}</span>
    </div>
  )
}
