import archive from '../../../data/news-archive.json';
import { formatDate, NewsList, PageHeading } from '../../components/portfolio';

export const metadata = {
  title: 'News Archive',
  description: 'An automated feed of AI, computer vision, and automated driving news.',
  alternates: { canonical: '/news-archive/' },
};

export default function NewsArchive() {
  const updated = formatDate(archive.updated_at);
  return (
    <div className="shell inner-page reading-page">
      <PageHeading title="AI and mobility news">
        <p>Automatically collected headlines on artificial intelligence, computer vision, and automated driving.</p>
        {updated && <p className="eyebrow">Updated <time dateTime={archive.updated_at}>{updated}</time></p>}
      </PageHeading>
      <NewsList items={archive.items} heading="h2" />
    </div>
  );
}
