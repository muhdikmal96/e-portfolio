import { motion } from 'framer-motion';

/**
 * Bi-directional viewport fade & slide animation matching the original portfolio feel:
 * animates in smoothly every time an element enters the viewport from scrolling down OR up.
 */
export default function ScrollFade({
  children,
  className = '',
  id,
  as = 'div',
  y = 26,
  amount = 0.15,
  delay = 0,
}) {
  const Component = motion[as] || motion.div;

  return (
    <Component
      id={id}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Component>
  );
}
