import { Action, PageHeading } from '../components/portfolio';

export default function NotFound() {
  return (
    <div className="shell inner-page">
      <PageHeading title="Page not found">
        <Action href="/" variant="primary">Back to home</Action>
      </PageHeading>
    </div>
  );
}
