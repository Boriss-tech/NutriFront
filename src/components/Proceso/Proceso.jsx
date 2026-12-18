import { useState } from 'react'
import Reveal from '../Reveal/Reveal.jsx'
import styles from './Proceso.module.css'

const ACCORDION_IMAGE = '/imgs/nutricion.jfif'

const STEPS = [
  {
    title: 'Atencion y Tratamiento Personalizado',
    subtitle: 'Punto de partida',
    eyebrow: 'Soluciones Sostenibles que se adaptan a tu vida',
    description:
      'Conversaremos sobre tus hábitos, tu historial y tus objetivos. Esta primera instancia me permite entender completamente tu contexto real: tu trabajo, horarios, preferencias e intolerancias. Juntos desarrollaremos un plan detallado y diseñado unicamente para ti, que se adaptara completamente a tu estilo de vida.'
  },
  {
    title: 'Examenes Alterados y Condiciones Patologicas',
    subtitle: 'Hecho para ti',
    eyebrow: 'Analicemos tu situación y diseñamos un plan',
    description:
      'Diseño una pauta alimenticia adaptada a tu estilo de vida, no al revés. Sin alimentos prohibidos ni sacrificios imposibles de sostener en el tiempo.',
  },
  {
    title: 'Selectividad Alimentaria',
    subtitle: 'Herramientas prácticas',
    eyebrow: 'Guía alimenticia adecuada a tus preferencias y objetivos',
    description:
      'Recibes material de apoyo con porciones, equivalencias y alternativas, para que puedas resolver el día a día con autonomía y sin depender de una lista rígida.',
  },
  {
    title: 'Atencion infantil desde los 4 años',
    subtitle: 'No estás sola',
    eyebrow: 'Comencemos creando habitos saludables',
    description:
      'Nos mantenemos en contacto durante el proceso. Revisamos avances, resolvemos dudas y sostenemos la motivación cuando aparecen las semanas difíciles.',
  },
  {
    title: 'Embarazadas Pre, Post y en Lactancia',
    subtitle: 'Evoluciona contigo',
    eyebrow: 'Te acompaño en tu proceso de cambio y evolución',
    description:
      'Tu plan se adapta a medida que cambian tus objetivos, tu rutina o tu entrenamiento. El resultado es un hábito sostenible, no una dieta con fecha de término.',
  },
]

function Proceso() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeStep = STEPS[activeIndex]

  return (
    <section id="proceso" className={styles.proceso}>
      <div className={styles.inner}>
        <Reveal className={styles.accordion}>
          {STEPS.map((step, index) => (
            <button
              key={step.title}
              type="button"
              className={`${styles.item} ${index === activeIndex ? styles.itemActive : ''}`}
              onClick={() => setActiveIndex(index)}
              aria-expanded={index === activeIndex}
              aria-label={step.title}
            >
              <img src={ACCORDION_IMAGE} alt="" aria-hidden="true" />
              <span className={styles.content}>
                <span className={styles.contentInner}>
                  <span className={styles.itemTitle}>{step.title}</span>
                  <span className={styles.itemSubtitle}>{step.subtitle}</span>
                </span>
              </span>
            </button>
          ))}
        </Reveal>

        <Reveal className={styles.panel} delay={0.15}>
          {/* key fuerza el remontaje para reiniciar la animación de entrada en cada cambio */}
          <div key={activeStep.title} className={styles.panelContent}>
            <p className={styles.eyebrow}>{activeStep.eyebrow}</p>
            <h2 className={styles.panelTitle}>{activeStep.title}</h2>
            <p className={styles.panelDescription}>{activeStep.description}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Proceso
