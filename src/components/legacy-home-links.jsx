'use client';

import { useEffect } from 'react';

const aboutSections = ['bio', 'education', 'experience', 'memorial', 'research-life', 'supervision', 'videos'];

export default function LegacyHomeLinks() {
  useEffect(() => {
    function openMovedSection() {
      const anchor = window.location.hash.slice(1);
      if (anchor === 'supervisors') {
        window.location.replace('/about/#supervision');
        return;
      }
      if (anchor === 'contact-email') {
        window.location.replace('/#contact');
        return;
      }
      if (aboutSections.includes(anchor)) window.location.replace(`/about/#${anchor}`);
    }

    openMovedSection();
    window.addEventListener('hashchange', openMovedSection);
    return () => window.removeEventListener('hashchange', openMovedSection);
  }, []);

  return null;
}
