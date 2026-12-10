import { motion, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL } from '../constants/motion';

/**
 * Line-by-line / word mask-up reveal component.
 */
const SplitText = ({
  lines,
  text,
  className = '',
  delay = 0,
  stagger = 0.075,
  inView = true,
  animateNow = true,
  mode = 'lines', // 'lines' | 'words' | 'chars'
}) => {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    if (lines) {
      return (
        <span className={className}>
          {lines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </span>
      );
    }
    return <span className={className}>{text}</span>;
  }

  if (lines && Array.isArray(lines)) {
    return (
      <span className={`block ${className}`} aria-label={lines.join(' ')}>
        {lines.map((line, idx) => (
          <span key={`${line}-${idx}`} className="block overflow-hidden">
            <motion.span
              aria-hidden="true"
              className="block"
              initial={{ y: '108%', opacity: 0 }}
              animate={inView ? undefined : animateNow ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
              whileInView={inView ? { y: '0%', opacity: 1 } : undefined}
              viewport={inView ? { once: true, amount: 0.25 } : undefined}
              transition={{
                duration: 0.78,
                delay: delay + idx * stagger,
                ease: EASE_EDITORIAL,
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </span>
    );
  }

  const tokens = mode === 'chars' ? (text || '').split('') : (text || '').split(' ');

  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {tokens.map((token, idx) => (
        <span
          key={`${token}-${idx}`}
          className={`inline-block overflow-hidden align-bottom ${
            mode === 'words' ? 'mr-[0.25em] last:mr-0' : ''
          }`}
        >
          <motion.span
            aria-hidden="true"
            className="inline-block"
            initial={{ y: '110%', opacity: 0 }}
            animate={inView ? undefined : animateNow ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
            whileInView={inView ? { y: '0%', opacity: 1 } : undefined}
            viewport={inView ? { once: true, amount: 0.25 } : undefined}
            transition={{
              duration: 0.7,
              delay: delay + idx * stagger,
              ease: EASE_EDITORIAL,
            }}
          >
            {token === ' ' ? '\u00A0' : token}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

export default SplitText;
