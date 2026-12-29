import './Services.css'
import { HELP_AREAS, SERVICES } from '../constants/config'
import couples from '../assets/services/couples.webp'
import individuals from '../assets/services/individuals.webp'
import assessments from '../assets/services/assessments.webp'
import career from '../assets/services/career.webp'

const IMAGES = {
  couples: { src: couples, alt: 'A couple and their young son on a sofa, talking with a therapist' },
  individuals: { src: individuals, alt: 'A woman talking with a therapist over tea in the evening' },
  assessments: { src: assessments, alt: 'A woman arranging coloured blocks while a therapist takes notes' },
  career: { src: career, alt: 'A therapist on a winding road surrounded by study, work and wellbeing symbols' },
}

function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services__header">
          <h2 className="heading">
            Support for every part of <em>your life</em>
          </h2>
          <p>
            From one-to-one therapy to workplace wellness, choose the kind of support that fits
            where you are right now.
          </p>
        </div>

        {HELP_AREAS.map((area) => (
          <article key={area.id} id={area.id} className="services__group">
            <img {...IMAGES[area.id]} width="960" height="1280" loading="lazy" />
            <div>
              <h3>{area.title}</h3>
              <ul className="services__list">
                {SERVICES.filter((service) => service.area === area.id).map((service) => (
                  <li key={service.id}>
                    <h4>{service.title}</h4>
                    <p>{service.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Services
