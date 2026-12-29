import './Footer.css'
import { CONTACT_INFO, AVAILABILITY, COPY_YEAR } from '../constants/config'
import Icon from './Icon'
import logo from '../assets/logo.webp'

const DETAILS = [
  { icon: 'phone', label: 'Call', text: CONTACT_INFO.phone, href: `tel:${CONTACT_INFO.phoneRaw}` },
  { icon: 'mail', label: 'Email', text: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
  { icon: 'clock', label: 'Hours', text: `${AVAILABILITY.days}, ${AVAILABILITY.hours}` },
  { icon: 'pin', label: 'Sessions', text: 'Online & Pune clinic' },
]

const SOCIALS = [
  { icon: 'instagram', text: '@therapy_withsimran', href: CONTACT_INFO.instagram },
  { icon: 'linkedin', text: 'LinkedIn', href: CONTACT_INFO.linkedin },
]

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <img
              src={logo}
              alt="SIMRAN SURVE, Clinical Psychotherapist and Counsellor"
              width="800"
              height="917"
              loading="lazy"
            />
            <p>Better Mind. Better Life.</p>
          </div>

          <div>
            <h2 className="heading">
              Get in <em>touch</em>
            </h2>

            <ul className="footer__details">
              {DETAILS.map(({ icon, label, text, href }) => (
                <li key={label}>
                  <span className="footer__label">
                    <Icon name={icon} />
                    {label}
                  </span>
                  {href ? <a href={href}>{text}</a> : <span>{text}</span>}
                </li>
              ))}
            </ul>

            <ul className="footer__socials">
              {SOCIALS.map(({ icon, text, href }) => (
                <li key={icon}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    <Icon name={icon} />
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {COPY_YEAR} SIMRAN SURVE. All rights reserved.</p>
          <p>Confidentiality &amp; privacy protected</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
