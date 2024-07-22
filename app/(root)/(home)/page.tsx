import Hero from './Hero';
import BusinessCategories from './business-categories';
import FeaturesPlanet from './features-planet';
import Cta from './cta';
import ShareYourSchemas from './ShareYourSchemas';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Home',
  description: 'A database schema design tool.'
};

export default function Home() {
  return (
    <>
      <Hero />

      <div className="my-8">
        <FeaturesPlanet />
      </div>

      <div className="my-8">
        <ShareYourSchemas />
      </div>

      <div className="my-8">
        <Cta />
      </div>
    </>
  );
}
