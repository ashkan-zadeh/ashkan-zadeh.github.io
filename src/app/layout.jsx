import '@fontsource-variable/manrope';
import Link from 'next/link';
import Navigation, { SocialLinks } from '../components/navigation';
import { Action } from '../components/portfolio';
import { profile } from '../lib/portfolio';
import './globals.css';

const description = 'Ashkan Yousefi Zadeh is a computer science researcher at QUT working on explainable AI, multimodal data, and autonomous driving.';

export const metadata = {
  metadataBase: new URL('https://ashk4n.me'),
  title: { default: `${profile.name} | AI Researcher`, template: `%s | ${profile.name}` },
  description,
  icons: { icon: '/asset/img/site-icon.png' },
  openGraph: {
    type: 'website',
    siteName: profile.name,
    description,
    images: [{ url: profile.image, alt: 'Ashkan beside a sensor-equipped research vehicle' }],
  },
};

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  alternateName: 'Ashkan Y. Zadeh',
  url: metadata.metadataBase.href,
  image: new URL(profile.image, metadata.metadataBase).href,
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
        <main id="main">{children}</main>
        <footer className="site-footer" id="contact">
          <div className="shell">
            <div className="footer-contact">
              <div>
                <h2>Get in touch</h2>
                <p>For research collaborations, speaking, or questions about my work.</p>
              </div>
              <div className="actions">
                <Action href={`mailto:${profile.email}`} icon="email" variant="primary">{profile.email}</Action>
                <Action href={profile.cv} icon="download" variant="secondary" download>Download CV</Action>
              </div>
            </div>
            <div className="footer-bar">
              <p>{profile.name} <span>·</span> {profile.location}</p>
              <nav aria-label="Footer navigation">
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
