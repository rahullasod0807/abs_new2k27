import { Link } from 'react-router-dom';
import { PageHeader, usePageTitle } from '../components/ui';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <PageHeader title={'This page\ndoesn’t exist.'} intro="The link may be old or mistyped. Head back home or browse our projects.">
      <div className="actions">
        <Link className="btn" to="/">Go to home</Link>
        <Link className="btn btn-line" to="/projects">See projects</Link>
      </div>
    </PageHeader>
  );
}