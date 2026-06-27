import { useEffect } from 'react';

export function useParallax(selector = '.float-icon') {
  useEffect(() => {
    const icons = document.querySelectorAll(selector);
    if (!icons.length) return;

    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 8;
      const y = (e.clientY / window.innerHeight - 0.5) * 8;
      icons.forEach((icon, i) => {
        const factor = (i + 1) * 1.5;
        icon.style.transform = `translate(${x / factor}px, ${y / factor}px)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [selector]);
}
