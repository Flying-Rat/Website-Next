import { metadataFor } from '../../lib/seo';
import { JobsClient } from './JobsClient';

export const generateMetadata = metadataFor('jobs');

export default function JobsPage() {
  return <JobsClient />;
}
