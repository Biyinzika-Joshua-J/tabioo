'use client';
import React from 'react';
import { Button } from '../ui/button';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav
      className={`py-4 px-4 z-50 ${pathname === '/' ? 'bg-gradient-to-r from-[#6B50FF] to-[#A145FF]' : 'bg-white'}`}
    >
      <div className="flex justify-between max-w-6xl mx-auto items-center">
        <div>
          <Link href={'/'}>
            <span
              className={`font-bold text-2xl ${pathname === '/' ? 'text-white' : 'text-gray-800'}`}
            >
              Tabioo
            </span>
          </Link>
        </div>

        <div>
          <div>
            <Button variant={'outline'} className="rounded-full px-6" asChild>
              <Link href={'/sign-in'}>Sign in</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
