import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

/**
 * Headline that rises in word by word from behind a mask.
 * Screen readers get the plain sentence; the animated words are aria-hidden.
 */
const RevealText = ({ as: Tag = 'h2', text, highlight, highlightClassName = 'text-gradient', className, id, delay = 0, once = true }) => {
  const words = [
    ...text.split(' ').map((w) => ({ w })),
    ...(highlight ? highlight.split(' ').map((w) => ({ w, hl: true })) : []),
  ];
  return (
    <Tag id={id} className={cn('text-balance', className)}>
      <span className="sr-only">{highlight ? `${text} ${highlight}` : text}</span>
      <span aria-hidden="true">
        {words.map((o, i) => (
          <React.Fragment key={i}>
            <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
              <motion.span
                className={cn('inline-block will-change-transform', o.hl && highlightClassName)}
                initial={{ y: '110%', rotate: 4, opacity: 0 }}
                whileInView={{ y: '0%', rotate: 0, opacity: 1 }}
                viewport={{ once, margin: '-40px' }}
                transition={{ type: 'spring', stiffness: 110, damping: 18, delay: delay + i * 0.055 }}
              >
                {o.w}
              </motion.span>
            </span>
            {i < words.length - 1 && ' '}
          </React.Fragment>
        ))}
      </span>
    </Tag>
  );
};

export default RevealText;
