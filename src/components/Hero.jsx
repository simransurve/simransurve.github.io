import "./Hero.css";
import { CONTACT_INFO, HELP_AREAS } from "../constants/config";
import Icon from "./Icon";
import heroTherapist from "../assets/hero-therapist.jpg";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__main">
        <div className="hero__copy">
          <p className="hero__role">Clinical Psychotherapist &amp; Counsellor, Pune</p>

          <h1 className="hero__title">
            Better Mind. <em>Better Life.</em>
          </h1>

          <p className="hero__lead">
            Life can feel overwhelming, and that&apos;s okay. Therapy gives you a safe,
            non-judgmental space to be heard, build emotional resilience and make
            lasting change at your own pace.
          </p>

          <div className="hero__actions">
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

          <ul className="hero__assurances">
            <li>Confidential</li>
            <li>Non-judgmental</li>
            <li>Online &amp; Pune clinic</li>
          </ul>
        </div>

        <div className="hero__figure">
          <img
            src={heroTherapist}
            alt="Illustration of a smiling therapist in an armchair, taking notes"
            width="736"
            height="1104"
          />
        </div>
      </div>

      <div className="hero__help">
        <h2 className="hero__help-title">
          How I can <em>help</em>
        </h2>
        <ul className="hero__help-list">
          {HELP_AREAS.map((area) => (
            <li key={area.title}>
              <a href={`#${area.id}`} className="hero__help-item">
                <span className="hero__help-icon">
                  <Icon name={area.icon} />
                </span>
                <span>
                  <strong>{area.title}</strong>
                  <span className="hero__help-text">{area.description}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Hero;
