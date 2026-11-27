import { PageHeading, YouTubeVideo } from '../../components/portfolio';

export const metadata = {
  title: 'Lectures',
  description: 'Teaching and lecture samples from Computing and Data for Engineers at QUT.',
  alternates: { canonical: '/lectures/' },
};

export default function Lectures() {
  return (
    <div className="shell inner-page reading-page">
      <PageHeading title="Lectures">
        A sample of my teaching at Queensland University of Technology.
      </PageHeading>
      <section className="detail-section">
        <p className="eyebrow">QUT · EGD103</p>
        <h2>Computing and Data for Engineers</h2>
        <p>In this introductory unit, students design algorithms and write software for engineering problems. It covers how programming automates repetitive tasks and how engineers work with data from systems such as transport networks and buildings.</p>
        <p>No prior programming experience is required.</p>
        <YouTubeVideo videoId="c3le1rQ9Gxs" title="EGD103 Computing and Data for Engineers sample lecture" />
      </section>
    </div>
  );
}
