import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

function CountUpStat({
  icon: Icon,
  label,
  suffix = '',
  prefix = '',
  target = 0,
  decimals = 0,
  duration = 2.6,
  resetKey = 'default'
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const frameRate = 1000 / 60;
    const totalFrames = Math.round((duration * 1000) / frameRate);
    let frame = 0;

    const timer = setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const next = Math.min(target * easeOut, target);
      setValue(next);

      if (frame >= totalFrames) {
        clearInterval(timer);
      }
    }, frameRate);

    return () => clearInterval(timer);
  }, [target, duration, resetKey]);

  return (
    <motion.article
      className="stat-card premium-stat-card"
      whileHover={{ y: -8, boxShadow: '0 26px 36px rgba(37,99,235,0.18)' }}
      transition={{ duration: 0.2 }}
    >
      <span className="stat-icon-wrap">
        <Icon />
      </span>
      <p className="stat-value">
        {prefix}
        {value.toLocaleString('en-IN', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        })}
        {suffix}
      </p>
      <p className="stat-label">{label}</p>
    </motion.article>
  );
}

export default CountUpStat;
