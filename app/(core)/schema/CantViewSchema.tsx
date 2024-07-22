import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const CantViewSchema = () => {
  return (
    <>
      <section className="bg-white">
        <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
          <div className="mx-auto max-w-screen-sm text-center">
            <h1 className="mb-4 text-7xl tracking-tight font-extrabold lg:text-9xl text-primary-600 ">
              404
            </h1>
            <p className="mb-4 text-3xl tracking-tight font-bold text-primary md:text-4xl">
              Uh...You can&apos;t view this schema.
            </p>
            <p className="mb-4 text-lg font-light text-gray-500">
              Looks like you don&apos;t have permission to view this schema. If you&apos;re the
              owner, please first login in to view the schema.
            </p>
            <Button asChild>
              <Link href={'/sign-in'}>Login to view schema</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default CantViewSchema;
