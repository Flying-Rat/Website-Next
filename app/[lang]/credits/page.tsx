import { metadataFor } from '../../lib/seo';
import { CreditsClient } from './CreditsClient';

export const generateMetadata = metadataFor('credits');

export default function CreditsPage() {
  return <CreditsClient />;
}
