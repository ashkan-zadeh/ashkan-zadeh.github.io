import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '@fontsource/instrument-serif/latin-400-italic.css';
import Link from 'next/link';
import { BackgroundPlayback } from '../components/background-playback';
import Navigation, { SocialLinks } from '../components/navigation';
import { Action } from '../components/portfolio';
import ViewportNetwork from '../components/viewport-network';
import { profile } from '../lib/portfolio';
import './theme.css';
import './globals.css';

const description = 'Ashkan Yousefi Zadeh researches explainable and human-centred AI for intelligent systems at QUT, with a current focus on automated vehicles.';

export const metadata = {
  metadataBase: new URL('https://ashk4n.me'),
  title: { default: `${profile.name} | AI Researcher`, template: `%s | ${profile.name}` },
  description,
  icons: { icon: '/asset/img/site-icon.png' },
  openGraph: {
    type: 'website',
    siteName: profile.name,
    description,
    images: [{ url: profile.portrait, alt: 'Portrait of Ashkan Yousefi Zadeh' }],
  },
};

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  alternateName: 'Ashkan Y. Zadeh',
  url: metadata.metadataBase.href,
  image: new URL(profile.portrait, metadata.metadataBase).href,
  jobTitle: 'PhD Researcher in Applied AI',
  affiliation: { '@type': 'CollegeOrUniversity', name: profile.university, url: profile.universityUrl },
  sameAs: [profile.scholar, profile.github, profile.linkedin],
};

const themeScript = `
  (() => {
    let theme;
    try { theme = localStorage.getItem('portfolio-theme'); } catch {}
    document.documentElement.dataset.theme =
      theme === 'light' || theme === 'dark'
        ? theme
        : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  })();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Navigation />
        <BackgroundPlayback>
          <main className="site-main" id="main">
            <ViewportNetwork />
            {children}
          </main>
        </BackgroundPlayback>
        <footer className="site-footer" id="contact">
          <div className="shell">
            <div className="footer-contact">
              <h2>Get in <em>touch.</em></h2>
              <p>I’m happy to hear from researchers and teams working on explainable AI, multimodal data, or automated driving.</p>
              <div className="actions">
                <Action href={`mailto:${profile.email}`} icon="email" variant="primary">{profile.email}</Action>
                <Action href={profile.github} icon="external" variant="secondary">GitHub</Action>
                <Action href={profile.linkedin} icon="external" variant="secondary">LinkedIn</Action>
                <Action href={profile.scholar} icon="external" variant="secondary">Google Scholar</Action>
              </div>
            </div>
            <div className="footer-bar">
              <p>{profile.name} <span>·</span> {profile.location}</p>
              <nav aria-label="Footer navigation">
                <Link href="/cv/">CV</Link>
                <Link href="/lectures/">Lectures</Link>
                <Link href="/news-archive/">News archive</Link>
              </nav>
              <SocialLinks includeYouTube />
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
