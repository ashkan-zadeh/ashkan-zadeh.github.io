import { ArrowDownToLine, ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { asset, profile } from '../lib/portfolio';
import { BackgroundToggle } from './background-playback';
import PerceptionBackdrop from './perception-backdrop';

const icons = {
  download: ArrowDownToLine,
  arrow: ArrowRight,
  external: ArrowUpRight,
  email: Mail,
};

export function Action({ children, href, icon = 'arrow', variant = 'text', download }) {
  const Icon = icons[icon];
  const className = `action action-${variant}`;
  const content = <>{children}{Icon && <Icon aria-hidden="true" size={17} strokeWidth={1.9} />}</>;

  return href.startsWith('/') && !href.startsWith('/asset/')
    ? <Link className={className} href={href}>{content}</Link>
    : <a className={className} href={href} download={download}>{content}</a>;
}

export function PageHeading({ eyebrow, title, children }) {
  return (
    <header className="page-heading">
      <PerceptionBackdrop className="page-backdrop" view="combined" />
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {children && <div className="page-intro">{children}</div>}
      <BackgroundToggle className="page-playback" />
    </header>
  );
}

export function SectionHeading({ eyebrow, title, backdrop, children }) {
  return (
    <div className={`section-heading${backdrop ? ' section-heading-with-backdrop' : ''}`}>
      {backdrop && <PerceptionBackdrop view={backdrop} />}
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      <div className="section-heading-actions">
        {children}
        {backdrop && <BackgroundToggle className="section-playback" />}
      </div>
    </div>
  );
}

export function ResearchPhoto({ portrait = false }) {
  return (
    <figure className={`research-photo${portrait ? ' research-photo-about' : ''}`}>
      <div className="photo-image">
        <Image
          alt="Ashkan Yousefi Zadeh beside a sensor-equipped research vehicle"
          src={profile.image}
          fill
          preload={!portrait}
          sizes="(max-width: 720px) 92vw, 42vw"
        />
      </div>
      <figcaption><span /> With the instrumented research vehicle</figcaption>
    </figure>
  );
}

export function PhotoFigure({ photo, alt, caption, sizes = '(max-width: 540px) 92vw, 44vw' }) {
  const src = asset(photo);
  return (
    <figure className="detail-figure">
      <a href={src} aria-label={`View full-size image of ${alt}`}>
        <Image src={src} alt={alt} fill sizes={sizes} />
      </a>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function ProjectCard({ project, featured = false, heading: Heading = 'h3' }) {
  const isLocal = project.href.startsWith('/');
  return (
    <article className={`project-card${featured ? ' project-featured' : ''}`} id={project.id}>
      <div className="project-image">
        <Image
          src={project.image}
          alt={project.id === 'narrate' ? 'Annotated NARRATE driving examples with camera and LiDAR data' : `${project.name} research figure`}
          fill
          sizes={featured ? '(max-width: 760px) 92vw, 53vw' : '(max-width: 640px) 92vw, 45vw'}
        />
      </div>
      <div className="project-copy">
        <p className="eyebrow">{project.label}</p>
        <Heading>{project.name}</Heading>
        <p className="project-description">{project.text}</p>
        <ul className="tag-list" aria-label="Research topics">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <Action href={project.href} variant={featured ? 'primary' : 'text'} icon={isLocal ? 'arrow' : 'external'}>
          {isLocal ? 'Explore the dataset' : 'Read the paper'}
        </Action>
      </div>
    </article>
  );
}

export function PublicationList({ publications, compact = false, heading: Heading = 'h3' }) {
  return (
    <ul className="entry-list">
      {publications.map(([year, venue, title, authors, photo, url, poster]) => (
        <li className={`publication-item${compact ? ' publication-compact' : ''}`} key={title}>
          {!compact && (
            <div className="publication-thumb">
              <Image alt="" src={asset(photo)} fill sizes="(max-width: 640px) 92vw, 200px" />
            </div>
          )}
          <div>
            <p className="eyebrow">{venue} · {year}</p>
            <Heading><a href={url}>{title}<ArrowUpRight size={18} aria-hidden="true" /></a></Heading>
            {!compact && <p className="entry-detail">{authors}</p>}
            {!compact && poster && <Action href={poster} icon="external">View poster</Action>}
          </div>
        </li>
      ))}
    </ul>
  );
}

const dateFormatter = new Intl.DateTimeFormat('en-AU', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'Australia/Brisbane',
});

export function formatDate(date) {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? null : dateFormatter.format(parsed);
}

export function NewsList({ items, heading: Heading = 'h3' }) {
  return (
    <ul className="entry-list news-list">
      {items.map(({ title, url, published, source, category, summary }) => {
        const date = formatDate(published);
        return (
          <li key={url}>
            {date && <time className="news-date" dateTime={published}>{date}</time>}
            <div className="news-copy">
              <p className="eyebrow">{source}{category && ` · ${category.replaceAll('-', ' ')}`}</p>
              <Heading><a href={url}>{title}<ArrowUpRight size={16} aria-hidden="true" /></a></Heading>
              {summary && <p className="entry-detail">{summary}</p>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function YouTubeVideo({ title, videoId }) {
  return (
    <>
      <iframe
        className="embed-video"
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
      <Action href={`https://www.youtube.com/watch?v=${videoId}`} icon="external">Watch on YouTube</Action>
    </>
  );
}
