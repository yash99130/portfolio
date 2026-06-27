import { useReveal } from '../../hooks/useReveal';

export default function Reveal({ children, className = '', onVisible }) {
  const { ref, className: revealClass } = useReveal({ onVisible });

  return (
    <div ref={ref} className={`${revealClass} ${className}`.trim()}>
      {children}
    </div>
  );
}
