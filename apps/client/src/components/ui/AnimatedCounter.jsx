import { useEffect, useState } from 'react';
import { animate, useMotionValue } from 'framer-motion';

const defaultFormatter = (number) => Math.round(number).toLocaleString();

export function AnimatedCounter({ value = 0, formatter = defaultFormatter }) {
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState(formatter(0));

  useEffect(() => {
    const controls = animate(motionValue, Number(value || 0), {
      duration: 0.75,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(formatter(latest))
    });

    return () => controls.stop();
  }, [formatter, motionValue, value]);

  return <>{display}</>;
}
