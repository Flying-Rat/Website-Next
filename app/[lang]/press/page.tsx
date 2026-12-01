import { metadataFor } from '../../lib/seo';
import { PressKitClient } from './PressKitClient';

export const generateMetadata = metadataFor('press');

export default function PressPage() {
  return <PressKitClient />;
}
