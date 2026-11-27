import { Action, PageHeading, PublicationList } from '../../components/portfolio';
import { profile, publications } from '../../lib/portfolio';

export const metadata = {
  title: 'Publications',
  description: 'Selected papers by Ashkan Yousefi Zadeh on explainable AI, driving datasets, and autonomous vehicles.',
  alternates: { canonical: '/publications/' },
};

export default function Publications() {
  return (
    <div className="shell inner-page">
      <PageHeading title="Publications">
        <p>Selected papers on explainable AI, driving datasets, and automated vehicle control.</p>
        <Action href={profile.scholar} icon="external">Google Scholar</Action>
      </PageHeading>
      <PublicationList publications={publications} heading="h2" />
    </div>
  );
}
