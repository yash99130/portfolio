import { useEffect, useRef, useState } from 'react';

export function useCounter(target, enabled = true) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const animated = useRef(false);

  useEffect(() => {
    if (!enabled || animated.current) return;

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated.current) {
            animated.current = true;
            let current = 0;
            const step = target / 60;

            const update = () => {
              current = Math.min(current + step, target);
              setCount(Math.floor(current));
              if (current < target) {
                requestAnimationFrame(update);
              } else {
                setCount(target);
              }
            };

            requestAnimationFrame(update);
            observer.unobserve(element);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [target, enabled]);

  return { count, ref };
}
