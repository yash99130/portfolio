import { useEffect, useState } from 'react';

export function useTypingEffect(texts, startDelay = 1500) {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId;

    const type = () => {
      const current = texts[textIndex];
      if (!isDeleting) {
        setDisplayText(current.substring(0, charIndex + 1));
        charIndex += 1;
        if (charIndex === current.length) {
          isDeleting = true;
          timeoutId = setTimeout(type, 2000);
        } else {
          timeoutId = setTimeout(type, 80);
        }
      } else {
        setDisplayText(current.substring(0, charIndex - 1));
        charIndex -= 1;
        if (charIndex === 0) {
          isDeleting = false;
          textIndex = (textIndex + 1) % texts.length;
          timeoutId = setTimeout(type, 500);
        } else {
          timeoutId = setTimeout(type, 40);
        }
      }
    };

    timeoutId = setTimeout(type, startDelay);
    return () => clearTimeout(timeoutId);
  }, [texts, startDelay]);

  return displayText;
}
