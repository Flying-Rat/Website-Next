import { metadataFor } from '../../../lib/seo';
import { PrivacyPolicyClient } from './PrivacyPolicyClient';

export const generateMetadata = metadataFor('privacyPolicy');

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
