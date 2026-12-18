import styles from './SocialButton.module.css'

function SocialButton({ name, href, icon, hoverBg }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      title={name}
      className={styles.button}
      style={{ '--hover-bg': hoverBg }}
    >
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      <span className={styles.text}>{name}</span>
    </a>
  )
}

export default SocialButton
