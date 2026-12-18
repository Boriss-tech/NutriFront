import styles from './About.module.css'

const FEATURES = [
  { eyebrow: 'Agenda tu Consulta', title: 'Sesiones Remotas' },
  { eyebrow: 'Seguimiento', title: 'Guía Alimenticia' },
  { eyebrow: 'Atención Personalizada', title: 'Cuestionarios' },
  { eyebrow: 'Cercanía en tu proceso', title: 'Atención Presencial' },
]

const TAGS = [
  ['9 años de experiencia', 'Compromiso y Cercanía', 'Preferencias Alimentarias'],
  ['Alergias e Intolerancias', 'Flexibilidad', 'Seguimiento y Ajustes'],
]

function About() {
  return (
    <section id="sobre-mi" className={styles.about}>
      <div className={styles.grid}>
        <div className={styles.features}>
          {FEATURES.map((feature) => (
            <div key={feature.title} className={styles.feature}>
              <p className={styles.featureEyebrow}>{feature.eyebrow}</p>
              <p className={styles.featureTitle}>{feature.title}</p>
            </div>
          ))}
        </div>

        <div className={styles.bottom}>
          <div className={styles.profile}>
            <div className={styles.photoFrame}>
              <img src="/imgs/fotos/profile.jpeg" alt="Javiera Cervantes" />
            </div>
            <h2 className={styles.name}>Javiera Cervantes</h2>
            <p className={styles.role}>Nutricionista Clínica y Deportiva</p>
          </div>

          <div className={styles.info}>
            <p className={styles.bio}>
              Nutricionista especializada en la reforma alimenticia, mi enfoque es ayudarte a
              desarrollar métodos alimenticios sostenibles y realistas. Que no impliquen
              sacrificios y sean altamente adaptables a cualquier estilo de vida.<br />
              <br />
              Juntos desarrollaremos un plan alimenticio altamente personalizado y adecuado a tu
              estilo de vida, el cual tendrá un enfoque totalmente orientado a tus objetivos.
            </p>

            <div className={styles.tags}>
              {TAGS.map((row, index) => (
                <div key={index} className={styles.tagsRow}>
                  {row.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      <span className={styles.tagInner}>{tag}</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
