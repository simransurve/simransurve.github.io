import './About.css'
import logo from '../assets/logo.webp'
import anxiety from '../assets/specializations/anxiety.webp'
import grief from '../assets/specializations/grief.webp'
import relationships from '../assets/specializations/relationships.webp'
import growth from '../assets/specializations/growth.webp'
import trauma from '../assets/specializations/trauma.webp'
import mindfulness from '../assets/specializations/mindfulness.webp'
import sessionOnline from '../assets/session-online.webp'
import sessionClinic from '../assets/session-clinic.webp'
import howIWork from '../assets/how-i-work.webp'
import Icon from './Icon'

const SPECIALIZATIONS = [
  { image: anxiety, title: 'Anxiety & Stress', text: 'Evidence-based techniques for anxiety, panic and chronic stress' },
  { image: grief, title: 'Depression & Grief', text: 'Compassionate support for emotional challenges' },
  { image: relationships, title: 'Relationships', text: 'Guidance for relationship and communication issues' },
  { image: growth, title: 'Career & Growth', text: 'Support for career transitions and personal development' },
  { image: trauma, title: 'Trauma & PTSD', text: 'Specialized support for trauma recovery and healing from difficult experiences' },
  { image: mindfulness, title: 'Mindfulness & Wellness', text: 'Sustainable practices for emotional regulation and inner peace' },
]

const APPROACH = [
  { icon: 'clipboard', title: 'Evidence-based', text: 'Scientifically proven methods like CBT, DBT and Psychodynamic therapy' },
  { icon: 'person', title: 'Client-centered', text: 'Your goals and pace guide our work together' },
  { icon: 'lock', title: 'Confidential & ethical', text: 'Complete confidentiality and professional ethics as the foundation of trust' },
  { icon: 'heart', title: 'Holistic', text: 'Emotional, mental, social and physical wellbeing, looked at together' },
  { icon: 'sliders', title: 'Personalized & adaptive', text: 'Therapy shaped around your needs, preferences and pace of change' },
  { icon: 'sprout', title: 'Built to last', text: 'Resilience and meaningful change that extend far beyond our sessions' },
]

function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about__intro">
          <div className="about__logo">
            <img
              src={logo}
              alt="SIMRAN SURVE logo: a portrait framed by a flower wreath, Clinical Psychotherapist and Counsellor"
              width="800"
              height="917"
              loading="lazy"
            />
          </div>
          <div>
            <h2 className="heading">
              Meet <em>SIMRAN SURVE</em>
            </h2>
            <p className="about__bio">
              I am a dedicated Clinical Psychotherapist helping individuals navigate emotional
              challenges, build resilience and create lasting change. My practice combines
              evidence-based therapeutic techniques with a deeply compassionate, confidential and
              non-judgmental approach.
            </p>
            <p className="about__bio">
              Whether you&apos;re struggling with anxiety, relationships, career transitions or
              personal growth, I&apos;m here to support your journey.
            </p>
          </div>
        </div>

        <header className="about__header about__header--areas">
          <h3 className="heading">
            Areas of <em>specialization</em>
          </h3>
        </header>
        <ul className="about__areas">
          {SPECIALIZATIONS.map(({ image, title, text }) => (
            <li key={title}>
              <img src={image} alt="" width="1000" height="800" loading="lazy" />
              <h4>{title}</h4>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="about__meet">
        <div className="container">
          <header className="about__header">
            <h3 className="heading">
              Two ways to <em>meet</em>
            </h3>
            <p>Choose whichever feels more comfortable. The care is the same.</p>
          </header>
          <div className="about__formats">
            <article className="about__format">
              <img
                src={sessionOnline}
                alt="A therapist in an armchair taking notes during a video call on a tablet"
                width="1200"
                height="960"
                loading="lazy"
              />
              <h4>Online sessions</h4>
              <p>Secure audio or video consultations from the comfort of your home</p>
            </article>
            <article className="about__format">
              <img
                src={sessionClinic}
                alt="A therapist listening to a client, both in armchairs in a cozy room"
                width="1200"
                height="960"
                loading="lazy"
              />
              <h4>In-person sessions</h4>
              <p>Face-to-face therapy at a clinic in Pune</p>
            </article>
          </div>
        </div>
      </div>

      <div className="about__approach">
        <div className="container about__approach-layout">
          <div className="about__approach-figure">
            <img
              src={howIWork}
              alt="A smiling therapist in a blazer sitting in an armchair with a notebook"
              width="1050"
              height="1400"
              loading="lazy"
            />
          </div>
          <div>
            <h3 className="heading">
              How I <em>work</em>
            </h3>
            <p className="about__approach-lead">
              Six principles guide every session, online or in person.
            </p>
            <dl>
              {APPROACH.map(({ icon, title, text }) => (
                <div key={title}>
                  <dt>
                    <span className="about__approach-icon">
                      <Icon name={icon} />
                    </span>
                    {title}
                  </dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
