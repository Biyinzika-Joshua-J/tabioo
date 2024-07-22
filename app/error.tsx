'use client';
import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const ErrorPage = () => {
  return (
    <>
      <section className="bg-white">
        <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
          <div className="mx-auto max-w-screen-sm text-center">
            <h1 className="mb-4 text-7xl tracking-tight font-extrabold lg:text-9xl text-primary-600 ">
              Error
            </h1>
            <p className="mb-4 text-3xl tracking-tight font-bold text-primary md:text-4xl">
              Whoops! An error occurred.{' '}
            </p>
            <p className="mb-4 text-lg font-light text-gray-500">
              But don&apos;t worry, we&apos;re on top of it. In the meanwhile, check out the home
              page.
            </p>
            <Button asChild>
              <Link href={'/'}>Go back to home page</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ErrorPage;
