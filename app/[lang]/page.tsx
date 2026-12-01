import { metadataFor } from '../lib/seo';
import { HomeClient } from './HomeClient';

export const generateMetadata = metadataFor('home');

export default function Home() {
  return <HomeClient />;
}
