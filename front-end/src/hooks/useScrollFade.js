import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useScrollFade = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px 40px 0px',
        threshold: 0,
      }
    );

    const observeSections = () => {
      const elements = document.querySelectorAll('.fade-section:not(.is-visible)');
      elements.forEach((el) => fadeObserver.observe(el));
    };

    observeSections();
    // Re-scan once shortly after route change so React.lazy pages are also observed
    const lazyTimer = setTimeout(observeSections, 180);

    const progressBar = document.getElementById('progress');
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0 && progressBar) {
        const progress = (window.scrollY / totalHeight) * 100;
        progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      clearTimeout(lazyTimer);
      fadeObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pathname]);
};
