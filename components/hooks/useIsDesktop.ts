import { useState, useEffect } from 'react';

export const useIsDesktop = () => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkIsDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024); // lg breakpoint in Tailwind
    };

    // Initial check
    checkIsDesktop();

    // Add event listener
    window.addEventListener('resize', checkIsDesktop);

    // Cleanup
    return () => window.removeEventListener('resize', checkIsDesktop);
  }, []);

  return isDesktop;
}; 