export const metadata = {
  title: 'Home',
  description: 'Design DB schemas without the sweat'
};

import Hero from './Hero';
import BusinessCategories from './business-categories';
import FeaturesPlanet from './features-planet';
import Cta from './cta';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function Home() {
  return (
    <>
      <Hero />
      <BusinessCategories />
      <FeaturesPlanet />
      <Cta />
    </>
  );
}
