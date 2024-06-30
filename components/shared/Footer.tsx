import Link from 'next/link';
import React from 'react';

const Footer = () => {
  const date = new Date();

  return (
    <footer className="bg-black pt-44 pb-10 -mb-2 w-full mt-20 relative">
      <div className="absolute w-full -top-2 left-0 max-lg:hidden rotate-180">
        <svg viewBox="0 0 1440 200" className="w-full -mt-10">
          <path fill="#fff" fillOpacity="1" d="M0,80C480,0,960,0,1440,80L1440,200L0,200Z"></path>
        </svg>
      </div>
      <div className="max-w-6xl mx-auto px-4 mt-20">
        <span className="text-white">footer</span>
        <hr className="w-full h-[1px] bg-gray-200 mt-10" />
        <div className="flex justify-between items-center text-white pt-4">
          <div className="flex space-x-4 items-center">
            <Link
              href="/privacy"
              className="text-sm text-gray-200 underline-offset-4 underline hover:text-gray-100"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-gray-200 underline-offset-4 underline hover:text-gray-100"
            >
              Terms
            </Link>
          </div>

          <div>
            <span className="text-sm text-gray-200">
              {date.getFullYear()} Tabioo. All rights reserved
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
