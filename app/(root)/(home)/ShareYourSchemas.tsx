import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react';
import Image from 'next/image';

const ShareYourSchemas = () => {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="px-4 py-12 md:px-12 md:py-20">
          <h2 className="mb-6 border-y text-3xl font-bold text-primary text-center  md:mb-12 md:text-4xl">
            Share your schemas with the world
          </h2>
          <Image
            src={'/assets/hero-image.png'}
            alt="schema"
            height={1000}
            width={1000}
            className="object-contain"
          />
          <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center mt-10">
            <Button asChild>
              <Link href={'/dashboard'}>Get started</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShareYourSchemas;
