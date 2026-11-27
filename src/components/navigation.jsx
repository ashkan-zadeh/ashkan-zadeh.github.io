'use client';

import { GraduationCap, Github, Linkedin, Menu, Moon, Sun, X, Youtube } from 'lucide-react';
import { LayoutGroup, MotionConfig, motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../lib/portfolio';

const navItems = [
  ['Home', '/'],
  ['About', '/about/'],
  ['Projects', '/projects/'],
  ['Publications', '/publications/'],
];

const socials = [
  ['Google Scholar', profile.scholar, GraduationCap],
  ['GitHub', profile.github, Github],
  ['LinkedIn', profile.linkedin, Linkedin],
];

export function SocialLinks({ includeYouTube = false }) {
  const links = includeYouTube
    ? [...socials, ['YouTube thesis presentation', profile.youtube, Youtube]]
    : socials;
  return (
    <div className="social-links">
      {links.map(([label, href, Icon]) => (
        <a aria-label={label} className="icon-button" href={href} key={label} title={label}>
          <Icon size={19} strokeWidth={1.8} />
        </a>
      ))}
    </div>
  );
}

export default function Navigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuToggle.current?.focus();
      }
    }

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  function toggleTheme() {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch {}
  }

  function matches(href) {
    const current = pathname.replace(/\/$/, '');
    const item = href.replace(/\/$/, '');
    return item ? current === item || current.startsWith(`${item}/`) : current === '';
  }

  return (
    <MotionConfig reducedMotion="user">
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="brand" href="/" aria-label={`${profile.name}, home`} onClick={() => setMenuOpen(false)}>
            <span className="monogram" aria-hidden="true">AZ</span>
            <span className="brand-name">Ashkan Y. Zadeh</span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <LayoutGroup id="desktop-nav">
              {navItems.map(([label, href]) => {
                const active = matches(href);
                return (
                  <Link aria-current={active ? 'page' : undefined} href={href} key={href}>
                    {label}
                    {active && <motion.span className="active-line" layoutId="active-line" />}
                  </Link>
                );
              })}
            </LayoutGroup>
          </nav>
          <div className="header-actions">
            <div className="desktop-socials"><SocialLinks /></div>
            <motion.button
              type="button"
              className="icon-button theme-toggle"
              aria-label="Toggle colour theme"
              title="Toggle colour theme"
              onClick={toggleTheme}
              whileTap={{ scale: 0.88 }}
            >
              <Moon className="moon-icon" size={18} />
              <Sun className="sun-icon" size={19} />
            </motion.button>
            <button
              aria-controls="mobile-nav"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              className="icon-button menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              ref={menuToggle}
              type="button"
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        <nav className="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen} id="mobile-nav">
          {[...navItems, ['Lectures', '/lectures/'], ['News Archive', '/news-archive/']].map(([label, href]) => (
            <Link aria-current={matches(href) ? 'page' : undefined} href={href} key={href} onClick={() => setMenuOpen(false)}>
              {label}
            </Link>
          ))}
          <SocialLinks />
        </nav>
      </header>
    </MotionConfig>
  );
}
