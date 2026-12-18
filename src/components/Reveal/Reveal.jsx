import { motion } from 'framer-motion'

/**
 * Hace aparecer su contenido (fundido + leve subida) cuando entra en pantalla al hacer scroll.
 * Se anima una sola vez. Respeta "reducir movimiento" vía <MotionConfig reducedMotion="user"> en App.
 */
function Reveal({ children, as = 'div', delay = 0, y = 40, className, ...rest }) {
  const Component = motion[as]

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      {...rest}
    >
      {children}
    </Component>
  )
}

export default Reveal
