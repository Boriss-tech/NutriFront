import { motion } from 'framer-motion'
import styles from './Footer.module.css'

const LOGO_SRC = '/imgs/logo/TRANSPARENTE%20BLANCO.png'

// Links provisorios tomados del diseño de Canva; se reemplazarán más adelante.
const LINK_COLUMNS = [
  {
    title: 'Inicio',
    links: ['Features', 'Solution', 'Customers', 'Pricing', 'Help', 'Terms'],
  },
  {
    title: 'Resources',
    links: ['Help', 'Tutorials', 'API Reference', 'Status', 'Docs', 'Templates'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Team', 'Press', 'Contact', 'Privacy'],
  },
  {
    title: 'Socials',
    links: ['LinkedIn', 'Facebook', 'Threads', 'Instagram', 'Youtube'],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="contacto" className={styles.footer}>
      <motion.div
        className={styles.inner}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={containerVariants}
      >
        <motion.div className={styles.brandCard} variants={itemVariants}>
          <img src={LOGO_SRC} alt="NutriJavy — Alimentación sostenible" className={styles.logo} />

          <div className={styles.brandBottom}>
            <p className={styles.brandTitle}>Nutrición Clínica y Deportiva</p>
            <p className={styles.copyright}>
              &copy; {year} NutriJavy, todos los derechos reservados
            </p>
          </div>
        </motion.div>

        <motion.div className={styles.linksCard} variants={itemVariants}>
          <nav className={styles.columns} aria-label="Navegación de pie de página">
            {LINK_COLUMNS.map((column) => (
              <div key={column.title} className={styles.column}>
                <p className={styles.columnTitle}>{column.title}</p>
                <ul>
                  {column.links.map((link) => (
                    <li key={link}>
                      <a href="#">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </motion.div>
      </motion.div>
    </footer>
  )
}

export default Footer
