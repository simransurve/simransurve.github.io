import './CTA.css'
import { CONTACT_INFO } from '../constants/config'
import Icon from './Icon'
import bookASession from '../assets/book-a-session.webp'

function CTA() {
  return (
    <section className="cta">
      <div className="container cta__layout">
        <div>
          <h2 className="heading">
            Ready when <em>you are</em>
          </h2>
          <p>Seeking help is a sign of strength. Send a WhatsApp message and we&apos;ll find a time that suits you.</p>
          <a
            href={CONTACT_INFO.booking}
            target="_blank"
            rel="noopener noreferrer"
            className="button button--primary"
          >
            <Icon name="whatsapp" />
            Book Your Session
          </a>
        </div>
        <div className="cta__figure">
          <img
            src={bookASession}
            alt="A smiling therapist in an armchair, ready with a notebook, beside a vase of lavender"
            width="1000"
            height="1175"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

export default CTA
